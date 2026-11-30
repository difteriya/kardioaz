import "server-only";
import { execFile } from "node:child_process";
// Absolute path to clamscan. Stream input; the application creates no medical temp file.
// Non-zero exit, timeout, scanner errors and pipe failures all fail closed.
export async function scanEcg(bytes: Buffer) {
  const scanner = process.env.ECG_SCANNER_PATH;
  // No scanner installed: allowed only when the owner opted in (ECG_ALLOW_UNSCANNED=true); the structural checks still run.
  if (!scanner && process.env.ECG_ALLOW_UNSCANNED === "true") return;
  if (!scanner) throw new Error("Fayl yoxlama xidməti hazır deyil. Sonra yenidən sınayın.");
  try {
    await new Promise<void>((resolve,reject) => {
      const child = execFile(scanner,["--no-summary","--infected","-"],{timeout:30000,maxBuffer:4096,windowsHide:true},error => error ? reject(error) : resolve());
      if (!child.stdin) { child.kill(); reject(new Error("Scanner input unavailable")); return; }
      child.stdin.on("error",reject);
      child.stdin.end(bytes);
    });
  } catch { throw new Error("Fayl təhlükəsizlik yoxlamasından keçmədi və ya yoxlama xidməti əlçatan deyil."); }
}
