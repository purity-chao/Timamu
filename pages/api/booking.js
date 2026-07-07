import { saveSubmission } from '../../lib/storage';
import { sendEmail } from '../../lib/email';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const { name, email, phone, preferredDate, preferredTime, sessionType, message } = req.body;

    // Validate required fields
    if (!name || !email || !sessionType) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    // Send email notification
    const emailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #0e2a35;">New Therapy Session Booking Request</h2>
        <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
          <p><strong>Session Type:</strong> ${sessionType}</p>
          <p><strong>Preferred Date:</strong> ${preferredDate || 'Not specified'}</p>
          <p><strong>Preferred Time:</strong> ${preferredTime || 'Not specified'}</p>
        </div>
        ${message ? `
        <div style="background: #ffffff; padding: 20px; border-left: 4px solid #5c603a; margin: 20px 0;">
          <h3 style="margin-top: 0;">Additional Message:</h3>
          <p style="white-space: pre-wrap;">${message}</p>
        </div>
        ` : ''}
        <div style="background: #fff3cd; padding: 15px; border-radius: 8px; margin: 20px 0;">
          <p style="margin: 0; color: #856404;"><strong>Action Required:</strong> Please contact this client to confirm the booking and arrange payment.</p>
        </div>
        <p style="color: #666; font-size: 12px; margin-top: 30px;">
          This booking request was sent from the Timamu Training & Counseling Centre website.
        </p>
      </div>
    `;

    const { success, error } = await sendEmail({
      to: 'lawrianmseri.m@gmail.com',
      subject: `New Therapy Session Booking Request`,
      html: emailHtml
    });

    if (!success) {
      console.error('Email send error:', error);
      return res.status(500).json({ message: 'Failed to send email' });
    }

    // Store submission for admin dashboard
    const submission = {
      id: `booking-${Date.now()}`,
      type: 'booking',
      name,
      email,
      phone,
      sessionType,
      preferredDate,
      preferredTime,
      message,
      timestamp: new Date().toISOString(),
      processed: false
    };
    
    saveSubmission(submission);

    res.status(200).json({ 
      message: 'Booking request submitted successfully',
      id: `booking-${Date.now()}`
    });

  } catch (error) {
    console.error('Booking form error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
}
