const btn = document.getElementById('toggle-theme');
btn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});

// Menu deslizable
const menuBtn = document.getElementById('menu-btn');
const menu = document.getElementById('menu');
menuBtn.addEventListener('click', () => {
    menu.classList.toggle('hidden');
});

// Comentarios
const form = document.getElementById('comment-form');
const lista = document.getElementById('lista-comentarios');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nombre = document.getElementById('nombre').value;
    const mensaje = document.getElementById('mensaje').value;
    const nuevoComentario = document.createElement('div');
    nuevoComentario.classList.add('comentario');
    nuevoComentario.innerHTML = `<strong>${nombre}</strong><p>${mensaje}</p>`;
    lista.appendChild(nuevoComentario);
    form.reset();
});

// Botón subir
const topBtn = document.getElementById('top-btn');

window.addEventListener('scroll', () => {
    topBtn.style.display = window.scrollY > 300 ? 'block' : 'none';
});

topBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});
