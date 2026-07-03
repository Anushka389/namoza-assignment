# Task 1 – Google Tag Manager (GTM) Event Schema

## Overview

This document defines the Google Tag Manager (GTM) event tracking strategy for the OrthoNow website. The goal is to capture meaningful user interactions that support marketing analysis, conversion tracking, and user behavior analysis in Google Analytics 4 (GA4).

---

# GTM Event Schema

| Event Name | Trigger Type | Key Parameters | GA4 Report / Audience |
|------------|--------------|----------------|-----------------------|
| booking_step_complete | Custom Event (dataLayer) | step_number, step_name, clinic_location, specialty | Funnel Exploration |
| booking_completed | Custom Event (Form Success) | booking_id, clinic_location, specialty, appointment_date | Conversions |
| call_now_clicked | Click Trigger | button_location, clinic_name, phone_number | Engagement Report |
| whatsapp_clicked | Link Click | page_name, clinic_location, source | User Engagement |
| patient_guide_download | Form Submit + File Download | patient_name, phone_number, pdf_name | Lead Generation |
| clinic_page_view | Page View | clinic_name, city, page_title | Pages & Screens Report |
| blog_scroll_25 | Scroll Depth (25%) | article_title, scroll_percent, author | Engagement Report |
| blog_scroll_50 | Scroll Depth (50%) | article_title, scroll_percent, author | Engagement Report |
| blog_scroll_75 | Scroll Depth (75%) | article_title, scroll_percent, author | Engagement Report |
| blog_scroll_100 | Scroll Depth (100%) | article_title, scroll_percent, author | Engaged Users Audience |

---

# Booking Funnel Tracking

The appointment booking process consists of three steps.

## Step 1

**User Action**

- Select Clinic Location
- Select Specialty

**Trigger**

Custom dataLayer Event

---

## Step 2

**User Action**

- Enter Name
- Enter Phone Number
- Select Preferred Date

**Trigger**

Custom dataLayer Event

---

## Step 3

**User Action**

- Confirm Appointment

**Trigger**

Custom dataLayer Event

---

# Funnel Visualization in GA4

```
Landing Page
      │
      ▼
Booking Step 1
      │
      ▼
Booking Step 2
      │
      ▼
Booking Step 3
      │
      ▼
Appointment Confirmed
```

Using GA4 Funnel Exploration, the marketing team can identify where users abandon the booking process and optimize those steps to improve conversions.

---

# Google Ads Conversion

## Selected Conversion

**booking_completed**

### Reason

I selected **booking_completed** as the primary Google Ads conversion because it directly represents a successful appointment booking, which is the main business objective.

Other interactions such as phone clicks or WhatsApp clicks indicate interest but do not guarantee that a consultation has been booked. Optimizing Google Ads for completed bookings provides higher-quality conversion data and helps improve campaign performance.

---

# Notes

- All custom events are pushed to the `window.dataLayer` by the front-end application.
- Google Tag Manager listens for these custom events and forwards them to Google Analytics 4.
- Step-level tracking enables accurate funnel analysis and helps identify user drop-off during the booking process.