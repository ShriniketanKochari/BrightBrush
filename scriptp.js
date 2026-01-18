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

function submitForm(event) {
  event.preventDefault();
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

function loadFile(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    document.getElementById("note").value = e.target.result;
  };
  reader.readAsText(file);
}