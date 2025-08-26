// ✅ Check if admin is logged in
const isLoggedIn = localStorage.getItem("isLoggedIn");
const email = localStorage.getItem("email");

if (isLoggedIn !== "true") {
    // Redirect to admin login page if not logged in
    window.location.href = "AdminLogin.html";
} else {
    document.querySelector("h1").textContent = `Welcome, ${email}`;
}

// ✅ Logout logic
const logoutLink = document.getElementById("logoutLink");
logoutLink.addEventListener("click", function (e) {
    e.preventDefault(); // prevent default href

    // Clear admin-specific storage
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("email");
    localStorage.removeItem("aid"); // admin id
    // localStorage.removeItem("fname");
    // localStorage.removeItem("lname");

    // Redirect to logout page
    window.location.href = "AdminLogout.html";
});
