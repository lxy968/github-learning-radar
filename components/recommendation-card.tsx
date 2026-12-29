import type { StudyResume } from "@/lib/resume-study";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Clock3, GitFork, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { FeedbackControls } from "@/components/feedback-controls";
import { ScoreBars } from "@/components/score-bars";
import { sanitizeReadmeExcerpt } from "@/lib/readme";
import { formatNumber } from "@/lib/utils";
import type { RadarRecommendation } from "@/lib/types";

export function RecommendationCard({
  item,
  resume,
  previewOnly = false,
  rankingLabel = "今日"
}: {
  item: RadarRecommendation;
  resume?: StudyResume;
  previewOnly?: boolean;
  rankingLabel?: "今日" | "演示";
}) {
  const { repo, score, analysis, rank } = item;
  const [owner, name] = repo.fullName.split("/");
  const projectHref = `/projects/${encodeURIComponent(owner)}/${encodeURIComponent(name)}`;
  const learningHref = `${projectHref}/learning-plan${resume ? `?duration=${resume.duration}#study-progress` : ""}`;
  const action = resume ? (resume.completed === resume.total ? "复习方案" : "继续学习") : "开始学习";
  const coreFeatures = analysis.miniCloneScope.coreFeatures.slice(0, 3);
  const learningReasons = (analysis.whyLearn.length > 0 ? analysis.whyLearn : score.reasons).slice(0, 2);
  const fullReasons = Array.from(new Set([...analysis.whyLearn, ...score.reasons]));

  return (
    <article className="radar-repo-card min-w-0 rounded-lg border border-slate-200 bg-white p-4 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 font-mono text-xs font-semibold tabular-nums text-slate-500">{rankingLabel} #{String(rank).padStart(2, "0")}</span>
            <Badge tone={analysis.difficulty === "advanced" ? "amber" : "blue"}>
              {difficultyLabel(analysis.difficulty)}
            </Badge>
            <Badge>{repo.primaryLanguage}</Badge>
            {item.analysisTrace ? (
              <Badge tone={item.analysisTrace.source === "ai" ? "blue" : "neutral"}>
                {item.analysisTrace.source === "ai"
                  ? "智能分析"
                  : item.analysisTrace.source === "seed"
                    ? "示例分析"
                    : "内置规则分析"}
              </Badge>
            ) : null}
          </div>
          <h2 className="radar-repo-title mt-3 text-lg font-semibold tracking-tight text-slate-950 sm:text-xl">
            <Link href={projectHref} className="hover:text-blue-700">
              <span className="font-normal text-slate-500">{owner}/</span><span>{name}</span>
            </Link>
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">{projectSummary(item)}</p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-4 text-xs font-medium text-slate-500 sm:pt-1">
          <span className="inline-flex items-baseline gap-1 border-r border-slate-200 pr-4"><strong className="text-xl font-semibold tabular-nums text-slate-950">{score.finalScore}</strong><span>雷达分</span></span>
          <span className="inline-flex items-center gap-1.5" aria-label={`${formatNumber(repo.stars)} 个 Star`}>
            <Star size={14} aria-hidden="true" /> {formatNumber(repo.stars)}
          </span>
          <span className="inline-flex items-center gap-1.5" aria-label={`${formatNumber(repo.forks)} 个 Fork`}>
            <GitFork size={14} aria-hidden="true" /> {formatNumber(repo.forks)}
          </span>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1 sm:gap-2">
          {!previewOnly && <Link
            href={learningHref}
            className="focus-ring inline-flex min-h-10 items-center justify-center gap-2 rounded-md border border-slate-900 bg-slate-900 px-3 text-sm font-semibold !text-white transition hover:border-slate-700 hover:bg-slate-700 hover:!text-white"
          >
            {action}
            <ArrowRight size={15} aria-hidden="true" />
          </Link>}
          <Link
            href={projectHref}
            className="focus-ring inline-flex min-h-10 items-center justify-center rounded-md border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            {previewOnly ? "查看项目拆解" : "项目详情"}
          </Link>
          <a
            href={repo.url}
            target="_blank"
            rel="noreferrer"
            className="focus-ring inline-flex min-h-10 items-center justify-center gap-1 px-1 text-sm font-medium text-slate-500 transition hover:text-slate-800"
          >
            GitHub <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
        {resume && (
          <span className="inline-flex items-center gap-2 text-xs font-medium tabular-nums text-blue-700">
            <progress className="study-meter h-1.5 w-16 overflow-hidden rounded-full" value={resume.completed} max={resume.total} aria-label="已完成步骤" />
            {resume.duration} 天 · 已完成 {resume.completed}/{resume.total} 步
          </span>
        )}
      </div>

      <div className="mt-4 grid gap-4 border-t border-slate-100 pt-4 md:grid-cols-2">
        <section className="border-l-2 border-blue-500 py-1 pl-4 pr-2">
          <div className="text-xs font-semibold text-blue-700">为什么推荐</div>
          <ul className="mt-2 grid gap-2 text-sm leading-6 text-slate-700">
            {learningReasons.map((reason) => (
              <li key={reason} className="flex gap-2">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                <span>{reason}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="border-l border-slate-200 py-1 pl-4 pr-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs font-semibold text-slate-500">Mini 复刻重点</div>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
              <Clock3 size={13} aria-hidden="true" /> {effortLabel(analysis.difficulty)}
            </span>
          </div>
          <p className="mt-2 text-sm font-medium leading-6 text-slate-800">{analysis.miniCloneScope.goal}</p>
          {coreFeatures.length > 0 ? (
            <div className="mt-3 flex flex-wrap gap-2">
              {coreFeatures.map((feature) => (
                <Badge key={feature}>
                  {feature}
                </Badge>
              ))}
            </div>
          ) : null}
        </section>
      </div>

      <div className="mt-4 border-t border-slate-100 pt-3">
        <FeedbackControls repoId={repo.id} />
      </div>

      <details className="mt-4 border-t border-slate-100 pt-3 text-sm">
        <summary className="focus-ring cursor-pointer rounded-sm py-1 font-medium text-slate-500 hover:text-slate-800">
          查看 README 摘录、完整推荐依据与评分
        </summary>
        <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_260px]">
          <div className="grid gap-4">
            <div>
              <div className="text-xs font-semibold text-slate-500">README 清洗摘录</div>
              <div className="mt-1 text-xs text-slate-400">已隐藏徽章、图片地址和冗长链接</div>
              <p className="mt-1 text-sm leading-6 text-slate-700">{summarizeProject(item)}</p>
            </div>
            <div>
              <div className="text-xs font-semibold text-slate-500">完整推荐依据</div>
              <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                {fullReasons.map((reason) => (
                  <li key={reason} className="rounded-md bg-slate-50 px-3 py-2 text-slate-600">
                    {reason}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge>{analysis.projectType}</Badge>
              {analysis.learningTags.map((tag) => (
                <Badge key={tag}>{tag}</Badge>
              ))}
            </div>
          </div>
          <ScoreBars score={score} />
        </div>
      </details>
    </article>
  );
}

function summarizeProject(item: RadarRecommendation) {
  const source = item.repo.readmeExcerpt || item.repo.description || item.analysis.oneLineSummary;
  return truncateText(sanitizeReadmeExcerpt(source, 500), 320);
}

function projectSummary(item: RadarRecommendation) {
  const summary = sanitizeReadmeExcerpt(item.analysis.oneLineSummary, 220);
  if (summary) return truncateText(summary, 180);

  const fallback = sanitizeReadmeExcerpt(item.repo.description || item.repo.readmeExcerpt, 220);
  return fallback || `${item.repo.fullName} 的项目证据不足，需要先查看 README 再确定学习范围。`;
}

function effortLabel(difficulty: string) {
  if (difficulty === "beginner") return "建议 3 天起步";
  if (difficulty === "advanced") return "建议 14 天拆解";
  return "建议 7 天完成";
}

function truncateText(value: string, maxLength: number) {
  return value.length <= maxLength ? value : `${value.slice(0, maxLength - 1)}…`;
}

function difficultyLabel(value: string) {
  if (value === "beginner") return "入门";
  if (value === "advanced") return "进阶";
  return "中级";
}
