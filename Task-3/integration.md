# Task 3 – Integration Design

## Integration Architecture

When a patient submits the consultation form, the request should first be sent from the landing page to a secure backend API instead of directly to HubSpot. The backend becomes the central point for validation, logging, and integration with external services.

The flow would be:

Landing Page → Backend API → HubSpot CRM → Karix WhatsApp API → Google Ads Conversion

When the form is submitted, the backend validates the patient's details and checks whether a contact with the same phone number already exists in HubSpot. Since HubSpot's default deduplication works on email rather than phone number, I would first search for the contact using the HubSpot CRM Search API with the phone number. If a matching contact is found, I would update that record. Otherwise, I would create a new contact.

The contact will include the following properties:

- Name
- Phone Number
- Preferred Clinic
- Source = Google Ads – Consultation Landing Page
- Lead Status = New Enquiry

After HubSpot successfully creates or updates the contact, the backend triggers Karix's WhatsApp Business API to send an enquiry confirmation message to the patient. Once the CRM operation is successful, the backend also sends the `consultation_form_submitted` conversion to Google Ads using the Google Ads Conversion Tracking API (or Enhanced Conversions, depending on the implementation). This ensures that Google Ads optimizes campaigns based on actual consultation enquiries rather than simple page visits.

## Biggest Failure Point

The biggest risk is duplicate or inconsistent patient records because HubSpot does not automatically deduplicate contacts using phone numbers. If two submissions contain the same phone number but different names, duplicate contacts could be created unless the backend performs a phone-number search before creating a new record.

To prevent this, every submission should first query HubSpot by phone number. If a contact already exists, the backend updates the existing record instead of creating a new one. All API requests and responses should also be logged for troubleshooting.

## WhatsApp SLA (Within 2 Minutes)

The WhatsApp confirmation depends on the availability of the backend, HubSpot API, Karix API, and network connectivity. Delays in any of these services could affect the two-minute SLA.

To improve reliability, the backend should place WhatsApp requests into a message queue (such as BullMQ or RabbitMQ) and implement automatic retries for temporary failures. API response times, delivery status, and failed requests should be monitored using application logs and dashboards. If message delivery fails after multiple retries, the system should generate an alert so that the support team can manually follow up with the patient.