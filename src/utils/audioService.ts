import type { ReciterGranularity, ReciterOption } from '../types/quran';

const JUZ_AMMA_PLUS_FATIHA = [
  1, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95,
  96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111,
  112, 113, 114,
];

const SAUD_FAYEZ_FILES: Record<number, string> = {
  1: '001  1  سورة الفاتحة مكررة بصوت سعود الفايز.mp3',
  2: '002  2  سورة البقرة بصوت سعود الفايز  Surah el baqarah saoud el fayz.mp3',
  3: '003   3   سورة ال عمران تلاوة خاشعة القارئ سعود الفايز.mp3',
  4: '004  4  أم يحسدون الناس  سعود الفايز تلاوة من سورة النساء.mp3',
  12: '012  12  سورة يوسف بصوت القارئ سعود الفايز.mp3',
  14: '014  14  تلاوه نجدية ما تيسر من سورة ابراهيم للشيخ سعود الفايز.mp3',
  17: '017  17  تلاوة من سورة النحل بصوت القارئ سعود الفايز.mp3',
  18: '018  18  سورة الكهف بصوت الشيخ سعود الفايز.mp3',
  20: '020  20  القارئ سعود الفايز سورة طـه.mp3',
  23: '023  23  من روائع التلاوات الخاشعة بصوت القارئ سعود الفايز من سورة المؤمنون.mp3',
  25: '025  25  سعود الفايز تلاوة رائعة من سورة الفرقان.mp3',
  32: '032  32  سورة السجدة - سعود الفايز.mp3',
  36: '036  36  سورة يس القارئ سعود الفايز.mp3',
  37: '037  37  القارئ سعود الفايز الصافات ابداع_.mp3',
  39: '039  39  ما تيسر من سورة الزمر بتلاوة رااائعة للقارئ سعود الفايز.mp3',
  40: '040   40  من روائع التلاوة للقارئ سعود الفايز من سورة غافر.mp3',
  50: '050  50  القارىء سعود الفايز سورة ق_.mp3',
  52: '052  52  القارئ سعود الفايز سورة الطور   Saud Al Fayez Surate At Tur.mp3',
  55: '055  55  سورة الرحمن.mp3',
  59: '059  59  (يَا أَيُّهَا الَّذِينَ آمَنُوا_..)  سورة الحشر  روائع القارئ سعود الفايز.mp3',
  67: '067  67  سورة الملك بصوت القارئ سعود الفايز - تلاوة رائعة.mp3',
  69: '069  69  سورة الحاقة بصوت الشيخ سعود الفايز.mp3',
  70: '070  70  سورة المعارج تلاوة لا توصف للشيخ سعود الفايز.mp3',
  75: '075  75  سورة القيامه القارئ سعود الفايز.mp3',
  78: '078   78  سورة النبأ بصوت القارئ سعود الفايز.mp3',
  79: '079  79  سورة النازعات للقارئ سعود الفايز.mp3',
  84: '084  84  سورة الانشقاق القارئ سعود الفايز.mp3',
  112: '112   112  113  114  المعوذات والإخلاص ودعاء جميل ومؤثر   سعود الفايز.mp3',
  113: '112   112  113  114  المعوذات والإخلاص ودعاء جميل ومؤثر   سعود الفايز.mp3',
  114: '112   112  113  114  المعوذات والإخلاص ودعاء جميل ومؤثر   سعود الفايز.mp3',
};

export const RECITERS: ReciterOption[] = [
  {
    id: 'alafasy',
    name: 'مشاري راشد العفاسي',
    style: 'مرتل · آية بآية',
    granularity: 'ayah',
    folder: 'Alafasy_128kbps',
  },
  {
    id: 'husary',
    name: 'محمود خليل الحصري',
    style: 'المعلم · آية بآية',
    granularity: 'ayah',
    folder: 'Husary_128kbps',
  },
  {
    id: 'abdulbasit',
    name: 'عبد الباسط عبد الصمد',
    style: 'مرتل · آية بآية',
    granularity: 'ayah',
    folder: 'Abdul_Basit_Murattal_192kbps',
  },
  {
    id: 'ajamy',
    name: 'أحمد بن علي العجمي',
    style: 'مرتل · آية بآية',
    granularity: 'ayah',
    folder: 'Ahmed_ibn_Ali_al-Ajamy_128kbps_ketaballah.net',
  },
  {
    id: 'minshawi_teacher',
    name: 'محمد صديق المنشاوي',
    style: 'المعلم · آية بآية',
    granularity: 'ayah',
    folder: 'Minshawy_Teacher_128kbps',
  },
  {
    id: 'shuraim',
    name: 'سعود الشريم',
    style: 'مرتل · آية بآية',
    granularity: 'ayah',
    folder: 'Saood_ash-Shuraym_128kbps',
  },
  {
    id: 'idrees_abkar',
    name: 'إدريس أبكر',
    style: 'مرتل · سورة كاملة',
    granularity: 'surah',
    mp3QuranServer: 'https://cdn.mp3quran.net/audio/idrees-abkar/r1/',
  },
  {
    id: 'abdullah_mousa',
    name: 'عبد الله الموسى',
    style: 'مرتل · سورة كاملة',
    granularity: 'surah',
    mp3QuranServer: 'https://cdn.mp3quran.net/audio/abdullah-mousa/r1/',
  },
  {
    id: 'abdullah_mousa_teacher',
    name: 'عبد الله الموسى',
    style: 'المعلم · الفاتحة وجزء عمّ',
    granularity: 'surah',
    mp3QuranServer: 'https://cdn.mp3quran.net/audio/abdullah-mousa/r2/',
    availableSurahs: JUZ_AMMA_PLUS_FATIHA,
    availabilityNote:
      'يتوفر المصحف المعلم للشيخ عبد الله الموسى لسورة الفاتحة وسور جزء عمّ كاملة.',
  },
  {
    id: 'saud_fayez',
    name: 'سعود الفايز',
    style: 'تلاوات مختارة · سورة كاملة',
    granularity: 'surah',
    archiveItem: '20240319_20240319_1819',
    availableSurahs: Object.keys(SAUD_FAYEZ_FILES).map(Number),
    surahFilenameMap: SAUD_FAYEZ_FILES,
    availabilityNote:
      'تتوفر تلاوات مختارة للشيخ سعود الفايز (منها الفاتحة، الكهف، يس، الرحمن، الملك، النبأ، والمعوذات).',
  },
];

export function buildAyahAudioUrl(
  reciterFolder: string,
  surahNumber: number,
  ayahNumber: number
): string {
  const s = String(surahNumber).padStart(3, '0');
  const a = String(ayahNumber).padStart(3, '0');
  return `https://everyayah.com/data/${reciterFolder}/${s}${a}.mp3`;
}

export function isSurahAvailableForReciter(
  reciter: ReciterOption,
  surahNumber: number
): boolean {
  if (!reciter.availableSurahs) {
    return true;
  }
  return reciter.availableSurahs.includes(surahNumber);
}

export function resolveAudioPlaybackTarget(
  reciter: ReciterOption,
  surahNumber: number,
  ayahNumber: number
): { url: string; mode: ReciterGranularity } | null {
  if (!isSurahAvailableForReciter(reciter, surahNumber)) {
    return null;
  }

  if (reciter.granularity === 'ayah' && reciter.folder) {
    return {
      url: buildAyahAudioUrl(reciter.folder, surahNumber, ayahNumber),
      mode: 'ayah',
    };
  }

  if (reciter.granularity === 'surah') {
    if (reciter.mp3QuranServer) {
      const s = String(surahNumber).padStart(3, '0');
      return {
        url: `${reciter.mp3QuranServer}${s}.mp3`,
        mode: 'surah',
      };
    }

    if (reciter.archiveItem && reciter.surahFilenameMap) {
      const filename = reciter.surahFilenameMap[surahNumber];
      if (!filename) return null;
      return {
        url: `https://archive.org/download/${reciter.archiveItem}/${encodeURIComponent(filename)}`,
        mode: 'surah',
      };
    }
  }

  return null;
}
