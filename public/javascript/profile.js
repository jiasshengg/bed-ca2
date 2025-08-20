async function fetchUserProfile() {
    const token = localStorage.getItem('token');  // Get the JWT token from localStorage

    try {
        const response = await axios.get('http://localhost:3000/api/user/profile', {
            headers: {
                Authorization: `Bearer ${token}`  // Attach the token in the headers
            }
        });

        if (response.status === 200) {
            document.getElementById('username').innerText = response.data.username;
            document.getElementById('points').innerText = response.data.points;

            const petsList = document.getElementById('pets');
            // Clear any existing pets
            petsList.innerHTML = '';

            // Check if there are pets in the response
            if (response.data.pets.length > 0) {
                // Loop through the pets array and create list items
                response.data.pets.forEach(pet => {
                    const listItem = document.createElement('li');
                    listItem.classList.add('list-group-item', 'bg-dark', 'text-white', 'd-flex', 'justify-content-between', 'align-items-center');
                    listItem.textContent = `${pet.pet_name} (${pet.breed})`; // Display pet name and breed
                    petsList.appendChild(listItem); // Add the list item to the pet list
                });
            } else {
                // No pets found
                const noPetsMessage = document.createElement('li');
                noPetsMessage.classList.add('list-group-item', 'bg-dark', 'text-white');
                noPetsMessage.textContent = 'No pets adopted yet.';
                petsList.appendChild(noPetsMessage);
            }
        }
    } catch (error) {
        console.error("Error fetching profile data:", error);
        showAlert("An error occurred while fetching your profile.");
    }
}

document.addEventListener('DOMContentLoaded', fetchUserProfile);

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