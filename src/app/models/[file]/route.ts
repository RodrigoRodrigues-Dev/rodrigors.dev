import { readFile } from "node:fs/promises";
import { isAbsolute, join } from "node:path";

const files = new Set([
  "devil-sword-dante-web.glb",
  "yamato-polycrafted-web.glb",
  "SSS-v2.glb",
]);
export async function GET(
  request: Request,
  context: { params: Promise<{ file: string }> },
) {
  const { file } = await context.params;
  const dir = process.env.HERO_MODEL_DIR;
  const host = request.headers.get("host") ?? "";
  if (
    process.env.NEXT_PUBLIC_ENABLE_HERO_3D !== "true" ||
    process.env.VERCEL ||
    !dir ||
    !isAbsolute(dir) ||
    !files.has(file) ||
    !/^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/i.test(host)
  )
    return new Response(null, { status: 404 });
  try {
    const data = await readFile(/* turbopackIgnore: true */ join(dir, file));
    return new Response(new Uint8Array(data), {
      headers: {
        "Content-Type": "model/gltf-binary",
        "Cache-Control": "private, max-age=3600",
        "Cross-Origin-Resource-Policy": "same-origin",
        "X-Robots-Tag": "noindex",
      },
    });
  } catch {
    return new Response(null, { status: 404 });
  }
}
