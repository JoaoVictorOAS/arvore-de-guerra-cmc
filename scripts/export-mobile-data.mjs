import { mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, '..');
const tmpBundle = resolve(rootDir, 'scripts', '.tmp-mobile-export.mjs');

const entryPath = resolve(rootDir, 'scripts', '.export-entry.ts');
writeFileSync(
  entryPath,
  [
    "export { SKILL_TREE } from '../src/data/editalTree';",
    "export { LOCAL_QUESTION_BANK } from '../src/data/questions/index';",
  ].join('\n') + '\n'
);
try {
  execFileSync(
    resolve(rootDir, 'node_modules', '.bin', 'esbuild'),
    [
      entryPath,
      '--bundle',
      '--platform=node',
      '--format=esm',
      `--outfile=${tmpBundle}`,
    ],
    { stdio: 'inherit' }
  );
} finally {
  rmSync(entryPath, { force: true });
}

try {
  const mod = await import(pathToFileURL(tmpBundle).href);
  const treeJson = JSON.stringify(mod.SKILL_TREE, null, 2);
  const questionsJson = JSON.stringify(mod.LOCAL_QUESTION_BANK, null, 2);

  const outDirs = [
    resolve(rootDir, 'mobile_flutter', 'assets', 'data'),
    resolve(rootDir, 'mobile_swift', 'ArvoreDeGuerra', 'Resources'),
  ];

  for (const dir of outDirs) {
    mkdirSync(dir, { recursive: true });
    writeFileSync(resolve(dir, 'edital_tree.json'), treeJson + '\n', 'utf8');
    writeFileSync(resolve(dir, 'offline_questions.json'), questionsJson + '\n', 'utf8');
    console.log(`Exported JSON data to ${dir}`);
  }
} finally {
  rmSync(tmpBundle, { force: true });
}
