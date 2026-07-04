
let Students = [];
let editIndex = -1;

renderStudents();

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^[\+]?[(]?[0-9]{3}[)]?[-s\.]?[0-9]{3}[-s\.]?[0-9]{4,6}$/;


function clearFieldError(fieldId, iconId) {
    const field = document.getElementById(fieldId);
    const icon = document.getElementById(iconId);
    const errorElement = document.getElementById(fieldId + "Error");

    field.classList.remove("border-red-500", "bg-red-50");
    icon.classList.add("hidden");
    errorElement.classList.add("hidden");
}

document.getElementById("fullName")?.addEventListener("input", function () {
    if (this.value.trim() !== "") {
        clearFieldError("fullName", "fullNameIcon");
    }
});

document.getElementById("email")?.addEventListener("input", function () {
    if (this.value.trim() !== "" && emailRegex.test(this.value.trim())) {
        clearFieldError("email", "emailIcon");
    }
});

document.getElementById("phone")?.addEventListener("input", function () {
    if (this.value.trim() !== "" && phoneRegex.test(this.value.trim())) {
        clearFieldError("phone", "phoneIcon");
    }
});

document.getElementById("courseName")?.addEventListener("input", function () {
    if (this.value.trim() !== "") {
        clearFieldError("courseName", "courseNameIcon");
    }
});
function data(event) {
    event.preventDefault();

    const fullName = document.getElementById("fullName");
    const email = document.getElementById("email");
    const phone = document.getElementById("phone");
    const courseName = document.getElementById("courseName");

    const fullNameError = document.getElementById("fullNameError");
    const emailError = document.getElementById("emailError");
    const phoneError = document.getElementById("phoneError");
    const courseNameError = document.getElementById("courseNameError");

    const fullNameIcon = document.getElementById("fullNameIcon");
    const emailIcon = document.getElementById("emailIcon");
    const phoneIcon = document.getElementById("phoneIcon");
    const courseNameIcon = document.getElementById("courseNameIcon");

    let isValid = true;
    [fullNameError, emailError, phoneError, courseNameError].forEach(error => {
        error.classList.add("hidden");
    });

    [fullNameIcon, emailIcon, phoneIcon, courseNameIcon].forEach(icon => {
        icon.classList.add("hidden");
    });

    [fullName, email, phone, courseName].forEach(input => {
        input.classList.remove("border-red-500", "bg-red-50");
    });
    if (fullName.value.trim() === "") {
        fullName.classList.add("border-red-500", "bg-red-50");
        fullNameError.classList.remove("hidden");
        fullNameIcon.classList.remove("hidden");
        isValid = false;
    }
    if (email.value.trim() === "" || !emailRegex.test(email.value.trim())) {
        email.classList.add("border-red-500", "bg-red-50");
        emailError.classList.remove("hidden");
        emailIcon.classList.remove("hidden");
        isValid = false;
    }
    if (phone.value.trim() === "" || !phoneRegex.test(phone.value.trim())) {
        phone.classList.add("border-red-500", "bg-red-50");
        phoneError.classList.remove("hidden");
        phoneIcon.classList.remove("hidden");
        isValid = false;
    }

    if (courseName.value.trim() === "") {
        courseName.classList.add("border-red-500", "bg-red-50");
        courseNameError.classList.remove("hidden");
        courseNameIcon.classList.remove("hidden");
        isValid = false;
    }

    if (!isValid) return;

    const student = {
        fullName: fullName.value,
        email: email.value,
        phone: phone.value,
        courseName: courseName.value
    };
    if (editIndex === -1) {
        Students.push(student);
    } else {
        Students[editIndex] = student;
        editIndex = -1;

        document.querySelector(".btn-submit").textContent =
            "Register Student";
    }

    renderStudents();

    document.getElementById("registrationForm").reset();

    const successMessage = document.getElementById("successMessage");

    successMessage.classList.remove("hidden");

    setTimeout(() => {
        successMessage.classList.add("hidden");
    }, 3000);
}
function renderStudents() {

    const tableContainer = document.getElementById("tableContainer");

    if (Students.length === 0) {

        tableContainer.innerHTML = `
        <div class="text-center py-16 text-gray-400">
            <p class="text-lg font-semibold">No students registered yet</p>
            <p class="text-sm">Fill the form on the left to add students.</p>
        </div>
        `;
        return;
    }

    tableContainer.innerHTML = `
    <div class="overflow-x-auto">
        <table class="w-full border-collapse">
            <thead class="bg-gradient-to-r from-indigo-500 to-purple-700 text-white">
                <tr>
                    <th class="px-4 py-3 text-left font-semibold text-sm uppercase tracking-wide">Name</th>
                    <th class="px-4 py-3 text-left font-semibold text-sm uppercase tracking-wide">Email</th>
                    <th class="px-4 py-3 text-left font-semibold text-sm uppercase tracking-wide">Phone</th>
                    <th class="px-4 py-3 text-left font-semibold text-sm uppercase tracking-wide">Course</th>
                    <th class="px-4 py-3 text-left font-semibold text-sm uppercase tracking-wide">Actions</th>
                </tr>
            </thead>
            <tbody>
            ${Students.map((student, index) => `
                <tr class="border-b border-gray-200 hover:bg-indigo-50 transition-colors duration-300">
                    <td class="px-4 py-3 text-gray-700 text-sm">${student.fullName}</td>
                    <td class="px-4 py-3 text-gray-700 text-sm">${student.email}</td>
                    <td class="px-4 py-3 text-gray-700 text-sm">${student.phone}</td>
                    <td class="px-4 py-3 text-gray-700 text-sm">${student.courseName}</td>
                    <td class="px-4 py-3">
                        <div class="flex gap-2">
                            <button
                                onclick="editStudent(${index})"
                                class="bg-blue-500 hover:bg-blue-600 text-white text-sm font-semibold px-3 py-1 rounded transition-all duration-300 hover:scale-105">
                                Edit
                            </button>
                            <button
                                onclick="deleteStudent(${index})"
                                class="bg-red-500 hover:bg-red-600 text-white text-sm font-semibold px-3 py-1 rounded transition-all duration-300 hover:scale-105">
                                Delete
                            </button>
                        </div>
                    </td>
                </tr>
            `).join("")}
            </tbody>
        </table>
    </div>
    `;
}
function deleteStudent(index) {

    Students.splice(index, 1);

    renderStudents();
}
function editStudent(index) {

    editIndex = index;

    const student = Students[index];

    document.getElementById("fullName").value = student.fullName;
    document.getElementById("email").value = student.email;
    document.getElementById("phone").value = student.phone;
    document.getElementById("courseName").value = student.courseName;

    document.querySelector(".btn-submit").textContent =
        "Update Student";
}
window.data = data;
window.deleteStudent = deleteStudent;
window.editStudent = editStudent;