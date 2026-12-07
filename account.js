const accountButton = document.querySelector(".login-btn");

if (accountButton) {

    const userData = localStorage.getItem("mathwayUser");

    if (userData) {

        const user = JSON.parse(userData);

        const isPageFolder = window.location.pathname.includes("/page/");

        const profilePath = isPageFolder
            ? "profile.html"
            : "page/profile.html";

        const authPath = isPageFolder
            ? "auth.html"
            : "page/auth.html";

        accountButton.textContent = "👤 " + user.username;

        const accountMenu = document.createElement("div");

        accountMenu.className = "account-menu";

        accountMenu.innerHTML = `
            <div class="account-header">

                <div class="account-avatar">
                    ${user.username.charAt(0).toUpperCase()}
                </div>

                <div class="account-info">
                    <strong>${user.username}</strong>
                    <span>Житель</span>
                    <small>Ранг I</small>
                </div>

            </div>

            <div class="account-divider"></div>

            <a href="${profilePath}" class="account-item">
                👤 Профиль
            </a>

            <a href="#" class="account-item">
                ℹ️ О нас
            </a>

            <a href="#" class="account-item">
                👥 Community
            </a>

            <div class="account-divider"></div>

            <button class="account-logout" id="logoutButton">
                🚪 Выйти
            </button>
        `;

        document.body.appendChild(accountMenu);

        accountButton.addEventListener("click", function (event) {
            event.stopPropagation();
            accountMenu.classList.toggle("show");
        });

        accountMenu.addEventListener("click", function (event) {
            event.stopPropagation();
        });

        document.addEventListener("click", function () {
            accountMenu.classList.remove("show");
        });

        const logoutButton = document.getElementById("logoutButton");

        logoutButton.addEventListener("click", function () {

            localStorage.removeItem("mathwayUser");

            window.location.href = authPath;

        });

    }
}