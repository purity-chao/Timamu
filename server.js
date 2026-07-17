import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import multer from 'multer';
import jwt from 'jsonwebtoken';
import { sendEmail } from './lib/email.js';
import { saveSubmission, getSubmissions, updateSubmission, deleteSubmission } from './lib/storage.js';
import { getGalleryImages, deleteGalleryImage } from './lib/gallery.js';

// Load environment variables
dotenv.config();
dotenv.config({ path: '.env.local' });

console.log('Environment Variables Check:');
console.log('- GMAIL_USER:', process.env.GMAIL_USER ? 'Set' : 'Missing');
console.log('- GMAIL_APP_PASSWORD:', process.env.GMAIL_APP_PASSWORD ? 'Set' : 'Missing');

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3003;

// JWT Secret and Admin Password
const JWT_SECRET = process.env.JWT_SECRET || 'timamu-super-secret-key-1234';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';

// Configure Multer for image uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, join(__dirname, 'public', 'images', 'gallery'));
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'img-' + uniqueSuffix + '-' + file.originalname.replace(/\s+/g, '-'));
  }
});

const upload = multer({ 
  storage: storage,
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Not an image! Please upload an image.'), false);
    }
  }
});

// Auth Middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  
  if (!token) return res.status(401).json({ message: 'Access denied. No token provided.' });
  
  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ message: 'Invalid token.' });
    req.user = user;
    next();
  });
};

// Middleware
app.use(cors());
app.use(express.json());

// Auth routes
app.post('/api/auth/login', (req, res) => {
  const { password } = req.body;
  if (password === ADMIN_PASSWORD) {
    const token = jwt.sign({ role: 'admin' }, JWT_SECRET, { expiresIn: '24h' });
    res.json({ token });
  } else {
    res.status(401).json({ message: 'Invalid password' });
  }
});

// Gallery routes (Public)
app.get('/api/gallery', (req, res) => {
  try {
    const images = getGalleryImages();
    res.json(images);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching gallery' });
  }
});

// Gallery routes (Protected)
app.post('/api/admin/gallery', authenticateToken, upload.single('image'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }
    res.json({ message: 'File uploaded successfully', file: req.file.filename });
  } catch (error) {
    res.status(500).json({ message: 'Error uploading file' });
  }
});

app.delete('/api/admin/gallery/:filename', authenticateToken, (req, res) => {
  try {
    const success = deleteGalleryImage(req.params.filename);
    if (success) {
      res.json({ message: 'Image deleted successfully' });
    } else {
      res.status(404).json({ message: 'Image not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Error deleting image' });
  }
});

// API Routes

// Contact form submission
app.post('/api/contact', async (req, res) => {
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
      to: process.env.ADMIN_EMAIL || 'info@timamu.co.ke',
      subject: `New Contact Inquiry: ${subject || 'General Inquiry'}`,
      html: emailHtml
    });

    if (!success) {
      console.error('Email send error:', error);
      return res.status(500).json({ 
        message: 'Failed to send email notification', 
        error: error 
      });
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
});

// Booking form submission
app.post('/api/booking', async (req, res) => {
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
      to: process.env.ADMIN_EMAIL || 'info@timamu.co.ke',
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
});

// Certificate registration submission
app.post('/api/register/certificate', async (req, res) => {
  try {
    const { 
      name, 
      email, 
      phone, 
      highestEducation, 
      kcseGrade, 
      studyMode,
      workExperience,
      message 
    } = req.body;

    // Validate required fields
    if (!name || !email || !highestEducation || !kcseGrade || !studyMode) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    // Send email notification
    const emailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #0e2a35;">New Certificate Program Registration</h2>
        <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
          <p><strong>Highest Education:</strong> ${highestEducation}</p>
          <p><strong>KCSE Grade:</strong> ${kcseGrade}</p>
          <p><strong>Preferred Study Mode:</strong> ${studyMode}</p>
          <p><strong>Work Experience:</strong> ${workExperience || 'Not specified'}</p>
        </div>
        ${message ? `
        <div style="background: #ffffff; padding: 20px; border-left: 4px solid #5c603a; margin: 20px 0;">
          <h3 style="margin-top: 0;">Additional Message:</h3>
          <p style="white-space: pre-wrap;">${message}</p>
        </div>
        ` : ''}
        <div style="background: #e5f0f2; padding: 15px; border-radius: 8px; margin: 20px 0;">
          <h4 style="margin-top: 0; color: #0e2a35;">Program Details:</h4>
          <p style="margin: 5px 0;"><strong>Program:</strong> Certificate in Psychological Counseling</p>
          <p style="margin: 5px 0;"><strong>Duration:</strong> 140 Hours / 4 Quarters</p>
          <p style="margin: 5px 0;"><strong>Tuition per Quarter:</strong> KES 45,000</p>
          <p style="margin: 5px 0;"><strong>Total per Quarter:</strong> KES 52,500 (including fees)</p>
        </div>
        <div style="background: #fff3cd; padding: 15px; border-radius: 8px; margin: 20px 0;">
          <p style="margin: 0; color: #856404;"><strong>Action Required:</strong> Please contact this applicant to discuss admission requirements and payment arrangements.</p>
        </div>
        <p style="color: #666; font-size: 12px; margin-top: 30px;">
          This registration was submitted from the Timamu Training & Counseling Centre website.
        </p>
      </div>
    `;

    const { success, error } = await sendEmail({
      to: process.env.ADMIN_EMAIL || 'info@timamu.co.ke',
      subject: `New Certificate Program Registration`,
      html: emailHtml
    });

    if (!success) {
      console.error('Email send error:', error);
      return res.status(500).json({ message: 'Failed to send email' });
    }

    // Store submission for admin dashboard
    const submission = {
      id: `certificate-${Date.now()}`,
      type: 'certificate',
      name,
      email,
      phone,
      highestEducation,
      kcseGrade,
      studyMode,
      workExperience,
      message,
      timestamp: new Date().toISOString(),
      processed: false
    };
    
    saveSubmission(submission);

    res.status(200).json({ 
      message: 'Certificate program registration submitted successfully',
      id: `certificate-${Date.now()}`
    });

  } catch (error) {
    console.error('Certificate registration error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Diploma registration submission
app.post('/api/register/diploma', async (req, res) => {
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
      to: process.env.ADMIN_EMAIL || 'info@timamu.co.ke',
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
});

// Admin dashboard routes
app.get('/api/submissions', authenticateToken, (req, res) => {
  try {
    const submissions = getSubmissions()
    res.status(200).json(submissions)
  } catch (error) {
    console.error('Error fetching submissions:', error)
    res.status(500).json({ message: 'Internal server error' })
  }
});

app.put('/api/submissions/:id', authenticateToken, (req, res) => {
  try {
    const { id } = req.params
    const { processed } = req.body
    const success = updateSubmission(id, { processed })
    
    if (success) {
      res.status(200).json({ message: 'Submission updated successfully' })
    } else {
      res.status(404).json({ message: 'Submission not found' })
    }
  } catch (error) {
    console.error('Error updating submission:', error)
    res.status(500).json({ message: 'Internal server error' })
  }
});

app.delete('/api/submissions/:id', authenticateToken, (req, res) => {
  try {
    const { id } = req.params
    const success = deleteSubmission(id)
    
    if (success) {
      res.status(200).json({ message: 'Submission deleted successfully' })
    } else {
      res.status(404).json({ message: 'Submission not found' })
    }
  } catch (error) {
    console.error('Error deleting submission:', error)
    res.status(500).json({ message: 'Internal server error' })
  }
});


// Serve static files from the React app in production
const distPath = join(__dirname, 'dist');
const publicPath = join(__dirname, 'public');
app.use(express.static(distPath));
app.use('/images', express.static(join(publicPath, 'images')));

// Handle React routing, return all requests to React app
app.get('*', (req, res) => {
  // If the request starts with /api, let it fall through to other routes (though they are defined before this)
  if (req.path.startsWith('/api')) {
    return res.status(404).json({ message: 'API route not found' });
  }
  res.sendFile(join(distPath, 'index.html'));
});

// Start server locally (Vercel manages the server in production)
if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`🚀 Timamu Backend Server running on port ${PORT}`);
    console.log(`📧 Email notifications enabled`);
    console.log(`📊 Admin dashboard available at http://localhost:${PORT}/admin`);
  });
}

export default app;
