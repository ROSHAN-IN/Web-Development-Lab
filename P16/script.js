
// 1. Format Name
function formatName(name) {
    return name.trim()
        .toLowerCase()
        .split(/\s+/)
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}

// 2. Create Slug
function createSlug(text) {
    return text.trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
}

// 3. Truncate Text
function truncateText(text, maxLength) {
    if (text.length <= maxLength) {
        return text;
    }

    if (maxLength <= 3) {
        return ".".repeat(maxLength);
    }

    return `${text.slice(0, maxLength - 3)}...`;
}

// 4. Mask Email
function maskEmail(email) {
    const parts = email.trim().split("@");

    if (parts.length !== 2 || !parts[0] || !parts[1]) {
        return "Invalid email address";
    }

    const username = parts[0];
    const domain = parts[1];

    return `${username.slice(0, Math.min(2, username.length - 1))}***@${domain}`;
}

// Display Formatted Name
function showName() {
    const name = document.getElementById("nameInput").value;

    document.getElementById("nameResult").textContent =
        formatName(name);
}

// Display Slug
function showSlug() {
    const text = document.getElementById("slugInput").value;

    document.getElementById("slugResult").textContent =
        createSlug(text);
}

// Display Truncated Text
function showTruncate() {
    const text = document.getElementById("textInput").value;
    const length = Number(document.getElementById("lengthInput").value);

    if (!Number.isInteger(length) || length < 0) {
        document.getElementById("textResult").textContent =
            "Enter a valid maximum length";
        return;
    }

    document.getElementById("textResult").textContent =
        truncateText(text, length);
}

// Display Masked Email
function showEmail() {
    const email = document.getElementById("emailInput").value;

    document.getElementById("emailResult").textContent =
        maskEmail(email);
}
s