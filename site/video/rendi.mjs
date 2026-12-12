// Esporta un video: node rendi.mjs 01-dato
// Solo alcuni fotogrammi di controllo (secondi): node rendi.mjs 01-dato --foto 5,30,60
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import puppeteer from 'puppeteer-core';

const qui = dirname(fileURLToPath(import.meta.url));
const [nome, ...resto] = process.argv.slice(2);
if (!nome) {
  console.error('Uso: node rendi.mjs <nome-scena> [--foto 5,30,60] [--fps 25]');
  process.exit(1);
}
const opzione = (chiave) => {
  const i = resto.indexOf(`--${chiave}`);
  return i === -1 ? undefined : resto[i + 1];
};
const fps = Number(opzione('fps') ?? 25);
const foto = opzione('foto')?.split(',').map(Number);

const pagina = join(qui, `${nome}.html`);
if (!existsSync(pagina)) {
  console.error(`Non trovo ${pagina}`);
  process.exit(1);
}

const CHROME = [
  process.env.CHROME,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
].find((percorso) => percorso && existsSync(percorso));
if (!CHROME) {
  console.error('Chrome non trovato: indica il percorso con la variabile CHROME.');
  process.exit(1);
}

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ['--allow-file-access-from-files', '--hide-scrollbars', '--force-color-profile=srgb'],
});
const scheda = await browser.newPage();
await scheda.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 1 });
await scheda.goto(`${pathToFileURL(pagina)}?esporta`);
await scheda.evaluate(() => document.fonts.ready);
const durata = await scheda.evaluate(() => window.durata);

const fotografa = async (ms, opzioni) => {
  await scheda.evaluate((t) => window.vai(t), ms);
  return scheda.screenshot({ type: 'png', optimizeForSpeed: true, ...opzioni });
};

if (foto) {
  const cartella = opzione('in') ?? join(qui, 'prove');
  mkdirSync(cartella, { recursive: true });
  for (const secondo of foto) {
    const file = join(cartella, `${nome}-${String(secondo).padStart(3, '0')}.png`);
    await fotografa(secondo * 1000, { path: file });
    console.log(file);
  }
} else {
  const uscita = join(qui, '..', 'public', 'video', `${nome}.mp4`);
  mkdirSync(dirname(uscita), { recursive: true });
  const ffmpeg = spawn(
    'ffmpeg',
    [
      '-y', '-loglevel', 'error',
      '-f', 'image2pipe', '-framerate', String(fps), '-i', '-',
      '-c:v', 'libx264', '-preset', 'slow', '-crf', '20', '-pix_fmt', 'yuv420p',
      '-movflags', '+faststart', '-an', uscita,
    ],
    { stdio: ['pipe', 'inherit', 'inherit'] },
  );
  const fotogrammi = Math.round((durata / 1000) * fps);
  for (let i = 0; i < fotogrammi; i++) {
    const immagine = await fotografa((i * 1000) / fps);
    if (!ffmpeg.stdin.write(immagine)) await new Promise((ok) => ffmpeg.stdin.once('drain', ok));
    if (i % (fps * 10) === 0) console.log(`${Math.round(i / fps)} s di ${Math.round(durata / 1000)}`);
  }
  ffmpeg.stdin.end();
  await new Promise((ok) => ffmpeg.on('close', ok));
  console.log(uscita);
}
await browser.close();
