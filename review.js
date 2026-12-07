
// ===== API REVIEW CAROUSEL =====

const reviewBox = document.getElementById("apiReviewBox");
const prevBtn = document.getElementById("apiPrev");
const nextBtn = document.getElementById("apiNext");
const dotsBox = document.getElementById("apiDots");
const carouselWrapper = document.querySelector(".api_carousel_wrapper");

let currentIndex = 0;
let visibleCards = 3;
let totalCards = 0;
let autoSlide;


// ===== RESPONSIVE CARD COUNT =====

function getVisibleCards() {

    if (window.innerWidth <= 550) {
        return 1;
    }

    if (window.innerWidth <= 900) {
        return 2;
    }

    return 3;
}


// ===== DISPLAY REVIEWS =====

function displayReviews() {

    const reviews = ReviewAPI.getReviews();

    reviewBox.innerHTML = "";
    dotsBox.innerHTML = "";

    currentIndex = 0;

    if (reviews.length === 0) {

        reviewBox.innerHTML = `
            <div class="api_empty_message">
                No reviews available yet.
            </div>
        `;

        updateCarousel();
        return;
    }

    reviews.forEach(review => {

        const stars =
            "★".repeat(review.rating) +
            "☆".repeat(5 - review.rating);

        const card = document.createElement("div");

        card.className = "api_review_card";

        const top = document.createElement("div");
        top.className = "api_review_top";

        const name = document.createElement("span");
        name.className = "api_reviewer_name";
        name.textContent = review.username;

        const date = document.createElement("span");
        date.className = "api_review_date";
        date.textContent = review.date;

        top.append(name, date);

        const rating = document.createElement("div");
        rating.className = "api_review_stars";
        rating.textContent = stars;

        const description = document.createElement("p");
        description.className = "api_review_text";
        description.textContent = review.review;

        card.append(top, rating, description);

        reviewBox.appendChild(card);

    });

    totalCards = reviews.length;

    createDots();
    updateCarousel();
    startAutoSlide();

}


// ===== CREATE NAVIGATION DOTS =====

function createDots() {

    visibleCards = getVisibleCards();

    const totalSlides = Math.ceil(
        totalCards / visibleCards
    );

    dotsBox.innerHTML = "";

    for (let i = 0; i < totalSlides; i++) {

        const dot = document.createElement("button");

        dot.className = "api_dot";

        dot.setAttribute("aria-label", `Go to slide ${i + 1}`);

        dot.addEventListener("click", () => {

            currentIndex = i * visibleCards;

            updateCarousel();

        });

        dotsBox.appendChild(dot);

    }

}


// ===== UPDATE CAROUSEL =====

function updateCarousel() {

    visibleCards = getVisibleCards();

    const maxIndex = Math.max(
        0,
        totalCards - visibleCards
    );

    currentIndex = Math.min(currentIndex, maxIndex);

    if (totalCards > 0) {

        const card = reviewBox.querySelector(
            ".api_review_card"
        );

        if (card) {

            const gap = parseFloat(
                getComputedStyle(reviewBox).gap
            ) || 0;

            const cardWidth = card.getBoundingClientRect().width;

            const moveDistance = cardWidth + gap;

            reviewBox.style.transform =
                `translateX(-${currentIndex * moveDistance}px)`;

        }

    }

    const dots = dotsBox.querySelectorAll(".api_dot");

    const activeDot = Math.floor(
        currentIndex / visibleCards
    );

    dots.forEach((dot, index) => {

        dot.classList.toggle(
            "active",
            index === activeDot
        );

    });

    prevBtn.disabled = currentIndex === 0;

    nextBtn.disabled = currentIndex >= maxIndex;

    prevBtn.style.opacity = prevBtn.disabled ? "0.5" : "1";

    nextBtn.style.opacity = nextBtn.disabled ? "0.5" : "1";

}


// ===== NEXT BUTTON =====

nextBtn.addEventListener("click", () => {

    const maxIndex = totalCards - visibleCards;

    if (currentIndex >= maxIndex) {

        currentIndex = 0;

    } else {

        currentIndex = Math.min(
            currentIndex + visibleCards,
            maxIndex
        );

    }

    updateCarousel();

});

// ===== PREVIOUS BUTTON =====

prevBtn.addEventListener("click", () => {

    const maxIndex = Math.max(
        0,
        totalCards - visibleCards
    );

    if (currentIndex <= 0) {
        currentIndex = maxIndex;
    } else {
        currentIndex = Math.max(
            currentIndex - visibleCards,
            0
        );
    }

    updateCarousel();

});


// ===== AUTOMATIC SLIDE =====

function startAutoSlide() {

    clearInterval(autoSlide);

    if (totalCards <= visibleCards) {
        return;
    }

    autoSlide = setInterval(() => {

        const maxIndex = totalCards - visibleCards;

        if (currentIndex >= maxIndex) {

            currentIndex = 0;

        } else {

            currentIndex = Math.min(
                currentIndex + visibleCards,
                maxIndex
            );

        }

        updateCarousel();

    }, 3000);

}


// ===== PAUSE ON HOVER =====

carouselWrapper.addEventListener("mouseenter", () => {
    clearInterval(autoSlide);
});

carouselWrapper.addEventListener("mouseleave", () => {
    startAutoSlide();
});


// ===== RESPONSIVE RESIZE =====

window.addEventListener("resize", () => {

    const newVisibleCards = getVisibleCards();

    if (newVisibleCards !== visibleCards) {

        visibleCards = newVisibleCards;

        createDots();
        updateCarousel();

    }

});


// ===== INITIALIZE =====

document.addEventListener("DOMContentLoaded", displayReviews);


// ===== ADD NEW REVIEWS =====

ReviewAPI.addReview({
    username: "Samit",
    aiTool: "Mobel",
    rating: 5,
    review: "Excellent AI tool with useful features."
});

ReviewAPI.addReview({
    username: "Vihan",
    aiTool: "Mobel",
    rating: 4,
    review: "Very helpful for research and learning."
});

ReviewAPI.addReview({
    username: "Martha",
    aiTool: "Mobel",
    rating: 5,
    review: "Great for writing and problem solving."
});

ReviewAPI.addReview({
    username: "Emily",
    aiTool: "Mobel",
    rating: 3.9,
    review: "Very helful for beiginners."
});

ReviewAPI.addReview({
    username: "Bhumi",
    aiTool: "Mobel",
    rating: 4.3,
    review: "As a freelancer I can use it freely."
});

