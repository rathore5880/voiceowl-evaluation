import { TranscriptionForm } from "@/components/TranscriptionForm";
import { TranscriptionList } from "@/components/TranscriptionList";
import { APP_NAME } from "@/constants/app";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-950">
      <div className="mx-auto max-w-3xl px-4 py-8">
        <div className="rounded-2xl border border-slate-800 bg-gradient-to-b from-slate-900/80 to-slate-950/95 p-6 shadow-lg shadow-slate-900/40">
          <header className="space-y-1">
            <h1 className="text-xl font-semibold text-slate-50">{APP_NAME}</h1>
            <p className="text-xs text-slate-400">
              Paste an audio file URL, send it to the backend, and see the stored
              dummy transcription from MongoDB.
            </p>
          </header>

          <div className="mt-5 space-y-4">
            <TranscriptionForm />
            <TranscriptionList />
          </div>
        </div>
      </div>
    </main>
  );
}
