/* =========================================
   CHITKARA UNIVERSITY LOGIN
========================================= */

const loginForm =
    document.getElementById("loginForm");

const emailInput =
    document.getElementById("email");

const passwordInput =
    document.getElementById("password");

const errorMessage =
    document.getElementById("errorMessage");


loginForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();


        const email =
            emailInput.value.trim();

        const password =
            passwordInput.value;


        /* =================================
           CHECK EMAIL
        ================================= */

        if (!email.endsWith("@chitkara.edu.in")) {

            errorMessage.textContent =
                "Please use your Chitkara University email address.";

            return;

        }


        /* =================================
           CHECK PASSWORD
        ================================= */

        if (password.length === 0) {

            errorMessage.textContent =
                "Please enter your password.";

            return;

        }


        /* =================================
           SAVE STUDENT EMAIL
        ================================= */

        localStorage.setItem(
            "studentEmail",
            email
        );


        /* =================================
           OPEN DASHBOARD
        ================================= */

        window.location.href =
            "dashboard.html";

    }
);