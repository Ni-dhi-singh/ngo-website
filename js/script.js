// Basic form submission feedback
document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('volunteer-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      alert("Thank you for signing up! We'll reach out to you soon.");
      form.reset();
    });
  }
});
