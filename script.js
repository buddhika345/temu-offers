const overlay = document.getElementById("overlay");
const loginForm = document.getElementById("loginForm");

const messageBox = document.getElementById("messageBox");
const messageText = document.getElementById("messageText");

const emailInput = document.getElementById("email");
const passwordSection = document.getElementById("passwordSection");
const passwordInput = document.getElementById("password");

const continueButton = document.getElementById("continueButton");
const quality = document.getElementById("quality");


// ==========================================
// STATE
// ==========================================

let emailConfirmed = false;


// ==========================================
// OPEN LOGIN MODAL
// ==========================================

function openLogin() {

    overlay.style.display = "flex";

    setTimeout(() => {

        if (emailInput) {
            emailInput.focus();
        }

    }, 100);

}


// ==========================================
// CLOSE LOGIN MODAL
// ==========================================

function closeLogin() {

    overlay.style.display = "none";

}


// ==========================================
// LOGIN / REGISTER FORM
// ==========================================

loginForm.addEventListener("submit", function (event) {

    event.preventDefault();


    // ======================================
    // STEP 1 — EMAIL
    // ======================================

    if (!emailConfirmed) {

        const email = emailInput.value.trim();


        // Check email

        if (!email) {

            showMessage("Please enter your email address.");

            emailInput.focus();

            return;
        }


        // Basic email validation

        if (!emailInput.checkValidity()) {

            showMessage("Please enter a valid email address.");

            emailInput.focus();

            return;
        }


        /*
            Email has been entered.

            Reveal password section.
        */

        emailConfirmed = true;


        // Show password area

        passwordSection.style.display = "block";


        // Change button text

        continueButton.textContent = "Register";


        // Focus password

        setTimeout(() => {

            passwordInput.focus();

        }, 100);


        return;
    }


    // ======================================
    // STEP 2 — PASSWORD
    // ======================================

    const password = passwordInput.value;


    if (password.length < 8) {

        showMessage(
            "Password must contain at least 8 characters."
        );

        passwordInput.focus();

        return;
    }


    /*
        SAFE DEMONSTRATION

        The password is NOT sent anywhere
        and is NOT stored.
    */

  showMessage("Registration successful!");

});


// ==========================================
// PASSWORD QUALITY
// ==========================================

passwordInput.addEventListener("input", function () {

    const password = this.value;


    if (password.length === 0) {

        quality.textContent = "-";

        return;
    }


    // Weak

    if (password.length < 8) {

        quality.textContent = "Weak";

        return;
    }


    // Stronger password

    const hasUppercase = /[A-Z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecial = /[^A-Za-z0-9]/.test(password);


    if (
        password.length >= 8 &&
        hasUppercase &&
        hasNumber &&
        hasSpecial
    ) {

        quality.textContent = "Strong";

    }

    else if (
        password.length >= 8 &&
        hasUppercase &&
        hasNumber
    ) {

        quality.textContent = "Good";

    }

    else {

        quality.textContent = "Medium";

    }

});


// ==========================================
// TROUBLE SIGNING IN
// ==========================================

function showMessage(
    text = "Please contact the website administrator for assistance."
) {

    messageText.textContent = text;

    messageBox.style.display = "block";

}


// ==========================================
// CLOSE MESSAGE BOX
// ==========================================

function hideMessage() {

    messageBox.style.display = "none";

}


// ==========================================
// SOCIAL LOGIN BUTTONS
// ==========================================

function socialMessage(provider) {

    showMessage(
        provider +
        " login is disabled in this demonstration."
    );

}


// ==========================================
// CLICK OUTSIDE LOGIN CARD
// ==========================================

overlay.addEventListener("click", function (event) {

    if (event.target === overlay) {

        closeLogin();

    }

});


// ==========================================
// ESC KEY
// ==========================================

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        closeLogin();

        hideMessage();

    }

});