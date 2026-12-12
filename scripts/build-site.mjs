import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

process.env.ASTRO_TELEMETRY_DISABLED = '1';

const distDir = path.join(process.cwd(), 'dist');
if (fs.existsSync(distDir)) {
  fs.rmSync(distDir, { recursive: true, force: true });
}

execSync('node scripts/generate-affiliates.mjs', { stdio: 'inherit', env: process.env });
execSync('npx astro build', { stdio: 'inherit', env: process.env });
execSync('node scripts/make-dist-portable.mjs', { stdio: 'inherit', env: process.env });
execSync('node scripts/sync-root-preview.mjs', { stdio: 'inherit', env: process.env });
