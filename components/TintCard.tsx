"use client";

import type { Tint } from "@/lib/tints";

type TintCardProps = {
  tint: Tint;
  selected: boolean;
  onSelect: () => void;
};

export default function TintCard({ tint, selected, onSelect }: TintCardProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition-all ${
        selected
          ? "border-primary bg-primary-50 shadow-md shadow-primary-100"
          : "border-neutral-200 bg-white hover:border-primary-200"
      }`}
    >
      <span
        className={`h-11 w-11 shrink-0 rounded-full border border-black/10 bg-gradient-to-br ${tint.swatchClass}`}
      />
      <span className="flex-1">
        <span className="block text-sm font-semibold text-primary-900">
          {tint.name}
        </span>
        <span className="block text-xs text-primary-500">{tint.desc}</span>
      </span>
      <span className="shrink-0 rounded-full bg-primary-100 px-2 py-1 text-[11px] font-semibold text-primary-700">
        VLT {tint.vlt}%
      </span>
    </button>
  );
}
