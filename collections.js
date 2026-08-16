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

        container.innerHTML =  product=[

    {
        name: "Classic White Shirt",
        category: "men",
        type: "shirts",
        price: 999,
        image: "./img/products/f1.jpg"
    },

    {
        name: "Black T-Shirt",
        category: "men",
        type: "tshirts",
        price: 799,
        image: "./img/products/f7.jpg"
    },

    {
        name: "Men Denim Shirt",
        category: "men",
        type: "shirts",
        price: 1299,
        image: "./img/products/n1.jpg"
    },

    {
        name: "Summer Shirt",
        category: "men",
        type: "shirts",
        price: 1099,
        image: "./img/products/n7.jpg"
    },

    {
        name: "Women Floral Dress",
        category: "women",
        type: "women",
        price: 1499,
        image: "./img/products/n8.jpg"
    },

    {
        name: "Women Casual Top",
        category: "women",
        type: "women",
        price: 899,
        image: "./img/products/n3.jpg"
    },

    {
        name: "Women T-Shirt",
        category: "women",
        type: "tshirts",
        price: 799,
        image: "./img/products/f7.jpg"
    },

    {
        name: "Kids T-Shirt",
        category: "kids",
        type: "tshirts",
        price: 599,
        image: "./img/products/n4.jpg"
    },

    {
        name: "Kids Denim Wear",
        category: "kids",
        type: "kids",
        price: 999,
        image: "./img/products/n7.jpg"
    },

    {
        name: "Classic Black Shirt",
        category: "men",
        type: "shirts",
        price: 1199,
        image: "./img/products/n1.jpg"
    },

    {
        name: "Summer T-Shirt",
        category: "women",
        type: "tshirts",
        price: 849,
        image: "./img/products/f1.jpg"
    },

    {
        name: "Kids Summer Shirt",
        category: "kids",
        type: "shirts",
        price: 699,
        image: "./img/products/p1.jpg"
    }

];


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