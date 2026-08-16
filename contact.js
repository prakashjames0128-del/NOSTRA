document.addEventListener("DOMContentLoaded", () => {


    //   MOBILE NAVIGATION 

    const sideNavbar =
        document.getElementById("sideNavbar");

    const openButton =
        document.getElementById(
            "side-navbar-activate"
        );

    const closeButton =
        document.getElementById(
            "side-navbar-close"
        );

    const navOverlay =
        document.getElementById(
            "navOverlay"
        );


    function openMenu() {

        sideNavbar.classList.add(
            "active"
        );

        navOverlay.classList.add(
            "active"
        );

        document.body.classList.add(
            "no-scroll"
        );

    }


    function closeMenu() {

        sideNavbar.classList.remove(
            "active"
        );

        navOverlay.classList.remove(
            "active"
        );

        document.body.classList.remove(
            "no-scroll"
        );

    }


    openButton?.addEventListener(
        "click",
        openMenu
    );


    closeButton?.addEventListener(
        "click",
        closeMenu
    );


    navOverlay?.addEventListener(
        "click",
        closeMenu
    );


    document
        .querySelectorAll(".side-navbar a")
        .forEach(link => {

            link.addEventListener(
                "click",
                closeMenu
            );

        });


 
    //    CONTACT FORM 

    const contactForm =
        document.getElementById(
            "contactForm"
        );

    const formMessage =
        document.getElementById(
            "formMessage"
        );


    contactForm.addEventListener(
        "submit",
        event => {

            event.preventDefault();


            const name =
                document
                    .getElementById("name")
                    .value
                    .trim();


            const email =
                document
                    .getElementById("email")
                    .value
                    .trim();


            const subject =
                document
                    .getElementById("subject")
                    .value
                    .trim();


            const message =
                document
                    .getElementById("message")
                    .value
                    .trim();


            //  Validation 

            if (
                !name ||
                !email ||
                !subject ||
                !message
            ) {

                showMessage(
                    "Please fill in all fields.",
                    "error"
                );

                return;

            }


            //  Email validation 

            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


            if (!emailPattern.test(email)) {

                showMessage(
                    "Please enter a valid email address.",
                    "error"
                );

                return;

            }


            //  Success 

            showMessage(
                `Thank you, ${name}! Your message has been submitted successfully.`,
                "success"
            );


            contactForm.reset();

        }
    );


    function showMessage(
        message,
        type
    ) {

        formMessage.textContent =
            message;

        formMessage.className =
            `form-message ${type}`;

    }

});