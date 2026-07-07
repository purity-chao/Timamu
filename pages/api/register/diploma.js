import { saveSubmission } from '../../../lib/storage';
import { sendEmail } from '../../../lib/email';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const { 
      name, 
      email, 
      phone, 
      highestEducation, 
      kcseGrade, 
      studyMode,
      workExperience,
      certificateInCounseling,
      message 
    } = req.body;

    // Validate required fields
    if (!name || !email || !highestEducation || !kcseGrade || !studyMode) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    // Send email notification
    const emailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #0e2a35;">New Diploma Program Registration</h2>
        <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
          <p><strong>Highest Education:</strong> ${highestEducation}</p>
          <p><strong>KCSE Grade:</strong> ${kcseGrade}</p>
          <p><strong>Preferred Study Mode:</strong> ${studyMode}</p>
          <p><strong>Work Experience:</strong> ${workExperience || 'Not specified'}</p>
          <p><strong>Do you have a Certificate in Counseling?</strong> ${certificateInCounseling || 'Not specified'}</p>
        </div>
        ${message ? `
        <div style="background: #ffffff; padding: 20px; border-left: 4px solid #5c603a; margin: 20px 0;">
          <h3 style="margin-top: 0;">Additional Message:</h3>
          <p style="white-space: pre-wrap;">${message}</p>
        </div>
        ` : ''}
        <div style="background: #e5f0f2; padding: 15px; border-radius: 8px; margin: 20px 0;">
          <h4 style="margin-top: 0; color: #0e2a35;">Program Details:</h4>
          <p style="margin: 5px 0;"><strong>Program:</strong> Diploma in Psychological Counseling</p>
          <p style="margin: 5px 0;"><strong>Duration:</strong> 18 Months / 5 Semesters</p>
          <p style="margin: 5px 0;"><strong>Tuition per Semester:</strong> KES 22,000</p>
          <p style="margin: 5px 0;"><strong>TVET Exam Fees:</strong> KES 12,000</p>
          <p style="margin: 5px 0;"><strong>Practicum Supervision:</strong> KES 5,000</p>
          <p style="margin: 5px 0;"><strong>Total per Semester:</strong> KES 39,000</p>
        </div>
        <div style="background: #fff3cd; padding: 15px; border-radius: 8px; margin: 20px 0;">
          <p style="margin: 0; color: #856404;"><strong>Action Required:</strong> Please contact this applicant to discuss admission requirements and TVET accreditation process.</p>
        </div>
        <p style="color: #666; font-size: 12px; margin-top: 30px;">
          This registration was submitted from the Timamu Training & Counseling Centre website.
        </p>
      </div>
    `;

    const { success, error } = await sendEmail({
      to: 'lawrianmseri.m@gmail.com',
      subject: `New Diploma Program Registration`,
      html: emailHtml
    });

    if (!success) {
      console.error('Email send error:', error);
      return res.status(500).json({ message: 'Failed to send email' });
    }

    // Store submission for admin dashboard
    const submission = {
      id: `diploma-${Date.now()}`,
      type: 'diploma',
      name,
      email,
      phone,
      highestEducation,
      kcseGrade,
      studyMode,
      workExperience,
      certificateInCounseling,
      message,
      timestamp: new Date().toISOString(),
      processed: false
    };
    
    saveSubmission(submission);

    res.status(200).json({ 
      message: 'Diploma program registration submitted successfully',
      id: `diploma-${Date.now()}`
    });

  } catch (error) {
    console.error('Diploma registration error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
}
