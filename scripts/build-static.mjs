// Builds the site as plain static files in ./out (for GitHub Pages or any web host).
// The /api routes need a server, so they are set aside during this build and put back after.
import { execSync } from "node:child_process";
import { existsSync, renameSync, writeFileSync, mkdtempSync, rmSync } from "node:fs";
import { join } from "node:path";

const api = "app/api";
// Park inside the repo: renaming to the OS temp dir fails on cross-device filesystems.
const parkDir = mkdtempSync(join(process.cwd(), ".jas-static-"));
const parked = join(parkDir, "api");
const moved = existsSync(api);
if (moved) renameSync(api, parked);
try {
  execSync("npx next build", { stdio: "inherit", env: { ...process.env, STATIC_EXPORT: "1" } });
  writeFileSync("out/.nojekyll", "");
  console.log("\n✓ Static site written to ./out — upload that folder to any web host.");
} finally {
  if (moved) renameSync(parked, api);
  rmSync(parkDir, { recursive: true, force: true });
}
