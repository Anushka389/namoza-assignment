// ==========================================
// Initialize Google Tag Manager dataLayer
// ==========================================

window.dataLayer = window.dataLayer || [];

// ==========================================
// Select Elements
// ==========================================

const form = document.getElementById("consultationForm");
const submitBtn = document.getElementById("submitBtn");
const thankYou = document.getElementById("thankYou");

// ==========================================
// Handle Form Submit
// ==========================================

form.addEventListener("submit", function (e) {

    e.preventDefault();

    // Get Values
    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const clinic = document.getElementById("clinic").value;

    // =============================
    // Validation
    // =============================

    if (name.length < 3) {
        alert("Please enter your full name.");
        return;
    }

    const phoneRegex = /^[6-9]\d{9}$/;

    if (!phoneRegex.test(phone)) {
        alert("Please enter a valid 10-digit mobile number.");
        return;
    }

    if (clinic === "") {
        alert("Please select your preferred clinic.");
        return;
    }

    // =============================
    // Loading Button
    // =============================

    submitBtn.disabled = true;
    submitBtn.innerHTML = "Submitting...";

    // =============================
    // GTM dataLayer Event
    // =============================

    window.dataLayer.push({

        event: "consultation_form_submitted",

        patient_name: name,

        phone_number: phone,

        preferred_clinic: clinic

    });

    // Console Demo
    console.log("✅ GTM Event Fired");
    console.log(window.dataLayer);

    // =============================
    // Fake API Delay
    // =============================

    setTimeout(() => {

        form.style.display = "none";

        thankYou.classList.remove("hidden");

    }, 1000);

});