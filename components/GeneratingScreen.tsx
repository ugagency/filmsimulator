"use client";

import { useEffect, useState } from "react";
import type { Tint } from "@/lib/tints";

const LABELS = [
  "Analisando o ambiente...",
  "Aplicando o insulfilme...",
  "Finalizando simulação...",
];

const LABEL_INTERVAL_MS = 700;
const REQUEST_TIMEOUT_MS = 45_000;

type GeneratingScreenProps = {
  imageDataUrl: string;
  tint: Tint;
  onSuccess: (resultImage: string) => void;
  onError: (message: string) => void;
};

export default function GeneratingScreen({
  imageDataUrl,
  tint,
  onSuccess,
  onError,
}: GeneratingScreenProps) {
  const [labelIndex, setLabelIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setLabelIndex((i) => (i + 1) % LABELS.length);
    }, LABEL_INTERVAL_MS);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
    // In React Strict Mode (dev only), this effect mounts, cleans up, and
    // mounts again immediately. The cleanup below aborts the first fetch
    // before it ever reaches the server; `cancelled` lets that aborted
    // attempt's catch block stay silent instead of reporting a fake timeout,
    // since the second (real) effect run handles the actual result.
    let cancelled = false;

    async function run() {
      try {
        const res = await fetch("/api/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ imageBase64: imageDataUrl, tintId: tint.id }),
          signal: controller.signal,
        });

        const data = await res.json().catch(() => null);

        if (!res.ok || !data?.image) {
          throw new Error(data?.error ?? "Não foi possível gerar a simulação.");
        }

        if (!cancelled) onSuccess(data.image as string);
      } catch (err) {
        if (cancelled) return;

        if (err instanceof DOMException && err.name === "AbortError") {
          onError("A geração demorou demais. Tente novamente.");
        } else {
          onError(
            err instanceof Error
              ? err.message
              : "Não foi possível gerar a simulação."
          );
        }
      } finally {
        clearTimeout(timeoutId);
      }
    }

    run();

    return () => {
      cancelled = true;
      controller.abort();
      clearTimeout(timeoutId);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-5 px-8 py-16 text-center">
      <div className="flex h-16 w-16 animate-pulse items-center justify-center rounded-full bg-primary text-white">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-7 w-7"
        >
          <path d="M12 3v3" />
          <path d="M12 18v3" />
          <path d="M3 12h3" />
          <path d="M18 12h3" />
          <path d="M5.6 5.6l2.1 2.1" />
          <path d="M16.3 16.3l2.1 2.1" />
          <path d="M5.6 18.4l2.1-2.1" />
          <path d="M16.3 7.7l2.1-2.1" />
        </svg>
      </div>
      <p className="text-base font-semibold text-primary-900">
        {LABELS[labelIndex]}
      </p>
      <p className="text-sm text-primary-500">
        Isso pode levar alguns segundos.
      </p>
    </div>
  );
}
