import type { AyahItem, SurahDetail } from '../types/quran';
import { SURAH_CATALOG } from './quranCatalog';

export const BISMILLAH_TEXT = 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ';

export const LOCAL_SURAHS: Record<number, AyahItem[]> = {
  1: [
    { numberInSurah: 1, text: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ' },
    { numberInSurah: 2, text: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ' },
    { numberInSurah: 3, text: 'الرَّحْمَٰنِ الرَّحِيمِ' },
    { numberInSurah: 4, text: 'مَالِكِ يَوْمِ الدِّينِ' },
    { numberInSurah: 5, text: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ' },
    { numberInSurah: 6, text: 'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ' },
    { numberInSurah: 7, text: 'صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ' },
  ],
  87: [
    { numberInSurah: 1, text: 'سَبِّحِ اسْمَ رَبِّكَ الْأَعْلَى' },
    { numberInSurah: 2, text: 'الَّذِي خَلَقَ فَسَوَّىٰ' },
    { numberInSurah: 3, text: 'وَالَّذِي قَدَّرَ فَهَدَىٰ' },
    { numberInSurah: 4, text: 'وَالَّذِي أَخْرَجَ الْمَرْعَىٰ' },
    { numberInSurah: 5, text: 'فَجَعَلَهُ غُثَاءً أَحْوَىٰ' },
    { numberInSurah: 6, text: 'سَنُقْرِئُكَ فَلَا تَنسَىٰ' },
    { numberInSurah: 7, text: 'إِلَّا مَا شَاءَ اللَّهُ ۚ إِنَّهُ يَعْلَمُ الْجَهْرَ وَمَا يَخْفَىٰ' },
    { numberInSurah: 8, text: 'وَنُيَسِّرُكَ لِلْيُسْرَىٰ' },
    { numberInSurah: 9, text: 'فَذَكِّرْ إِن نَّفَعَتِ الذِّكْرَىٰ' },
    { numberInSurah: 10, text: 'سَيَذَّكَّرُ مَن يَخْشَىٰ' },
    { numberInSurah: 11, text: 'وَيَتَجَنَّبُهَا الْأَشْقَى' },
    { numberInSurah: 12, text: 'الَّذِي يَصْلَى النَّارَ الْكُبْرَىٰ' },
    { numberInSurah: 13, text: 'ثُمَّ لَا يَمُوتُ فِيهَا وَلَا يَحْيَىٰ' },
    { numberInSurah: 14, text: 'قَدْ أَفْلَحَ مَن تَزَكَّىٰ' },
    { numberInSurah: 15, text: 'وَذَكَرَ اسْمَ رَبِّهِ فَصَلَّىٰ' },
    { numberInSurah: 16, text: 'بَلْ تُؤْثِرُونَ الْحَيَاةَ الدُّنْيَا' },
    { numberInSurah: 17, text: 'وَالْآخِرَةُ خَيْرٌ وَأَبْقَىٰ' },
    { numberInSurah: 18, text: 'إِنَّ هَٰذَا لَفِي الصُّحُفِ الْأُولَىٰ' },
    { numberInSurah: 19, text: 'صُحُفِ إِبْرَاهِيمَ وَمُوسَىٰ' },
  ],
  91: [
    { numberInSurah: 1, text: 'وَالشَّمْسِ وَضُحَاهَا' },
    { numberInSurah: 2, text: 'وَالْقَمَرِ إِذَا تَلَاهَا' },
    { numberInSurah: 3, text: 'وَالنَّهَارِ إِذَا جَلَّاهَا' },
    { numberInSurah: 4, text: 'وَاللَّيْلِ إِذَا يَغْشَاهَا' },
    { numberInSurah: 5, text: 'وَالسَّمَاءِ وَمَا بَنَاهَا' },
    { numberInSurah: 6, text: 'وَالْأَرْضِ وَمَا طَحَاهَا' },
    { numberInSurah: 7, text: 'وَنَفْسٍ وَمَا سَوَّاهَا' },
    { numberInSurah: 8, text: 'فَأَلْهَمَهَا فُجُورَهَا وَتَقْوَاهَا' },
    { numberInSurah: 9, text: 'قَدْ أَفْلَحَ مَن زَكَّاهَا' },
    { numberInSurah: 10, text: 'وَقَدْ خَابَ مَن دَسَّاهَا' },
    { numberInSurah: 11, text: 'كَذَّبَتْ ثَمُودُ بِطَغْوَاهَا' },
    { numberInSurah: 12, text: 'إِذِ انبَعَثَ أَشْقَاهَا' },
    { numberInSurah: 13, text: 'فَقَالَ لَهُمْ رَسُولُ اللَّهِ نَاقَةَ اللَّهِ وَسُقْيَاهَا' },
    { numberInSurah: 14, text: 'فَكَذَّبُوهُ فَعَقَرُوهَا فَدَمْدَمَ عَلَيْهِمْ رَبُّهُم بِذَنبِهِمْ فَسَوَّاهَا' },
    { numberInSurah: 15, text: 'وَلَا يَخَافُ عُقْبَاهَا' },
  ],
  93: [
    { numberInSurah: 1, text: 'وَالضُّحَىٰ' },
    { numberInSurah: 2, text: 'وَاللَّيْلِ إِذَا سَجَىٰ' },
    { numberInSurah: 3, text: 'مَا وَدَّعَكَ رَبُّكَ وَمَا قَلَىٰ' },
    { numberInSurah: 4, text: 'وَلَلْآخِرَةُ خَيْرٌ لَّكَ مِنَ الْأُولَىٰ' },
    { numberInSurah: 5, text: 'وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ' },
    { numberInSurah: 6, text: 'أَلَمْ يَجِدْكَ يَتِيمًا فَآوَىٰ' },
    { numberInSurah: 7, text: 'وَوَجَدَكَ ضَالًّا فَهَدَىٰ' },
    { numberInSurah: 8, text: 'وَوَجَدَكَ عَائِلًا فَأَغْنَىٰ' },
    { numberInSurah: 9, text: 'فَأَمَّا الْيَتِيمَ فَلَا تَقْهَرْ' },
    { numberInSurah: 10, text: 'وَأَمَّا السَّائِلَ فَلَا تَنْهَرْ' },
    { numberInSurah: 11, text: 'وَأَمَّا بِنِعْمَةِ رَبِّكَ فَحَدِّثْ' },
  ],
  94: [
    { numberInSurah: 1, text: 'أَلَمْ نَشْرَحْ لَكَ صَدْرَكَ' },
    { numberInSurah: 2, text: 'وَوَضَعْنَا عَنكَ وِزْرَكَ' },
    { numberInSurah: 3, text: 'الَّذِي أَنقَضَ ظَهْرَكَ' },
    { numberInSurah: 4, text: 'وَرَفَعْنَا لَكَ ذِكْرَكَ' },
    { numberInSurah: 5, text: 'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا' },
    { numberInSurah: 6, text: 'إِنَّ مَعَ الْعُسْرِ يُسْرًا' },
    { numberInSurah: 7, text: 'فَإِذَا فَرَغْتَ فَانصَبْ' },
    { numberInSurah: 8, text: 'وَإِلَىٰ رَبِّكَ فَارْغَب' },
  ],
  95: [
    { numberInSurah: 1, text: 'وَالتِّينِ وَالزَّيْتُونِ' },
    { numberInSurah: 2, text: 'وَطُورِ سِينِينَ' },
    { numberInSurah: 3, text: 'وَهَٰذَا الْبَلَدِ الْأَمِينِ' },
    { numberInSurah: 4, text: 'لَقَدْ خَلَقْنَا الْإِنسَانَ فِي أَحْسَنِ تَقْوِيمٍ' },
    { numberInSurah: 5, text: 'ثُمَّ رَدَدْنَاهُ أَسْفَلَ سَافِلِينَ' },
    { numberInSurah: 6, text: 'إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ فَلَهُمْ أَجْرٌ غَيْرُ مَمْنُونٍ' },
    { numberInSurah: 7, text: 'فَمَا يُكَذِّبُكَ بَعْدُ بِالدِّينِ' },
    { numberInSurah: 8, text: 'أَلَيْسَ اللَّهُ بِأَحْكَمِ الْحَاكِمِينَ' },
  ],
  97: [
    { numberInSurah: 1, text: 'إِنَّا أَنزَلْنَاهُ فِي لَيْلَةِ الْقَدْرِ' },
    { numberInSurah: 2, text: 'وَمَا أَدْرَاكَ مَا لَيْلَةُ الْقَدْرِ' },
    { numberInSurah: 3, text: 'لَيْلَةُ الْقَدْرِ خَيْرٌ مِّنْ أَلْفِ شَهْرٍ' },
    { numberInSurah: 4, text: 'تَنَزَّلُ الْمَلَائِكَةُ وَالرُّوحُ فِيهَا بِإِذْنِ رَبِّهِم مِّن كُلِّ أَمْرٍ' },
    { numberInSurah: 5, text: 'سَلَامٌ هِيَ حَتَّىٰ مَطْلَعِ الْفَجْرِ' },
  ],
  99: [
    { numberInSurah: 1, text: 'إِذَا زُلْزِلَتِ الْأَرْضُ زِلْزَالَهَا' },
    { numberInSurah: 2, text: 'وَأَخْرَجَتِ الْأَرْضُ أَثْقَالَهَا' },
    { numberInSurah: 3, text: 'وَقَالَ الْإِنسَانُ مَا لَهَا' },
    { numberInSurah: 4, text: 'يَوْمَئِذٍ تُحَدِّثُ أَخْبَارَهَا' },
    { numberInSurah: 5, text: 'بِأَنَّ رَبَّكَ أَوْحَىٰ لَهَا' },
    { numberInSurah: 6, text: 'يَوْمَئِذٍ يَصْدُرُ النَّاسُ أَشْتَاتًا لِّيُرَوْا أَعْمَالَهُمْ' },
    { numberInSurah: 7, text: 'فَمَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُ' },
    { numberInSurah: 8, text: 'وَمَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ شَرًّا يَرَهُ' },
  ],
  100: [
    { numberInSurah: 1, text: 'وَالْعَادِيَاتِ ضَبْحًا' },
    { numberInSurah: 2, text: 'فَالْمُورِيَاتِ قَدْحًا' },
    { numberInSurah: 3, text: 'فَالْمُغِيرَاتِ صُبْحًا' },
    { numberInSurah: 4, text: 'فَأَثَرْنَ بِهِ نَقْعًا' },
    { numberInSurah: 5, text: 'فَوَسَطْنَ بِهِ جَمْعًا' },
    { numberInSurah: 6, text: 'إِنَّ الْإِنسَانَ لِرَبِّهِ لَكَنُودٌ' },
    { numberInSurah: 7, text: 'وَإِنَّهُ عَلَىٰ ذَٰلِكَ لَشَهِيدٌ' },
    { numberInSurah: 8, text: 'وَإِنَّهُ لِحُبِّ الْخَيْرِ لَشَدِيدٌ' },
    { numberInSurah: 9, text: 'أَفَلَا يَعْلَمُ إِذَا بُعْثِرَ مَا فِي الْقُبُورِ' },
    { numberInSurah: 10, text: 'وَحُصِّلَ مَا فِي الصُّدُورِ' },
    { numberInSurah: 11, text: 'إِنَّ رَبَّهُم بِهِمْ يَوْمَئِذٍ لَّخَبِيرٌ' },
  ],
  101: [
    { numberInSurah: 1, text: 'الْقَارِعَةُ' },
    { numberInSurah: 2, text: 'مَا الْقَارِعَةُ' },
    { numberInSurah: 3, text: 'وَمَا أَدْرَاكَ مَا الْقَارِعَةُ' },
    { numberInSurah: 4, text: 'يَوْمَ يَكُونُ النَّاسُ كَالْفَرَاشِ الْمَبْثُوثِ' },
    { numberInSurah: 5, text: 'وَتَكُونُ الْجِبَالُ كَالْعِهْنِ الْمَنفُوشِ' },
    { numberInSurah: 6, text: 'فَأَمَّا مَن ثَقُلَتْ مَوَازِينُهُ' },
    { numberInSurah: 7, text: 'فَهُوَ فِي عِيشَةٍ رَّاضِيَةٍ' },
    { numberInSurah: 8, text: 'وَأَمَّا مَنْ خَفَّتْ مَوَازِينُهُ' },
    { numberInSurah: 9, text: 'فَأُمُّهُ هَاوِيَةٌ' },
    { numberInSurah: 10, text: 'وَمَا أَدْرَاكَ مَا هِيَهْ' },
    { numberInSurah: 11, text: 'نَارٌ حَامِيَةٌ' },
  ],
  102: [
    { numberInSurah: 1, text: 'أَلْهَاكُمُ التَّكَاثُرُ' },
    { numberInSurah: 2, text: 'حَتَّىٰ زُرْتُمُ الْمَقَابِرَ' },
    { numberInSurah: 3, text: 'كَلَّا سَوْفَ تَعْلَمُونَ' },
    { numberInSurah: 4, text: 'ثُمَّ كَلَّا سَوْفَ تَعْلَمُونَ' },
    { numberInSurah: 5, text: 'كَلَّا لَوْ تَعْلَمُونَ عِلْمَ الْيَقِينِ' },
    { numberInSurah: 6, text: 'لَتَرَوُنَّ الْجَحِيمَ' },
    { numberInSurah: 7, text: 'ثُمَّ لَتَرَوُنَّهَا عَيْنَ الْيَقِينِ' },
    { numberInSurah: 8, text: 'ثُمَّ لَتُسْأَلُنَّ يَوْمَئِذٍ عَنِ النَّعِيمِ' },
  ],
  103: [
    { numberInSurah: 1, text: 'وَالْعَصْرِ' },
    { numberInSurah: 2, text: 'إِنَّ الْإِنسَانَ لَفِي خُسْرٍ' },
    { numberInSurah: 3, text: 'إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ' },
  ],
  104: [
    { numberInSurah: 1, text: 'وَيْلٌ لِّكُلِّ هُمَزَةٍ لُّمَزَةٍ' },
    { numberInSurah: 2, text: 'الَّذِي جَمَعَ مَالًا وَعَدَّدَهُ' },
    { numberInSurah: 3, text: 'يَحْسَبُ أَنَّ مَالَهُ أَخْلَدَهُ' },
    { numberInSurah: 4, text: 'كَلَّا ۖ لَيُنبَذَنَّ فِي الْحُطَمَةِ' },
    { numberInSurah: 5, text: 'وَمَا أَدْرَاكَ مَا الْحُطَمَةُ' },
    { numberInSurah: 6, text: 'نَارُ اللَّهِ الْمُوقَدَةُ' },
    { numberInSurah: 7, text: 'الَّتِي تَطَّلِعُ عَلَى الْأَفْئِدَةِ' },
    { numberInSurah: 8, text: 'إِنَّهَا عَلَيْهِم مُّؤْصَدَةٌ' },
    { numberInSurah: 9, text: 'فِي عَمَدٍ مُّمَدَّدَةٍ' },
  ],
  105: [
    { numberInSurah: 1, text: 'أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِأَصْحَابِ الْفِيلِ' },
    { numberInSurah: 2, text: 'أَلَمْ يَجْعَلْ كَيْدَهُمْ فِي تَضْلِيلٍ' },
    { numberInSurah: 3, text: 'وَأَرْسَلَ عَلَيْهِمْ طَيْرًا أَبَابِيلَ' },
    { numberInSurah: 4, text: 'تَرْمِيهِم بِحِجَارَةٍ مِّن سِجِّيلٍ' },
    { numberInSurah: 5, text: 'فَجَعَلَهُمْ كَعَصْفٍ مَّأْكُولٍ' },
  ],
  106: [
    { numberInSurah: 1, text: 'لِإِيلَافِ قُرَيْشٍ' },
    { numberInSurah: 2, text: 'إِيلَافِهِمْ رِحْلَةَ الشِّتَاءِ وَالصَّيْفِ' },
    { numberInSurah: 3, text: 'فَلْيَعْبُدُوا رَبَّ هَٰذَا الْبَيْتِ' },
    { numberInSurah: 4, text: 'الَّذِي أَطْعَمَهُم مِّن جُوعٍ وَآمَنَهُم مِّنْ خَوْفٍ' },
  ],
  107: [
    { numberInSurah: 1, text: 'أَرَأَيْتَ الَّذِي يُكَذِّبُ بِالدِّينِ' },
    { numberInSurah: 2, text: 'فَذَٰلِكَ الَّذِي يَدُعُّ الْيَتِيمَ' },
    { numberInSurah: 3, text: 'وَلَا يَحُضُّ عَلَىٰ طَعَامِ الْمِسْكِينِ' },
    { numberInSurah: 4, text: 'فَوَيْلٌ لِّلْمُصَلِّينَ' },
    { numberInSurah: 5, text: 'الَّذِينَ هُمْ عَن صَلَاتِهِمْ سَاهُونَ' },
    { numberInSurah: 6, text: 'الَّذِينَ هُمْ يُرَاءُونَ' },
    { numberInSurah: 7, text: 'وَيَمْنَعُونَ الْمَاعُونَ' },
  ],
  108: [
    { numberInSurah: 1, text: 'إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ' },
    { numberInSurah: 2, text: 'فَصَلِّ لِرَبِّكَ وَانْحَرْ' },
    { numberInSurah: 3, text: 'إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ' },
  ],
  109: [
    { numberInSurah: 1, text: 'قُلْ يَا أَيُّهَا الْكَافِرُونَ' },
    { numberInSurah: 2, text: 'لَا أَعْبُدُ مَا تَعْبُدُونَ' },
    { numberInSurah: 3, text: 'وَلَا أَنتُمْ عَابِدُونَ مَا أَعْبُدُ' },
    { numberInSurah: 4, text: 'وَلَا أَنَا عَابِدٌ مَّا عَبَدتُّمْ' },
    { numberInSurah: 5, text: 'وَلَا أَنتُمْ عَابِدُونَ مَا أَعْبُدُ' },
    { numberInSurah: 6, text: 'لَكُمْ دِينُكُمْ وَلِيَ دِينِ' },
  ],
  110: [
    { numberInSurah: 1, text: 'إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ' },
    { numberInSurah: 2, text: 'وَرَأَيْتَ النَّاسَ يَدْخُلُونَ فِي دِينِ اللَّهِ أَفْوَاجًا' },
    { numberInSurah: 3, text: 'فَسَبِّحْ بِحَمْدِ رَبِّكَ وَاسْتَغْفِرْهُ ۚ إِنَّهُ كَانَ تَوَّابًا' },
  ],
  111: [
    { numberInSurah: 1, text: 'تَبَّتْ يَدَا أَبِي لَهَبٍ وَتَبَّ' },
    { numberInSurah: 2, text: 'مَا أَغْنَىٰ عَنْهُ مَالُهُ وَمَا كَسَبَ' },
    { numberInSurah: 3, text: 'سَيَصْلَىٰ نَارًا ذَاتَ لَهَبٍ' },
    { numberInSurah: 4, text: 'وَامْرَأَتُهُ حَمَّالَةَ الْحَطَبِ' },
    { numberInSurah: 5, text: 'فِي جِيدِهَا حَبْلٌ مِّن مَّسَدٍ' },
  ],
  112: [
    { numberInSurah: 1, text: 'قُلْ هُوَ اللَّهُ أَحَدٌ' },
    { numberInSurah: 2, text: 'اللَّهُ الصَّمَدُ' },
    { numberInSurah: 3, text: 'لَمْ يَلِدْ وَلَمْ يُولَدْ' },
    { numberInSurah: 4, text: 'وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ' },
  ],
  113: [
    { numberInSurah: 1, text: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ' },
    { numberInSurah: 2, text: 'مِن شَرِّ مَا خَلَقَ' },
    { numberInSurah: 3, text: 'وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ' },
    { numberInSurah: 4, text: 'وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ' },
    { numberInSurah: 5, text: 'وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ' },
  ],
  114: [
    { numberInSurah: 1, text: 'قُلْ أَعُوذُ بِرَبِّ النَّاسِ' },
    { numberInSurah: 2, text: 'مَلِكِ النَّاسِ' },
    { numberInSurah: 3, text: 'إِلَٰهِ النَّاسِ' },
    { numberInSurah: 4, text: 'مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ' },
    { numberInSurah: 5, text: 'الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ' },
    { numberInSurah: 6, text: 'مِنَ الْجِنَّةِ وَالنَّاسِ' },
  ],
};

const apiCache = new Map<number, SurahDetail>();

export function getLocalSurahIfAvailable(surahNumber: number): SurahDetail | null {
  const meta = SURAH_CATALOG.find((s) => s.number === surahNumber);
  const ayahs = LOCAL_SURAHS[surahNumber];
  if (!meta || !ayahs) {
    return null;
  }
  return {
    ...meta,
    ayahs,
    source: 'local',
  };
}

export async function fetchSurahDetail(surahNumber: number): Promise<SurahDetail> {
  const local = getLocalSurahIfAvailable(surahNumber);
  if (local) {
    return local;
  }

  const cached = apiCache.get(surahNumber);
  if (cached) {
    return cached;
  }

  const meta = SURAH_CATALOG.find((s) => s.number === surahNumber);
  if (!meta) {
    throw new Error('السورة المطلوبة غير موجودة');
  }

  const response = await fetch(
    `https://api.alquran.cloud/v1/surah/${surahNumber}/quran-uthmani`
  );
  if (!response.ok) {
    throw new Error('تعذر تحميل نص السورة حاليًا');
  }

  const payload = await response.json();
  const rawAyahs: Array<{ numberInSurah: number; text: string }> =
    payload?.data?.ayahs ?? [];

  if (!Array.isArray(rawAyahs) || rawAyahs.length === 0) {
    throw new Error('بيانات السورة غير مكتملة');
  }

  // Strip leading Bismillah from Ayah 1 for Surahs other than Al-Fatihah (1) and At-Tawbah (9)
  const ayahs: AyahItem[] = rawAyahs.map((ayah, index) => {
    let text = ayah.text.trim();
    if (index === 0 && surahNumber !== 1 && surahNumber !== 9) {
      if (text.startsWith('بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ')) {
        text = text.replace('بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ', '').trim();
      } else if (text.startsWith(BISMILLAH_TEXT)) {
        text = text.replace(BISMILLAH_TEXT, '').trim();
      }
    }
    return {
      numberInSurah: ayah.numberInSurah,
      text: text || ayah.text.trim(),
    };
  });

  const detail: SurahDetail = {
    ...meta,
    ayahs,
    source: 'api',
  };
  apiCache.set(surahNumber, detail);
  return detail;
}
