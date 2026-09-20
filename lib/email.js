import nodemailer from 'nodemailer';
import dns from 'dns';

// Force IPv4 resolution to prevent DigitalOcean IPv6 network timeout errors
dns.setDefaultResultOrder('ipv4first');

let transporter = null;

// Initialize email transporter
function initTransporter() {
  if (transporter) return transporter;

  const user = process.env.ZOHO_USER || 'info@timamu.co.ke';
  const pass = process.env.ZOHO_PASSWORD;

  if (!pass) {
    console.warn('⚠️ Email credentials missing: ZOHO_PASSWORD not set in environment.');
  }

  transporter = nodemailer.createTransport({
    host: 'smtp.zoho.com',
    port: 465,
    secure: true, // true for port 465
    auth: {
      user: user,
      pass: pass,
    },
    // Force IPv4 to prevent DigitalOcean ENETUNREACH errors on broken IPv6 routes
    family: 4 
  });

  return transporter;
}

export async function sendEmail({ to, subject, html }) {
  try {
    const transporter = initTransporter();
    
    // Check if credentials are set
    if (!process.env.ZOHO_PASSWORD) {
      return { success: false, error: 'Zoho credentials not found in environment' };
    }

    const senderEmail = process.env.ZOHO_USER || 'info@timamu.co.ke';

    const mailOptions = {
      from: `"Timamu Website" <${senderEmail}>`,
      to,
      subject,
      html,
    };

    const result = await transporter.sendMail(mailOptions);
    return { success: true, id: result.messageId };
  } catch (error) {
    console.error('Email send error:', error);
    // If it's an auth error, it might be due to bad credentials in the cached transporter
    if (error.code === 'EAUTH') {
      transporter = null; // Reset the global transporter variable
    }
    return { success: false, error: error.message };
  }
}

export async function testEmailConnection() {
  try {
    const transporter = initTransporter();
    await transporter.verify();
    return { success: true };
  } catch (error) {
    console.error('Email connection test failed:', error);
    return { success: false, error: error.message };
  }
}
