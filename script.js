// ================= USER SYSTEM =================

// Əgər users yoxdursa yarat
if (!localStorage.getItem("users")) {
    localStorage.setItem("users", JSON.stringify([]));
}

// REGISTER
function register() {
    let username = document.getElementById("regUser").value;
    let password = document.getElementById("regPass").value;

    if (username === "" || password === "") {
        alert("Bütün xanaları doldur!");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users"));

    users.push({ username, password });

    localStorage.setItem("users", JSON.stringify(users));

    alert("Qeydiyyat uğurlu!");
    window.location.href = "index.html";
}

// LOGIN
function login() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    let users = JSON.parse(localStorage.getItem("users"));

    let found = users.find(u =>
        u.username === username && u.password === password
    );

    if (found) {
        localStorage.setItem("loggedIn", "true");
        localStorage.setItem("username", username);
        window.location.href = "dashboard.html";
    } else {
        document.getElementById("error").innerText = "Yanlış məlumat!";
    }
}

// LOGIN CHECK
function checkLogin() {
    if (localStorage.getItem("loggedIn") !== "true") {
        window.location.href = "index.html";
    }
}

// LOGOUT
function logout() {
    localStorage.removeItem("loggedIn");
    window.location.href = "index.html";
}

// USERNAME GÖSTER
function showUser() {
    let name = localStorage.getItem("username");
    if (name) {
        document.getElementById("user").innerText = name;
    }
}


// ================= STUDENT SYSTEM =================

// Əgər students yoxdursa yarat
if (!localStorage.getItem("students")) {
    localStorage.setItem("students", JSON.stringify([]));
}

// STUDENTLƏRİ GÖSTER
function loadStudents() {
    let table = document.getElementById("table");
    table.innerHTML = "";

    let students = JSON.parse(localStorage.getItem("students"));

    students.forEach((s, index) => {
        table.innerHTML += `
        <tr>
            <td>${s.name}</td>
            <td>${s.grade}</td>
            <td>
                <button onclick="deleteStudent(${index})">Sil</button>
            </td>
        </tr>
        `;
    });
}

// ƏLAVƏ ET
function addStudent() {
    let name = document.getElementById("newName").value;
    let grade = document.getElementById("newGrade").value;

    if (name === "" || grade === "") {
        alert("Bütün xanaları doldur!");
        return;
    }

    let students = JSON.parse(localStorage.getItem("students"));

    students.push({ name, grade });

    localStorage.setItem("students", JSON.stringify(students));

    document.getElementById("newName").value = "";
    document.getElementById("newGrade").value = "";

    loadStudents();
}

// SİL
function deleteStudent(index) {
    let students = JSON.parse(localStorage.getItem("students"));

    students.splice(index, 1);

    localStorage.setItem("students", JSON.stringify(students));

    loadStudents();
}

// AXTARIŞ
function searchStudent() {
    let input = document.getElementById("search").value.toLowerCase();
    let rows = document.querySelectorAll("#table tr");

    rows.forEach(row => {
        if (row.innerText.toLowerCase().includes(input)) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }
    });
}

// DARK MODE
function toggleDark() {
    document.body.classList.toggle("dark");
}