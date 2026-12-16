const menuButton=document.getElementById("menu-btn");
const navRight=document.querySelector(".nav-right");
const navLinks=document.querySelectorAll(".nav-links a");
const themeToggle=document.getElementById("theme-toggle");
const header=document.querySelector(".header");
const progressBar=document.getElementById("progress-bar");

function closeMenu(){
    navRight?.classList.remove("open");
    menuButton?.setAttribute("aria-expanded","false");
    const icon=menuButton?.querySelector("i");
    icon?.classList.remove("fa-xmark");
    icon?.classList.add("fa-bars");
}
menuButton?.addEventListener("click",()=>{
    const isOpen=navRight.classList.toggle("open");
    menuButton.setAttribute("aria-expanded",String(isOpen));
    const icon=menuButton.querySelector("i");
    icon.classList.toggle("fa-bars",!isOpen);
    icon.classList.toggle("fa-xmark",isOpen);
});
navLinks.forEach(link=>link.addEventListener("click",closeMenu));
window.addEventListener("resize",()=>{if(window.innerWidth>850)closeMenu()});

if(localStorage.getItem("theme")==="light")document.body.classList.add("light-mode");
function updateThemeIcon(){
    const icon=themeToggle?.querySelector("i");
    if(!icon)return;
    const light=document.body.classList.contains("light-mode");
    icon.classList.toggle("fa-moon",light);
    icon.classList.toggle("fa-sun",!light);
    themeToggle.setAttribute("aria-label",light?"Switch to dark mode":"Switch to light mode");
}
updateThemeIcon();
themeToggle?.addEventListener("click",()=>{
    document.body.classList.toggle("light-mode");
    const light=document.body.classList.contains("light-mode");
    localStorage.setItem("theme",light?"light":"dark");
    updateThemeIcon();
});

const sections=[...document.querySelectorAll("main section[id]")];
window.addEventListener("scroll",()=>{
    const scrollTop=document.documentElement.scrollTop;
    const scrollRange=document.documentElement.scrollHeight-document.documentElement.clientHeight;
    if(progressBar)progressBar.style.width=`${scrollRange?(scrollTop/scrollRange)*100:0}%`;
    header?.classList.toggle("scrolled",scrollTop>20);
    let current="";
    sections.forEach(section=>{if(scrollTop>=section.offsetTop-180)current=section.id});
    navLinks.forEach(link=>link.classList.toggle("active",link.getAttribute("href")===`#${current}`));
});

const revealElements=document.querySelectorAll(".section-heading,.toolkit-header,.about-grid,.timeline-item,.toolkit-node,.toolkit-hub,.project-card,.github-strip,.contact-panel");
revealElements.forEach(element=>element.classList.add("reveal"));
const revealObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
        if(entry.isIntersecting){entry.target.classList.add("active");revealObserver.unobserve(entry.target)}
    });
},{threshold:.12});
revealElements.forEach(element=>revealObserver.observe(element));
const year=document.getElementById("current-year");
if(year)year.textContent=new Date().getFullYear();
