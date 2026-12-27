import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);

let dryRun = false;
let provenance = false;
let tag = 'beta';

for (let i = 0; i < args.length; i++) {
  const arg = args[i];
  if (arg === '--dry-run') {
    dryRun = true;
  } else if (arg === '--provenance') {
    provenance = true;
  } else if (arg === '--tag') {
    const next = args[i + 1];
    if (!next || next.startsWith('-')) {
      console.error('Missing value for --tag');
      process.exit(1);
    }
    tag = next;
    i++;
  } else if (arg.startsWith('--tag=')) {
    tag = arg.slice('--tag='.length);
    if (!tag) {
      console.error('Missing value for --tag=');
      process.exit(1);
    }
  } else {
    console.error(`Unknown argument: ${arg}`);
    process.exit(1);
  }
}

// Must start with a letter so it can never be parsed as a CLI option or semver range
if (!/^[a-z][a-z0-9._-]*$/i.test(tag)) {
  console.error(`Invalid npm dist-tag: ${tag}`);
  process.exit(1);
}

// Strict dependency publish order; Angular APF MUST publish from packages/angular/dist
const PUBLISH_TARGETS = [
  'packages/tokens',
  'packages/core',
  'packages/elements',
  'packages/charts',
  'packages/angular/dist',
  'packages/react',
  'packages/vue',
];

const manifests = PUBLISH_TARGETS.map((rel) => {
  const dir = path.join(rootDir, rel);
  const pkgPath = path.join(dir, 'package.json');
  if (!fs.existsSync(pkgPath)) {
    throw new Error(`Missing built package.json at ${rel}. Run "npm run build:all" first.`);
  }
  const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
  const entryFields = ['main', 'module', 'types', 'typings', 'style'];
  for (const field of entryFields) {
    const targetFile = pkg[field];
    if (typeof targetFile === 'string') {
      const resolved = path.join(dir, targetFile);
      if (!fs.existsSync(resolved)) {
        throw new Error(
          `Missing built entrypoint "${targetFile}" (${field}) for ${pkg.name} in ${rel}. Run "npm run build:all" first.`
        );
      }
    }
  }
  return { rel, dir, name: pkg.name, version: pkg.version, dependencies: pkg.dependencies ?? {} };
});

// Verify packages/angular/dist matches packages/angular/package.json (guards against stale APF dist)
const angularSrcPkg = JSON.parse(
  fs.readFileSync(path.join(rootDir, 'packages/angular/package.json'), 'utf8')
);
const angularDistManifest = manifests.find((m) => m.rel === 'packages/angular/dist');
if (!angularDistManifest || angularDistManifest.version !== angularSrcPkg.version) {
  throw new Error(
    `Stale Angular dist: source is ${angularSrcPkg.version}, dist is ${angularDistManifest?.version ?? 'missing'}. Run "npm run build:all" first.`
  );
}

const expectedVersion = manifests[0].version;
if (expectedVersion.includes('-') && tag.toLowerCase() === 'latest') {
  throw new Error(
    `Refusing to publish prerelease version ${expectedVersion} to --tag latest. Use --tag beta (or bump to a stable version).`
  );
}

for (const m of manifests) {
  if (m.version !== expectedVersion) {
    throw new Error(`Version mismatch: ${m.name} is ${m.version}, expected lockstep ${expectedVersion}`);
  }
  for (const [dep, ver] of Object.entries(m.dependencies)) {
    if (dep.startsWith('@mimas-ui/') && ver !== expectedVersion) {
      throw new Error(`Internal dependency mismatch in ${m.name}: ${dep}@${ver} !== ${expectedVersion}`);
    }
  }
}

console.log(
  `\nMimas UI Release ${dryRun ? '(DRY RUN)' : '(LIVE)'} · version=${expectedVersion} · tag=${tag}${provenance ? ' · provenance' : ''} · packages=${manifests.length}\n`
);

const npmExecPath = process.env.npm_execpath;
for (const m of manifests) {
  const publishArgs = ['publish', '--access', 'public', '--tag', tag];
  if (provenance) publishArgs.push('--provenance');
  if (dryRun) publishArgs.push('--dry-run');
  console.log(`==> ${m.name}@${m.version} (${m.rel})`);
  if (npmExecPath && fs.existsSync(npmExecPath)) {
    execFileSync(process.execPath, [npmExecPath, ...publishArgs], { cwd: m.dir, stdio: 'inherit' });
  } else {
    execFileSync(process.platform === 'win32' ? 'npm.cmd' : 'npm', publishArgs, {
      cwd: m.dir,
      stdio: 'inherit',
      shell: process.platform === 'win32',
    });
  }
}

console.log(`\nDone: ${manifests.length} packages ${dryRun ? 'dry-run verified' : 'published'} with --tag ${tag}.`);
