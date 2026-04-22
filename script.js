// Leave Form
document.getElementById("leaveForm").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Leave request submitted successfully!");
});

// Login System
document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (user === "student" && pass === "nitkkr") {
        alert("Login Successful!");
    } else {
        alert("Invalid Credentials");
    }
});