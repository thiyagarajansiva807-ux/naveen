// Resume download simulation
function downloadResume() {
  alert("Resume download started...");
  window.open("resume.pdf", "_blank"); // Replace with your resume file link
}

// Contact form submission
document.getElementById("contactForm").addEventListener("submit", function(event) {
  event.preventDefault(); // Prevent actual form submission
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let message = document.getElementById("message").value;

  if (name && email && message) {
    alert("Thank you, " + name + "! Your message has been sent.");
    document.getElementById("contactForm").reset();
  } else {
    alert("Please fill in all fields.");
  }
});

