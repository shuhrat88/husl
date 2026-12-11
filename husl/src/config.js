// Single place for every outbound link and contact detail of the site.
// To change the catalog address (or any other link) edit only this file.
// An empty string means "no link yet": the item is simply not rendered.

export const links = {
  // HUSL online catalog (Taplink storefront).
  catalog: 'https://huslkz.taplink.ws/m/',
  // No Instagram address exists in the project or on the Taplink page: add it here when known.
  instagram: '',
  telegram: 'https://t.me/huslkz',
  whatsapp: 'https://wtsp.cc/77002359989',
};

// Order matters: it is the order shown in the contact window, hero and footer.
export const socials = [
  { id: 'instagram', label: 'Instagram', href: links.instagram },
  { id: 'telegram', label: 'Telegram', href: links.telegram },
  { id: 'whatsapp', label: 'WhatsApp', href: links.whatsapp },
].filter((item) => item.href);

// Moved here unchanged from the old footer; it is the only phone the project had.
export const contacts = {
  phone: '+7 700 123 45 67',
};

export const phoneHref = `tel:${contacts.phone.replace(/[^\d+]/g, '')}`;

