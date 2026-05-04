const blob = document.querySelector(".blob");
const commandInput = document.getElementById("commandInput");
const runCommandBtn = document.getElementById("runCommandBtn");
const commandStatus = document.getElementById("commandStatus");
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

document.addEventListener("mousemove", (e) => {
    if (!blob) return;
    const x = e.clientX;
    const y = e.clientY;
    blob.style.transform = `translate(${x / 22}px, ${y / 22}px)`;
});

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
        const href = anchor.getAttribute("href");
        if (!href || href === "#") return;
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
});

function jumpToSection(id, message) {
    const section = document.getElementById(id);
    if (!section) {
        commandStatus.textContent = "Section not found.";
        return;
    }
    section.scrollIntoView({ behavior: "smooth", block: "start" });
    commandStatus.textContent = message;
}

function handleCommand() {
    if (!commandInput) return;
    const value = commandInput.value.toLowerCase().trim();

    if (!value) {
        commandStatus.textContent = "Type a command first.";
        return;
    }
    if (value.includes("project") || value.includes("work")) {
        jumpToSection("projects", "Opening Active Deployments...");
    } else if (value.includes("visual") || value.includes("motion")) {
        jumpToSection("visual-lab", "Opening Visual Lab...");
    } else if (value.includes("about")) {
        jumpToSection("about", "Opening About...");
    } else if (value.includes("contact") || value.includes("hire") || value.includes("resume")) {
        jumpToSection("contact", "Opening contact form...");
    } else {
        commandStatus.textContent = "Try: projects, visual, about, contact.";
    }
}

if (runCommandBtn) {
    runCommandBtn.addEventListener("click", handleCommand);
}
if (commandInput) {
    commandInput.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
            event.preventDefault();
            handleCommand();
        }
    });
}

if (contactForm) {
    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        const formData = new FormData(contactForm);
        const payload = {
            fullName: String(formData.get("fullName") || "").trim(),
            email: String(formData.get("email") || "").trim(),
            phone: String(formData.get("phone") || "").trim(),
            company: String(formData.get("company") || "").trim(),
            requestType: String(formData.get("requestType") || "").trim(),
            message: String(formData.get("message") || "").trim(),
        };

        if (payload.message.length < 10) {
            formStatus.textContent = "Message should be at least 10 characters.";
            return;
        }

        try {
            const response = await fetch("/api/inquiries", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Submission failed.");
            }

            formStatus.textContent = "Request submitted successfully. Lilesh will contact you soon.";
            contactForm.reset();
        } catch (error) {
            const message = error instanceof Error ? error.message : "Unknown error";
            formStatus.textContent = `Could not reach backend (${message}). Opening email fallback...`;
            const subject = encodeURIComponent(`Portfolio ${payload.requestType} inquiry from ${payload.fullName}`);
            const body = encodeURIComponent(
                `Name: ${payload.fullName}\nEmail: ${payload.email}\nPhone: ${payload.phone}\nCompany: ${payload.company}\nType: ${payload.requestType}\n\nMessage:\n${payload.message}`
            );
            window.location.href = `mailto:lilizzh.studio@gmail.com?subject=${subject}&body=${body}`;
        }
    });
}

console.log("Systems Online. Welcome, Lilesh.");
