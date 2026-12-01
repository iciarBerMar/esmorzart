//imagenes det1 y det2

import GLightbox from 'glightbox';
import 'glightbox/dist/css/glightbox.css';

document.querySelectorAll('a.glightbox').forEach((enlace) => {
  const imagen = enlace.querySelector('img');
  if (imagen) {
    enlace.href = imagen.currentSrc || imagen.src;
  }
});

const lightbox = GLightbox();

function traducirControlesLightbox() {
  const cerrar = document.querySelector('.gclose');
  const siguiente = document.querySelector('.gnext');
  const anterior = document.querySelector('.gprev');
  if (cerrar) cerrar.setAttribute('aria-label', 'Cerrar');
  if (siguiente) siguiente.setAttribute('aria-label', 'Siguiente');
  if (anterior) anterior.setAttribute('aria-label', 'Anterior');
}

lightbox.on('open', traducirControlesLightbox);
lightbox.on('slide_changed', traducirControlesLightbox);

//ritual pasos

document.querySelectorAll('.paso__imagen').forEach((boton) => {
  boton.addEventListener('click', () => {
    const descripcion = document.getElementById(boton.getAttribute('aria-controls'));
    const expandido = boton.getAttribute('aria-expanded') === 'true';
    boton.setAttribute('aria-expanded', String(!expandido));
    descripcion.hidden = expandido;
  });
});

//bocadillos listado

document.querySelectorAll('.entrepa-item__imagen').forEach((boton) => {
  boton.addEventListener('click', () => {
    const revelado = boton.classList.toggle('is-revealed');
    boton.setAttribute('aria-pressed', String(revelado));
  });
});