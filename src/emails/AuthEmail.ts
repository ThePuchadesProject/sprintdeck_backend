import nodemailer from "nodemailer";
import { transporter } from "../config/nodemailer";

interface IEmail {
  email: string;
  name: string;
  token: string;
}
export class AuthEmail {
  static sendConfirmationEmail = async (user: IEmail) => {
    const info = await transporter.sendMail({
      from: "SprintDeck <admin@sprintdeck.com>",
      to: user.email,
      subject: "SprintDeck - Confirm your account",
      text: "SprintDeck - Confirm your account",
      html: `<p>Hello ${user.name}, you have created your account on SprintDeck. Everything is almost ready; you just need to confirm your account.</p>
      <p>Visit the following link:</p>
      <a href="${process.env.FRONTEND_URL}/auth/confirm-account">Confirm account</a>
      <p>And enter the code: <b>${user.token}</b></p>
      <p>This token expires in 10 minutes</p>
      `,
    });

    console.log("Message sent", info.messageId);
    const previewUrl = nodemailer.getTestMessageUrl(info);
    if (previewUrl) console.log("Preview URL:", previewUrl);
  };

  static sendPasswordResetToken = async (user: IEmail) => {
    const info = await transporter.sendMail({
      from: "SprintDeck <admin@sprintdeck.com>",
      to: user.email,
      subject: "SprintDeck - Reset your password",
      text: "SprintDeck - Reset your password",
      html: `<p>Hello ${user.name}, you have requested to reset your password.</p>
      <p>Visit the following link:</p>
      <a href="${process.env.FRONTEND_URL}/auth/new-password">Reset Password</a>
      <p>And enter the code: <b>${user.token}</b></p>
      <p>This token expires in 10 minutes</p>
      `,
    });

    console.log("Message sent", info.messageId);
    const previewUrl = nodemailer.getTestMessageUrl(info);
    if (previewUrl) console.log("Preview URL:", previewUrl);
  };
}
