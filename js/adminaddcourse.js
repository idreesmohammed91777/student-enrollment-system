document.getElementById("addCourseForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let courseData = [{
        name: document.getElementById("name").value,
        cost: parseFloat(document.getElementById("cost").value),
        duration: document.getElementById("duration").value
    }];

    fetch("http://localhost:8080/savecourse", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(courseData)
    })
    .then(response => {
        if (response.ok) {
            document.getElementById("message").innerText = "✅ Course added successfully!";
            document.getElementById("addCourseForm").reset();
        } else {
            document.getElementById("message").innerText = "❌ Failed to add course.";
        }
    })
    .catch(error => {
        document.getElementById("message").innerText = "⚠ Error: " + error;
    });
});
