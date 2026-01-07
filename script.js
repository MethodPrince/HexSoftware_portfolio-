// Animate skill bars when page loads
window.addEventListener("load", () => {
    const bars = document.querySelectorAll(".progress-bar");

    bars.forEach(bar => {
        const value = bar.getAttribute("data-progress");
        bar.style.width = value + "%";
    });
});

function toggleReferences() {
    const refs = document.getElementById("references");
    const btn = document.querySelector(".toggle-btn");

    if (refs.style.display === "none") {
        refs.style.display = "block";
        btn.textContent = "Hide References";
    } else {
        refs.style.display = "none";
        btn.textContent = "Show References";
    }
}

// Contact form message
// Initialize EmailJS
emailjs.init("84dbjsHngvqK0UFOA");

const form = document.getElementById("contactForm");
const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    // Send message to YOU
    emailjs.sendForm(
        "service_7x95r01",
        "template_autuuv7",
        this
    ).then(() => {

        // Send auto reply to USER
        return emailjs.sendForm(
            "service_7x95r01",
            "template_1d5nceb",
            this
        );

    }).then(() => {
        successMessage.textContent =
          "Message sent successfully. Please check your email.";
        successMessage.style.color = "green";
        form.reset();
    }).catch(() => {
        successMessage.textContent =
          "Error sending message. Please try again.";
        successMessage.style.color = "red";
    });
});

