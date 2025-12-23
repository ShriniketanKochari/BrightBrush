 function scrollToContact() {
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
  }

  function submitForm(event) {
    event.preventDefault();
    alert("Thank you! We will contact you shortly.");
  }

  function addFeedback(event) {
    event.preventDefault();
    const feedback = document.getElementById("customerFeedback").value;
    alert("Feedback received: " + feedback);
}

  // Key press animations
  document.addEventListener("keydown", () => {
    document.body.classList.add("key-animate");
    setTimeout(() => {
      document.body.classList.remove("key-animate");
    }, 4000);
  });

  // Animate inputs when typing
  document.querySelectorAll("input, textarea").forEach(field => {
    field.addEventListener("keydown", () => {
      field.classList.add("highlight");
      setTimeout(() => {
        field.classList.remove("highlight");
      }, 3000);
    });
  });