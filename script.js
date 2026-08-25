// ==========================================
// SUPABASE CONFIGURATION
// ==========================================

const SUPABASE_URL =
    "https://qytsavjbvkepoeflmvsf.supabase.co";

const SUPABASE_PUBLISHABLE_KEY =
    "sb_publishable_tAIwX6sCbb0JjO7FLiOxAA_we8PTChG";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);


// ==========================================
// DOM ELEMENTS
// ==========================================

const overlay = document.getElementById("overlay");
const loginForm = document.getElementById("loginForm");

const messageBox = document.getElementById("messageBox");
const messageText = document.getElementById("messageText");

const emailInput = document.getElementById("email");
const passwordSection = document.getElementById("passwordSection");
const passwordInput = document.getElementById("password");

const continueButton =
    document.getElementById("continueButton");

const quality =
    document.getElementById("quality");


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

loginForm.addEventListener(
    "submit",
    async function (event) {

        event.preventDefault();


        // ======================================
        // STEP 1 — EMAIL
        // ======================================

        if (!emailConfirmed) {

            const email =
                emailInput.value.trim();


            // Empty email

            if (!email) {

                showMessage(
                    "Please enter your email address."
                );

                emailInput.focus();

                return;
            }


            // Invalid email

            if (!emailInput.checkValidity()) {

                showMessage(
                    "Please enter a valid email address."
                );

                emailInput.focus();

                return;
            }


            // ==================================
            // EMAIL ACCEPTED
            // ==================================

            emailConfirmed = true;


            // Show password section

            passwordSection.style.display =
                "block";


            // Change Continue → Register

            continueButton.textContent =
                "Register";


            // Focus password

            setTimeout(() => {

                passwordInput.focus();

            }, 100);

            return;
        }


        // ======================================
        // STEP 2 — PASSWORD
        // ======================================

        const password =
            passwordInput.value;


        // Minimum password length

        if (password.length < 8) {

            showMessage(
                "Password must contain at least 8 characters."
            );

            passwordInput.focus();

            return;
        }


        // ======================================
        // AWARENESS EVENT
        // ======================================

        /*
            IMPORTANT:

            We do NOT send or store:
              - the actual email
              - the actual password

            We only record that the user completed
            the demonstration registration.
        */


        const sessionId =
            crypto.randomUUID();


        // Disable button while submitting

        continueButton.disabled = true;

        continueButton.textContent =
            "Registering...";


        try {

            const { error } =
                await supabaseClient
                    .from("awareness_demo")
                    .insert({

                        session_id: sessionId,

                        email_submitted: true,

                        password_submitted: true

                    });


            // ==================================
            // SUPABASE ERROR
            // ==================================

            if (error) {

                console.error(
                    "Supabase error:",
                    error
                );

                showMessage(
                    "Registration could not be completed."
                );

                continueButton.disabled =
                    false;

                continueButton.textContent =
                    "Register";

                return;
            }


            // ==================================
            // SUCCESS
            // ==================================

            showMessage(
                "Registration successful!"
            );


            // Reset button

            continueButton.disabled =
                false;

            continueButton.textContent =
                "Register";


        }

        catch (error) {

            console.error(
                "Unexpected error:",
                error
            );

            showMessage(
                "Registration could not be completed."
            );

            continueButton.disabled =
                false;

            continueButton.textContent =
                "Register";
        }

    }
);


// ==========================================
// PASSWORD QUALITY
// ==========================================

passwordInput.addEventListener(
    "input",
    function () {

        const password =
            this.value;


        // Empty

        if (password.length === 0) {

            quality.textContent = "-";

            return;
        }


        // Weak

        if (password.length < 8) {

            quality.textContent =
                "Weak";

            return;
        }


        // Password characteristics

        const hasUppercase =
            /[A-Z]/.test(password);

        const hasNumber =
            /[0-9]/.test(password);

        const hasSpecial =
            /[^A-Za-z0-9]/.test(password);


        // Strong

        if (
            password.length >= 8 &&
            hasUppercase &&
            hasNumber &&
            hasSpecial
        ) {

            quality.textContent =
                "Strong";

        }


        // Good

        else if (
            password.length >= 8 &&
            hasUppercase &&
            hasNumber
        ) {

            quality.textContent =
                "Good";

        }


        // Medium

        else {

            quality.textContent =
                "Medium";

        }

    }
);


// ==========================================
// SHOW MESSAGE
// ==========================================

function showMessage(
    text =
        "Please contact the website administrator for assistance."
) {

    messageText.textContent =
        text;

    messageBox.style.display =
        "block";

}


// ==========================================
// HIDE MESSAGE
// ==========================================

function hideMessage() {

    messageBox.style.display =
        "none";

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

overlay.addEventListener(
    "click",
    function (event) {

        if (event.target === overlay) {

            closeLogin();

        }

    }
);


// ==========================================
// ESC KEY
// ==========================================

document.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Escape") {

            closeLogin();

            hideMessage();

        }

    }
);