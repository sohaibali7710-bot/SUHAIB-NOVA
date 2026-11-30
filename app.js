
document.addEventListener("DOMContentLoaded", () => {
    console.log("SUHAIB NOVA is running!");

    const welcome = document.querySelector(".welcome");

    if (welcome) {
        welcome.addEventListener("click", () => {
            console.log("Welcome to SUHAIB NOVA!");
        });
    }
});
