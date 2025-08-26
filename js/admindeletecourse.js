const courseTableBody = document.querySelector("#courseTable tbody");

// Fetch and display all courses
function loadCourses() {
    fetch("http://localhost:8080/allcourse")
        .then(response => response.json())
        .then(data => {
            courseTableBody.innerHTML = ""; // Clear table
            data.data.forEach(course => {
                let row = document.createElement("tr");
                row.innerHTML = `
                    <td>${course.cid}</td>
                    <td>${course.name}</td>
                    <td>
                        <button onclick="deleteCourse(${course.cid})">Delete</button>
                    </td>
                `;
                courseTableBody.appendChild(row);
            });
        })
        .catch(err => console.error("Error loading courses:", err));
}

// Delete course by ID
function deleteCourse(cid) {
    if (confirm("Are you sure you want to delete this course?")) {
        fetch(`http://localhost:8080/deleteCourseById/${cid}`, {
            method: "DELETE"
        })
        .then(response => response.json())
        .then(data => {
            alert(data.message || "Course deleted successfully");
            loadCourses(); // Refresh list
        })
        .catch(err => console.error("Error deleting course:", err));
    }
}

// Load courses when page loads
window.onload = loadCourses;
