const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const songs = JSON.parse(fs.readFileSync(path.join(ROOT, 'santa-cifra/data/songs.json'), 'utf8'));
const byId = new Map(songs.map(s => [s.id, s]));

const incendeia = byId.get('pe-fabio-de-melo-incendeia-minha-alma');
if (!incendeia || incendeia.repertoireType !== 'popular') {
  console.error('Incendeia Minha Alma check failed!');
  process.exit(1);
}

const sandbox = {
  document: {},
  SantaCifra: {
    state: { songs },
    ICONS: { sparkle: '', star: '', cross: '', book: '', note: '', door: '', voice: '', chalice: '', host: '', send: '' },
    esc: s => String(s || '')
  }
};
sandbox.window = sandbox;

vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'santa-cifra/js/modules/liturgical-lectionary.js'), 'utf8'), sandbox);
vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'santa-cifra/js/modules/liturgical-calendar.js'), 'utf8'), sandbox);

const start = new Date(2026, 0, 1);
const end = new Date(2030, 11, 31);

let totalDays = 0;
let brokenIds = 0;
let brokenAltIds = 0;
let popularUsed = 0;
let lentAleluia = 0;
let badGloria = 0;
let exclusiveLeaks = 0;
let missingReadings = 0;
let sameMassDups = 0;
let marianLeaks = 0;
let psalmMismatchesWithAvailable = 0;
const ordinarySets = new Set();
const songFreq = new Map();

const EXCLUSIVE_LEAK_RE = /(natal|adeste-fideles|noite-feliz|hosana-ao-filho|filhos-dos-hebreus|lava-pes|quinta-feira-santa|sexta-feira-santa|improperios|crux-fidelis|finados|descanso-eterno|todos-os-santos|corpus-christi|lauda-sion|louva-siao)/i;

const MARIAN_TEXT_IDS = new Set([
  'cantico-de-maria-magnificat-pe-zezinho',
  'reginaldo-veloso-aleluia-eis-a-serva-do-senhor',
  'frei-fabreti-aleluia-disse-a-mae-de-jesus-aos-serventes',
  'jose-acacio-santana-senhora-mae-da-vida-comunhao',
  'anjos-de-resgate-musicas-maria-da-eucaristia',
  'ir-miria-kolling-glorifica-minha-alma-magnificat',
  'a-escolhida-uma-entre-todas',
  'dai-nos-a-bencao-o-mae-querida',
  'dai-nos-a-bencao-o-mae-querida-aparecida',
  'mae-do-ceu-morena-pe-zezinho',
  'maria-da-minha-infancia-pe-marcelo-rossi',
  'quem-e-esta-que-avanca-como-a-aurora-pe-marcelo',
  'com-minha-mae-estarei-tradicional',
  'santa-mae-maria-nessa-travessia',
  'imaculada-maria-de-deus',
  'salve-rainha-mae-de-misericordia',
  'sub-tuum-praesidium-a-vossa-protecao-recorremos',
  'mae-da-divina-graca-doce-mae-de-deus',
  'passa-na-frente-maria-pe-rodrigo-natal',
  'doce-coracao-de-maria-irma-ines-de-jesus',
  'ser-como-maria-missao-maria-de-nazare',
  'maria-do-sim-pe-evaldo-cesar',
  'regina-caeli-rainha-do-ceu-alegrai-vos-pascoa'
]);

const GENERAL_PSALMS = new Set(['18', '22', '23', '24', '31', '32', '33', '39', '50', '61', '62', '77', '103', '118', '121', '127', '145', 'is12']);

function normStem(song) {
  return String((song && (song.title || song.id)) || '')
    .toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/\([^)]*\)/g, ' ')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/^(o|a|os|as|e)\s+/g, '')
    .trim().split(/\s+/).slice(0, 3).join('-');
}

function getSongPsalmNum(song) {
  const id = song.id || '';
  const raw = (id + ' ' + (song.title || '')).toLowerCase();
  const cLow = (song.cifra || '').toLowerCase();
  if (/magnificat|cantico-de-maria|glorifica-minha-alma/.test(raw)) return 'magnificat';
  if (/isaias-12|manancial-da-salvacao/.test(raw)) return 'is12';
  if (/salmo-responsorial-2322/.test(id)) return '22';
  if (/salmo-responsorial-23-24/.test(id)) return '23';
  if (/salmo-responsorial-6263/.test(id)) return '62';
  const m = raw.match(/salmo[-_\s]*(?:responsorial[-_\s]*)?(\d+)/i);
  if (!m) return null;
  const n = m[1];
  if (n === '22' || n === '23') return (raw.includes('pastor') || raw.includes('2322') || raw.includes('22') || /prados e campinas/.test(cLow)) ? '22' : '23';
  if (n === '62' || n === '63') return '62';
  if (n === '95' || n === '97') return /natal|salvador/.test(raw) ? '95' : n;
  return n;
}

const SPOT_DATES = new Set([
  '2026-10-04', '2026-11-22', '2026-12-25', '2027-02-22', '2027-03-21', '2027-03-25', '2027-03-26', '2027-03-28',
  '2028-02-02', '2028-06-04', '2028-10-12', '2029-05-31', '2029-09-14', '2029-11-01', '2029-11-02',
  '2030-11-24', '2030-12-08',
  '2027-07-05', '2027-07-06', '2027-07-07', '2027-07-08', '2027-07-09',
  '2027-07-10', '2027-07-11', '2027-07-12', '2027-07-13', '2027-07-14'
]);

const spotReports = [];

for (let d = new Date(start); d <= end; d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1)) {
  totalDays++;
  const info = sandbox.SantaCifra.getLiturgicalDayInfo(d);
  const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

  if (!info.readings || !info.readings.firstReading || !info.readings.psalm || !info.readings.gospel) {
    missingReadings++;
    console.error('MISSING READINGS:', iso, info.celebration);
  }

  const isLent = info.season === 'Quaresma' || info.season === 'Semana Santa';
  const isAdv = info.season === 'Advento';
  const isOrdinaryGreenWeekday = info.season === 'Tempo Comum' && info.color === 'verde' && d.getDay() !== 0;

  if (isOrdinaryGreenWeekday) {
    ordinarySets.add(info.suggestions.map(x => x.songId).join(','));
  }

  const seenDayIds = new Set();
  const seenDayStems = new Set();
  const isMarianDay = (info.readings && info.readings.themes && info.readings.themes.includes('maria'))
    || /maria|nossa senhora|virgem|visita[cç][aã]o|ros[aá]rio|f[aá]tima|carmo|lourdes|auxiliadora|dores|rainha|concei[cç][aã]o|aparecida|guadalupe|sagrada fam[ií]lia/i.test(info.celebration || '');
  const isEasterReginaDay = info.season === 'Páscoa' && (d.getDay() === 0 || info.isSolenidade);

  for (const s of info.suggestions) {
    const song = byId.get(s.songId);
    songFreq.set(s.songId, (songFreq.get(s.songId) || 0) + 1);

    const stem = normStem(song || s);
    if (seenDayIds.has(s.songId) || seenDayStems.has(stem)) {
      sameMassDups++;
      console.error('SAME MASS DUP:', iso, s.moment, s.songId, stem);
    }
    seenDayIds.add(s.songId);
    seenDayStems.add(stem);

    if (MARIAN_TEXT_IDS.has(s.songId)) {
      if (s.songId === 'regina-caeli-rainha-do-ceu-alegrai-vos-pascoa') {
        if (!isEasterReginaDay && info.season !== 'Páscoa') {
          marianLeaks++;
          console.error('REGINA CAELI LEAK:', iso, info.celebration, s.songId);
        }
      } else if (!isMarianDay && !(s.songId === 'cantico-de-maria-magnificat-pe-zezinho' && info.readings && info.readings.psalm && info.readings.psalm.num === 'magnificat')) {
        marianLeaks++;
        console.error('MARIAN LEAK:', iso, info.celebration, s.moment, s.songId);
      }
    }

    if (s.moment === 'Salmo' && info.readings && info.readings.psalm && info.readings.psalm.num) {
      const targetP = info.readings.psalm.num;
      const chosenP = song ? getSongPsalmNum(song) : null;
      const availableForDay = GENERAL_PSALMS.has(targetP)
        || (targetP === '95' && info.season === 'Natal')
        || (targetP === '117' && (info.season === 'Páscoa' || /p[aá]scoa|vig[ií]lia/i.test(info.celebration)))
        || (targetP === '115' && /quinta-feira santa|corpus christi/i.test(info.celebration))
        || (targetP === '21' && (isLent))
        || (targetP === '30' && /sexta-feira|est[eê]v[aã]o/i.test(info.celebration))
        || (targetP === 'magnificat');
      if (availableForDay && chosenP !== targetP) {
        psalmMismatchesWithAvailable++;
        console.error('PSALM MISMATCH (AVAILABLE):', iso, info.celebration, 'want=' + targetP, 'got=' + chosenP, s.songId);
      }
    }
    if (!song) {
      brokenIds++;
      console.error('BROKEN PRIMARY ID:', iso, s.moment, s.songId);
    } else if (song.repertoireType !== 'liturgica') {
      popularUsed++;
      console.error('POPULAR USED:', iso, s.moment, s.songId);
    }

    if (Array.isArray(s.alternatives)) {
      for (const alt of s.alternatives) {
        const aSong = byId.get(alt.songId);
        if (!aSong) {
          brokenAltIds++;
          console.error('BROKEN ALT ID:', iso, s.moment, alt.songId);
        } else if (aSong.repertoireType !== 'liturgica') {
          popularUsed++;
          console.error('POPULAR ALT USED:', iso, s.moment, alt.songId);
        }
      }
    }

    if (isLent && s.moment !== 'Glória' && /aleluia|alleluia/i.test((s.title || '') + ' ' + (s.songId || '') + ' ' + (song ? song.cifra || '' : ''))) {
      lentAleluia++;
      console.error('LENT ALELUIA:', iso, info.celebration, s.moment, s.songId);
    }

    if (s.moment === 'Glória' && (isLent || isAdv) && !info.isSolenidade && !/quinta-feira santa/i.test(info.celebration)) {
      badGloria++;
      console.error('BAD GLORIA IN ADVENT/LENT:', iso, info.celebration);
    }

    if (isOrdinaryGreenWeekday && EXCLUSIVE_LEAK_RE.test(s.songId + ' ' + (song ? song.title : ''))) {
      exclusiveLeaks++;
      console.error('EXCLUSIVE LEAK ON ORDINARY DAY:', iso, info.celebration, s.moment, s.songId);
    }
  }

  if (SPOT_DATES.has(iso)) {
    spotReports.push({
      iso,
      cycle: info.cycle,
      celebration: info.celebration,
      rank: info.rankLabel,
      psalm: info.readings.psalm.ref,
      gospel: info.readings.gospel.ref,
      count: info.suggestions.length,
      songs: info.suggestions.map(x => `${x.moment}: ${x.title}`).join(' | ')
    });
  }
}

console.log('=== SPOT CHECKS (2026-2030) ===');
for (const rep of spotReports) {
  console.log(`\n[${rep.iso}] (${rep.cycle}) ${rep.celebration} [${rep.rank}]`);
  console.log(`  Leituras: ${rep.psalm} | Ev: ${rep.gospel} | Sugestões (${rep.count}):`);
  console.log(`  ${rep.songs}`);
}

const topRepeated = [...songFreq.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10);

console.log('\n=== 5-YEAR FULL MATRIX SUMMARY ===');
console.log({
  totalDays,
  missingReadings,
  brokenIds,
  brokenAltIds,
  popularUsed,
  lentAleluia,
  badGloria,
  exclusiveLeaks,
  sameMassDups,
  marianLeaks,
  psalmMismatchesWithAvailable,
  uniqueOrdinaryWeekdaySets: ordinarySets.size,
  uniqueSongsRecommended: songFreq.size,
  topRepeated
});

if (missingReadings || brokenIds || brokenAltIds || popularUsed || lentAleluia || badGloria || exclusiveLeaks || sameMassDups || marianLeaks || psalmMismatchesWithAvailable) {
  process.exit(1);
}
