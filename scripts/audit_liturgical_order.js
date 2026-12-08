const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SONGS_JSON = path.join(ROOT, 'santa-cifra', 'data', 'songs.json');
const CATALOG_DIR = path.join(ROOT, 'santa-cifra', 'js', 'catalog');
const PROTECTED_ID = 'pe-fabio-de-melo-incendeia-minha-alma';

const CANONICAL_MOMENTS = [
  'Entrada',
  'Ato Penitencial',
  'Glória',
  'Salmo',
  'Aclamação ao Evangelho',
  'Ofertório',
  'Santo',
  'Cordeiro de Deus',
  'Comunhão',
  'Ação de Graças',
  'Final'
];

const DEMOTE_NON_SANCTUS = new Set([
  'anjos-de-resgate-musicas-santo-espirito-vem-sobre-nos',
  'comunidade-catolica-palavra-viva-santo-tabernaculo',
  'dalvimar-gallo-santo-espirito-defensor',
  'frei-gilson-santo-dos-santos'
]);

const DEMOTE_CATEQUESE = new Set([
  'catequese-caminho-para-o-discipulado',
  'catequese-deixa-a-luz-do-ceu-entrar',
  'catequese-aperte-a-minha-mao',
  'catequese-por-dentro-fora-alto-e-baixo',
  'catequese-crianca-feliz-jesus-ama',
  'pao-da-vida-na-comunhao-jesus-se-da',
  'catequese-vocacao-de-catequista',
  'catequese-meu-barco-e-pequeno'
]);

const DEMOTE_ANIMATION_OR_DEVOTIONAL = new Set([
  'erguei-as-maos-pe-marcelo-rossi',
  'o-vira-de-jesus-pe-marcelo-rossi',
  'sao-miguel-arcanjo-defendei-nos-no-combate-arkanjos',
  'pai-nosso-pe-marcelo-rossi'
]);

function normalizeMoment(raw) {
  const m = String(raw || '').trim();
  if (/^Entrada\b/i.test(m) || /Natal\s*\/\s*Entrada/i.test(m)) return 'Entrada';
  if (/^Ato Penitencial\b/i.test(m)) return 'Ato Penitencial';
  if (/^Gl[oó]ria\b/i.test(m)) return 'Glória';
  if (/^Salmo\b/i.test(m)) return 'Salmo';
  if (/^Aclama[cç][aã]o\b/i.test(m)) return 'Aclamação ao Evangelho';
  if (/^(Ofert[oó]rio|Oferendas)\b/i.test(m)) return 'Ofertório';
  if (/^Santo\b/i.test(m)) return 'Santo';
  if (/^Cordeiro\b/i.test(m)) return 'Cordeiro de Deus';
  if (/Comunh[aã]o/i.test(m)) return 'Comunhão';
  if (/^(Final|Louvor\s*\/\s*Final)/i.test(m)) return 'Final';
  return 'Ação de Graças';
}

const songs = JSON.parse(fs.readFileSync(SONGS_JSON, 'utf8'));
const hasCantai = songs.some(s => s.id === 'frei-telles-ramon-o-de-m-cantai-ao-senhor-aleluia');

let removedTypo = 0;
let fixedRep = 0;
let fixedMom = 0;
const normalized = [];

for (const song of songs) {
  if (hasCantai && song.id === 'frei-telles-ramon-o-de-m-cantao-ao-senhor-aleluia') {
    removedTypo++;
    continue;
  }

  if (song.id === PROTECTED_ID) {
    normalized.push(song);
    continue;
  }

  const oldRep = song.repertoireType || 'liturgica';
  const oldMom = song.liturgicalMoment || '';

  // 1. Canonical repertoireType
  if (song.repertoireType === 'liturgical') {
    song.repertoireType = 'liturgica';
  } else if (song.repertoireType === 'adoracao' || song.repertoireType === 'devocional') {
    song.repertoireType = 'popular';
    const curAnalysis = typeof song.liturgicalAnalysis === 'string' ? song.liturgicalAnalysis : '';
    if (!curAnalysis || /para a missa|aprovada para a santa missa/i.test(curAnalysis)) {
      song.liturgicalAnalysis = 'Fora da Missa: canto devocional/adoração indicado para grupos de oração, vigílias e encontros (IGMR / CNBB Estudos 79).';
    }
  } else if (song.repertoireType !== 'liturgica' && song.repertoireType !== 'popular') {
    song.repertoireType = 'popular';
  }

  // Demote remaining IGMR violations
  if (DEMOTE_NON_SANCTUS.has(song.id)) {
    song.repertoireType = 'popular';
    song.liturgicalAnalysis = 'Fora da Missa: canto de invocação/louvor, não reproduz o texto oficial do Sanctus (IGMR 79).';
  }
  if (DEMOTE_CATEQUESE.has(song.id)) {
    song.repertoireType = 'popular';
    song.liturgicalAnalysis = 'Fora da Missa: canto catequético/infantil indicado para encontros e catequese (CNBB Estudos 79).';
  }
  if (DEMOTE_ANIMATION_OR_DEVOTIONAL.has(song.id)) {
    song.repertoireType = 'popular';
    song.liturgicalMoment = 'Ação de Graças';
    song.liturgicalAnalysis = 'Fora da Missa: canto de animação, oração devocional ou combate espiritual, impróprio como rito da Missa (IGMR / CNBB Estudos 79).';
  }

  // 2. Fix specific wrong liturgical moments
  if (song.id === 'bendito-o-que-vem-em-nome-do-senhor-pe-lucas') {
    song.liturgicalMoment = 'Santo';
  } else if (song.id === 'vem-espirito-santo-pentecostes') {
    song.liturgicalMoment = 'Aclamação ao Evangelho';
  }

  // 3. Canonical liturgicalMoment
  song.liturgicalMoment = normalizeMoment(song.liturgicalMoment);

  if (song.repertoireType !== oldRep) fixedRep++;
  if (song.liturgicalMoment !== oldMom) fixedMom++;

  normalized.push(song);
}

// Verify all canonical constraints
const badRep = normalized.filter(s => s.repertoireType !== 'liturgica' && s.repertoireType !== 'popular');
const badMom = normalized.filter(s => !CANONICAL_MOMENTS.includes(s.liturgicalMoment));
if (badRep.length || badMom.length) {
  console.error('Verification failed!', { badRep: badRep.length, badMom: badMom.length });
  process.exit(1);
}

fs.writeFileSync(SONGS_JSON, JSON.stringify(normalized, null, 2) + '\n', 'utf8');

const byId = new Map(normalized.map(s => [s.id, s]));
let jsUpdated = 0;
for (const file of fs.readdirSync(CATALOG_DIR).filter(f => f.endsWith('.js'))) {
  const fullPath = path.join(CATALOG_DIR, file);
  const raw = fs.readFileSync(fullPath, 'utf8');
  const m = raw.match(/^([\s\S]*?window\.\w+\s*=\s*)(\[[\s\S]*\])(\s*;?\s*)$/);
  if (!m) continue;
  const arr = JSON.parse(m[2])
    .filter(item => byId.has(item.id))
    .map(item => {
      const updated = byId.get(item.id);
      if (updated.id === PROTECTED_ID) return item;
      jsUpdated++;
      return updated;
    });
  fs.writeFileSync(fullPath, m[1] + JSON.stringify(arr, null, 2) + m[3], 'utf8');
}

const litTotal = normalized.filter(s => s.repertoireType === 'liturgica').length;
const popTotal = normalized.filter(s => s.repertoireType === 'popular').length;
console.log(`Removed typo duplicates: ${removedTypo}`);
console.log(`Fixed repertoireType: ${fixedRep} | Fixed liturgicalMoment: ${fixedMom} | JS entries synced: ${jsUpdated}`);
console.log(`Final totals -> Total: ${normalized.length} | Para a Missa (liturgica): ${litTotal} | Fora da Missa (popular): ${popTotal}`);
