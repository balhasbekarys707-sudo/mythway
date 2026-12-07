
const userData = localStorage.getItem("mathwayUser");

if (!userData) {

    window.location.href = "auth.html";

} else {

    const user = JSON.parse(userData);

    // USER DATA

    const username = user.username || "Игрок";
    const level = Number(user.level) || 1;
    const xp = Math.max(0, Number(user.xp) || 0);
    const rank = user.rank || "I";
    const title = user.title || "Житель";

    // USERNAME

    document.getElementById("welcomeUsername").textContent = username;
    document.getElementById("sidebarUsername").textContent = username;

    // AVATAR

    const avatar = username.charAt(0).toUpperCase();

    document.getElementById("profileAvatar").textContent = avatar;

    // LEVEL

    document.getElementById("welcomeLevel").textContent = level;
    document.getElementById("profileLevel").textContent = level;

    // XP

    document.getElementById("profileXP").textContent = xp;

    // RANK AND TITLE

    document.getElementById("profileRank").textContent = rank;
    document.getElementById("profileTitle").textContent = title;

    document.getElementById("sidebarTitle").textContent = title;

    // XP PROGRESS

    const requiredXP = 100;
    const currentXP = xp % requiredXP;

    const progress = (currentXP / requiredXP) * 100;
    const remainingXP = requiredXP - currentXP;

    document.getElementById("xpProgressBar").style.width =
        progress + "%";

    document.getElementById("xpProgressText").textContent =
        currentXP + " / " + requiredXP + " XP";

    document.getElementById("xpRemaining").textContent =
        remainingXP + " XP до следующего уровня";

}
