# Timamu Backend Setup Guide

This guide will help you set up the complete backend system for the Timamu Training & Counseling Centre website.

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Gmail account for email notifications (free)
- Sanity.io account (optional, for content management)

## Quick Setup

### 1. Environment Variables

Create a `.env.local` file in the root directory:

```bash
# Copy the example file
cp .env.example .env.local
```

Edit `.env.local` and add your Gmail and app password:

```env
GMAIL_USER=your_gmail_address@gmail.com
GMAIL_APP_PASSWORD=your_gmail_app_password_here
```

### 2. Get Gmail App Password

1. Go to [Google App Passwords](https://myaccount.google.com/apppasswords)
2. Sign in with your Gmail account
3. Select "Mail" for the app
4. Select "Other (Custom name)" for the device
5. Enter "Timamu Website" as the name
6. Copy the 16-character app password
7. Add your Gmail and app password to `.env.local` file

### 3. Install Dependencies

```bash
npm install
```

### 4. Run the Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Features Implemented

### ✅ Form Submissions
- **Contact Form**: General inquiries sent to `chaopurity104@gmail.com`
- **Booking Form**: Therapy session requests with date/time preferences
- **Registration Forms**: Certificate and Diploma program applications

### ✅ Email Notifications
- All submissions trigger email notifications to admin
- Professional HTML email templates
- Detailed submission information included
- **FREE** Gmail integration (no API costs)

### ✅ Admin Dashboard
- Access at `http://localhost:3000/admin`
- View all submissions in one place
- Filter by type (contact, booking, registrations)
- Search functionality
- Mark submissions as processed
- Export submissions to CSV
- Delete unwanted submissions

### ✅ Content Management (Sanity.io)
- Course management schemas ready
- Service management schemas ready
- Site settings configuration
- (Optional: Set up Sanity project to use)

## File Structure

```
├── pages/
│   ├── api/
│   │   ├── contact.js              # Contact form endpoint
│   │   ├── booking.js             # Booking form endpoint
│   │   ├── register/
│   │   │   ├── certificate.js     # Certificate registration
│   │   │   └── diploma.js         # Diploma registration
│   │   ├── submissions.js         # Get all submissions
│   │   └── submissions/[id].js    # Update/delete submissions
│   └── admin/
│       └── index.js               # Admin dashboard
├── src/
│   └── components/
│       ├── ContactForm.jsx         # Contact form component
│       ├── BookingForm.jsx         # Booking form component
│       └── RegistrationForm.jsx    # Registration form component
├── lib/
│   └── storage.js                # File-based storage system
├── sanity/
│   └── schemas/                  # Sanity CMS schemas
└── data/
    └── submissions.json           # Stored submissions
```

## Testing the System

### 1. Test Contact Form
1. Go to `http://localhost:3000/contact`
2. Fill out the contact form
3. Check email at `chaopurity104@gmail.com`
4. View submission in admin dashboard

### 2. Test Booking Form
1. Go to `http://localhost:3000/contact`
2. Fill out the booking form
3. Check email notification
4. Verify submission appears in admin dashboard

### 3. Test Registration Forms
1. Go to `http://localhost:3000/contact`
2. Fill out certificate or diploma registration
3. Check email with program details
4. Verify in admin dashboard

### 4. Test Admin Dashboard
1. Go to `http://localhost:3000/admin`
2. View all submissions
3. Try filtering and searching
4. Mark submissions as processed
5. Export to CSV
6. Test delete functionality

## Production Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Connect repository to Vercel
3. Add environment variables in Vercel dashboard:
   - `GMAIL_USER`
   - `GMAIL_APP_PASSWORD`
4. Deploy

### VPS (DigitalOcean, Linode, AWS EC2, etc.)

For a VPS, we recommend using **PM2** to manage the process and **Nginx** as a reverse proxy.

#### 1. Server Preparation
```bash
# Install Node.js & PM2
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
sudo npm install -g pm2
```

#### 2. Deploy Code
```bash
# Clone and Install
git clone <your-repo-url>
cd Timamu
npm install

# Build the frontend
npm run build
```

#### 3. Manage with PM2
We've included an `ecosystem.config.cjs` file for easy management:
```bash
# Start the application
pm2 start ecosystem.config.cjs

# Save the process list so it starts on reboot
pm2 save
pm2 startup
```

#### 4. Nginx Configuration (Recommended)
To serve the app on port 80/443 with SSL, create an Nginx config:
```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:3003;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### Environment Variables for Production

Make sure to add these in your hosting platform:

```env
GMAIL_USER=your_gmail_address@gmail.com
GMAIL_APP_PASSWORD=your_gmail_app_password_here
```

## Customization

### Change Admin Email
Edit the email address in these files:
- `pages/api/contact.js`
- `pages/api/booking.js`
- `pages/api/register/certificate.js`
- `pages/api/register/diploma.js`

Change `chaopurity104@gmail.com` to your desired admin email.

### Customize Email Templates
Each API route contains HTML email templates that can be customized:
- Modify the `html` content in each API file
- Update colors, styling, and content as needed

### Add Form Fields
1. Update the form validation schema in the React component
2. Add the new field to the form JSX
3. Include the field in the API route
4. Update the email template

## Security Notes

- Always validate input on both client and server side
- Consider adding rate limiting to prevent spam
- Use HTTPS in production
- Keep API keys secure and never commit them to git

## Troubleshooting

### Emails Not Sending
- Ensure you are using a **Google App Password**, NOT your regular Gmail password.
- Verify that `GMAIL_USER` and `GMAIL_APP_PASSWORD` are correctly set in `.env.local`.
- Check if 2-Step Verification is still enabled on your Google account.
- Check console for detailed error messages.

### Submissions Not Appearing
- Check file permissions in `data/` directory
- Verify API routes are working
- Check browser console for JavaScript errors

### Admin Dashboard Not Loading
- Ensure `npm run dev` is running
- Check for JavaScript errors in browser console
- Verify API endpoints are accessible

## Next Steps

Once the MVP is working, consider adding:
- User authentication
- Payment processing (M-Pesa API)
- Calendar integration
- Automated email responses
- Database migration (PostgreSQL/MongoDB)
- SMS notifications

## Support

For issues or questions:
1. Check the browser console for errors
2. Verify environment variables are set correctly
3. Ensure all dependencies are installed
4. Check that the development server is running
