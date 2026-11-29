const form = document.getElementById("contactForm"); 
const nameField = document.getElementById("name"); 
const emailField = document.getElementById("email"); 
const messageField = document.getElementById("message"); 
const formMessage = document.getElementById("formMessage");
form.addEventListener("submit", function(event) { 
    event.preventDefault(); 
 
    // Validation logic will go here 
});
const name = nameField.value.trim(); 
const email = emailField.value.trim(); 
const message = messageField.value.trim(); 

if (!name || !email || !message) { 
    formMessage.textContent = "Please fill in all fields."; 
    return; 
}
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; 
 
if (!emailPattern.test(email)) { 
    formMessage.textContent = "Please enter a valid email."; 
    return; 
}

formMessage.textContent = 
    "Thank you, " + name + "! Your message has been validated."; 