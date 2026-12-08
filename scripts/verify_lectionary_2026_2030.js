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
const ordinarySets = new Set();

const EXCLUSIVE_LEAK_RE = /(natal|adeste-fideles|noite-feliz|hosana-ao-filho|filhos-dos-hebreus|lava-pes|quinta-feira-santa|sexta-feira-santa|improperios|crux-fidelis|finados|descanso-eterno|todos-os-santos|corpus-christi|lauda-sion|louva-siao)/i;

const SPOT_DATES = new Set([
  '2026-12-25', '2027-03-21', '2027-03-25', '2027-03-26', '2027-03-28',
  '2028-06-04', '2028-10-12', '2029-05-31', '2029-11-01', '2029-11-02',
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

  for (const s of info.suggestions) {
    const song = byId.get(s.songId);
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
  uniqueOrdinaryWeekdaySets: ordinarySets.size
});

if (missingReadings || brokenIds || brokenAltIds || popularUsed || lentAleluia || badGloria || exclusiveLeaks) {
  process.exit(1);
}
