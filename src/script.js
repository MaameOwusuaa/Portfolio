/* =====================================
   MOBILE NAVIGATION
===================================== */


const menuBtn = document.getElementById("menu-btn");

const navLinks = document.querySelector(".nav-links");



function resetMenu(){

    if(!navLinks) return;


    navLinks.classList.remove("active");


    if(menuBtn){

        const icon = menuBtn.querySelector("i");

        if(icon){

            icon.classList.remove("fa-xmark");

            icon.classList.add("fa-bars");

        }

    }

}



if(menuBtn){

    menuBtn.addEventListener("click", ()=>{

        if(window.innerWidth > 850){

            resetMenu();

            return;

        }


        navLinks.classList.toggle("active");


        const icon = menuBtn.querySelector("i");


        if(navLinks.classList.contains("active")){

            icon.classList.remove("fa-bars");

            icon.classList.add("fa-xmark");

        }

        else{

            icon.classList.remove("fa-xmark");

            icon.classList.add("fa-bars");

        }


    });


}





/* =====================================
   CLOSE MOBILE MENU AFTER CLICK
===================================== */


document.querySelectorAll(".nav-links a")
.forEach(link=>{


    link.addEventListener("click", ()=>{


        if(window.innerWidth <= 850){

            resetMenu();

        }


    });


});



window.addEventListener("resize", ()=>{

    if(window.innerWidth > 850){

        resetMenu();

    }

});








/* =====================================
   ACTIVE NAVIGATION ON SCROLL
===================================== */


const sections =
document.querySelectorAll("section");


const navigationLinks =
document.querySelectorAll(".nav-links a");



window.addEventListener("scroll",()=>{


    let current="";


    sections.forEach(section=>{


        const sectionTop =
        section.offsetTop - 150;


        const sectionHeight =
        section.clientHeight;



        if(
            scrollY >= sectionTop &&
            scrollY < sectionTop + sectionHeight
        ){

            current =
            section.getAttribute("id");

        }



    });



    navigationLinks.forEach(link=>{


        link.classList.remove("active");


        if(
            link.getAttribute("href")
            === "#" + current
        ){

            link.classList.add("active");

        }



    });



});







/* =====================================
   SCROLL REVEAL
===================================== */


const revealElements =
document.querySelectorAll(
".section-title, .info-card, .skill-card, .project-card, .contact-card"
);



function revealOnScroll(){


    revealElements.forEach(element=>{


        const windowHeight =
        window.innerHeight;


        const elementTop =
        element.getBoundingClientRect().top;


        if(elementTop < windowHeight - 100){


            element.classList.add("active");


        }



    });



}



window.addEventListener(
"scroll",
revealOnScroll
);


revealOnScroll();







/* =====================================
   SCROLL PROGRESS BAR
===================================== */


const progressBar =
document.getElementById(
"progress-bar"
);



window.addEventListener(
"scroll",
()=>{


    const scrollTop =
    document.documentElement.scrollTop;


    const scrollHeight =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;



    const progress =
    (scrollTop / scrollHeight) * 100;



    if(progressBar){

        progressBar.style.width =
        progress + "%";

    }


});







/* =====================================
   CONTACT FORM PLACEHOLDER
===================================== */


const contactForm =
document.querySelector(".contact-form");



if(contactForm){


    contactForm.addEventListener(
    "submit",
    (event)=>{


        event.preventDefault();



        alert(
        "Thank you for your message. I will get back to you soon!"
        );



        contactForm.reset();



    });


}








/* =====================================
   FOOTER YEAR
===================================== */


const year =
document.querySelector(".footer p");



if(year){


    const currentYear =
    new Date().getFullYear();


    year.innerHTML =
    `© ${currentYear} Maame Yaa Owusuaa Ofori. All Rights Reserved.`;


}const themeToggle = document.getElementById("theme-toggle");

const themeIcon = themeToggle?.querySelector("i");



// Check saved theme when page loads

const savedTheme = localStorage.getItem("theme");


if(savedTheme === "dark"){

    document.body.classList.add("dark-mode");


    if(themeIcon){

        themeIcon.classList.remove("fa-moon");

        themeIcon.classList.add("fa-sun");

    }

}




// Toggle theme

if(themeToggle){


    themeToggle.addEventListener(
    "click",
    ()=>{


        document.body.classList.toggle(
            "dark-mode"
        );



        const darkModeEnabled =
        document.body.classList.contains(
            "dark-mode"
        );



        if(darkModeEnabled){


            localStorage.setItem(
                "theme",
                "dark"
            );



            themeIcon.classList.remove(
                "fa-moon"
            );


            themeIcon.classList.add(
                "fa-sun"
            );


        }
        else{


            localStorage.setItem(
                "theme",
                "light"
            );


            themeIcon.classList.remove(
                "fa-sun"
            );


            themeIcon.classList.add(
                "fa-moon"
            );


        }


    });


}

/* =====================================
   TYPING ANIMATION
===================================== */


const typingElement =
document.getElementById("typing-text");



const roles = [

    "Full Stack Developer",

    "Backend Developer",

    "Frontend Developer",

    "Python Developer",

    "Software Engineer"

];



let roleIndex = 0;

let characterIndex = 0;

let deleting = false;





function typeEffect(){


    const currentRole =
    roles[roleIndex];



    if(!deleting){


        typingElement.textContent =
        currentRole.substring(
            0,
            characterIndex + 1
        );


        characterIndex++;



        if(characterIndex === currentRole.length){


            deleting = true;


            setTimeout(
                typeEffect,
                1500
            );


            return;


        }


    }

    else{


        typingElement.textContent =
        currentRole.substring(
            0,
            characterIndex - 1
        );


        characterIndex--;



        if(characterIndex === 0){


            deleting = false;


            roleIndex++;



            if(roleIndex === roles.length){


                roleIndex = 0;


            }


        }


    }





    const speed =
    deleting ? 50 : 100;



    setTimeout(
        typeEffect,
        speed
    );


}





if(typingElement){

    typeEffect();

}

