/* ==========================================================================
   ENGLISH LIFE - REGISTRATION FORM VALIDATION & SUBMISSION HANDLER
   ========================================================================== */

/**
 * Backend / Messaging Integration Configuration
 * Set endpointUrl to a real backend API (e.g., Telegram Bot relay or CRM webhook)
 * when deploying to production. When empty, the form validates locally without
 * faking a server transmission.
 */
const REGISTRATION_CONFIG = {
  endpointUrl: "", // e.g., "https://api.yourdomain.uz/leads"
  whatsappNumber: "" // e.g., "998901234567" (uncomment/set when real number is ready)
};

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("registrationForm");
  if (!form) return;

  // Pre-select course if passed via URL query string (?course=english)
  const params = new URLSearchParams(window.location.search);
  const preselectedCourse = params.get("course");
  const courseSelect = document.getElementById("regCourse");
  if (preselectedCourse && courseSelect) {
    courseSelect.value = preselectedCourse;
  }

  // Show WhatsApp button only if a real number is configured
  const waBtn = document.getElementById("whatsappContactBtn");
  if (waBtn && REGISTRATION_CONFIG.whatsappNumber) {
    waBtn.style.display = "inline-flex";
    waBtn.href = `https://wa.me/${REGISTRATION_CONFIG.whatsappNumber}`;
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nameInput = document.getElementById("regName");
    const phoneInput = document.getElementById("regPhone");
    const courseInput = document.getElementById("regCourse");
    const timeInput = document.getElementById("regTime");
    const msgInput = document.getElementById("regMessage");
    const statusBox = document.getElementById("formStatus");

    let isValid = true;

    // Reset errors
    form.querySelectorAll(".form-control").forEach(el => el.classList.remove("error"));
    form.querySelectorAll(".error-msg").forEach(el => (el.style.display = "none"));
    statusBox.className = "form-status";
    statusBox.style.display = "none";

    // Validate Full Name
    if (nameInput.value.trim().length < 2) {
      showFieldError(nameInput, "nameError");
      isValid = false;
    }

    // Validate Phone Number (minimum 9 digits)
    const digitsOnly = phoneInput.value.replace(/\D/g, "");
    if (digitsOnly.length < 9) {
      showFieldError(phoneInput, "phoneError");
      isValid = false;
    }

    // Validate Course Selection
    if (!courseInput.value) {
      showFieldError(courseInput, "courseError");
      isValid = false;
    }

    if (!isValid) return;

    const payload = {
      fullName: nameInput.value.trim(),
      phone: phoneInput.value.trim(),
      course: courseInput.value,
      studyTime: timeInput.value,
      message: msgInput.value.trim(),
      submittedAt: new Date().toISOString()
    };

    const lang = typeof getCurrentLanguage === "function" ? getCurrentLanguage() : "uz";

    // If a real backend endpoint is configured, send POST request
    if (REGISTRATION_CONFIG.endpointUrl) {
      try {
        const response = await fetch(REGISTRATION_CONFIG.endpointUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        if (!response.ok) throw new Error("Network error");
        statusBox.textContent = getSuccessMessage(lang, true);
        statusBox.classList.add("success");
        form.reset();
      } catch (err) {
        statusBox.textContent = "Server connection error. Please try again later.";
        statusBox.style.display = "block";
        statusBox.style.background = "#fee2e2";
        statusBox.style.color = "#991b1b";
      }
    } else {
      // Honest client-side validation confirmation (no fake server claim)
      statusBox.textContent = getSuccessMessage(lang, false);
      statusBox.classList.add("success");
      form.reset();
    }
  });
});

function showFieldError(inputEl, errorId) {
  inputEl.classList.add("error");
  const errEl = document.getElementById(errorId);
  if (errEl) errEl.style.display = "block";
}

function getSuccessMessage(lang, hasBackend) {
  if (hasBackend) {
    if (lang === "ru") return "Спасибо! Ваша заявка успешно отправлена.";
    if (lang === "en") return "Thank you! Your application has been submitted.";
    return "Rahmat! Arizangiz muvaffaqiyatli yuborildi.";
  }
  if (lang === "ru") {
    return "Форма успешно проверена (демо-режим: подключите API-адрес в js/form.js для отправки на сервер).";
  }
  if (lang === "en") {
    return "Form validated successfully (demo mode: configure endpointUrl in js/form.js to connect a live server).";
  }
  return "Ma'lumotlar tekshirildi (namuna rejimi: serverga yuborish uchun js/form.js faylida endpointUrl manzilini sozlang).";
}