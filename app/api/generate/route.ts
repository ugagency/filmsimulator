import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";
import { TINTS } from "@/lib/tints";

export const runtime = "nodejs";

const MODEL_NAME = process.env.GEMINI_IMAGE_MODEL ?? "gemini-3.1-flash-image";
const REQUEST_TIMEOUT_MS = 45_000;

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      const err = new Error("timeout");
      err.name = "AbortError";
      reject(err);
    }, ms);
    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (err) => {
        clearTimeout(timer);
        reject(err);
      }
    );
  });
}

export async function POST(req: NextRequest) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY não configurada no servidor." },
        { status: 500 }
      );
    }

    const body = await req.json().catch(() => null);
    const imageBase64 = body?.imageBase64;
    const tintId = body?.tintId;

    if (typeof imageBase64 !== "string" || !imageBase64) {
      return NextResponse.json(
        { error: "Nenhuma imagem enviada." },
        { status: 400 }
      );
    }

    if (typeof tintId !== "string") {
      return NextResponse.json(
        { error: "Insulfilme não informado." },
        { status: 400 }
      );
    }

    const tint = TINTS.find((t) => t.id === tintId);
    if (!tint) {
      return NextResponse.json(
        { error: "Insulfilme inválido." },
        { status: 400 }
      );
    }

    const match = imageBase64.match(/^data:(.+);base64,(.+)$/);
    const mimeType = match?.[1] ?? "image/jpeg";
    const data = match?.[2] ?? imageBase64;

    const ai = new GoogleGenAI({ apiKey });

    const interaction = await withTimeout(
      ai.interactions.create(
        {
          model: MODEL_NAME,
          input: [
            { type: "text", text: tint.prompt },
            { type: "image", mime_type: mimeType, data },
          ],
          response_format: { type: "image", mime_type: "image/jpeg" },
        },
        {
          timeout: REQUEST_TIMEOUT_MS,
          // Next.js patches the global fetch used by the SDK and would
          // otherwise cache/dedupe identical requests (same image + tint),
          // silently returning a stale image instead of generating a fresh one.
          fetchOptions: { cache: "no-store" },
        }
      ),
      REQUEST_TIMEOUT_MS
    );

    const generatedImage = interaction.output_image;

    if (!generatedImage?.data) {
      return NextResponse.json(
        { error: "O modelo não retornou uma imagem. Tente novamente." },
        { status: 502 }
      );
    }

    const resultMimeType = generatedImage.mime_type || "image/jpeg";
    const resultBase64 = generatedImage.data;

    return NextResponse.json({
      image: `data:${resultMimeType};base64,${resultBase64}`,
    });
  } catch (err) {
    console.error("Erro ao gerar simulação:", err);
    const message =
      err instanceof Error && err.name === "AbortError"
        ? "A geração demorou demais. Tente novamente."
        : "Erro ao gerar a simulação. Tente novamente.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
