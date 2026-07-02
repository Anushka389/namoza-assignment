## Step 1

```javascript
window.dataLayer = window.dataLayer || [];

window.dataLayer.push({
  event: "booking_step_complete",
  step_number: 1,
  step_name: "location_specialty_selected",
  clinic_location: "Bengaluru",
  specialty: "Orthopaedics"
});
```

## Step 2

```javascript
window.dataLayer.push({
  event: "booking_step_complete",
  step_number: 2,
  step_name: "patient_details_entered",
  patient_name: "Rahul Sharma",
  phone: "9876543210",
  preferred_date: "2026-07-15"
});
```

## Step 3

```javascript
window.dataLayer.push({
  event: "booking_step_complete",
  step_number: 3,
  step_name: "booking_confirmed",
  booking_id: "BK45879",
  clinic_location: "Bengaluru",
  specialty: "Orthopaedics"
});
```