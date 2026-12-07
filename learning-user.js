
const userData = localStorage.getItem("mathwayUser");

if (!userData) {
    window.location.href = "auth.html";
} else {
    const user = JSON.parse(userData);

    const username = user.username || "Игрок";
    const level = Number(user.level) || 1;
    const title = user.title || "Житель";

    document.getElementById("userName").textContent = username;
    document.getElementById("userTitle").textContent =
        `${title} · Уровень ${level}`;

    document.getElementById("userAvatar").textContent =
        username.charAt(0).toUpperCase();
}
