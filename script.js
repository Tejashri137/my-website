function toggleMenu() {
  const nav = document.getElementById("navbar");
  nav.classList.toggle("show");
}

function submitForm(event) {
  event.preventDefault();
  alert("Thank you for contacting me! I'll get back to you soon.");
}
