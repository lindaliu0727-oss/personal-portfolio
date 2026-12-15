// 捲動超過 300px 時顯示回到頂部按鈕
const backToTop = document.getElementById("back-to-top");
function updateButton() {
    backToTop.hidden = window.scrollY <= 300;
}
window.addEventListener("scroll", updateButton, { passive: true });
updateButton();
backToTop.addEventListener("click", () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({top: 0, behavior: reduced ? "instant" : "smooth"});
});
