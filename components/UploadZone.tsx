"use client";

import { useRef, useState } from "react";

type UploadZoneProps = {
  onFileSelected: (file: File) => void;
};

export default function UploadZone({ onFileSelected }: UploadZoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  function handleFiles(files: FileList | null) {
    const file = files?.[0];
    if (!file || !file.type.startsWith("image/")) return;
    setPreviewUrl(URL.createObjectURL(file));
    onFileSelected(file);
  }

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setIsDragging(false);
        handleFiles(e.dataTransfer.files);
      }}
      className="relative overflow-hidden rounded-2xl"
    >
      {!previewUrl ? (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className={`flex w-full flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed p-10 text-center transition-colors ${
            isDragging
              ? "border-primary bg-primary-50"
              : "border-primary-200 bg-primary-50/40"
          }`}
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-6 w-6"
            >
              <path d="M3 8a2 2 0 0 1 2-2h1.5l1-1.5h9l1 1.5H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />
              <circle cx="12" cy="13" r="3.5" />
            </svg>
          </span>
          <span className="text-sm font-semibold text-primary-900">
            Enviar foto do vidro
          </span>
          <span className="text-xs text-primary-500">
            JPG ou PNG — toque ou arraste aqui
          </span>
        </button>
      ) : (
        <div className="relative">
          <img
            src={previewUrl}
            alt="Foto enviada"
            className="aspect-video w-full rounded-2xl object-cover"
          />
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="absolute right-2 top-2 rounded-lg bg-black/60 px-3 py-1.5 text-xs font-semibold text-white"
          >
            Trocar foto
          </button>
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
      />
    </div>
  );
}
