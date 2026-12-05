import type { Lesson } from '@/content/types';

const presentSimple: Lesson = {
  id: 'english-present-simple',
  subject: 'english',
  xpReward: 25,
  translations: {
    uz: {
      title: 'Present Simple: hozirgi oddiy zamon',
      description: 'Present Simple odatlar, kundalik ishlar va umumiy haqiqatlar uchun ishlatiladi.',
      sections: [
        {
          heading: 'Darak gap',
          body: 'I, you, we, they bilan fe’lning asosiy shaklini ishlating. He, she, it bilan fe’lga odatda -s yoki -es qo‘shiladi.',
          example: 'I read every day. She reads every day. (Men har kuni o‘qiyman. U har kuni o‘qiydi.)',
        },
        {
          heading: 'Inkor gap',
          body: 'Inkor gapda I, you, we, they bilan do not (don’t), he, she, it bilan does not (doesn’t) ishlatiladi. Yordamchi fe’ldan keyin asosiy fe’l o‘zgarmaydi.',
          example: 'They do not work on Sunday. He does not work on Sunday.',
        },
        {
          heading: 'Savol gap',
          body: 'Savolda do yoki does gap boshiga chiqadi. Does ishlatilganda asosiy fe’lga -s qo‘shilmaydi.',
          example: 'Do you speak English? Does she speak English?',
        },
      ],
      question: {
        prompt: 'Qaysi gap grammatik jihatdan to‘g‘ri?',
        options: [
          'She go to school every day.',
          'She goes to school every day.',
          'She going to school every day.',
          'She does goes to school every day.',
        ],
        correctIndex: 1,
        explanation: 'She uchinchi shaxs birlik bo‘lgani uchun darak gapda go fe’liga -es qo‘shiladi: goes.',
      },
    },
    ru: {
      title: 'Present Simple: настоящее простое время',
      description: 'Present Simple используется для привычек, повседневных действий и общих фактов.',
      sections: [
        {
          heading: 'Утверждение',
          body: 'С I, you, we, they используйте основную форму глагола. С he, she, it обычно добавляется окончание -s или -es.',
          example: 'I read every day. She reads every day. (Я читаю каждый день. Она читает каждый день.)',
        },
        {
          heading: 'Отрицание',
          body: 'В отрицании с I, you, we, they используется do not (don’t), а с he, she, it — does not (doesn’t). После вспомогательного глагола основной глагол не меняется.',
          example: 'They do not work on Sunday. He does not work on Sunday.',
        },
        {
          heading: 'Вопрос',
          body: 'В вопросе do или does ставится в начало предложения. После does основной глагол не получает окончание -s.',
          example: 'Do you speak English? Does she speak English?',
        },
      ],
      question: {
        prompt: 'Какое предложение грамматически верно?',
        options: [
          'She go to school every day.',
          'She goes to school every day.',
          'She going to school every day.',
          'She does goes to school every day.',
        ],
        correctIndex: 1,
        explanation: 'С she в утвердительном предложении к глаголу go добавляется -es: goes.',
      },
    },
    en: {
      title: 'Present Simple',
      description: 'Use the Present Simple for habits, daily routines, and general facts.',
      sections: [
        {
          heading: 'Affirmative sentences',
          body: 'Use the base verb with I, you, we, and they. With he, she, and it, usually add -s or -es.',
          example: 'I read every day. She reads every day.',
        },
        {
          heading: 'Negative sentences',
          body: 'Use do not (don’t) with I, you, we, and they, and does not (doesn’t) with he, she, and it. The main verb stays in its base form.',
          example: 'They do not work on Sunday. He does not work on Sunday.',
        },
        {
          heading: 'Questions',
          body: 'Start a question with do or does. When you use does, do not add -s to the main verb.',
          example: 'Do you speak English? Does she speak English?',
        },
      ],
      question: {
        prompt: 'Which sentence is grammatically correct?',
        options: [
          'She go to school every day.',
          'She goes to school every day.',
          'She going to school every day.',
          'She does goes to school every day.',
        ],
        correctIndex: 1,
        explanation: 'With she in an affirmative sentence, add -es to go: goes.',
      },
    },
  },
};

export default presentSimple;