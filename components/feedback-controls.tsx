"use client";

import { useEffect, useState } from "react";
import { Bookmark, Check, ThumbsDown, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { FeedbackEventType, RepoInteraction } from "@/lib/types";

type FeedbackState = {
  wantToLearn: boolean;
  bookmarked: boolean;
  skipped: boolean;
  pendingEvent: FeedbackEventType | null;
};

const emptyState: FeedbackState = {
  wantToLearn: false,
  bookmarked: false,
  skipped: false,
  pendingEvent: null
};

export function FeedbackControls({ repoId }: { repoId: number }) {
  const storageKey = `learning-radar:${repoId}`;
  const [state, setState] = useState<FeedbackState>(emptyState);

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let ignore = false;

    async function loadInteraction() {
      try {
        const response = await fetch(`/api/feedback?repoId=${repoId}`);
        if (!response.ok) throw new Error("Failed to load feedback");
        const data = (await response.json()) as { interaction: RepoInteraction };
        if (ignore) return;
        const next = mapInteraction(data.interaction);
        setState(next);
        remember(storageKey, next);
      } catch {
        if (ignore) return;
        try {
          const raw = window.localStorage.getItem(storageKey);
          if (raw) setState(mapInteraction(JSON.parse(raw)));
        } catch {
          setState(emptyState);
        }
        setMessage("暂时无法读取最新状态。");
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    loadInteraction();

    return () => {
      ignore = true;
    };
  }, [repoId, storageKey]);

  async function update(eventType: FeedbackEventType, next: Partial<FeedbackState>, value: boolean) {
    const optimistic = { ...state, ...next, pendingEvent: eventType };
    setState(optimistic);
    setMessage("");

    try {
      const response = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ repoId, eventType, value })
      });

      if (!response.ok) throw new Error("Failed to save feedback");
      const data = (await response.json()) as { interaction: RepoInteraction };
      const saved = mapInteraction(data.interaction);
      setState(saved);
      remember(storageKey, saved);
    } catch {
      setState(state);
      setMessage("未能确认保存，请检查网络后重试。");
    }
  }

  return (
    <div className="flex flex-wrap gap-2">
      <Button
        variant={state.wantToLearn ? "primary" : "secondary"}
        aria-pressed={state.wantToLearn}
        disabled={loading || state.pendingEvent !== null}
        onClick={() => update("want_to_learn", { wantToLearn: !state.wantToLearn, skipped: false }, !state.wantToLearn)}
      >
        {state.wantToLearn ? <Check size={15} /> : <Zap size={15} />}
        想学
      </Button>
      <Button
        variant={state.bookmarked ? "primary" : "secondary"}
        aria-pressed={state.bookmarked}
        disabled={loading || state.pendingEvent !== null}
        onClick={() => update("bookmarked", { bookmarked: !state.bookmarked }, !state.bookmarked)}
      >
        <Bookmark size={15} />
        收藏
      </Button>
      <Button
        variant={state.skipped ? "danger" : "ghost"}
        aria-pressed={state.skipped}
        disabled={loading || state.pendingEvent !== null}
        onClick={() => update("skipped", { skipped: !state.skipped, wantToLearn: false }, !state.skipped)}
      >
        <ThumbsDown size={15} />
        跳过
      </Button>
      {message && <p role="status" className="w-full text-xs text-amber-800">{message}</p>}
    </div>
  );
}

function mapInteraction(interaction: RepoInteraction): FeedbackState {
  return {
    wantToLearn: interaction.wantToLearn,
    bookmarked: interaction.bookmarked,
    skipped: interaction.skipped,
    pendingEvent: null
  };
}


function remember(key: string, state: FeedbackState) {
  try {
    window.localStorage.setItem(key, JSON.stringify(state));
  } catch {
    // Storage may be disabled. The confirmed server response is still valid.
  }
}
