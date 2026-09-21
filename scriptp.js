// Smooth scrolling functions
function scrollToHome() {
    document.getElementById("home").scrollIntoView({ behavior: "smooth" });
  }
function scrollToService() {
    document.getElementById("services").scrollIntoView({ behavior: "smooth" });
  }
function scrollToAbout() {
    document.getElementById("about").scrollIntoView({ behavior: "smooth" });
  }
function scrollToWorks() {
    document.getElementById("works").scrollIntoView({ behavior: "smooth" });
  }
function scrollToContact() {
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
  }

function validatePhoneNumber(phone) {
  const phoneString = phone.toString();
  return phoneString.length === 10 && /^\d{10}$/.test(phoneString);
}

function submitForm(event) {
  event.preventDefault();
  const phoneInput = document.getElementById('phone');
  const phoneError = document.getElementById('phoneError');
  
  if (!validatePhoneNumber(phoneInput.value)) {
    phoneError.style.display = 'block';
    return;
  }
  
  phoneError.style.display = 'none';
  alert("Thank you! We will contact you shortly.");
}

function saveFile() {
  const text = document.getElementById("note").value;
  const blob = new Blob([text], { type: "text/plain" });
  const link = document.createElement("a");

  link.href = URL.createObjectURL(blob);
  link.download = "notes.txt";
  link.click();

  alert("Your feedback has been saved!");
}