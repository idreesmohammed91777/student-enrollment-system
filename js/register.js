    let fnameInput=document.getElementById("fname")
    let lnameInput=document.getElementById("lname")
    let emailInput=document.getElementById("email")
    let passwordInput=document.getElementById("pass")
    let addressInput=document.getElementById("add")
    let mobilenumberInput=document.getElementById("tele")
    let registerBtn=document.getElementById("registerBtn")
    registerBtn.addEventListener("click",(e)=>{
    e.preventDefault();
    let student={
    fname:fnameInput.value,
    lname:lnameInput.value,
    email:emailInput.value,
    password:passwordInput.value,
    address:addressInput.value,
    mobilenumber:mobilenumberInput.value
   }
  let a= fetch("http://localhost:8080/saveStudentCourse", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(student)
  })
  console.log(a);
  // p.then(response=>response.json()).then(data=>alert(data.msg));
  a.then(response => response.json())
  .then(data=>{
    console.log(data);
    alert("Registration successful.....")
  })
  .catch(error =>{
    console.log(error);
    alert("Registration not successful...")
    
  });
fnameInput.value="";
lnameInput.value="";
emailInput.value="";
passwordInput.value="";
addressInput.value="";
mobilenumberInput.value="";






})
// const fnameInput = document.getElementById("fname");
// const lnameInput = document.getElementById("lname");
// const emailInput = document.getElementById("email");
// const passwordInput = document.getElementById("pass");
// const addressInput = document.getElementById("add");
// const mobilenoInput = document.getElementById("tele");
// const registerBtn = document.getElementById("registerBtn");

// registerBtn.addEventListener("click", async (e) => {
//   e.preventDefault();

//   const student = {
//     fname: fnameInput.value.trim(),
//     lname: lnameInput.value.trim(),
//     email: emailInput.value.trim(),
//     password: passwordInput.value,
//     address: addressInput.value.trim(),
//     mobileno: mobilenoInput.value.trim()
//   };

//   try {
//     const response = await fetch("http://localhost:8080/saveStudentCourse", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(student)
//     });

//     if (!response.ok) {
//       const errText = await response.text();
//       throw new Error(`Server error ${response.status}: ${errText}`);
//     }

//     const data = await response.json();
//     alert(data.msg || "Registration successful");

//     // clear inputs only on success
//     fnameInput.value = "";
//     lnameInput.value = "";
//     emailInput.value = "";
//     passwordInput.value = "";
//     addressInput.value = "";
//     mobilenoInput.value = "";
//   } catch (err) {
//     console.error("Registration failed:", err);
//     alert("Registration not successful: " + err.message);
//   }
// });


