document.addEventListener("DOMContentLoaded", function () {

    // ==============================
    // SKILLS PROGRESS BAR ANIMATION
    // ==============================

    const bars = document.querySelectorAll(".progress-bar");
    const skillsSection = document.querySelector("#skills");

    function showProgress() {
        bars.forEach(bar => {
            const value = bar.getAttribute("data-progress");
            bar.style.width = value + "%";
        });
    }

    function hideProgress() {
        bars.forEach(bar => {
            bar.style.width = "0%";
        });
    }

    function checkScroll() {
        if (!skillsSection) return;

        const sectionPos = skillsSection.getBoundingClientRect().top;
        const screenPos = window.innerHeight;

        if (sectionPos < screenPos - 100) {
            showProgress();
        } else {
            hideProgress();
        }
    }

    window.addEventListener("scroll", checkScroll);

    checkScroll();


    // ==============================
    // THEME TOGGLE
    // ==============================

    const toggleBtn = document.getElementById("theme-toggle");

    if(toggleBtn){

        toggleBtn.addEventListener("click", function () {

            document.body.classList.toggle("light-mode");

            if(document.body.classList.contains("light-mode")){
                toggleBtn.innerHTML = "☀️";
                localStorage.setItem("theme","light");
            } else {
                toggleBtn.innerHTML = "🌙";
                localStorage.setItem("theme","dark");
            }

        });

        // Load saved theme
        const savedTheme = localStorage.getItem("theme");

        if(savedTheme === "light"){
            document.body.classList.add("light-mode");
            toggleBtn.innerHTML="☀️";
        }

    }
    // ==============================
// ACHIEVEMENTS COUNTER ANIMATION
// ==============================

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {
counter.innerText = "0";

const updateCounter = () => {
const target = +counter.getAttribute("data-target");
const current = +counter.innerText;
const increment = target / 100;

if(current < target){
counter.innerText = Math.ceil(current + increment);
setTimeout(updateCounter,20);
}else{
counter.innerText = target + "+";
}
};

updateCounter();
});


});

