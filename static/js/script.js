document.addEventListener('DOMContentLoaded', function() {
  const form = document.getElementById('prediction-form');
  const resultDiv = document.getElementById('result');

  form.addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent the default form submission behavior

    const formData = new FormData(form);
    const data = {};

    // Convert form data to a JavaScript object
    for (const [key, value] of formData.entries()) {
      data[key] = value;
    }

    // Send the data to the Flask backend using an AJAX request
    fetch('/predict', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    })
  });
});
