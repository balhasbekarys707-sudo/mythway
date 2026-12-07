const startLearningButton = document.getElementById("startLearningButton");

if (startLearningButton) {

    const userData = localStorage.getItem("mathwayUser");

    startLearningButton.addEventListener("click", function () {

        if (userData) {
            window.location.href = "page/about.html";
        } else {
            window.location.href = "page/auth.html";
        }

    });
}