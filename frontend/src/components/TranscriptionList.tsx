"use client";

import { useQuery } from "@tanstack/react-query";
import { listTranscriptions } from "@/lib/api";

export const TranscriptionList = () => {
  const { data, isLoading, isError, refetch, isRefetching } = useQuery({
    queryKey: ["transcriptions"],
    queryFn: listTranscriptions
  });

  return (
    <section className="mt-6 space-y-2">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-slate-100">
          Stored transcriptions
        </h2>
        <button
          type="button"
          onClick={() => refetch()}
          className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs text-slate-100 hover:bg-slate-800"
        >
          {isRefetching ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      {isLoading && (
        <p className="text-xs text-slate-400">Loading transcriptions...</p>
      )}

      {isError && (
        <p className="text-xs text-red-400">
          Could not load transcriptions. Please try again.
        </p>
      )}

      <div className="max-h-72 space-y-2 overflow-y-auto">
        {data && data.length === 0 && !isLoading && (
          <p className="text-xs text-slate-500">
            No transcriptions yet. Create one above.
          </p>
        )}

        {data?.map((item) => (
          <article
            key={item.id}
            className="rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-xs text-slate-100"
          >
            <div>
              <span className="text-slate-400">ID:</span> {item.id}
            </div>
            <div className="mt-1 break-all">
              <span className="text-slate-400">URL:</span> {item.audioUrl}
            </div>
            <div className="mt-1">
              <span className="text-slate-400">Text:</span>{" "}
              {item.transcription}
            </div>
            <div className="mt-1 text-[0.68rem] text-slate-500">
              {new Date(item.createdAt).toLocaleString()}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
