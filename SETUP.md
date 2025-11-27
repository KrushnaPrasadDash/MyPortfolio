# Quick Setup Guide

## Step 1: Add Your Photo

1. Place your photo in the project folder (e.g., `photo.jpg`)
2. Open `config.js`
3. Update the `PROFILE_PHOTO` path:
   ```javascript
   PROFILE_PHOTO: 'photo.jpg' // or 'images/photo.jpg' if in a folder
   ```

## Step 2: Configure EmailJS (Optional but Recommended)

### Why EmailJS?
EmailJS allows the contact form to send emails directly from the website without a backend server.

### Setup Steps:

1. **Create Account**: Go to [https://www.emailjs.com/](https://www.emailjs.com/) and sign up (free)

2. **Add Email Service**:
   - Dashboard → Email Services → Add New Service
   - Choose your email provider (Gmail recommended)
   - Follow the authentication steps
   - **Copy the Service ID**

3. **Create Email Template**:
   - Dashboard → Email Templates → Create New Template
   - Template should include:
     ```
     To: {{to_email}}
     From: {{from_name}} <{{from_email}}>
     Subject: {{subject}}
     
     Message:
     {{message}}
     ```
   - **Copy the Template ID**

4. **Get Public Key**:
   - Dashboard → Account → General
   - **Copy the Public Key**

5. **Update config.js**:
   ```javascript
   EMAILJS: {
       PUBLIC_KEY: 'your-public-key-here',
       SERVICE_ID: 'your-service-id-here',
       TEMPLATE_ID: 'your-template-id-here',
       TO_EMAIL: 'krushnaprasad2007@gmail.com'
   }
   ```

### Note:
If you don't set up EmailJS, the contact form will use a mailto link as a fallback (opens your default email client).

## Step 3: Add Social Media Links

Open `config.js` and update:
```javascript
SOCIAL: {
    LINKEDIN: 'https://www.linkedin.com/in/your-profile',
    GITHUB: 'https://github.com/your-username'
}
```

## Step 4: Test Your Website

1. Open `index.html` in your web browser
2. Or use a local server:
   ```bash
   # Python
   python -m http.server 8000
   
   # Node.js
   npx http-server
   ```
3. Visit `http://localhost:8000`

## Troubleshooting

### Contact form not working?
- Check if EmailJS is properly configured in `config.js`
- Check browser console for errors
- Make sure you've verified your email service in EmailJS

### Photo not showing?
- Check the file path in `config.js`
- Make sure the image file exists in the specified location
- Use relative paths (e.g., `photo.jpg` or `images/photo.jpg`)

### Chatbot not responding?
- The chatbot only knows information provided in the knowledge base
- Check `script.js` for the `knowledgeBase` object to see available topics

## Need Help?

Contact: krushnaprasad2007@gmail.com

