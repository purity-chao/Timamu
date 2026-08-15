import { Resend } from 'resend';

let resendClient = null;

function getResendClient() {
  if (resendClient) return resendClient;
  
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn('⚠️ RESEND_API_KEY is not set in environment.');
  } else {
    resendClient = new Resend(apiKey);
  }
  return resendClient;
}

export async function sendEmail({ to, subject, html }) {
  try {
    const resend = getResendClient();
    
    if (!resend) {
      return { success: false, error: 'RESEND_API_KEY not found in environment' };
    }

    // You MUST send from the domain you just verified!
    const fromEmail = process.env.EMAIL_FROM || 'info@timamu.co.ke';

    const { data, error } = await resend.emails.send({
      from: `Timamu Website <${fromEmail}>`,
      to: [to],
      subject: subject,
      html: html,
    });

    if (error) {
      console.error('Resend API error:', error);
      return { success: false, error: error.message };
    }

    return { success: true, id: data.id };
  } catch (error) {
    console.error('Email send error:', error);
    return { success: false, error: error.message };
  }
}

export async function testEmailConnection() {
  const resend = getResendClient();
  if (!resend) {
    return { success: false, error: 'RESEND_API_KEY not found' };
  }
  return { success: true };
}
