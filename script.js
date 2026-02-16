// ================= NAVBAR =================
function toggleMenu() {
    const nav = document.getElementById("navLinks");
    if (!nav) return;

    nav.style.display = nav.style.display === "flex" ? "none" : "flex";
}


// ================= REGISTER =================
function validateForm() {

    const username = document.getElementById("username")?.value.trim();
    const email = document.getElementById("email")?.value.trim();
    const password = document.getElementById("password")?.value.trim();

    if (!username || !email || !password) {
        alert("All fields are required!");
        return false;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    const userExists = users.find(user => user.email === email);

    if (userExists) {
        alert("Email already registered!");
        return false;
    }

    users.push({ username, email, password });
    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration Successful!");

    document.querySelector("form")?.reset();
    return false;
}


// ================= PASSWORD STRENGTH =================
function checkStrength() {

    const password = document.getElementById("password")?.value;
    const strengthMsg = document.getElementById("strengthMsg");

    if (!strengthMsg) return;

    if (!password || password.length < 6) {
        strengthMsg.innerText = "Weak";
        strengthMsg.style.color = "red";
    } 
    else if (password.match(/[A-Z]/) && password.match(/[0-9]/) && password.length >= 8) {
        strengthMsg.innerText = "Strong";
        strengthMsg.style.color = "green";
    } 
    else {
        strengthMsg.innerText = "Medium";
        strengthMsg.style.color = "orange";
    }
}


// ================= POST JOB =================
function validateJobForm(event) {

    event.preventDefault();

    const title = document.getElementById("jobTitle")?.value.trim();
    const location = document.getElementById("jobLocation")?.value.trim();
    const type = document.getElementById("jobType")?.value;

    if (!title || !location || !type) {
        alert("All fields are required!");
        return false;
    }

    const job = { title, location, type };

    let jobs = JSON.parse(localStorage.getItem("jobs")) || [];
    jobs.push(job);
    localStorage.setItem("jobs", JSON.stringify(jobs));

    alert("Job Posted Successfully!");

    document.getElementById("jobTitle").value = "";
    document.getElementById("jobLocation").value = "";
    document.getElementById("jobType").value = "";

    return false;
}


// ================= LOAD JOBS =================
document.addEventListener("DOMContentLoaded", function () {

    const jobsContainer = document.querySelector(".jobs-container");
    if (!jobsContainer) return;

    const storedJobs = JSON.parse(localStorage.getItem("jobs")) || [];

    jobsContainer.innerHTML = "";

    storedJobs.forEach(function (job) {

        const jobDiv = document.createElement("div");
        jobDiv.className = "job-card";

        jobDiv.innerHTML = `
            <h3>${job.title}</h3>
            <p><strong>Location:</strong> ${job.location}</p>
            <p><strong>Type:</strong> ${job.type}</p>
            <button onclick="openApplication('${job.title}')">Apply</button>
        `;

        jobsContainer.appendChild(jobDiv);
    });

});


// ================= APPLY SYSTEM =================
let currentJob = "";

function openApplication(jobTitle) {

    let appliedJobs = JSON.parse(localStorage.getItem("appliedJobs")) || [];

    if (appliedJobs.includes(jobTitle)) {
        alert("You have already applied for this job!");
        return;
    }

    currentJob = jobTitle;

    const jobTitleDisplay = document.getElementById("jobTitleDisplay");
    const applicationForm = document.getElementById("applicationForm");

    if (jobTitleDisplay) jobTitleDisplay.innerText = jobTitle;
    if (applicationForm) applicationForm.style.display = "block";
}


function submitApplication() {

    const name = document.getElementById("applicantName")?.value.trim();
    const email = document.getElementById("applicantEmail")?.value.trim();
    const phone = document.getElementById("applicantPhone")?.value.trim();
    const resume = document.getElementById("resumeFile")?.files[0];
    const photo = document.getElementById("photoFile")?.files[0];

    if (!name || !email || !phone) {
        alert("Please fill all personal details!");
        return;
    }

    if (!resume || resume.type !== "application/pdf") {
        alert("Please upload a valid PDF resume!");
        return;
    }

    if (!photo) {
        alert("Please upload your photo!");
        return;
    }

    let applications = JSON.parse(localStorage.getItem("applications")) || [];

    applications.push({
        job: currentJob,
        name,
        email,
        phone,
        resumeName: resume.name,
        photoName: photo.name
    });

    localStorage.setItem("applications", JSON.stringify(applications));

    let appliedJobs = JSON.parse(localStorage.getItem("appliedJobs")) || [];
    appliedJobs.push(currentJob);
    localStorage.setItem("appliedJobs", JSON.stringify(appliedJobs));

    alert("Application submitted successfully for " + currentJob + "!");

    const applicationForm = document.getElementById("applicationForm");
    if (applicationForm) applicationForm.style.display = "none";
}


// ================= CONTACT FORM =================
function sendMessage() {

    const name = document.querySelector(".contact-form input[type='text']")?.value.trim();
    const email = document.querySelector(".contact-form input[type='email']")?.value.trim();
    const message = document.querySelector(".contact-form textarea")?.value.trim();

    if (!name || !email || !message) {
        alert("Please fill all fields!");
        return;
    }

    alert("Message sent successfully!");
}
