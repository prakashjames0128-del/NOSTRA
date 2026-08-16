 import { products } from "./products.js";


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



    //  PRODUCT CONTAINER  

    const container =
        document.getElementById("products");

    const productCount =
        document.getElementById("productCount");

    const searchInput =
        document.getElementById("searchInput");

    const checkboxes =
        document.querySelectorAll(
            'input[name="tags"]'
        );

    const clearFilters =
        document.getElementById("clearFilters");


    let selectedFilters = [];

    let searchText = "";


    //  DISPLAY PRODUCTS 

    function displayProducts() {

        container.innerHTML =  "";


        let filteredProducts =
            products.filter(product => {


                /* Search */

                const matchesSearch =
                    product.name
                        .toLowerCase()
                        .includes(
                            searchText.toLowerCase()
                        );


                /* Filters */

                const matchesFilters =
                    selectedFilters.length === 0 ||

                    selectedFilters.some(filter =>
                        product.tags.includes(filter)
                    );


                return matchesSearch &&
                    matchesFilters;

            });


        /* Product count */

        productCount.textContent =
            `${filteredProducts.length} products`;


        /* No products */

        if (filteredProducts.length === 0) {

            container.innerHTML = `
                <div class="no-products">

                    <i
                        class="fa-solid fa-box-open"
                        style="
                        font-size:40px;
                        margin-bottom:15px;
                        ">
                    </i>

                    <h3>
                        No products found
                    </h3>

                    <p>
                        Try changing your search
                        or filters.
                    </p>

                </div>
            `;

            return;

        }


        /* Create products */

        filteredProducts.forEach(product => {

            const productElement =
                document.createElement("article");

            productElement.className = "product";


            productElement.innerHTML = `

                <div class="product-image-box">

                    <img
                        src="img/${product.src}"
                        alt="${product.name}"
                        loading="lazy">

                    <button
                        class="product-wishlist"
                        aria-label="Add ${product.name} to wishlist">

                        <i class="fa-regular fa-heart"></i>

                    </button>

                </div>

                <div class="product-details">

                    <h3>
                        ${product.name}
                    </h3>

                    <p>
                        ₹${product.price}
                    </p>

                </div>

            `;


            container.appendChild(productElement);


            /* Wishlist */

            const wishlist =
                productElement.querySelector(
                    ".product-wishlist"
                );


            wishlist.addEventListener(
                "click",
                () => {

                    wishlist.classList.toggle(
                        "liked"
                    );

                    const icon =
                        wishlist.querySelector("i");


                    if (
                        wishlist.classList.contains(
                            "liked"
                        )
                    ) {

                        icon.classList.remove(
                            "fa-regular"
                        );

                        icon.classList.add(
                            "fa-solid"
                        );

                        wishlist.style.color =
                            "#ef4444";

                    }
                    else {

                        icon.classList.remove(
                            "fa-solid"
                        );

                        icon.classList.add(
                            "fa-regular"
                        );

                        wishlist.style.color =
                            "";

                    }

                }
            );

        });

    }


    /* FILTER  */

    checkboxes.forEach(checkbox => {

        checkbox.addEventListener(
            "change",
            () => {

                selectedFilters =
                    Array.from(checkboxes)

                        .filter(
                            checkbox =>
                                checkbox.checked
                        )

                        .map(
                            checkbox =>
                                checkbox.value
                        );


                displayProducts();

            }
        );

    });


    /* SEARCH  */

    searchInput.addEventListener(
        "input",
        event => {

            searchText =
                event.target.value.trim();

            displayProducts();

        }
    );


    /* CLEAR FILTERS */

    clearFilters.addEventListener(
        "click",
        () => {

            checkboxes.forEach(
                checkbox => {
                    checkbox.checked = false;
                }
            );

            selectedFilters = [];

            displayProducts();

        }
    );


    /* NEWSLETTER */

    const newsletterForm =
        document.getElementById(
            "newsletterForm"
        );

    const newsletterMessage =
        document.getElementById(
            "newsletterMessage"
        );


    newsletterForm?.addEventListener(
        "submit",
        event => {

            event.preventDefault();

            newsletterMessage.textContent =
                "Thank you for subscribing!";

            newsletterForm.reset();

        }
    );


    /* INITIAL */

    displayProducts();

});