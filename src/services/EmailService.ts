"use server"
import { ReactElement } from "react";
import { Resend } from 'resend';
const resend = new Resend(process.env.RESEND_API_KEY);

export async function send(template: ReactElement, subject: string, to: string, from: string) {
  console.log('sending email')
  const config = {
    from: `${from} ${process.env.NEXT_PUBLIC_EMAIL_DOMAIN}`,
    to: `${to}`,
    subject: subject,
    react: template,
  }
  console.log('config set', config)
  await resend.emails.send(config).catch((e) => {
    console.error('error sending email')
    console.error(e);
  })

  console.log('email sent')

}
