import { getDetailedStudyPlanSteps } from "@/lib/detailed-study-progress";
import { listCompletedSteps } from "@/lib/learning-progress";
import type { DetailedStudyPlan } from "@/lib/types";

export type StudyResume = {
  duration: DetailedStudyPlan["duration"];
  completed: number;
  total: number;
  updatedAt: string;
};

export async function getStudyResumes(userId: string, plans: DetailedStudyPlan[]) {
  const byPlan = await listCompletedSteps(userId, plans.map((plan) => `detailed:${plan.id}`));
  const result = new Map<number, StudyResume>();
  for (const plan of plans) {
    const timestamps = byPlan.get(`detailed:${plan.id}`);
    if (!timestamps) continue;
    // Discard stale step IDs when a plan has been replaced.
    const steps = getDetailedStudyPlanSteps(plan);
    const dates = steps.map((step) => timestamps.get(step.id)).filter((date): date is string => Boolean(date));
    const updatedAt = dates.sort().at(-1);
    if (!updatedAt || updatedAt <= (result.get(plan.repoId)?.updatedAt ?? "")) continue;
    result.set(plan.repoId, { duration: plan.duration, completed: dates.length, total: steps.length, updatedAt });
  }
  return result;
}
