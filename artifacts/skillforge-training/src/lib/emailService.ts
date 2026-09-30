import emailjs from '@emailjs/browser';

// Vite exposes VITE_* variables from the .env file at the workspace root
// (two levels up — configured via envDir in vite.config.ts)
const PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY  as string | undefined;
const SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID  as string | undefined;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined;

let initialised = false;

function init() {
  if (initialised) return;
  const key = PUBLIC_KEY || 'CQsZBUflJsvnFCIo5';
  emailjs.init({ publicKey: key });
  initialised = true;
}

export type LeadParams = {
  name:    string;
  email:   string;
  contact: string;
  course:  string;
  message: string;
};

/**
 * Send a lead email via EmailJS to techprathamit@gmail.com
 * Template variables: {{name}} {{email}} {{contact}} {{course}} {{message}} {{time}}
 */
export async function sendLeadEmail(params: LeadParams): Promise<void> {
  init();

  const serviceId  = SERVICE_ID  || 'service_cgqa90l';
  const templateId = TEMPLATE_ID || 'template_xt1ueuc';

  const result = await emailjs.send(serviceId, templateId, {
    name:    params.name.trim(),
    email:   params.email.trim(),
    contact: params.contact.trim(),
    course:  params.course || 'Not specified',
    message: params.message.trim(),
    time:    new Date().toLocaleString('en-IN', {
      dateStyle: 'full',
      timeStyle: 'short',
    }),
  });

  if (result.status !== 200) {
    throw new Error(`EmailJS returned status ${result.status}: ${result.text}`);
  }
}
