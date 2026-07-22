import { mkdir } from "node:fs/promises";
import path from "node:path";

// Imagens enviadas pelo painel. Fica fora de src/ para não ser apagado no build.
// Em produção isto precisa apontar para um disco persistente (ex.: volume do
// Railway via UPLOADS_DIR), senão cada deploy zera as imagens.
export const UPLOADS_DIR = process.env.UPLOADS_DIR
  ? path.resolve(process.env.UPLOADS_DIR)
  : path.resolve(process.cwd(), "uploads");

export async function ensureUploadsDir() {
  await mkdir(UPLOADS_DIR, { recursive: true });
}

const EXTENSION_BY_MIME: Record<string, string> = {
  "image/png": ".png",
  "image/jpeg": ".jpg",
  "image/webp": ".webp",
  "image/gif": ".gif",
  "image/svg+xml": ".svg",
};

export function extensionForMime(mimetype: string): string | null {
  return EXTENSION_BY_MIME[mimetype] ?? null;
}

export const ACCEPTED_MIMES = Object.keys(EXTENSION_BY_MIME);
