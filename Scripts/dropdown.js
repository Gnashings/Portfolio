document.querySelectorAll(".collapsible").forEach(button => {
    const content = document.getElementById(button.getAttribute("aria-controls"));
    if (!content) return;
    button.addEventListener("click", () => {
        const expanded = button.getAttribute("aria-expanded") === "true";
        button.setAttribute("aria-expanded", String(!expanded));
        button.classList.toggle("active", !expanded);
        content.hidden = expanded;
        const arrow = button.querySelector(".arrow");
        if (arrow) {
            arrow.classList.toggle("down", expanded);
            arrow.classList.toggle("up", !expanded);
        }
    });
});
