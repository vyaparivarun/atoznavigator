'use client';

export const PHONE = '8860856106';
export const PHONE_INTL = '918860856106';
export const PHONE_DISPLAY = '+91 88608 56106';

export function openContact(reason) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent('open-contact', { detail: { reason } }));
}

export function telHref() {
  return `tel:+${PHONE_INTL}`;
}

export function whatsappHref(msg) {
  const text = encodeURIComponent(
    msg || "Hi Ascend team, I'd like to book a free Amazon growth audit for my brand."
  );
  return `https://wa.me/${PHONE_INTL}?text=${text}`;
}
