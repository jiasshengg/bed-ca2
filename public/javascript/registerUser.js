// wait for the dom to fully load before running the script
document.addEventListener("DOMContentLoaded", function () {
  const signupForm = document.getElementById("signupForm"); // get the signup form element

  // add event listener to handle form submission
  signupForm.addEventListener("submit", async function (event) {
    event.preventDefault(); // prevent page refresh

    const username = document.getElementById("username").value; // get username input value
    const email = document.getElementById("email").value; // get email input value
    const password = document.getElementById("password").value; // get password input value
    const confirmPassword = document.getElementById("confirmPassword").value; // get confirm password input value

    // check if passwords match
    if (password !== confirmPassword) {
      showAlert("passwords do not match", "danger");
      return;
    }

    try {
      // send registration request to server
      const response = await axios.post("http://localhost:3000/api/user/register", {
        username,
        email,
        password
      });

      if (response.status === 201) {
        showAlert("registration successful!", "success");

        // save alert message in session storage
        sessionStorage.setItem("alertMessage", "registration successful!");
        sessionStorage.setItem("alertType", "success");

        // redirect to login page
        window.location.href = "login.html";
      }

    } catch (error) {
      console.error("error:", error.response?.data || error.message);
      showAlert(error.response?.data?.error || "registration failed.", "danger");
    }

    // reset form after submission
    signupForm.reset();
  });
});

// check for alert messages in session storage on page load
window.addEventListener("load", function () {
  const alertContainer = document.getElementById("alertContainer");
  const alertMessage = sessionStorage.getItem("alertMessage");
  const alertType = sessionStorage.getItem("alertType");

  if (alertMessage && alertType) {
    showAlert(alertMessage, alertType);
    // after registration success, store the message and type in session storage
    sessionStorage.setItem("alertMessage", "registration successful!");
    sessionStorage.setItem("alertType", "success");
  }
});

// function to show alert messages
function showAlert(message, type) {
  const alertContainer = document.getElementById("alertContainer");

  // clear any previous alerts before adding a new one
  alertContainer.innerHTML = '';

  // create alert box
  const alertBox = document.createElement("div");
  alertBox.classList.add("alert", "alert-dismissible", "fade", "show");

  // apply custom background color and text color
  alertBox.style.backgroundColor = "black";
  alertBox.style.color = "white";

  // set alert message and close button
  alertBox.innerHTML = `
    <strong>${message}</strong>
    <button type="button" class="btn-close btn-close-white" data-bs-dismiss="alert"></button>
  `;

  // set close button color
  const closeButton = alertBox.querySelector(".btn-close");
  closeButton.style.color = "white";

  // add alert box to the container
  alertContainer.appendChild(alertBox);

  // fade out the alert after 3 seconds
  setTimeout(function() {
    alertBox.classList.remove("show");
    alertBox.classList.add("fade");
  }, 3000);
}
