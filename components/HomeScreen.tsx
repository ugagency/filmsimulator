"use client";

import { useState } from "react";
import UploadZone from "@/components/UploadZone";
import TintCard from "@/components/TintCard";
import { TINTS, type Tint } from "@/lib/tints";

type HomeScreenProps = {
  onGenerate: (file: File, tint: Tint) => void;
};

export default function HomeScreen({ onGenerate }: HomeScreenProps) {
  const [file, setFile] = useState<File | null>(null);
  const [selectedTintId, setSelectedTintId] = useState<string | null>(null);

  const selectedTint = TINTS.find((t) => t.id === selectedTintId) ?? null;
  const canGenerate = Boolean(file && selectedTint);

  function handleSubmit() {
    if (!file || !selectedTint) return;
    onGenerate(file, selectedTint);
  }

  return (
    <>
      <header className="sticky top-0 z-10 flex items-center gap-2 bg-gradient-to-r from-[#0c3350] to-[#003758] px-5 py-4">
        <img
          src="/confort-film-icon.png"
          alt=""
          className="h-8 w-8"
        />
        <span className="text-sm font-extrabold uppercase tracking-[0.2em] text-white">
          Confort Film
        </span>
      </header>

      <div className="flex flex-1 flex-col gap-6 px-5 py-6">
        <div>
          <h1 className="text-xl font-bold text-primary-900">
            Simule seu insulfilme
          </h1>
          <p className="mt-1 text-sm text-primary-500">
            Envie uma foto do vidro, escolha o insulfilme e veja o resultado
            antes de instalar.
          </p>
        </div>

        <UploadZone onFileSelected={setFile} />

        <div>
          <p className="mb-2 text-sm font-semibold text-primary-900">
            Escolha o insulfilme
          </p>
          <div className="flex flex-col gap-2">
            {TINTS.map((tint) => (
              <TintCard
                key={tint.id}
                tint={tint}
                selected={tint.id === selectedTintId}
                onSelect={() => setSelectedTintId(tint.id)}
              />
            ))}
          </div>
        </div>

        <button
          type="button"
          disabled={!canGenerate}
          onClick={handleSubmit}
          className="mt-auto flex items-center justify-center rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
        >
          Gerar simulação
        </button>
      </div>
    </>
  );
}
