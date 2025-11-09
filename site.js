// Please see documentation at https://learn.microsoft.com/aspnet/core/client-side/bundling-and-minification
// for details on configuring this project to bundle and minify static web assets.

// Write your JavaScript code.
function toggleEdit() {
    const form = document.getElementById('editForm');
    const isVisible = form.style.display === 'block';

    // Alterna entre mostrar y ocultar el formulario
    form.style.display = isVisible ? 'none' : 'block';
}

function saveChanges() {
    const name = document.getElementById('nameInput').value;
    const email = document.getElementById('emailInput').value;
    const desc = document.getElementById('descInput').value;

    if (name) document.getElementById('username').textContent = name;
    if (email) document.getElementById('email').textContent = email;
    if (desc) document.getElementById('description').textContent = desc;

    toggleEdit();
}