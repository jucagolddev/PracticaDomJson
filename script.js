// EJERCICIO 1: Acceso al DOM básico
document.getElementById('titulo1').textContent= 'Texto modificado :)';
document.getElementsByTagName('p')[0].style.color = 'red';
// EJERCICIO 2: Modificación de varios elementos
const elementosTexto = document.getElementsByClassName('texto');
for (let i = 0; i < elementosTexto.length; i++) {
    elementosTexto[i].style.backgroundColor = 'gray';
    elementosTexto[i].style.color = 'white';
    elementosTexto[i].style.padding = '10px';
}
// EJERCICIO 3: Selección con querySelector

// EJERCICIO 4: querySelectorAll y forEach

// EJERCICIO 5: Colecciones vivas vs estáticas

// EJERCICIO 6: Crear elementos dinámicamente

// EJERCICIO 7: Crear nodos de texto

// EJERCICIO 8: Añadir atributos a un elemento

// EJERCICIO 9: Crear estructura completa

// EJERCICIO 10: Insertar en distintas posiciones

// EJERCICIO 11: Reemplazar y eliminar

// EJERCICIO 12: Clonar elementos

// EJERCICIO 13: Lista dinámica con botón

// EJERCICIO 14: Eliminar último elemento

// EJERCICIO 15: Recorrer colección y modificar

// EJERCICIO 16: Galería con JSON local

// EJERCICIO 17: Mostrar datos de API

// EJERCICIO 18: Datos anidados en tabla

// EJERCICIO 19: Filtrar y mostrar datos

// EJERCICIO 20: Mini visor de usuarios (FINAL)