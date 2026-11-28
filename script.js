
let students = JSON.parse(
    localStorage.getItem("students")
) || [];

function showPage(pageId) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.add("hidden");
    });

    document.getElementById(pageId).classList.remove("hidden");
}

function addStudent() {
    let name = document.getElementById("studentName").value.trim();
    let roll = document.getElementById("studentRoll").value.trim();
    let course = document.getElementById("studentCourse").value.trim();

    if (!name || !roll || !course) {
        alert("Please fill all student details!");
        return;
    }

    if (students.some(s => s.roll === roll)) {
        alert("Roll number already exists!");
        return;
    }

    students.push({ name, roll, course });

    localStorage.setItem("students", JSON.stringify(students));

    document.getElementById("studentName").value = "";
    document.getElementById("studentRoll").value = "";
    document.getElementById("studentCourse").value = "";

    displayStudents();
}

function displayStudents() {
    let table = document.getElementById("studentTable");
    let search = document.getElementById("search").value.toLowerCase();

    table.innerHTML = "";

    students
        .filter(s =>
            s.name.toLowerCase().includes(search) ||
            s.roll.toLowerCase().includes(search) ||
            s.course.toLowerCase().includes(search)
        )
        .forEach((student, index) => {
            let row = document.createElement("tr");

            [student.name, student.roll, student.course].forEach(value => {
                let cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });

            let actionCell = document.createElement("td");
            let deleteButton = document.createElement("button");

            deleteButton.textContent = "Delete";
            deleteButton.style.background = "red";

            deleteButton.onclick = () => deleteStudent(index);

            actionCell.appendChild(deleteButton);
            row.appendChild(actionCell);

            table.appendChild(row);
        });

    document.getElementById("studentCount").textContent = students.length;
}

function deleteStudent(index) {
    if (confirm("Are you sure you want to delete this student?")) {
        students.splice(index, 1);

        localStorage.setItem("students", JSON.stringify(students));

        displayStudents();
    }
}

displayStudents();
