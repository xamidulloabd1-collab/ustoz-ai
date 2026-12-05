import type { Locale } from '@/i18n';

type KnowledgeEntry = {
  keywords: string[];
  answers: Record<Locale, string>;
};

const knowledgeBase: KnowledgeEntry[] = [
  {
    keywords: ['addition', 'add', 'plus', 'qo‘sh', "qo'sh", 'слож', 'плюс'],
    answers: {
      uz: 'Qo‘shish sonlarni birlashtiradi. Masalan, 7 + 5 = 12. Sonlarning o‘rnini almashtirish yig‘indini o‘zgartirmaydi.',
      ru: 'Сложение объединяет числа. Например, 7 + 5 = 12. Перестановка слагаемых не меняет сумму.',
      en: 'Addition combines numbers. For example, 7 + 5 = 12. Changing the order of the addends does not change the sum.',
    },
  },
  {
    keywords: ['subtraction', 'subtract', 'minus', 'ayir', 'вычит', 'минус'],
    answers: {
      uz: 'Ayirishda sondan bir qismini olib tashlaymiz. Masalan, 15 − 6 = 9. Tekshirish uchun 9 + 6 = 15 ekanini ko‘ring.',
      ru: 'При вычитании мы убираем часть числа. Например, 15 − 6 = 9. Проверка: 9 + 6 = 15.',
      en: 'Subtraction removes part of a number. For example, 15 − 6 = 9. Check it by adding back: 9 + 6 = 15.',
    },
  },
  {
    keywords: ['present simple', 'grammar', 'zamon', 'граммат', 'глагол'],
    answers: {
      uz: 'Present Simple odat va kundalik ishlar uchun ishlatiladi. I/you/we/they bilan fe’lning asosiy shakli, he/she/it bilan esa odatda -s yoki -es qo‘shiladi: I work, she works.',
      ru: 'Present Simple используется для привычек и повседневных действий. С I/you/we/they ставится основная форма глагола, а с he/she/it обычно добавляется -s или -es: I work, she works.',
      en: 'Use the Present Simple for habits and routines. Use the base verb with I/you/we/they, and usually add -s or -es with he/she/it: I work, she works.',
    },
  },
  {
    keywords: ['fraction', 'fractions', 'kasr', 'дроб'],
    answers: {
      uz: 'Kasr butunning teng qismlaridan bir nechtasini bildiradi. Masalan, 3/4 — butun 4 teng qismga bo‘linganda uning 3 qismi.',
      ru: 'Дробь показывает несколько равных частей целого. Например, 3/4 — это 3 части, если целое разделили на 4 равные части.',
      en: 'A fraction represents equal parts of a whole. For example, 3/4 means 3 parts when the whole is split into 4 equal parts.',
    },
  },
  {
    keywords: ['english', 'ingliz', 'англий'],
    answers: {
      uz: 'Ingliz tilini qisqa kundalik mashqlar bilan o‘rganing. Hozirgi darslar ro‘yxatida Present Simple mavzusini tanlab, misollarni ko‘rib chiqing.',
      ru: 'Изучайте английский короткими ежедневными упражнениями. Откройте урок Present Simple в списке предметов и разберите примеры.',
      en: 'Learn English with short daily practice. Open the Present Simple lesson from the subjects page and review its examples.',
    },
  },
];

const fallbackAnswers: Record<Locale, string> = {
  uz: 'Bu mavzu bo‘yicha bilimlar bazamda hali aniq javob yo‘q. Matematika yoki Present Simple haqida so‘rab ko‘ring.',
  ru: 'В моей базе знаний пока нет точного ответа по этой теме. Попробуйте спросить о математике или Present Simple.',
  en: 'I do not have a specific answer for that topic yet. Try asking about mathematics or the Present Simple.',
};

export function getTutorAnswer(question: string, locale: Locale): string {
  const normalizedQuestion = question.toLocaleLowerCase(locale);
  const match = knowledgeBase.find((entry) =>
    entry.keywords.some((keyword) =>
      normalizedQuestion.includes(keyword.toLocaleLowerCase(locale)),
    ),
  );

  return match ? match.answers[locale] : fallbackAnswers[locale];
}