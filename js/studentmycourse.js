const enrolledCoursesContainer = document.getElementById("enrolledCoursesContainer");

// Get studentId from localStorage or default to 1
const studentId = localStorage.getItem("studentId") || 1;

// Load all courses enrolled by the student
function loadEnrolledCourses() {
  fetch(`http://localhost:8080/fetchcourses/${studentId}`)
    .then(res => res.json())
    .then(data => {
      enrolledCoursesContainer.innerHTML = "";

      if (!data.data || data.data.length === 0) {
        enrolledCoursesContainer.innerHTML = "<p>No courses enrolled yet.</p>";
        return;
      }

      data.data.forEach(course => {
        const card = document.createElement("div");
        card.className = "course-card";
        card.innerHTML = `
          <div class="course-title">${course.name}</div>
          <div class="course-cost">₹${course.cost}</div>
          <div class="course-duration">${course.duration}</div>
          <button class="delete-btn" onclick="removeCourse(${course.cid})">Delete</button>
        `;
        enrolledCoursesContainer.appendChild(card);
      });
    })
    .catch(err => {
      console.error("Error loading enrolled courses:", err);
      enrolledCoursesContainer.innerHTML = "<p>Failed to load courses.</p>";
    });
}

// Remove a course from the student using id and cid
function removeCourse(cid) {
  fetch(`http://localhost:8080/removeCourse/${studentId}/${cid}`, {
    method: "DELETE"
  })
    .then(res => {
      if (!res.ok) throw new Error("Failed to delete course");
      return res.json();
    })
    .then(() => {
      alert("Course removed successfully!");
      loadEnrolledCourses(); // Refresh the course list
    })
    .catch(err => {
      console.error("Error removing course:", err);
      alert("Failed to remove course. Try again.");
    });
}

// Load enrolled courses on page load
window.onload = loadEnrolledCourses;
