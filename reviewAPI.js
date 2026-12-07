
// ===== CUSTOM REVIEW API =====

const ReviewAPI = {

    // Get all reviews
    getReviews() {

        return JSON.parse(
            localStorage.getItem("ai_reviews")
        ) || [];

    },

    // Add a new review
    addReview(review) {

        const reviews = this.getReviews();

        const newReview = {
            id: Date.now(),
            username: review.username,
            aiTool: review.aiTool,
            rating: review.rating,
            review: review.review,
            date: new Date().toLocaleDateString()
        };

        reviews.push(newReview);

        localStorage.setItem(
            "ai_reviews",
            JSON.stringify(reviews)
        );

        return newReview;
    },

    // Delete a review
    deleteReview(id) {

        const reviews = this.getReviews();

        const updatedReviews = reviews.filter(
            review => review.id !== id
        );

        localStorage.setItem(
            "ai_reviews",
            JSON.stringify(updatedReviews)
        );

    }

};
