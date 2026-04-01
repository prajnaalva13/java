const semesterSelect = document.getElementById("semester");
const tableBody = document.getElementById("courseTableBody");
const summary = document.getElementById("summary");
const getCheck = document.getElementById("getCheck");
const serverStatus = document.getElementById("serverStatus");

semesterSelect.addEventListener("change", () => {
    tableBody.innerHTML = "";
    const sem = semesterSelect.value;
    if (!sem) return;
    courses[sem].forEach(course => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td><input type="checkbox" name="course_code" value="${course.code}"></td>
            <td>${course.code}</td>
            <td>${course.name}</td>
            <td>${course.type}</td>
            <td>${course.credits}</td>
        `;
        tableBody.appendChild(row);
    });
});

function registerCourses() {
    const name = document.getElementById("name").value;
    const usn = document.getElementById("usn").value;
    const branch = document.getElementById("branch").value;
    const semester = semesterSelect.value;
    const selectedCourses = Array.from(
        document.querySelectorAll("input[name='course_code']:checked")
    ).map(cb => cb.value);

    summary.innerHTML = `
        <h3>Registration Summary</h3>
        Name: ${name}<br>
        USN: ${usn}<br>
        Branch: ${branch}<br>
        Semester: ${semester}<br>
        Courses: ${selectedCourses.join(", ")}
    `;

    const formData = new FormData();
    formData.append("name", name);
    formData.append("usn", usn);
    formData.append("branch", branch);
    selectedCourses.forEach(code => formData.append("course_code", code));

    fetch("/register", { method: "POST", body: formData })
        .then(res => res.text())
        .then(msg => alert(msg))
        .catch(err => alert("Error: " + err));
}

// Sanity check that backend is reachable
fetch("/register")
    .then(res => res.text())
    .then(txt => {
        getCheck.textContent = "Backend status: " + txt;
        serverStatus.textContent = "Open http://localhost:8080/ to use the app";
    })
    .catch(() => {
        getCheck.textContent = "Backend is not responding";
    });

