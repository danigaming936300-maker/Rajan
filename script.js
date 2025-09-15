document.getElementById('contactForm').addEventListener('submit', function(event) {

  event.preventDefault();

  const email = document.getElementById('userEmail').value;

  const message = document.getElementById('userMessage').value;

  // You can integrate EmailJS or a backend to actually send emails

  document.getElementById('confirmationMessage').textContent = `Thank you! Your message has been sent. (Email: ${email})`;

  // Reset form

  document.getElementById('contactForm').reset();

});