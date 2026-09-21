import nodemailer from 'nodemailer';
import { getTransporter } from '../config/email';
import { env } from '../config/env';
import {
  welcomeEmailTemplate,
  resetPasswordEmailTemplate,
  menuCreatedEmailTemplate,
} from '../utils/email-templates';

export async function sendWelcomeEmail(to: string, name: string): Promise<void> {
  const transporter = await getTransporter();
  const info = await transporter.sendMail({
    from: env.EMAIL_FROM,
    to,
    subject: 'Bienvenido al servicio de catering',
    html: welcomeEmailTemplate(name),
  });

  if (env.NODE_ENV !== 'production') {
    console.log('📧 Vista previa:', nodemailer.getTestMessageUrl(info));
  }
}

export async function sendResetPasswordEmail(
  to: string,
  name: string,
  resetUrl: string,
): Promise<void> {
  const transporter = await getTransporter();
  const info = await transporter.sendMail({
    from: env.EMAIL_FROM,
    to,
    subject: 'Recuperar contraseña',
    html: resetPasswordEmailTemplate(name, resetUrl),
  });

  if (env.NODE_ENV !== 'production') {
    console.log('📧 Vista previa:', nodemailer.getTestMessageUrl(info));
  }
}

export async function sendMenuCreatedEmail(
  to: string,
  name: string,
  menuName: string,
): Promise<void> {
  const transporter = await getTransporter();
  const info = await transporter.sendMail({
    from: env.EMAIL_FROM,
    to,
    subject: 'Menú agregado al catálogo de catering',
    html: menuCreatedEmailTemplate(name, menuName),
  });

  if (env.NODE_ENV !== 'production') {
    console.log('📧 Vista previa:', nodemailer.getTestMessageUrl(info));
  }
}
