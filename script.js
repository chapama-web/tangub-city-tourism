
function updatePhilippineTime() {
    const timeElement = document.getElementById("philippine-time");

    if (!timeElement) return;

    const now = new Date();

    const philippineTime = new Intl.DateTimeFormat("en-PH", {
        timeZone: "Asia/Manila",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
    }).format(now);

    const philippineDate = new Intl.DateTimeFormat("en-PH", {
        timeZone: "Asia/Manila",
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    }).format(now);

    timeElement.textContent = philippineDate + " | " + philippineTime;
}

// Display immediately
updatePhilippineTime();

// Update every second
setInterval(updatePhilippineTime, 1000);


// ========================================
// LOCAL EATS RESTAURANT PHOTO GALLERIES
// ========================================

const restaurantGalleries = {

    brendas: {
        title: "Brenda's Busganan",
        description: "A restaurant offering Filipino dishes and catering services.",
        images: [
            "images/restaurants/brendas-1.jpg",
            "images/restaurants/brendas-2.jpg"
        ]
    },

    choylens: {
        title: "Choylen's Grill",
        description: "Offers Filipino dishes, noodle soup, and affordable value meals.",
        images: [
            "images/restaurants/choylens-1.jpg",
            "images/restaurants/choylens-2.jpg"
        ]
    },

    dhermanos: {
        title: "D'Hermanos New York Style Pizza",
        description: "A pizza place specializing in different varieties of New York-style pizza.",
        images: [
            "images/restaurants/dhermanos-1.jpg",
            "images/restaurants/dhermanos-2.jpg"
        ]
    },

    lecafe: {
        title: "Lé Café",
        description: "A bar, café, and restaurant serving Filipino and international dishes, snacks, and rice meals.",
        images: [
            "images/restaurants/lecafe-1.jpg",
            "images/restaurants/lecafe-2.jpg"
        ]
    },

    mamajoys: {
        title: "Mama Joy's",
        description: "Serves chicken meals, silog, pizza, halo-halo, and other snacks.",
        images: [
            "images/restaurants/mamajoys-1.jpg",
            "images/restaurants/mamajoys-2.jpg"
        ]
    },

    toffes: {
        title: "Toffe's Cools n Bites",
        description: "Offers short orders, light snacks, and refreshing shakes.",
        images: [
            "images/restaurants/toffes-1.jpg",
            "images/restaurants/toffes-2.jpg"
        ]
    }

};


// GET MODAL ELEMENTS

const galleryModal = document.getElementById("galleryModal");
const galleryTitle = document.getElementById("galleryTitle");
const galleryDescription = document.getElementById("galleryDescription");
const galleryImages = document.getElementById("galleryImages");
const galleryClose = document.getElementById("galleryClose");


// OPEN GALLERY

function openRestaurantGallery(restaurantKey) {

    const restaurant = restaurantGalleries[restaurantKey];

    if (!restaurant || !galleryModal) return;

    galleryTitle.textContent = restaurant.title;
    galleryDescription.textContent = restaurant.description;

    galleryImages.innerHTML = "";

    restaurant.images.forEach((imagePath, index) => {

        const image = document.createElement("img");

        image.src = imagePath;
        image.alt = restaurant.title + " photo " + (index + 1);
        image.loading = "lazy";

        galleryImages.appendChild(image);

    });

    galleryModal.classList.add("active");
    document.body.style.overflow = "hidden";
}


// CLOSE GALLERY

function closeRestaurantGallery() {

    if (!galleryModal) return;

    galleryModal.classList.remove("active");
    document.body.style.overflow = "";

}


// CLICKABLE RESTAURANT CARDS

document.querySelectorAll(".restaurant-card").forEach(card => {

    card.addEventListener("click", function () {
        openRestaurantGallery(this.dataset.gallery);
    });

    card.addEventListener("keydown", function (event) {

        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openRestaurantGallery(this.dataset.gallery);
        }

    });

});


// CLOSE BUTTON

if (galleryClose) {
    galleryClose.addEventListener("click", closeRestaurantGallery);
}


// CLOSE WHEN CLICKING OUTSIDE THE GALLERY

if (galleryModal) {

    galleryModal.addEventListener("click", function (event) {

        if (event.target === galleryModal) {
            closeRestaurantGallery();
        }

    });

}


// CLOSE WITH ESCAPE KEY

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
        closeRestaurantGallery();
    }

});
