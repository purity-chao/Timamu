import { saveSubmission } from '../../lib/storage';
import { sendEmail } from '../../lib/email';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const { name, email, phone, message, subject } = req.body;

    // Validate required fields
    if (!name || !email || !message) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    // Send email notification
    const emailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #0e2a35;">New Contact Inquiry from Timamu Website</h2>
        <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
          <p><strong>Subject:</strong> ${subject || 'General Inquiry'}</p>
        </div>
        <div style="background: #ffffff; padding: 20px; border-left: 4px solid #5c603a; margin: 20px 0;">
          <h3 style="margin-top: 0;">Message:</h3>
          <p style="white-space: pre-wrap;">${message}</p>
        </div>
        <p style="color: #666; font-size: 12px; margin-top: 30px;">
          This message was sent from the Timamu Training & Counseling Centre website contact form.
        </p>
      </div>
    `;

    const { success, error } = await sendEmail({
      to: 'lawrianmseri.m@gmail.com',
      subject: `New Contact Inquiry: ${subject || 'General Inquiry'}`,
      html: emailHtml
    });

    if (!success) {
      console.error('Email send error:', error);
      return res.status(500).json({ message: 'Failed to send email' });
    }

    // Store submission for admin dashboard
    const submission = {
      id: `contact-${Date.now()}`,
      type: 'contact',
      name,
      email,
      phone,
      subject,
      message,
      timestamp: new Date().toISOString(),
      processed: false
    };
    
    saveSubmission(submission);

    res.status(200).json({ 
      message: 'Contact form submitted successfully',
      id: `contact-${Date.now()}`
    });

  } catch (error) {
    console.error('Contact form error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
}
