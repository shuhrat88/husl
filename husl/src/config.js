// Outbound links and contact details.
//
// The previous site had no catalog or social links, so none are hard-coded here.
// Set them at build time (see .env.example); anything left empty is simply not rendered.
// Read each variable by its full name so the bundler inlines only these values, not the whole env object.
export const links = {
  catalog: import.meta.env.VITE_CATALOG_URL || '',
  instagram: import.meta.env.VITE_INSTAGRAM_URL || '',
  whatsapp: import.meta.env.VITE_WHATSAPP_URL || '',
};

// Moved here unchanged from the old footer; it is the only contact the project had.
export const contacts = {
  phone: '+7 700 123 45 67',
};

export const phoneHref = `tel:${contacts.phone.replace(/[^\d+]/g, '')}`;
