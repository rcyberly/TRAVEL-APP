// frontend/public/js/contact.js

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const payload = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      message: form.message.value.trim(),
    };

    // Basic validation
    if (!payload.name || !payload.email || !payload.message) {
      setStatus("⚠️ Please fill out all fields.", "text-red-600");
      return;
    }

    // Show loading state
    setStatus("⏳ Sending message...", "text-blue-600");

    try {
      const res = await fetch("http://localhost:3000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (res.ok) {
        setStatus("✅ Message sent successfully! We'll get back to you soon.", "text-green-600");
        form.reset();
      } else {
        setStatus(data.message || "❌ Failed to send message.", "text-red-600");
      }
    } catch (err) {
      console.error("Contact error:", err);
      setStatus("❌ Something went wrong. Please try again later.", "text-red-600");
    }
  });
});

// Utility to show status messages
function setStatus(text, cls) {
  const el = document.getElementById("contactStatus");
  if (el) {
    el.textContent = text;
    el.className = `mt-2 text-sm text-center ${cls}`;
  }
}
