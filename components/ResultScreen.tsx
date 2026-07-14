"use client";

import { useState } from "react";

const WHATSAPP_NUMBER = "5531997596519";

type ResultScreenProps = {
  originalUrl: string;
  resultUrl: string;
  tintName: string;
  onRestart: () => void;
};

export default function ResultScreen({
  originalUrl,
  resultUrl,
  tintName,
  onRestart,
}: ResultScreenProps) {
  const [view, setView] = useState<"depois" | "antes">("depois");

  const whatsappMessage = encodeURIComponent(
    `Olá! Simulei o insulfilme ${tintName} no meu vidro e quero saber mais.`
  );
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`;

  return (
    <div className="flex flex-1 flex-col gap-5 px-5 py-6">
      <div>
        <h1 className="text-xl font-bold text-primary-900">
          Simulação pronta
        </h1>
        <p className="mt-1 text-sm text-primary-500">
          {tintName} aplicado no seu ambiente.
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl">
        <img
          src={view === "depois" ? resultUrl : originalUrl}
          alt={view === "depois" ? `Foto com ${tintName}` : "Foto original"}
          className="aspect-square w-full object-cover"
        />
      </div>

      <div className="flex rounded-full bg-primary-50 p-1">
        <button
          type="button"
          onClick={() => setView("antes")}
          className={`flex-1 rounded-full py-2 text-sm font-semibold transition-colors ${
            view === "antes"
              ? "bg-primary text-white"
              : "text-primary-700"
          }`}
        >
          Antes
        </button>
        <button
          type="button"
          onClick={() => setView("depois")}
          className={`flex-1 rounded-full py-2 text-sm font-semibold transition-colors ${
            view === "depois"
              ? "bg-primary text-white"
              : "text-primary-700"
          }`}
        >
          Depois
        </button>
      </div>

      <div className="mt-auto flex flex-col gap-3">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-sm font-semibold text-white"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="h-4 w-4"
          >
            <path d="M12.04 2c-5.52 0-10 4.48-10 10 0 1.77.46 3.45 1.27 4.9L2 22l5.25-1.28A9.94 9.94 0 0 0 12.04 22c5.52 0 10-4.48 10-10s-4.48-10-10-10Zm5.86 14.27c-.25.7-1.24 1.28-2.03 1.44-.55.11-1.26.2-3.65-.78-2.9-1.2-4.79-4.14-4.94-4.33-.14-.19-1.18-1.57-1.18-3 0-1.43.75-2.13 1.02-2.42.27-.29.58-.36.77-.36.19 0 .39 0 .55.01.18.01.42-.07.65.5.25.6.85 2.08.92 2.23.07.15.12.32.02.51-.1.19-.15.31-.3.48-.15.17-.31.38-.44.51-.15.14-.3.3-.13.59.17.29.76 1.26 1.64 2.04 1.13 1.01 2.08 1.32 2.37 1.47.29.15.46.13.63-.05.17-.19.73-.85.93-1.14.19-.29.38-.24.64-.14.26.1 1.66.78 1.94.93.28.14.47.21.54.33.07.12.07.68-.18 1.38Z" />
          </svg>
          Falar no WhatsApp
        </a>
        <button
          type="button"
          onClick={onRestart}
          className="flex items-center justify-center rounded-xl border border-primary-200 px-4 py-3 text-sm font-semibold text-primary-700"
        >
          Fazer nova simulação
        </button>
      </div>
    </div>
  );
}
