// function to adopt a pet
async function adoptPet(petName, breed) {

    // prepare pet data for the request
    const petData = {
        pet_name: petName,
        breed: breed
    };

    try {
        // retrieve token from local storage
        const token = localStorage.getItem('token');

        // check if user is logged in
        if (!token) {
            showAlert('You must be logged in to adopt a pet!');
            return;
        }

        // send a post request to adopt the pet with authorization header
        const response = await axios.post('http://localhost:3000/api/pets', petData, {
            headers: {
                'Authorization': `Bearer ${token}`  // send token in Authorization header
            }
        });

        // success response
        console.log('Pet adopted successfully:', response.data);
        showAlert("Pet adopted successfully!");
    } catch (error) {
        // handle errors
        if (error.response) {
            // insufficient points error
            if (error.response.status === 400 && error.response.data.message === "Not enough points to adopt a pet.") {
                console.error('Not enough points:', error.response.data);
                showAlert(error.response.data.message);
            }
            // server error response
            console.error('Server error:', error.response.data);
            showAlert("Error from server: " + (error.response.data.message || error.response.data.error));
        } else {
            // no response received from server
            console.error('No response received:', error.request);
            showAlert("No response from server.");
        }
    }
}

// function to display an alert message
function showAlert(message, type) {
    const alertContainer = document.getElementById("alertContainer");
    alertContainer.innerHTML = '';

    // create alert box
    const alertBox = document.createElement("div");
    alertBox.classList.add("alert", "alert-dismissible", "fade", "show");
    alertBox.style.backgroundColor = "black";
    alertBox.style.color = "white";

    // set alert message and close button
    alertBox.innerHTML = `
        <strong>${message}</strong>
        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="alert"></button>
    `;

    // add alert box to the container
    alertContainer.appendChild(alertBox);

    // remove alert after 3 seconds
    setTimeout(function () {
        alertBox.classList.remove("show");
        alertBox.classList.add("fade");
    }, 3000);
}
