import { cp, mkdir, readFile, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve, dirname } from 'node:path';
import { spawnSync } from 'node:child_process';

const frontend = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const config = JSON.parse(await readFile(resolve(frontend, 'src/assets/data/subject-toolbox.json'), 'utf8'));
if (config.url.startsWith('https://') || config.url.startsWith('http://')) {
  console.log('Using the independently hosted subject toolbox.');
  process.exit(0);
}
if (config.url !== 'subjects/calculus/') throw new Error('Set a hosted URL or use subjects/calculus/ for the local bundle.');

const subject = resolve(frontend, '../calculus-toolbox');
try {
  await access(resolve(subject, 'node_modules/@angular/cli/bin/ng.js'));
} catch {
  throw new Error('Run npm ci in calculus-toolbox, or set the hosted subject URL in subject-toolbox.json.');
}
const validation = spawnSync(process.execPath, ['scripts/validate-subject.mjs'], { cwd: subject, stdio: 'inherit' });
if (validation.error) throw validation.error;
if (validation.status !== 0) process.exit(validation.status ?? 1);
const result = spawnSync(process.execPath, ['node_modules/@angular/cli/bin/ng.js', 'build', '--base-href', './'], {
  cwd: subject,
  stdio: 'inherit'
});
if (result.error) throw result.error;
if (result.status !== 0) process.exit(result.status ?? 1);
await mkdir(resolve(frontend, 'public/subjects/calculus'), { recursive: true });
await cp(resolve(subject, 'dist/calculus-toolbox/browser'), resolve(frontend, 'public/subjects/calculus'), { recursive: true });
