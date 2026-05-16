const menuIcon = document.getElementById("menuIcon");
const navLinks = document.getElementById("navLinks");

menuIcon.onclick = () => {
    navLinks.classList.toggle("active");
};
const topBtn = document.getElementById("topBtn");

topBtn.onclick = () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
};