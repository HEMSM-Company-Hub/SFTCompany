import emailjs from '@emailjs/browser';

const PUBLIC_KEY = 'LJ831GRaqoeAcEU2m';
const SERVICE_ID = 'service_ocrn2jk';

export const TEMPLATE_REQUEST_QUOTE = 'template_gn3qdqo';
export const TEMPLATE_CONSULTATION = 'template_d6kn8uu';

let initialized = false;

export function initEmailJS() {
  if (!initialized) {
    emailjs.init(PUBLIC_KEY);
    initialized = true;
  }
}

export async function sendEmail(templateId: string, templateParams: Record<string, unknown>) {
  initEmailJS();
  const params = { ...templateParams };
  if (params.from_name !== undefined && params.name === undefined) {
    params.name = params.from_name;
  }
  return emailjs.send(SERVICE_ID, templateId, params);
}
