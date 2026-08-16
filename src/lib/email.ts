import { Resend } from "resend";

function env(name: string) {
  return process.env[name]?.trim().replace(/^["']|["']$/g, "");
}

function fromAddress() {
  return env("RESEND_FROM") || "";
}

export function isResendConfigured() {
  return Boolean(env("RESEND_API_KEY") && fromAddress());
}

export function isEmailConfigured() {
  return Boolean(isResendConfigured() && process.env.CONTACT_EMAIL);
}

export async function sendMail(options: {
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
}) {
  const apiKey = env("RESEND_API_KEY");
  const from = fromAddress();
  if (!apiKey || !from) {
    console.info("[email:dev]", { from, ...options });
    return { delivered: false, simulated: true };
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from,
    to: options.to,
    subject: options.subject,
    html: options.html,
    replyTo: options.replyTo,
  });

  if (error) {
    throw new Error(error.message);
  }

  return { delivered: true, simulated: false };
}
