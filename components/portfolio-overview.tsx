import Link from "next/link";
import { ArrowRight, CheckCircle2, ExternalLink, GitFork, KeyRound, Rocket, ShieldCheck, Workflow } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Panel } from "@/components/ui/panel";

const journeySteps = [
  "补充 README、技术栈与工程信号",
  "规则评分与兴趣匹配",
  "DeepSeek 提炼学习价值和 Mini 复刻范围",
  "生成 3/7/14 天学习任务",
  "保存并同步步骤进度"
];

const engineeringChoices = [
  {
    title: "后台任务",
    body: "GitHub 抓取和完整方案生成可能持续几十秒到数分钟。请求先快速入队，独立 Worker 继续执行；页面刷新或进程重启后仍能找回进度。"
  },
  {
    title: "PostgreSQL",
    body: "生产环境用数据库共享推荐快照、任务状态、匿名偏好和学习进度，避免多实例各自保存一份本地文件而出现数据不一致。"
  },
  {
    title: "版本化缓存",
    body: "仓库输入、学习水平、目标、提示词或模型没有变化时直接复用已保存结果，避免重复调用 DeepSeek 和浪费 Token。"
  },
  {
    title: "匿名会话",
    body: "访客无需注册即可保存偏好、收藏和进度；服务端只使用 HttpOnly Cookie 派生的哈希身份，不接受浏览器自行指定用户 ID。"
  }
];

const verificationEvidence = [
  "TypeScript 类型检查无错误",
  "逻辑、安全与成本边界验证",
  "严格仓库卫生检查",
  "Next.js standalone 生产构建",
  "GitHub Actions + PostgreSQL 16 集成",
  "390 / 768 / 1440 浏览器布局与核心交互证据"
];

export function PortfolioOverview({
  dataSource = "seed",
  repositoryUrl,
  repositoryPublished = false
}: {
  dataSource?: "seed" | "github";
  repositoryUrl?: string;
  repositoryPublished?: boolean;
}) {
  const repositoryIsPublic = Boolean(repositoryUrl && repositoryPublished);
  const discoveryStep = dataSource === "github" ? "发现近期活跃仓库" : "加载内置演示仓库快照";

  return (
    <Panel className="mx-4 mt-4 overflow-hidden sm:mx-5 lg:mx-8">
      <details className="group">
        <summary className="focus-ring flex min-h-12 cursor-pointer list-none flex-wrap items-center gap-3 px-4 py-3 text-sm font-medium text-slate-800 hover:bg-slate-50 sm:px-5">
          <span id="portfolio-overview-title" className="font-semibold">两分钟看懂 GitHub 学习雷达</span>
          <span className="hidden text-xs font-normal text-slate-500 md:inline">从读懂仓库到完成第一项任务</span>
          <ArrowRight size={16} className="ml-auto text-blue-700 group-open:rotate-90" aria-hidden="true" />
        </summary>
        <div className="border-t border-slate-200 p-4 sm:p-5">
          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600">
            这个项目把公开仓库转成有依据、有范围、有验收标准和进度记录的学习任务。
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1">
            <a href="#today-recommendations" className="focus-ring inline-flex min-h-10 items-center gap-2 rounded-md bg-slate-900 px-4 text-sm font-semibold !text-white hover:bg-slate-700">
              开始两分钟体验 <ArrowRight size={15} aria-hidden="true" />
            </a>
            <Link href="/candidates" className="focus-ring rounded-md px-2 py-2 text-sm font-medium text-slate-600">
              浏览全部候选
            </Link>
            <Link href="/history" className="focus-ring rounded-md px-2 py-2 text-sm font-medium text-slate-600">
              查看运行证据
            </Link>
          </div>
          <h3 className="mt-5 text-sm font-semibold">所有人如何在两分钟内体验</h3>
          <ol className="mt-3 grid gap-3 text-sm text-slate-600 md:grid-cols-3">
            {["看用途和复刻重点，选一个仓库", "打开详情，核对工程信号和评分", "完成一步，刷新确认进度"].map((step, index) => (
              <li key={step} className="flex gap-2">
                <span className="font-mono text-blue-700">0{index + 1}</span>{step}
              </li>
            ))}
          </ol>
        </div>

      <details className="border-t border-slate-200 px-5 py-4 lg:px-6">
        <summary className="focus-ring cursor-pointer rounded-sm py-1 text-sm font-semibold text-slate-900">
          查看工程取舍、Token 防护、自部署与验证证据
        </summary>

        <section className="mt-4 border-b border-slate-200 pb-4" aria-labelledby="workflow-title">
          <h3 id="workflow-title" className="flex items-center gap-2 text-sm font-semibold text-slate-950"><Workflow size={16} />从发现仓库到形成学习任务</h3>
          <ol className="mt-3 grid gap-2 text-xs leading-5 text-slate-600 sm:grid-cols-3" aria-label="学习雷达处理流程">
            {[discoveryStep, ...journeySteps].map((step, index) => (
              <li key={step} className="flex gap-2 border border-slate-200 px-3 py-2"><span className="font-mono text-blue-700">0{index + 1}</span>{step}</li>
            ))}
          </ol>
          <p className="mt-3 text-xs text-slate-500">模型只负责分析、归纳和教学；抓取、评分、缓存、限流、任务恢复和数据隔离都由代码控制。</p>
        </section>
        <div className="mt-5 grid gap-6 xl:grid-cols-2">
          <section aria-labelledby="engineering-choices-title">
            <div className="flex items-center gap-2">
              <ShieldCheck size={17} className="text-blue-700" aria-hidden="true" />
              <h3 id="engineering-choices-title" className="text-sm font-semibold text-slate-950">为什么这样设计</h3>
            </div>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {engineeringChoices.map((choice) => (
                <div key={choice.title} className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
                  <h4 className="text-sm font-semibold text-slate-900">{choice.title}</h4>
                  <p className="mt-2 text-xs leading-5 text-slate-600">{choice.body}</p>
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby="deployment-modes-title">
            <div className="flex items-center gap-2">
              <KeyRound size={17} className="text-blue-700" aria-hidden="true" />
              <h3 id="deployment-modes-title" className="text-sm font-semibold text-slate-950">如何防止公开访客消耗 DeepSeek Token</h3>
            </div>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/60 p-4">
                <h4 className="text-sm font-semibold text-emerald-900">线上作品集版（服务端成本边界已完成）</h4>
                <p className="mt-2 text-xs leading-5 text-emerald-800">
                  showcase 模式不注入 GitHub/DeepSeek Key，也不运行 Worker 或外部 Cron；生成、取消和刷新入口由服务端直接拒绝，并提供不调用模型的内置完整方案。
                </p>
              </div>
              <div className="rounded-lg border border-sky-200 bg-sky-50/60 p-4">
                <h4 className="text-sm font-semibold text-sky-900">完整自部署版</h4>
                <p className="mt-2 text-xs leading-5 text-sky-800">
                  部署者运行 Web、Worker、PostgreSQL 和 Cron，并在自己的服务端 Secret 中配置 GitHub Token 与 DeepSeek Key，费用由部署者承担。
                </p>
              </div>
            </div>
          </section>

          <section aria-labelledby="open-source-title">
            <div className="flex items-center gap-2">
              <GitFork size={17} className="text-blue-700" aria-hidden="true" />
              <h3 id="open-source-title" className="text-sm font-semibold text-slate-950">开源后如何 Fork、配置自己的 Key 并部署</h3>
            </div>
            <ol className="mt-3 grid gap-2 text-xs leading-5 text-slate-600">
              <li><strong>1.</strong> 在 GitHub Fork 仓库，保留密钥为空的环境变量模板。</li>
              <li><strong>2.</strong> 在自己的托管平台 Secret 中配置数据库、GitHub Token、DeepSeek Key 和管理员密钥。</li>
              <li><strong>3.</strong> 执行迁移，分别部署 Web 与 Worker，再配置 Cron、HTTPS 域名、健康检查和备份。</li>
            </ol>
            <div className="mt-4">
              {repositoryIsPublic ? (
                <a
                  href={repositoryUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="focus-ring inline-flex items-center gap-1 rounded-md text-sm font-medium text-blue-700"
                >
                  在 GitHub 查看开源仓库 <ExternalLink size={14} aria-hidden="true" />
                </a>
              ) : (
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <Badge tone="amber">开源准备中</Badge>
                  <span>
                    {repositoryUrl
                      ? "仓库地址已登记；切换为 Public 并通过公开门禁后，这里才会显示链接。"
                      : "仓库通过公开前安全门禁后，这里将展示真实 GitHub 地址。"}
                  </span>
                </div>
              )}
            </div>
          </section>

          <section aria-labelledby="verification-title">
            <div className="flex items-center gap-2">
              <Rocket size={17} className="text-blue-700" aria-hidden="true" />
              <h3 id="verification-title" className="text-sm font-semibold text-slate-950">已完成的测试、CI、数据库和浏览器证据</h3>
            </div>
            <ul className="mt-3 grid gap-2 text-xs leading-5 text-slate-600 sm:grid-cols-2">
              {verificationEvidence.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-emerald-600" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs leading-5 text-slate-500">
              正式发布前仍会补齐真实键盘、屏幕阅读器、断网恢复、独立双会话和云端回滚证据，不用构建结果冒充人工验收。
            </p>
          </section>
        </div>
      </details>
      </details>
    </Panel>
  );
}

export function normalizePublicRepositoryUrl(value: string | undefined) {
  if (!value?.trim()) return undefined;

  try {
    const url = new URL(value.trim());
    const pathParts = url.pathname.split("/").filter(Boolean);
    if (
      url.protocol !== "https:" ||
      url.hostname !== "github.com" ||
      url.username ||
      url.password ||
      url.search ||
      url.hash ||
      pathParts.length !== 2
    ) {
      return undefined;
    }
    return `https://github.com/${pathParts[0]}/${pathParts[1].replace(/\.git$/, "")}`;
  } catch {
    return undefined;
  }
}
