// handling star rating selection
document.querySelectorAll('#starRating i').forEach(star => {
    star.addEventListener('click', function () {
        let rating = this.getAttribute('data-rating');
        document.getElementById('selected-rating').value = rating;
        
        // resetting the stars
        document.querySelectorAll('#starRating i').forEach(s => s.classList.replace('bi-star-fill', 'bi-star'));

        // highlighting selected stars
        for (let i = 0; i < rating; i++) {
            document.querySelectorAll('#starRating i')[i].classList.replace('bi-star', 'bi-star-fill');
        }
    });
});

// waiting for the dom to fully load
document.addEventListener("DOMContentLoaded", function () {
    fetchReviews(); // fetch existing reviews

    const reviewForm = document.getElementById("reviewForm");
    const reviewsContainer = document.getElementById("reviewsContainer");

    // function to fetch reviews from the server
    async function fetchReviews() {
        const token = localStorage.getItem('token');

        try {
            const response = await axios.get('http://localhost:3000/api/reviews', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            if (response.status === 200) {
                // clearing previous reviews before displaying the latest ones
                reviewsContainer.innerHTML = '';
                displayReviews(response.data); // displaying the reviews in the container
            } else {
                showAlert("error fetching reviews.");
            }
        } catch (error) {
            console.error("error fetching reviews:", error);
            showAlert("error fetching reviews.");
        }
    }

    // function to display reviews in the container
    function displayReviews(reviews) {
        reviews.forEach(review => {
            const reviewCard = document.createElement("div");
            reviewCard.classList.add("card", "mb-3");
            reviewCard.style.backgroundColor = "black";
            reviewCard.style.color = "white";

            const starRating = createStarRating(review.rating);

            reviewCard.innerHTML = `
                <div class="card-body">
                    <div class="d-flex">
                        <h5 class="card-title mb-0">user: ${review.username}</h5>
                        <div class="ms-auto">
                            <button class="btn edit-review" data-review-id="${review.review_id}" data-review-text="${review.review}" data-rating="${review.rating}">
                                <i class="bi bi-pencil-square text-white"></i>
                            </button>
                            <button class="btn delete-review" data-review-id="${review.review_id}">
                                <i class="bi bi-trash text-white"></i>
                            </button>
                        </div>
                    </div>
                    <h5 class="card-text">rating: ${starRating}</h5>
                    <br>
                    <p class="card-text">${review.review}</p>
                </div>
            `;
            reviewsContainer.appendChild(reviewCard);
        });
    }

    // function to create star rating display
    function createStarRating(rating) {
        let stars = '';
        for (let i = 1; i <= 5; i++) {
            if (i <= rating) {
                stars += `<i class="bi bi-star-fill"></i>`; // filled star for ratings
            } else {
                stars += `<i class="bi bi-star"></i>`; // empty star for ratings
            }
        }
        return stars; // returning the stars html as a string
    }

    // handling review form submission
    reviewForm.addEventListener("submit", async function (event) {
        event.preventDefault(); // preventing page refresh

        const starRating = document.getElementById("selected-rating").value;
        const reviewText = document.getElementById("reviewText").value;

        const token = localStorage.getItem('token');

        if (!token) {
            showAlert('log in to submit a review!');
            return;
        }

        try {
            const response = await axios.post('http://localhost:3000/api/reviews', {
                rating: starRating,
                review: reviewText
            }, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            if (response.status === 201) {
                showAlert("review submitted successfully!");
                sessionStorage.setItem("alertMessage", "review submitted!");
                sessionStorage.setItem("alertType", "success");
                reviewForm.reset();

                // fetching updated reviews after submission
                fetchReviews();
            } else {
                showAlert("error submitting review.");
            }

        } catch (error) {
            console.error("error submitting review:", error);
            showAlert("error submitting review.");
        }
    });

});

// function to display alert messages
function showAlert(message, type) {
    const alertContainer = document.getElementById("alertContainer");
    alertContainer.innerHTML = '';

    const alertBox = document.createElement("div");
    alertBox.classList.add("alert", "alert-dismissible", "fade", "show");
    alertBox.style.backgroundColor = "black";
    alertBox.style.color = "white";

    alertBox.innerHTML = `
        <strong>${message}</strong>
        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="alert"></button>
    `;

    alertContainer.appendChild(alertBox);

    // fading out alert after 3 seconds
    setTimeout(function () {
        alertBox.classList.remove("show");
        alertBox.classList.add("fade");
    }, 3000);
}
