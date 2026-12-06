// Get form elements
const form = document.getElementById("registrationForm");

// Form submission event
form.addEventListener("submit", function(event) {

    // Stop page refresh
    event.preventDefault();

    // Get input values
    const name = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    // Get error elements
    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const phoneError = document.getElementById("phoneError");
    const passwordError = document.getElementById("passwordError");
    const confirmError = document.getElementById("confirmError");
    const successMessage = document.getElementById("successMessage");

    // Clear old messages
    nameError.innerText = "";
    emailError.innerText = "";
    phoneError.innerText = "";
    passwordError.innerText = "";
    confirmError.innerText = "";
    successMessage.innerText = "";

    let isValid = true;

    // Name validation
    if (name.length < 5) {
        nameError.innerText = "Name must contain at least 5 characters";
        isValid = false;
    }

    // Email validation
    if (!email.includes("@")) {
        emailError.innerText = "Please enter a valid email";
        isValid = false;
    }

    // Phone validation
    if (!/^\d{10}$/.test(phone) || phone === "123456789") {
        phoneError.innerText = "Enter a valid 10-digit phone number";
        isValid = false;
    }

    // Password validation
    if (password.length < 8 ||
        password.toLowerCase() === "password" ||
        password.toLowerCase() === name.toLowerCase()) {

        passwordError.innerText = "Password must be 8 characters or more and must not be 'password' or your name";
        isValid = false;
    }

    // Confirm password validation
    if (password !== confirmPassword) {
        confirmError.innerText = "Passwords do not match";
        isValid = false;
    }

    // Display success message
    if (isValid) {
        successMessage.innerText = "Registration Successful!";
        form.reset();
    }
});
// Live validation when user changes input
document.querySelectorAll("input").forEach(function(input) {
    input.addEventListener("change", function() {
        document.getElementById("successMessage").innerText = "";
    });
});