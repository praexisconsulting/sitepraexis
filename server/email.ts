import nodemailer from "nodemailer";

let transporter: nodemailer.Transporter | null = null;

function getTransporter(): nodemailer.Transporter | null {
  if (transporter) return transporter;

  const host = process.env.SMTP_HOST;
  const port = process.env.SMTP_PORT;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !port || !user || !pass) {
    console.warn("SMTP not configured. Emails will be logged to console only.");
    return null;
  }

  transporter = nodemailer.createTransport({
    host,
    port: parseInt(port, 10),
    secure: parseInt(port, 10) === 465,
    auth: { user, pass },
  });

  return transporter;
}

interface ContactEmailData {
  name: string;
  email: string;
  company?: string | null;
  message: string;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export async function sendContactEmail(data: ContactEmailData): Promise<boolean> {
  const mailTo = process.env.MAIL_TO || "contato@praexisconsulting.com.br";
  const mailFrom = process.env.MAIL_FROM || process.env.SMTP_USER || "noreply@praexisconsulting.com.br";
  const now = new Date().toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" });

  const safeName = escapeHtml(data.name);
  const safeEmail = escapeHtml(data.email);
  const safeCompany = escapeHtml(data.company || "Não informada");
  const safeMessage = escapeHtml(data.message).replace(/\n/g, "<br>");

  const htmlBody = `
    <h2>Nova mensagem do site Praexis</h2>
    <table style="border-collapse:collapse;width:100%;max-width:600px;">
      <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Nome</td><td style="padding:8px;border-bottom:1px solid #eee;">${safeName}</td></tr>
      <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">E-mail</td><td style="padding:8px;border-bottom:1px solid #eee;">${safeEmail}</td></tr>
      <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Empresa</td><td style="padding:8px;border-bottom:1px solid #eee;">${safeCompany}</td></tr>
      <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Mensagem</td><td style="padding:8px;border-bottom:1px solid #eee;">${safeMessage}</td></tr>
      <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Data/Hora</td><td style="padding:8px;border-bottom:1px solid #eee;">${now}</td></tr>
      <tr><td style="padding:8px;font-weight:bold;">Origem</td><td style="padding:8px;">Formulário do site Praexis</td></tr>
    </table>
  `;

  const smtp = getTransporter();

  if (!smtp) {
    console.log("=== CONTACT EMAIL (SMTP not configured) ===");
    console.log(`To: ${mailTo}`);
    console.log(`From: ${mailFrom}`);
    console.log(`Name: ${data.name}`);
    console.log(`Email: ${data.email}`);
    console.log(`Company: ${data.company || "N/A"}`);
    console.log(`Message: ${data.message}`);
    console.log(`Date: ${now}`);
    console.log("============================================");
    return true;
  }

  try {
    await smtp.sendMail({
      from: `"Praexis Site" <${mailFrom}>`,
      to: mailTo,
      replyTo: data.email,
      subject: `[Praexis Site] Nova mensagem de ${escapeHtml(data.name)}`,
      html: htmlBody,
    });
    return true;
  } catch (error) {
    console.error("Failed to send email:", error);
    return false;
  }
}
