const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    const user = {
        username: username,
        email: email,
        password: password,
        level: 1,
        xp: 0
    };

    localStorage.setItem("mathwayUser", JSON.stringify(user));

    console.log("Аккаунт создан!");

     window.location.href = "success.html";

});