from playwright.sync_api import sync_playwright, expect
import re, tempfile, subprocess, os, urllib.request, time
from pathlib import Path
BASE='http://127.0.0.1:35718'
output=Path('docs/images')
output.mkdir(parents=True,exist_ok=True)
def capture(page,name):
    page.evaluate('document.fonts.ready')
    page.screenshot(path=str(output/(name+'.png')), animations='disabled')
def layout(page):
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'), (page.url, page.viewport_size)
with tempfile.TemporaryDirectory() as tmp, sync_playwright() as pw:
    env={**os.environ, 'PORT':'35718','HOSTNAME':'127.0.0.1','NODE_ENV':'production','APP_DEPLOYMENT_MODE':'showcase','GITHUB_TOKEN':'','DATABASE_URL':'','DEEPSEEK_API_KEY':'','OPENAI_API_KEY':'','NEXT_TELEMETRY_DISABLED':'1'}
    for key in ['USER_STATE','ANONYMOUS_SESSION','DETAILED_STUDY_PLAN','JOB_RUN','LEARNING_PROGRESS','PREFERENCE','RADAR_RUN','REPOSITORY']:
        env[key+'_STORE_FILE']=str(Path(tmp)/(key+'.json'))
    proc=subprocess.Popen(['node','.next/standalone/server.js'],env=env)
    try:
        for attempt in range(25):
            if proc.poll() is not None: raise RuntimeError("Check port 35718 and run pnpm build first")
            try:
                urllib.request.urlopen(BASE).read()
                break
            except OSError: time.sleep(.3)
        if proc.poll() is not None: raise RuntimeError("Local test server did not start")
        browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),headless=True,args=['--disable-dev-shm-usage'])
        errors=[]
        for width,height in [(390,844),(1440,1000),(768,1024),(320,740)]:
            context=browser.new_context(viewport={'width':width,'height':height},locale='zh-CN')
            context.grant_permissions(['clipboard-write','clipboard-read'],origin=BASE)
            page=context.new_page()
            page.set_default_timeout(7000)
            page.on('pageerror',lambda error:errors.append(str(error)))
            page.goto(BASE,wait_until='networkidle')
            card=page.locator('article').first
            start=card.get_by_role('link',name='开始学习')
            expect(start).to_be_visible()
            layout(page)
            box=start.bounding_box()
            print('start',width,box,flush=True)
            assert box['y']+box['height'] < height-64
            capture(page,'radar-'+str(width))
            if width in [768,320]:
                page.locator('summary').first.click()
                layout(page)
                context.close()
                continue
            mark=card.get_by_role('button',name='收藏',exact=True)
            page.route("**/api/feedback",lambda route: route.fulfill(status=503,body='{}') if route.request.method=='POST' else route.continue_())
            mark.click()
            expect(card.get_by_role('status')).to_be_visible()
            expect(mark).to_have_attribute('aria-pressed','false')
            page.unroute("**/api/feedback")
            mark.click()
            expect(mark).to_be_enabled()
            expect(mark).to_have_attribute('aria-pressed','true')
            start.click()
            page.wait_for_url('**/learning-plan')
            page.wait_for_load_state('networkidle')
            layout(page)
            page.get_by_role('button',name=re.compile('^7 天')).click()
            progress=page.get_by_role('progressbar',name="学习方案总进度")
            expect(progress).to_have_attribute('aria-valuenow','0')
            page.wait_for_load_state('networkidle')
            with page.expect_response(lambda r:'/api/progress' in r.url and r.request.method=='PUT') as saved:
                page.get_by_role('button',name='完成并进入下一步').click()
            assert saved.value.ok
            expect(progress).not_to_have_attribute('aria-valuenow','0')
            count=progress.get_attribute('aria-valuenow')
            page.goto(BASE+'/bookmarks',wait_until='networkidle')
            expect(page.get_by_role('link',name='继续学习').first).to_have_attribute('href',re.compile('duration=7#study-progress'))
            page.goto(BASE,wait_until='networkidle')
            resume=card.get_by_role('link',name='继续学习')
            expect(resume).to_have_attribute('href',re.compile('duration=7#study-progress'))
            layout(page)
            capture(page,'resume-'+str(width))
            resume.click()
            page.wait_for_url('**/learning-plan?duration=7#study-progress')
            page.wait_for_load_state('networkidle')
            expect(progress).to_have_attribute('aria-valuenow',count)
            print("resume",width,progress.bounding_box(),count,flush=True)
            layout(page)
            expect(page.get_by_text('7 天方案 · 总进度 1/14')).to_be_visible()
            capture(page,'study-'+str(width))
            line=page.locator("pre code").first
            code=line.inner_text()
            assert "while True:\n    user_input" in code,code
            page.get_by_role("button",name="复制代码").first.click()
            expect(page.get_by_text("已复制",exact=True).first).to_be_visible()
            assert page.evaluate("navigator.clipboard.readText()")==code
            page.get_by_role("button",name="回看已完成的步骤").first.click()
            expect(page.get_by_role("button",name="收起步骤").first).to_be_visible()
            page.reload(wait_until='networkidle')
            expect(progress).to_have_attribute('aria-valuenow',count)
            context.close()
        browser.close()
        assert not errors,errors
        print('Browser checks passed')
    finally:
        proc.terminate()
        proc.wait()
