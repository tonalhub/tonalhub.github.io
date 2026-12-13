// Builds library/index.json from the TonalScript open library.
// Usage: node library/build.mjs <path to tonalhub/tonalscript checkout>
// Every .md file under <checkout>/library/<folder>/ becomes one entry.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const checkout = process.argv[2];
if (!checkout) { console.error('Usage: node library/build.mjs <tonalscript checkout>'); process.exit(2); }
const root = join(checkout, 'library');
const folders = ['songs', 'harmony', 'progressions', 'keyboard', 'guitar', 'drums', 'academy'];

const entries = [];
for (const folder of folders) {
  let files;
  try { files = readdirSync(join(root, folder)).filter(f => f.endsWith('.md')).sort(); } catch { continue; }
  for (const file of files) {
    const text = readFileSync(join(root, folder, file), 'utf8').replace(/\r\n/g, '\n').trimEnd() + '\n';
    const lines = text.split('\n');
    const title = (lines.find(l => /^# /.test(l)) ?? file).replace(/^# /, '').trim();
    const byline = (lines.find(l => /^### /.test(l)) ?? '').replace(/^### /, '').trim();
    const meta = (lines.find(l => /^Level \d/.test(l)) ?? '').trim();
    const level = Number(meta.match(/^Level (\d+)/)?.[1] ?? 0);
    const instrument = meta.split('·')[1]?.trim() ?? '';
    const unit = meta.match(/Unit ([A-Z]\d+)/)?.[1] ?? '';
    // The first prose paragraph after the level line.
    const start = lines.indexOf(meta) + 1;
    let about = '';
    for (let i = start; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) { if (about) break; continue; }
      if (/^[<#]/.test(line) || /^(Source|Chords|Pad line):/.test(line)) break;
      about += (about ? ' ' : '') + line;
    }
    entries.push({ id: `${folder}/${file.replace(/\.md$/, '')}`, folder, title, byline, level, instrument, unit, about, text });
  }
}

let commit = '';
try { commit = execFileSync('git', ['-C', checkout, 'rev-parse', '--short', 'HEAD'], { encoding: 'utf8' }).trim(); } catch {}
const out = join(dirname(fileURLToPath(import.meta.url)), 'index.json');
writeFileSync(out, JSON.stringify({ source: 'https://github.com/tonalhub/tonalscript/tree/main/library', commit, count: entries.length, entries }) + '\n');
console.log(`${entries.length} entries from ${commit || 'unknown commit'} → ${out}`);
