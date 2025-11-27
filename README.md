# Krushna Prasad Dash - Portfolio Website

A modern, dynamic portfolio website showcasing education, projects, skills, and interests.

## Features

- **Dynamic Home Page**: Animated typing text and interactive tree structure
- **Education Timeline**: Visual tree structure showing educational journey
- **Projects Showcase**: Detailed project information with technologies used
- **Skills Display**: Animated skill progress bars
- **Resume Section**: Downloadable resume with contact functionality
- **Contact Form**: Email integration for direct communication
- **AI Chatbot**: Intelligent assistant limited to provided information
- **Responsive Design**: Works seamlessly on all devices

## Setup Instructions

### 1. Add Your Photo

Replace the placeholder image in `index.html`:
- Find the line: `<img src="https://via.placeholder.com/400x400?text=Your+Photo" ...>`
- Replace with your actual photo path: `<img src="path/to/your/photo.jpg" ...>`

### 2. Configure EmailJS for Contact Form

The contact form uses EmailJS to send emails. Follow these steps:

1. **Sign up for EmailJS**:
   - Go to [https://www.emailjs.com/](https://www.emailjs.com/)
   - Create a free account

2. **Create an Email Service**:
   - Go to Email Services in your dashboard
   - Add a new service (Gmail, Outlook, etc.)
   - Follow the setup instructions

3. **Create an Email Template**:
   - Go to Email Templates
   - Create a new template
   - Use these variables in your template:
     - `{{to_email}}` - Recipient email (krushnaprasad2007@gmail.com)
     - `{{from_name}}` - Sender's name
     - `{{from_email}}` - Sender's email
     - `{{subject}}` - Email subject
     - `{{message}}` - Email message

4. **Get Your Credentials**:
   - Go to Account → General
   - Copy your Public Key
   - Note your Service ID and Template ID

5. **Update script.js**:
   - Replace `YOUR_PUBLIC_KEY` with your EmailJS Public Key
   - Replace `YOUR_SERVICE_ID` with your Service ID
   - Replace `YOUR_TEMPLATE_ID` with your Template ID

### 3. Add Social Media Links

Update the LinkedIn and GitHub links in `script.js`:
- When you click on LinkedIn/GitHub links, you'll be prompted to enter URLs
- Or directly update the href attributes in the HTML

### 4. Run the Website

Simply open `index.html` in your web browser, or use a local server:

```bash
# Using Python
python -m http.server 8000

# Using Node.js (if you have http-server installed)
npx http-server

# Using PHP
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

## File Structure

```
Project_Kanha/
├── index.html      # Main HTML file
├── styles.css      # All styling
├── script.js       # JavaScript functionality
└── README.md       # This file
```

## Customization

### Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --primary-color: #6366f1;
    --secondary-color: #8b5cf6;
    --accent-color: #ec4899;
    /* ... */
}
```

### Content
All content can be edited directly in `index.html`:
- Education details
- Project descriptions
- Skills and interests
- Resume content

### Chatbot Knowledge Base
The chatbot's knowledge base is in `script.js` in the `knowledgeBase` object. Add or modify entries to expand the chatbot's knowledge.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Technologies Used

- HTML5
- CSS3 (with CSS Grid and Flexbox)
- JavaScript (ES6+)
- EmailJS (for email functionality)
- Font Awesome (for icons)

## Notes

- The website is fully responsive and works on mobile devices
- All animations are CSS-based for smooth performance
- The chatbot is limited to the information provided in the knowledge base
- Email functionality requires EmailJS setup (free tier available)

## Support

For any issues or questions, contact: krushnaprasad2007@gmail.com

