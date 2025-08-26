   let aidInput=document.getElementById("aid")
   let fnameInput=document.getElementById("fname")
    let lnameInput=document.getElementById("lname")
    let emailInput=document.getElementById("email")
    let passwordInput=document.getElementById("pass")
    let addressInput=document.getElementById("add")
    let mobilenumberInput=document.getElementById("tele")
    let updateBtn=document.getElementById("updateBtn")
  // localStorage.setItem("id",data.data.id)
  let id1=localStorage.getItem("aid")

    let p= fetch(`http://localhost:8080/findById/${id1}`)
p.then(response=>response.json())
.then(data=>{
    console.log(data.data.address);
    
    aidInput.value=data.data.aid;
    fnameInput.value=data.data.fname;
    lnameInput.value=data.data.lname;
    emailInput.value=data.data.email;
    passwordInput.value=data.data.password;
    addressInput.value=data.data.address;
    mobilenumberInput.value=data.data.contact;


})

updateBtn.addEventListener("click",(e)=>{
    e.preventDefault();
    let admin={
    aid:aidInput.value,
    fname:fnameInput.value,
    lname:lnameInput.value,
    email:emailInput.value,
    password:passwordInput.value,
    address:addressInput.value,
    contact:mobilenumberInput.value
   }
  let a= fetch("http://localhost:8080/updateAdmin", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(admin)
  })
  console.log(a);
  // p.then(response=>response.json()).then(data=>alert(data.msg));
  a.then(response => response.json())
  .then(data=>{
    console.log(data);
    alert("Data update successful.....")
  })
  .catch(error =>{
    console.log(error);
    alert("Data not update successful...")
    
  })
  })
   













  