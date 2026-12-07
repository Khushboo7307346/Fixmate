
document.addEventListener("DOMContentLoaded", function () {

    // LOGIN FORM

    const loginForm = document.getElementById("loginForm");

    if (loginForm) {

        loginForm.addEventListener("submit", function (event) {

            event.preventDefault();

            document.getElementById("loginMessage").textContent =
                "Login feature will be activated after backend integration.";

        });
    }


    // SIGNUP FORM

    const signupForm = document.getElementById("signupForm");

    if (signupForm) {

        signupForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const password =
                document.getElementById("signupPassword").value;

            const confirmPassword =
                document.getElementById("confirmPassword").value;

            const message =
                document.getElementById("signupMessage");

            if (password !== confirmPassword) {

                message.textContent = "Passwords do not match.";
                return;

            }

            message.textContent =
                "Signup feature will be activated after backend integration.";

        });
    }

});
