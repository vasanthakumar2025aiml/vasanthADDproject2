document.querySelectorAll(".card").forEach(card => {
    card.addEventListener("click", () => {
        card.style.transform = "rotateY(10deg)";
        setTimeout(() => {
            card.style.transform = "rotateY(0deg)";
        }, 300);
    });
});
