const API_BASE = "http://localhost:8080"; // backend URL
const studentId = localStorage.getItem("aid"); // stored in login.js

// Get HTML elements
const firstNameEl = document.getElementById("first-name");
const lastNameEl = document.getElementById("last-name");
const emailEl = document.getElementById("email");
const passEl=document.getElementById("password");
const addressEl = document.getElementById("address");
const mobileEl = document.getElementById("mobile");

const updateBtn = document.getElementById("update-btn");
const deleteBtn = document.getElementById("delete-btn");

// 1. Load student details
function loadStudentDetails() {
    fetch(`${API_BASE}/findById/${studentId}`)
        .then(res => res.json())
        .then(data => {
            const student = data.data;
            firstNameEl.textContent = student.fname;
            lastNameEl.textContent = student.lname;
            emailEl.textContent = student.email;
            passEl.textContent=student.password;
            addressEl.textContent = student.address;
            mobileEl.textContent = student.contact;
            // firstNameEl.value = student.fname;
            // lastNameEl.value = student.lname;
            // emailEl.value = student.email;
            // passEl.value = student.password;
            // addressEl.value = student.address;
            // mobileEl.value = student.contact;

        })
        .catch(err => console.error("Error loading details:", err));
}

// 2. Load student image
// function loadStudentImage() {
//     fetch(`${API_BASE}/fetchimage/${studentId}`)
//         .then(res => {
//             if (!res.ok) throw new Error("No image found");
//             return res.blob();
//         })
//         .then(blob => {
//             profilePhoto.src = URL.createObjectURL(blob);
//             uploadBtn.style.display = "none"; // hide upload
//             editBtn.style.display = "inline-block"; // show edit
//         })
//         .catch(err => {
//             console.log("No image yet:", err);
//             uploadBtn.style.display = "inline-block";
//             editBtn.style.display = "none";
//         });
// }

// 3. Upload image
// uploadBtn.addEventListener("click", () => {
//     photoInput.click(); // open file picker
// });

// editBtn.addEventListener("click", () => {
//     photoInput.click(); // open file picker again for editing
// });

// photoInput.addEventListener("change", () => {
//     const file = photoInput.files[0];
//     if (!file) return;

//     const formData = new FormData();
//     formData.append("file", file);

//     fetch(`${API_BASE}/uploadimage/${studentId}`, {
//         method: "PUT",
//         body: formData
//     })
//         .then(res => res.json())
//         .then(data => {
//             alert("Image uploaded successfully!");
//             loadStudentImage(); // reload new image
//         })
//         .catch(err => {
//             console.error("Upload failed:", err);
//             alert("Could not upload image");
//         });
// });

// 4. Update button (redirect to update page)
updateBtn.addEventListener("click", () => {
    localStorage.setItem("aid", studentId);
    window.location.href = "update.html";
});

// 5. Delete button
deleteBtn.addEventListener("click", () => {
    if (confirm("Are you sure you want to delete your account?")) {
        fetch(`${API_BASE}/deleteById/${studentId}`, { method: "DELETE" })
            .then(res => res.json())
            .then(data => {
                alert("Account deleted!");
                localStorage.clear();
                window.location.href = "index.html";
            })
            .catch(err => console.error("Delete failed:", err));
    }
});

// Call functions on page load
loadStudentDetails();
// loadStudentImage();
