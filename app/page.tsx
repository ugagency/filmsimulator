"use client";

import { useState } from "react";
import HomeScreen from "@/components/HomeScreen";
import GeneratingScreen from "@/components/GeneratingScreen";
import ResultScreen from "@/components/ResultScreen";
import ErrorScreen from "@/components/ErrorScreen";
import type { Tint } from "@/lib/tints";

type Step = "home" | "generating" | "result" | "error";

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

export default function Home() {
  const [step, setStep] = useState<Step>("home");
  const [imageDataUrl, setImageDataUrl] = useState<string | null>(null);
  const [tint, setTint] = useState<Tint | null>(null);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleGenerate(file: File, selectedTint: Tint) {
    const dataUrl = await fileToDataUrl(file);
    setImageDataUrl(dataUrl);
    setTint(selectedTint);
    setStep("generating");
  }

  function handleSuccess(image: string) {
    setResultUrl(image);
    setStep("result");
  }

  function handleError(message: string) {
    setErrorMessage(message);
    setStep("error");
  }

  function handleRetry() {
    setStep(imageDataUrl && tint ? "generating" : "home");
  }

  function handleRestart() {
    setImageDataUrl(null);
    setTint(null);
    setResultUrl(null);
    setErrorMessage(null);
    setStep("home");
  }

  if (step === "generating" && imageDataUrl && tint) {
    return (
      <GeneratingScreen
        imageDataUrl={imageDataUrl}
        tint={tint}
        onSuccess={handleSuccess}
        onError={handleError}
      />
    );
  }

  if (step === "result" && imageDataUrl && resultUrl && tint) {
    return (
      <ResultScreen
        originalUrl={imageDataUrl}
        resultUrl={resultUrl}
        tintName={tint.name}
        onRestart={handleRestart}
      />
    );
  }

  if (step === "error") {
    return <ErrorScreen message={errorMessage} onRetry={handleRetry} />;
  }

  return <HomeScreen onGenerate={handleGenerate} />;
}
