/* =========================
   RECIPE DATA MODULE
========================= */

const recipes = [
    {
        title: "Jollof Rice",
        image: "images/jollof.jpg",
        description: "A popular West African rice dish cooked with tomatoes and spices."
    },
    {
        title: "Fried Rice",
        image: "images/fried-rice.jpg",
        description: "Rice stir-fried with vegetables and seasoning."
    },
    {
        title: "Pancakes",
        image: "images/pancakes.jpg",
        description: "Soft buttermilk pancakes served with syrup."
    }
];

/* =========================
   RENDER RECIPES FUNCTION
========================= */

function renderRecipes() {
    const container = document.getElementById("recipe-container");
    if (!container) return;

    container.innerHTML = "";

    recipes.forEach(({ title, image, description }) => {
        const card = document.createElement("div");
        card.className = "recipe-card";
        card.innerHTML = `
            <img src="${image}" alt="${title}">
            <h3>${title}</h3>
            <p>${description}</p>
        `;
        container.appendChild(card);
    });
}

/* =========================
   CONTACT FORM VALIDATION
========================= */

function initContactForm() {
    const form = document.getElementById("contactForm");
    const feedback = document.getElementById("feedback");

    if (!form || !feedback) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (!name || !email || !message) {
            showFeedback("All fields are required.", "red");
            return;
        }

        if (!validateEmail(email)) {
            showFeedback("Please enter a valid email address.", "red");
            return;
        }

        showFeedback("Message sent successfully!", "green");
        form.reset();
    });

    function showFeedback(msg, color) {
        feedback.textContent = msg;
        feedback.style.color = color;
    }

    function validateEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }
}

/* =========================
   IMAGE SLIDER MODULE
========================= */

const sliderImages = [
    "images/slide1.jpg",
    "images/slide2.jpg",
    "images/slide3.jpg"
];

let currentIndex = 0;

function initSlider() {
    const sliderImage = document.getElementById("slider-image");
    if (!sliderImage) return;

    setInterval(() => {
        currentIndex = (currentIndex + 1) % sliderImages.length;
        sliderImage.style.opacity = 0;

        setTimeout(() => {
            sliderImage.src = sliderImages[currentIndex];
            sliderImage.style.opacity = 1;
        }, 300);
    }, 3000);
}

/* =========================
   APP INITIALIZATION
========================= */

document.addEventListener("DOMContentLoaded", () => {
    renderRecipes();
    initContactForm();
    initSlider();
});
