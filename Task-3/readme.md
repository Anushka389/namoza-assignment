# Namoza Developer Assignment

## Candidate Details

**Name:** Anushka Shukla

**Role:** Developer – Position 1 (Client Web + Martech)

---

# Assignment Overview

This repository contains the solution for the Namoza Developer Assignment. The assignment consists of three tasks focused on Google Tag Manager (GTM), frontend development, and CRM integration design.

---

# Repository Structure

```
Namoza-Assignment/
│
├── README.md
│
├── Task-1
│   ├── GTM-Schema.md
│   └── booking-datalayer.md
│
├── Task-2
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── Task-3
│   └── Integration.md
│
└── pagespeed-score.png
```

---

# Task 1 – GTM Event Schema

Created a complete Google Tag Manager event tracking schema for the OrthoNow website.

Included:

- GTM Event Schema
- Booking Funnel Tracking
- dataLayer JSON for each booking step
- Google Ads Conversion recommendation

---

# Task 2 – Landing Page

Developed a responsive healthcare landing page using:

- HTML5
- CSS3
- Vanilla JavaScript

### Features

- Mobile Responsive Design
- Conversion-focused layout
- Name & Phone consultation form
- Preferred Clinic selection
- Phone number validation
- Thank You state without page reload
- GTM `window.dataLayer.push()` implementation
- Clean and maintainable code

---

# GTM Event Example

```javascript
window.dataLayer.push({
  event: "consultation_form_submitted",
  patient_name: "Anushka Shukla",
  phone_number: "9876543210",
  preferred_clinic: "Bengaluru"
});
```

---

# Task 3 – Integration Design

Designed an end-to-end architecture integrating:

- Landing Page
- Backend API
- HubSpot CRM
- Karix WhatsApp Business API
- Google Ads Conversion Tracking

Also explained:

- Contact deduplication using phone number
- Failure handling strategy
- WhatsApp SLA monitoring

---

# Technologies Used

- HTML5
- CSS3
- JavaScript (ES6)
- Google Tag Manager (GTM)
- Google Analytics 4 (GA4)
- HubSpot CRM
- Google Ads
- Karix WhatsApp Business API
- Git & GitHub

---

# How to Run

1. Clone the repository.

```bash
git clone <repository-url>
```

2. Open the project folder.

3. Open `Task-2/index.html` in your browser.

OR

Use the Live Server extension in Visual Studio Code.

---

# Author

**Anushka Shukla**

Developer Assignment Submission for **Namoza**