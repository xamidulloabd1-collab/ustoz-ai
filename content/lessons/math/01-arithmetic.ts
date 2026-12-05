import type { Lesson } from '@/content/types';

const arithmetic: Lesson = {
  id: 'math-arithmetic',
  subject: 'math',
  xpReward: 25,
  translations: {
    uz: {
      title: 'Arifmetika: qo‘shish va ayirish',
      description: 'Butun sonlarni qo‘shish va ayirishni kundalik misollarda o‘rganing.',
      sections: [
        {
          heading: 'Qo‘shish',
          body: 'Qo‘shish ikki yoki undan ortiq miqdorni birlashtiradi. Sonlarning o‘rni o‘zgarsa ham yig‘indi o‘zgarmaydi.',
          example: '7 + 5 = 12. Avval 7 ta, so‘ng yana 5 ta birlikni sanasak, jami 12 bo‘ladi.',
        },
        {
          heading: 'Ayirish',
          body: 'Ayirish miqdordan bir qismini olib tashlaydi. Kichik sondan katta sonni ayirganda natija manfiy bo‘lishi mumkin.',
          example: '15 − 6 = 9. 15 ta olmaning 6 tasini bersak, 9 ta olma qoladi.',
        },
        {
          heading: 'Amallarni tekshirish',
          body: 'Ayirishni tekshirish uchun ayirma bilan ayiriluvchini qo‘shing. Natija boshlang‘ich songa teng bo‘lsa, hisob to‘g‘ri.',
          example: '15 − 6 = 9; tekshiruv: 9 + 6 = 15.',
        },
      ],
      question: {
        prompt: '18 − 7 ifodaning qiymati nechaga teng?',
        options: ['9', '11', '25', '10'],
        correctIndex: 1,
        explanation: '18 dan 7 ni ayiramiz: 18 − 7 = 11.',
      },
    },
    ru: {
      title: 'Арифметика: сложение и вычитание',
      description: 'Изучите сложение и вычитание целых чисел на повседневных примерах.',
      sections: [
        {
          heading: 'Сложение',
          body: 'Сложение объединяет два или несколько количеств. Сумма не меняется, если поменять слагаемые местами.',
          example: '7 + 5 = 12. Если к 7 единицам добавить ещё 5, получится 12.',
        },
        {
          heading: 'Вычитание',
          body: 'Вычитание убирает часть количества. Если вычесть большее число из меньшего, результат может быть отрицательным.',
          example: '15 − 6 = 9. Если отдать 6 из 15 яблок, останется 9.',
        },
        {
          heading: 'Проверка действий',
          body: 'Чтобы проверить вычитание, прибавьте вычитаемое к разности. Если получится исходное число, вычисление верно.',
          example: '15 − 6 = 9; проверка: 9 + 6 = 15.',
        },
      ],
      question: {
        prompt: 'Чему равно выражение 18 − 7?',
        options: ['9', '11', '25', '10'],
        correctIndex: 1,
        explanation: 'Вычитаем 7 из 18: 18 − 7 = 11.',
      },
    },
    en: {
      title: 'Arithmetic: addition and subtraction',
      description: 'Learn to add and subtract whole numbers with everyday examples.',
      sections: [
        {
          heading: 'Addition',
          body: 'Addition combines two or more amounts. The sum stays the same when you change the order of the numbers.',
          example: '7 + 5 = 12. Starting with 7 units and adding 5 more gives 12.',
        },
        {
          heading: 'Subtraction',
          body: 'Subtraction removes part of an amount. Subtracting a larger number from a smaller one can give a negative result.',
          example: '15 − 6 = 9. If you give away 6 of 15 apples, 9 apples remain.',
        },
        {
          heading: 'Check your work',
          body: 'To check subtraction, add the number you subtracted to the difference. If the result is the starting number, the calculation is correct.',
          example: '15 − 6 = 9; check: 9 + 6 = 15.',
        },
      ],
      question: {
        prompt: 'What is the value of 18 − 7?',
        options: ['9', '11', '25', '10'],
        correctIndex: 1,
        explanation: 'Subtract 7 from 18: 18 − 7 = 11.',
      },
    },
  },
};

export default arithmetic;