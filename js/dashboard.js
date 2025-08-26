
  // Ensure user is logged in
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  const email = localStorage.getItem("email");

  if (isLoggedIn !== "true") {
    window.location.href = "login.html";
  } else {
    document.querySelector("h1").textContent = `Welcome,`;
  }

  // Logout logic
  const logoutLink = document.getElementById("logoutLink");
  logoutLink.addEventListener("click", function (e) {
    e.preventDefault(); // prevent default href

    // Clear localStorage
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("email");
    localStorage.removeItem("id");
    

  //   // Redirect to logout page after clearing data
  //   window.location.href = "logout.html";
setTimeout(() => {
    window.location.href = "logout.html";
  }, 50);
});