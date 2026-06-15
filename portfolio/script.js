// Load Projects
fetch('http://localhost:5000/projects')
  .then(res => res.json())
  .then(data => {
    const container = document.getElementById('projects');
    data.forEach(p => {
      const div = document.createElement('div');
      div.innerHTML = `
        <h3>${p.title}</h3>
        <p>${p.description}</p>
        <a href="${p.github}" target="_blank">GitHub</a>
      `;
      container.appendChild(div);
    });
  });

// Contact Form
document.getElementById('contactForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const data = {
    name: document.getElementById('name').value,
    email: document.getElementById('email').value,
    message: document.getElementById('message').value
  };

  await fetch('http://localhost:5000/contact', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(data)
  });

  alert("Message Sent!");
});