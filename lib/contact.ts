import { site } from './site';

/** Opens WhatsApp with a short message ready to send. Until the number is added in lib/site.ts, it opens the Contact page. */
export const whatsappLink = (about = '') => {
  const number = site.whatsapp.replace(/\D/g, '');
  const text = about ? `Hi Sway, I'd like to know more about: ${about}` : 'Hi Sway, I have a question.';
  return number ? `https://wa.me/${number}?text=${encodeURIComponent(text)}` : '/contact';
};
/** '@sway.atlr', taken from the Instagram address in lib/site.ts. */
export const instagramName = `@${site.instagram.replace(/\/+$/, '').split('/').pop()}`;
export const phoneLink = () => `tel:${site.phone.replace(/[^+\d]/g, '')}`;
