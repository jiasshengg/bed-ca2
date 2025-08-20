// wait for the dom to fully load before running the script
document.addEventListener("DOMContentLoaded", function () {
  // callback function to handle login response
  const callback = (responseStatus, responseData) => {
      if (responseStatus === 200) {
          // checking if login is successful
          if (responseData.token) {
              // store the token in local storage
              localStorage.setItem("token", responseData.token);
              // redirecting to profile page
              window.location.href = "profile.html";
          }
      } else {
          showAlert(responseData.message || "login failed")
      }
  };

  const loginForm = document.getElementById("loginForm"); // get the login form element

  // add event listener to handle form submission
  loginForm.addEventListener("submit", async function (event) {
      event.preventDefault(); // prevent page reload on form submission

      const username = document.getElementById("username").value; // get username input value
      const password = document.getElementById("password").value; // get password input value

      const data = {
          username: username,
          password: password
      };

      try {
          // send login request to server
          const response = await axios.post('http://localhost:3000/api/user/login', data);

          // calling callback with response
          callback(response.status, response.data);
      } catch (error) {
          console.error("error during login:", error);
          showAlert(error.response?.data?.message || "an error occurred.");
      }

      // resetting form after submission
      loginForm.reset();
  });
});

// check for alert messages in session storage on page load
window.addEventListener("load", function () {
    const alertMessage = sessionStorage.getItem("alertMessage");
    const alertType = sessionStorage.getItem("alertType");
  
    // only show the alert if session storage contains a message
    if (alertMessage && alertType) {
      showAlert(alertMessage, alertType);
      // clear session storage after showing the alert
      sessionStorage.removeItem("alertMessage");
      sessionStorage.removeItem("alertType");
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
      <p>${message}</p>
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
