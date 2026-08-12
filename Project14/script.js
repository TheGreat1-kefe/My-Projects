// Navigation (Event Delegation and Smoothscrolling)
document.querySelector(".nav").addEventListener("click", function(e){
    e.preventDefault();

    if(e.target.classList.contains("nav-link")){
        const id = e.target.getAttribute("href"); 

        document.querySelector(id).scrollIntoView({
            behavior:"smooth"
        });
    }
});

// reveal section
const section = document.querySelectorAll(".section");

const observer = new IntersectionObserver((entries, obs) => {
    const entry = entries[0];

    if(!entry.isIntersecting) return;

    entry.target.classList.remove("hidden");
    obs.unobserve(entry.target);
}, {
    threshold:0.2
});

section.forEach(section => {
    observer.observe(section)
});