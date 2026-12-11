// Single place for every outbound link and contact detail of the site.
// To change the catalog address (or any other link) edit only this file.
// An empty string means "no link yet": the item is simply not rendered.

export const links = {
  // HUSL online catalog (Taplink storefront).
  catalog: 'https://huslkz.taplink.ws/m/',
  instagram: 'https://www.instagram.com/husl.kz',
  telegram: 'https://t.me/huslkz',
  whatsapp: 'https://wtsp.cc/77002359989',
};

// Order matters: it is the order shown in the contact window, hero and footer.
export const socials = [
  { id: 'instagram', label: 'Instagram', href: links.instagram },
  { id: 'telegram', label: 'Telegram', href: links.telegram },
  { id: 'whatsapp', label: 'WhatsApp', href: links.whatsapp },
].filter((item) => item.href);
