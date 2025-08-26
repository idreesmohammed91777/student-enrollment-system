let emailInput = document.getElementById("email");
let passwordInput = document.getElementById("pass");
let loginBtn = document.getElementById("loginBtn");

loginBtn.addEventListener("click", function (e) {
  e.preventDefault();

  let admin = {
    email: emailInput.value,
    password: passwordInput.value
  };

  fetch("http://localhost:8080/loginAdmin", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(admin)
  })
    .then(response => {
      if (!response.ok) {
        throw new Error("Login failed");
      }
      return response.json();
    })
    .then(data => {
      alert(data.msg); // "Login successful" expected from backend

      if (data.msg === "Login successful") {
        // Save login state
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("aid", data.data.aid);
        localStorage.setItem("email",data.data.email);
        // localStorage.setItem("fname",data.data.fname);
        // localStorage.setItem('lname',data.data.lname);

        // Redirect to dashboard/home page
        window.location.href = "AdminDashboard.html";
      }
    })
    .catch(error => {
      console.error("Error:", error);
      alert("Login not successful...");
    });

  // Clear input fields
  emailInput.value = "";
  passwordInput.value = "";
});
