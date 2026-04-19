document.addEventListener("DOMContentLoaded", function () {

  function scrollToContact() {
    const section = document.getElementById("contact");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  }

  function submitForm() {
    const inputs = document.querySelectorAll(".form input, .form textarea");
    let isEmpty = false;

    inputs.forEach(function (input) {
      if (input.value.trim() === "") {
        isEmpty = true;
      }
    });

    if (isEmpty) {
      alert("Please fill all fields");
      return;
    }

    alert("Request sent successfully!");
  }

  // make functions accessible to HTML onclick
  window.scrollToContact = scrollToContact;
  window.submitForm = submitForm;

});