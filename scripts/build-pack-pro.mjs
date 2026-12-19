import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { generateFacturxXml } from '../src/engine/facturxXml.ts';
import { validateInvoice } from '../src/engine/invoiceValidator.ts';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, '..');
const packDir = resolve(rootDir, 'pack-pro');
const releaseDir = resolve(rootDir, 'release');

if (!existsSync(packDir)) {
  console.log('[build-pack-pro] Dossier pack-pro/ absent (normal sur un clone public MIT). Rien à packager.');
  process.exit(0);
}

const rules = JSON.parse(readFileSync(resolve(rootDir, 'data/rules-fr.json'), 'utf8'));
const sampleInvoicePath = resolve(packDir, '01-factures-2026/exemple-facture-b2b.json');
const sampleInvoice = JSON.parse(readFileSync(sampleInvoicePath, 'utf8'));
const validation = validateInvoice(sampleInvoice);

if (!validation.compliant || validation.score !== 100) {
  throw new Error(
    `pack-pro/01-factures-2026/exemple-facture-b2b.json doit scorer 100/100 (actuel: ${validation.score}/100, erreurs: ${validation.errorCount}).`,
  );
}

const xml = generateFacturxXml(sampleInvoice);
writeFileSync(resolve(packDir, '01-factures-2026/exemple-facturx-minimum.xml'), xml, 'utf8');

mkdirSync(releaseDir, { recursive: true });
const zipName = `conformkit-fr-pack-pro-v${rules.version}.zip`;
const zipPath = resolve(releaseDir, zipName);
if (existsSync(zipPath)) {
  rmSync(zipPath, { force: true });
}

if (process.platform === 'win32') {
  const escapedSrc = resolve(packDir, '*').replace(/'/g, "''");
  const escapedDst = zipPath.replace(/'/g, "''");
  execFileSync(
    'powershell',
    ['-NoProfile', '-Command', `Compress-Archive -Path '${escapedSrc}' -DestinationPath '${escapedDst}' -Force`],
    { stdio: 'inherit' },
  );
} else {
  execFileSync('zip', ['-r', '-q', zipPath, '.'], { cwd: packDir, stdio: 'inherit' });
}

const zipBytes = readFileSync(zipPath);
const sha256 = createHash('sha256').update(zipBytes).digest('hex');
writeFileSync(`${zipPath}.sha256`, `${sha256}  ${zipName}\n`, 'utf8');

console.log(
  `[build-pack-pro] OK — ${zipPath} (${zipBytes.length} octets, exemple facture 100/100, SHA-256=${sha256})`,
);
