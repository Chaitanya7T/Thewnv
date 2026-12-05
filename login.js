const form = document.querySelector("form");

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const email =
        document.querySelector("#email").value;

    const password =
        document.querySelector("#password").value;

    const response = await fetch(
        "https://thewnv-api.onrender.com/api/auth/login",
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                email,
                password
            })
        }
    );

    const data = await response.json();

    if (data.token) {

        localStorage.setItem(
            "token",
            data.token
        );

        localStorage.setItem(
            "email",
            email
        );

        window.location.href =
            "dashboard.html";

    } else {

        alert(
            data.message ||
            "Login Failed"
        );
    }

});