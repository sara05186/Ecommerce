import { Injectable } from '@nestjs/common';
import nodemailer from 'nodemailer';
import { Attachment } from 'nodemailer/lib/mailer';
import { OTPTypeEnum } from '../enums/user.enum';
import { userRepo } from 'src/DB/Repo/user.repo';


@Injectable()
export class EmailService{
constructor(private readonly _userRepo:userRepo){

}
private generateHTMLEmail(subject:string, code:string|number) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${subject}</title>
  <style>
    body { margin: 0; padding: 0; background: #f4f4f5; font-family: 'Helvetica Neue', Arial, sans-serif; }
    .wrapper { padding: 40px 16px; }
    .card { max-width: 560px; margin: 0 auto; background: #ffffff; border-radius: 8px; overflow: hidden; }
    .header { background: #1a1a2e; padding: 28px 32px 24px; text-align: center; }
    .header .logo { color: #ffffff; font-size: 20px; font-weight: 600; margin: 0; }
    .body { padding: 36px 32px 28px; }
    .greeting { font-size: 15px; color: #111827; margin: 0 0 14px; }
    .msg { font-size: 14px; color: #4b5563; line-height: 1.65; margin: 0 0 28px; }
    .code-box { background: #f0f4ff; border: 1.5px dashed #a5b4fc; border-radius: 10px; padding: 20px; text-align: center; margin-bottom: 28px; }
    .code-label { font-size: 11px; color: #6b7280; text-transform: uppercase; letter-spacing: 1px; margin: 0 0 8px; }
    .code-value { font-size: 36px; font-weight: 700; letter-spacing: 8px; color: #1e1b4b; font-family: 'Courier New', monospace; margin: 0; }
    .note { font-size: 12px; color: #9ca3af; line-height: 1.6; margin: 0 0 24px; }
    .footer { border-top: 1px solid #f3f4f6; padding: 20px 32px; text-align: center; }
    .footer p { font-size: 11px; color: #9ca3af; line-height: 1.6; margin: 0; }
  </style>
</head>
<body>
  <div class="wrapper">
    <div class="card">
      <div class="header"><p class="logo">Social App</p></div>
      <div class="body">
        <p class="greeting">Hi,</p>
        <p class="msg">
          We received a request that requires verification. Use the code below to continue.
          This code is valid for <strong>10 minutes</strong> and can only be used once.
        </p>
        <div class="code-box">
          <p class="code-label">Your verification code</p>
          <p class="code-value">${code}</p>
        </div>
        <p class="note">
          If you didn't request this, you can safely ignore this email.
          Never share this code with anyone.
        </p>
      </div>
      <div class="footer">
        <p>© ${new Date().getFullYear()} MyApp Inc. · All rights reserved<br/>
        You're receiving this because you have an account with us.</p>
      </div>
    </div>
  </div>
</body>
</html>`;
}

private sendEmail = async ({ to, subject, html,text,attachments }:{ to:string|string[], subject:string, html?:string,text?:string,attachments?: Attachment[] }) => {
  const transporter = nodemailer.createTransport({
    secure: false, // use STARTTLS (upgrade connection to TLS after connecting)
    service: "gmail",
    auth: {
      user: process.env.MAIL_USER,
      pass: process.env.MAIL_PASS,
    },
  });

  try {
    const info = await transporter.sendMail({
      from: `"ECommerce" <${process.env.USER_EMAIL}>`, // sender address
      to, // list of recipients
      subject, // subject line
      html, // HTML body
      text,
      attachments

    });

    console.log("Message sent: %s", info.accepted);
    // Preview URL is only available when using an Ethereal test account
    console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
  } catch (err) {
    console.error("Error while sending mail:", err);
  }
}

private generateOTP() {
  return Math.ceil(Math.random() * 900000 + 100000);
}

async sendOtp(email: string,type:OTPTypeEnum) {
  const otp = this.generateOTP();

  await this._userRepo.updateOne({
    filter: {
      email,
    },
    update: {
      otp: {
        code: otp,
        expiresIn: Date.now() + 5 * 60 * 1000,
        type
      },
    },
  });

  await this.sendEmail({
    to: email,
    subject: 'Confirm your email',
    html:this.generateHTMLEmail(`${type} OTP`,otp),
  });
}
}