// Delivers a partnership request.
//
// The old site never sent the form anywhere: the submit handler only showed the
// thank-you screen. This keeps that behaviour when no endpoint is configured,
// and POSTs JSON to VITE_LEAD_ENDPOINT when one is.
const endpoint = import.meta.env.VITE_LEAD_ENDPOINT;

export const submitLead = async (payload) => {
  if (!endpoint) {
    if (import.meta.env.DEV) console.info('[HUSL] VITE_LEAD_ENDPOINT is not set; the request was not sent anywhere.');
    return { delivered: false };
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!response.ok) throw new Error(`Lead request failed with status ${response.status}`);
  return { delivered: true };
};
