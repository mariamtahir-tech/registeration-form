const form = document.getElementById("registerForm");
const submitBtn = document.getElementById("submitBtn");

function showError(input, message) {
    let error = input.nextElementSibling;

    if (!error || !error.classList.contains("error")) {
        error = document.createElement("div");
        error.classList.add("error");
        input.parentNode.insertBefore(error, input.nextSibling);
    }
    error.textContent = message;
}

function clearError(input) {
    let error = input.nextElementSibling;
    if (error && error.classList.contains("error")) {
        error.textContent = "";
    }
}

function validateForm() {
    let valid = true;

    // First Name
    const firstName = document.getElementById("firstName");
    if (firstName.value.length < 5) {
        showError(firstName, "First name must be at least 5 characters");
        valid = false;
    } else {
        clearError(firstName);
    }

    // Email
    const email = document.getElementById("email");
    if (!email.value.includes("@")) {
        showError(email, "Email must contain @");
        valid = false;
    } else {
        clearError(email);
    }

    // Password
    const password = document.getElementById("password");
    const passRegex = /^(?=.*[A-Z]).{8,}$/;
    if (!passRegex.test(password.value)) {
        showError(password, "Password must have 8 characters & 1 uppercase");
        valid = false;
    } else {
        clearError(password);
    }

    // Confirm Password
    const confirmPassword = document.getElementById("confirmPassword");
    if (confirmPassword.value !== password.value) {
        showError(confirmPassword, "Passwords do not match");
        valid = false;
    } else {
        clearError(confirmPassword);
    }

    // Gender
    const genderChecked = document.querySelector('input[name="gender"]:checked');
    let genderError = document.getElementById("genderError");
    if (!genderChecked) {
        if (!genderError) {
            genderError = document.createElement("div");
            genderError.id = "genderError";
            genderError.classList.add("error");
            document.querySelector(".gender").appendChild(genderError);
        }
        genderError.textContent = "Please select gender";
        valid = false;
    } else if (genderError) {
        genderError.textContent = "";
    }

    // Country
    const country = document.getElementById("country");
    if (country.value === "") {
        showError(country, "Please select a country");
        valid = false;
    } else {
        clearError(country);
    }

    // Terms
    const terms = document.getElementById("terms");
    let termsError = document.getElementById("termsError");
    if (!terms.checked) {
        if (!termsError) {
            termsError = document.createElement("div");
            termsError.id = "termsError";
            termsError.classList.add("error");
            terms.parentNode.appendChild(termsError);
        }
        termsError.textContent = "You must accept terms";
        valid = false;
    } else if (termsError) {
        termsError.textContent = "";
    }

    submitBtn.disabled = !valid;
}

form.addEventListener("input", validateForm);
form.addEventListener("change", validateForm);

form.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Form Submitted Successfully!");
});
