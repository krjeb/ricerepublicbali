import { data } from 'react-router';
import type { ActionFunctionArgs } from 'react-router';
import nodemailer from 'nodemailer';

type FormDataValue = FormDataEntryValue | null;

function asString(value: FormDataValue): string {
  return typeof value === 'string' ? value.trim() : '';
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function handleContactAction({ request }: ActionFunctionArgs) {
  if (request.method !== 'POST') {
    return data({ error: 'Method not allowed.' }, { status: 405 });
  }

  const formData = await request.formData();
  const name = asString(formData.get('name'));
  const email = asString(formData.get('email'));
  const message = asString(formData.get('message'));

  if (!name || !email || !message) {
    return data(
      { error: 'Please complete all required fields.' },
      { status: 400 }
    );
  }

  if (!isValidEmail(email)) {
    return data(
      { error: 'Please enter a valid email address.' },
      { status: 400 }
    );
  }

  const toEmail = process.env.CONTACT_TO_EMAIL || 'kristhajeb@gmail.com';
  const gmailUser = process.env.GMAIL_USER;
  const gmailPassword = process.env.GMAIL_PASSWORD;

  if (!gmailUser || !gmailPassword) {
    return data(
      {
        error:
          'Email service is not configured yet. Set GMAIL_USER and GMAIL_PASSWORD in your server environment.',
      },
      { status: 500 }
    );
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: gmailUser,
      pass: gmailPassword,
    },
  });

  try {
    await transporter.sendMail({
      from: gmailUser,
      to: toEmail,
      replyTo: email,
      subject: `Message from ${name} via ricerepublicbali.com`,
      text: [`Name: ${name}`, `Email: ${email}`, '', 'Message:', message].join(
        '\n'
      ),
    });

    return data({
      ok: true,
      message: 'Thanks! Your message has been received.',
    });
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : 'Unknown error';
    console.error('Gmail SMTP error:', errorMessage);
    return data(
      { error: "Your message wasn't sent. Please try again." },
      { status: 502 }
    );
  }
}
