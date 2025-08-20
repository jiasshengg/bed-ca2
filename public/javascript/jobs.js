// add event listener to wait for the dom to fully load
document.addEventListener("DOMContentLoaded", () => {
    const jobButtons = document.querySelectorAll(".start-job"); // get all job buttons

    // add click event listener to each job button
    jobButtons.forEach((button) => {
        button.addEventListener("click", async function () {
            const award = this.getAttribute("data-points"); // get reward points
            const job_id = this.getAttribute("data-job"); // get job id
            
            await handleJobCompletion(award, job_id, this); // call function to complete job
        });
    });
});

// function to handle job completion
async function handleJobCompletion(award, job_id, button) {

    const token = localStorage.getItem('token'); // get token from local storage

    // check if user is logged in
    if (!token) {
        showAlert("you are not logged in. please log in to complete the job.");
        return;
    }

    try {
        // send request to complete job
        const response = await axios.post("http://localhost:3000/api/jobs", {
            job: job_id,   // job id
            completed: 1   // status of completion
        }, {
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`,
            }
        });

        // check response status
        if (response.status === 201) {
            showAlert(`job completed! you've earned ${award} points.`);
        } else {
            showAlert("failed to complete the job. please try again.");
        }
    } catch (error) {
        console.error("error completing the job:", error);
        showAlert("an error occurred while completing the job. please try again.");
    }
}

// function to show alert messages
function showAlert(message, type) {
    const alertContainer = document.getElementById("alertContainer");
    alertContainer.innerHTML = ''; // clear existing alerts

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
