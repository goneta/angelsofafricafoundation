import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT || "587"),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

interface DonationNotificationParams {
  user: { name: string | null; email: string };
  donation: {
    id: string;
    type: string;
    description?: string | null;
    amount?: number | null;
    itemType?: string | null;
    quantity?: number | null;
    paymentMethod?: string | null;
  };
}

export async function sendAdminDonationEmail(params: DonationNotificationParams) {
  const { user, donation } = params;

  if (!process.env.SMTP_USER || !process.env.ADMIN_EMAIL) return;

  const subject = `[ONG KIDS] Nouvelle donation - ${donation.type}`;
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #16a34a;">Nouvelle donation reçue</h2>
      <table style="width: 100%; border-collapse: collapse;">
        <tr>
          <td style="padding: 8px; border: 1px solid #e5e7eb;"><strong>Donateur</strong></td>
          <td style="padding: 8px; border: 1px solid #e5e7eb;">${user.name || "N/A"} (${user.email})</td>
        </tr>
        <tr>
          <td style="padding: 8px; border: 1px solid #e5e7eb;"><strong>Type de donation</strong></td>
          <td style="padding: 8px; border: 1px solid #e5e7eb;">${donation.type === "FINANCIAL" ? "Don financier" : "Don en nature"}</td>
        </tr>
        ${donation.type === "FINANCIAL" ? `
        <tr>
          <td style="padding: 8px; border: 1px solid #e5e7eb;"><strong>Montant</strong></td>
          <td style="padding: 8px; border: 1px solid #e5e7eb;">${donation.amount ? `${donation.amount.toLocaleString()} XOF` : "N/A"}</td>
        </tr>
        <tr>
          <td style="padding: 8px; border: 1px solid #e5e7eb;"><strong>Méthode de paiement</strong></td>
          <td style="padding: 8px; border: 1px solid #e5e7eb;">${donation.paymentMethod || "N/A"}</td>
        </tr>
        ` : `
        <tr>
          <td style="padding: 8px; border: 1px solid #e5e7eb;"><strong>Type d'article</strong></td>
          <td style="padding: 8px; border: 1px solid #e5e7eb;">${donation.itemType || "N/A"}</td>
        </tr>
        <tr>
          <td style="padding: 8px; border: 1px solid #e5e7eb;"><strong>Quantité</strong></td>
          <td style="padding: 8px; border: 1px solid #e5e7eb;">${donation.quantity || "N/A"}</td>
        </tr>
        `}
        ${donation.description ? `<tr><td style="padding: 8px; border: 1px solid #e5e7eb;"><strong>Description</strong></td><td style="padding: 8px; border: 1px solid #e5e7eb;">${donation.description}</td></tr>` : ""}
      </table>
      <p style="color: #6b7280; margin-top: 20px; font-size: 14px;">
        Connectez-vous au panneau d'administration pour traiter cette donation.
      </p>
    </div>
  `;

  await transporter.sendMail({
    from: process.env.SMTP_FROM,
    to: process.env.ADMIN_EMAIL,
    subject,
    html,
  });
}

export async function sendMessageNotificationEmail(params: {
  toEmail: string;
  fromName: string;
  preview: string;
}) {
  if (!process.env.SMTP_USER) return;

  await transporter.sendMail({
    from: process.env.SMTP_FROM,
    to: params.toEmail,
    subject: `[ONG KIDS] Nouveau message de ${params.fromName}`,
    html: `<p>Vous avez reçu un nouveau message de <strong>${params.fromName}</strong>:</p><blockquote>${params.preview}</blockquote>`,
  });
}
