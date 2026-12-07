
const userData = localStorage.getItem("mathwayUser");

if (!userData) {

    window.location.href = "auth.html";

} else {

    const user = JSON.parse(userData);

    document.getElementById("successUsername").textContent =
        user.username || "Игрок";

    document.getElementById("successLevel").textContent =
        user.level || 1;

    document.getElementById("successRank").textContent =
        user.rank || "I";

    document.getElementById("successTitle").textContent =
        user.title || "Житель";

    document.getElementById("successXP").textContent =
        user.xp || 0;

}
