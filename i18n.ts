import { getRequestConfig } from 'next-intl/server';

import en from './messages/en.json';
import ru from './messages/ru.json';
import uz from './messages/uz.json';

export const locales = ['uz', 'ru', 'en'] as const;
export type Locale = (typeof locales)[number];

const messages = { en, ru, uz } as const;

export default getRequestConfig(async ({ locale }) => {
  const resolvedLocale: Locale = locales.includes(locale as Locale)
    ? (locale as Locale)
    : 'uz';

  return {
    messages: messages[resolvedLocale],
  };
});