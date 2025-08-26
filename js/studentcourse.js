// const studentId = 1; // Example student ID (replace with logged-in user's ID)
// const coursesContainer = document.getElementById("coursesContainer");

// // Load all available courses
// function loadCourses() {
//   fetch("http://localhost:8080/allcourse")
//     .then(res => res.json())
//     .then(data => {
//       coursesContainer.innerHTML = "";
//       data.data.forEach(course => {
//         const card = document.createElement("div");
//         card.className = "course-card";
//         card.innerHTML = `
//           <div class="course-title">${course.name}</div>
//           <div class="course-cost">₹${course.cost}</div>
//           <div class="course-duration">${course.duration}</div>
//           <button class="enroll-btn" onclick="enrollCourse(${course.cid})">Enroll</button>
//         `;
//         coursesContainer.appendChild(card);
//       });
//     })
//     .catch(err => console.error("Error loading courses:", err));
// }

// // Enroll in course
// function enrollCourse(courseId) {
//   fetch(`http://localhost:8080/enroll/${studentId}/${courseId}`, {
//     method: "POST"
//   })
//     .then(res => res.json())
//     .then(() => {
//       alert("✅ Enrolled successfully!");
//     })
//     .catch(err => console.error("Error enrolling course:", err));
// }

// window.onload = loadCourses;
const studentId = 1; // example student ID
const coursesContainer = document.getElementById("coursesContainer");

// Load all available courses
function loadCourses() {
  fetch("http://localhost:8080/allcourse")
    .then(res => res.json())
    .then(data => {
      coursesContainer.innerHTML = "";
      data.data.forEach(course => {
        const card = document.createElement("div");
        card.className = "course-card";
        card.innerHTML = `
          <div class="course-title">${course.name}</div>
          <div class="course-cost">₹${course.cost}</div>
          <div class="course-duration">${course.duration}</div>
          <button class="enroll-btn" onclick="enrollCourse(${course.cid})">Enroll</button>
        `;
        coursesContainer.appendChild(card);
      });
    })
    .catch(err => console.error("Error loading courses:", err));
}

// Enroll in course
function enrollCourse(courseId) {
  fetch(`http://localhost:8080/addcourse/${studentId}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(courseId)
  })
  .then(res => res.json())
  .then(() => {
    alert("✅ Enrolled successfully!");
  })
  .catch(err => console.error("Error enrolling course:", err));
}

window.onload = loadCourses;
