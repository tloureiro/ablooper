import { spawnSync } from 'node:child_process';
import { globSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const cwd = fileURLToPath(new URL('../', import.meta.url));
const files = globSync(['*.js', '{src,scripts,tests}/**/*.js'], { cwd }).sort();

for (const file of files) {
  const result = spawnSync(process.execPath, ['--check', file], { cwd, stdio: 'inherit' });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exitCode = 1;
}
