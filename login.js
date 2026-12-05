const form = document.querySelector("form");

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const email =
        document.querySelector("#email").value;

    const password =
        document.querySelector("#password").value;

    const response =
        await fetch(
            "http://localhost:5000/login",
            {
                method: "POST",

                headers: {
                    "Content-Type":
                    "application/json"
                },

                body: JSON.stringify({
                    email,
                    password
                })
            }
        );

    const data = await response.json();

    localStorage.setItem(
        "token",
        data.token
    );

    window.location.href =
        "dashboard.html";
});