document.addEventListener("DOMContentLoaded", () => {

    //  OFFER BAR  

    const offerBar = document.getElementById("offerBar");
    const offerClose = document.getElementById("offer-close");

    if (offerClose) {
        offerClose.addEventListener("click", () => {
            offerBar.style.display = "none";
        });
    }


    //  MOBILE NAVIGATION 

    const sideNavbar =
        document.getElementById("sideNavbar");

    const openButton =
        document.getElementById("side-navbar-activate");

    const closeButton =
        document.getElementById("side-navbar-close");

    const navOverlay =
        document.getElementById("navOverlay");

    function openMenu() {

        sideNavbar.classList.add("active");
        navOverlay.classList.add("active");

        document.body.classList.add("no-scroll");

        openButton.setAttribute("aria-expanded", "true");
    }

    function closeMenu() {

        sideNavbar.classList.remove("active");
        navOverlay.classList.remove("active");

        document.body.classList.remove("no-scroll");

        openButton.setAttribute("aria-expanded", "false");
    }

    if (openButton) {
        openButton.addEventListener("click", openMenu);
    }

    if (closeButton) {
        closeButton.addEventListener("click", closeMenu);
    }

    if (navOverlay) {
        navOverlay.addEventListener("click", closeMenu);
    }


    //  Close mobile menu after clicking a link 

    document
        .querySelectorAll(".side-navbar a")
        .forEach(link => {

            link.addEventListener("click", closeMenu);

        });


    //  HERO SLIDER 

    const slider =
        document.querySelector(".slider-image-container");

    const slides =
        document.querySelectorAll(".slide");

    const nextButton =
        document.getElementById("slider-right-activate");

    const previousButton =
        document.getElementById("slider-left-activate");

    const dots =
        document.querySelectorAll("#sliderDots button");

    let currentSlide = 0;

    function showSlide(index) {

        if (!slider || slides.length === 0) {
            return;
        }

        if (index >= slides.length) {
            currentSlide = 0;
        }
        else if (index < 0) {
            currentSlide = slides.length - 1;
        }
        else {
            currentSlide = index;
        }

        slider.style.transform =
            `translateX(-${currentSlide * 100}%)`;

        dots.forEach((dot, i) => {

            dot.classList.toggle(
                "active",
                i === currentSlide
            );

        });
    }

    if (nextButton) {

        nextButton.addEventListener("click", () => {

            showSlide(currentSlide + 1);

        });

    }

    if (previousButton) {

        previousButton.addEventListener("click", () => {

            showSlide(currentSlide - 1);

        });

    }


    dots.forEach((dot, index) => {

        dot.addEventListener("click", () => {

            showSlide(index);

        });

    });


    //  Automatic slider 

    let sliderInterval = setInterval(() => {

        showSlide(currentSlide + 1);

    }, 5000);


    const hero = document.querySelector(".hero");

    if (hero) {

        hero.addEventListener("mouseenter", () => {

            clearInterval(sliderInterval);

        });

        hero.addEventListener("mouseleave", () => {

            sliderInterval = setInterval(() => {

                showSlide(currentSlide + 1);

            }, 5000);

        });

    }


    //  TOUCH SWIPE  

    let touchStartX = 0;
    let touchEndX = 0;

    if (hero) {

        hero.addEventListener("touchstart", e => {

            touchStartX =
                e.changedTouches[0].screenX;

        });

        hero.addEventListener("touchend", e => {

            touchEndX =
                e.changedTouches[0].screenX;

            handleSwipe();

        });

    }

    function handleSwipe() {

        const difference =
            touchStartX - touchEndX;

        if (Math.abs(difference) < 50) {
            return;
        }

        if (difference > 0) {

            showSlide(currentSlide + 1);

        }
        else {

            showSlide(currentSlide - 1);

        }

    }


    //  WISHLIST 

    const likeButtons =
        document.querySelectorAll(".like-button");

    likeButtons.forEach(button => {

        button.addEventListener("click", () => {

            button.classList.toggle("liked");

            const icon =
                button.querySelector("i");

            if (button.classList.contains("liked")) {

                icon.classList.remove("fa-regular");

                icon.classList.add("fa-solid");

            }
            else {

                icon.classList.remove("fa-solid");

                icon.classList.add("fa-regular");

            }

        });

    });


    //   NEWSLETTER  

    const newsletterForm =
        document.getElementById("newsletterForm");

    const newsletterMessage =
        document.getElementById("newsletterMessage");

    if (newsletterForm) {

        newsletterForm.addEventListener("submit", e => {

            e.preventDefault();

            const email =
                document.getElementById(
                    "newsletterEmail"
                ).value.trim();

            if (!email) {
                return;
            }

            newsletterMessage.textContent =
                "Thank you for subscribing to Nostra!";

            newsletterForm.reset();

        });

    }


     
    //    SCROLL ANIMATION
 

    const revealElements =
        document.querySelectorAll(
            ".service-card, .arrival-card, .wanted-card, .brand-item"
        );

    revealElements.forEach(element => {

        element.classList.add("reveal");

    });


    const observer =
        new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "visible"
                        );

                        observer.unobserve(
                            entry.target
                        );

                    }

                });

            },
            {
                threshold: 0.15
            }
        );


    revealElements.forEach(element => {

        observer.observe(element);

    });

});