"use client";

import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createTranscription } from "@/lib/api";
import { SAMPLE_AUDIO_URL } from "@/constants/app";

export const TranscriptionForm = () => {
  const [audioUrl, setAudioUrl] = useState(SAMPLE_AUDIO_URL);
  const [message, setMessage] = useState<string | null>(null);

  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: createTranscription,
    onSuccess: (data) => {
      setMessage(`Created transcription with id ${data.id}`);
      queryClient.invalidateQueries({ queryKey: ["transcriptions"] });
    },
    onError: (err: any) => {
      setMessage(err?.message || "Failed to create transcription");
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    const value = audioUrl.trim();
    if (!value) {
      setMessage("Please enter an audio URL");
      return;
    }

    mutate(value);
  };

  return (
    <section className="space-y-3">
      <form onSubmit={handleSubmit} className="space-y-2">
        <label className="block text-sm text-slate-100">
          Audio URL
          <input
            type="url"
            value={audioUrl}
            onChange={(e) => setAudioUrl(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="https://example.com/sample.mp3"
          />
        </label>

        <button
          type="submit"
          disabled={isPending}
          className="inline-flex items-center rounded-full bg-blue-600 px-4 py-2 text-sm font-medium text-slate-50 shadow hover:bg-blue-500 disabled:opacity-60"
        >
          {isPending ? "Creating..." : "Create transcription"}
        </button>
      </form>

      {message && <p className="text-xs text-slate-200">{message}</p>}
    </section>
  );
};
