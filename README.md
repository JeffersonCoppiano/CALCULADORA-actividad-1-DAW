# 🧮 Calculadora Web Básica

Proyecto universitario desarrollado con **HTML**, **CSS** y **JavaScript**, que implementa una **calculadora web funcional** capaz de realizar las cuatro operaciones aritméticas básicas.  
Incluye entrada por teclado, validaciones, logotipo institucional como fondo, y pie de página con derechos reservados.

---

## 📸 Vista Previa del Proyecto

A continuación se muestran imágenes del diseño y funcionamiento de la calculadora web:

| Interfaz Principal | Ejemplo de Operación |
|--------------------|----------------------|
| ![Interfaz principal](imagenes/captura1.png) | ![Ejemplo operación](imagenes/captura2.png) |

---
## 📚 Descripción General

Este proyecto fue desarrollado en **Visual Studio Code** como parte de la asignatura de *Desarrollo de Aplicaciones Web*.  
El objetivo es demostrar el uso conjunto de las tecnologías HTML, CSS y JavaScript para crear una aplicación web interactiva y con validaciones.

---

## 🧩 Estructura del Proyecto

calculadora/
index.html # Estructura base de la calculadora
style.css # Diseño visual
script.js # Funcionalidad y validaciones
Logo_universidad_UTM.png # Logotipo institucional
imagenes/
    captura1.png # Captura interfaz principal
    captura2.png # Captura ejemplo de uso
README.md # Documento explicativo del proyecto

---

## ⚙️ Funcionalidades Principales

✅ Realiza las **cuatro operaciones básicas**: suma, resta, multiplicación y división.  
✅ Permite **limpiar pantalla** y **borrar último carácter**.  
✅ Acepta **entrada desde el teclado**.  
✅ **Valida división entre cero** y evita símbolos no válidos.  
✅ Muestra **logotipo institucional** de fondo.  
✅ Incluye **pie de página con derechos reservados** y nombre del autor.

🧠 Validaciones Implementadas
•	Solo acepta números, operadores y punto decimal.
•	Se evita la división entre cero (/0).
•	Si hay errores de sintaxis, muestra una alerta indicando “Expresión inválida”.
________________________________________
🧱 Pasos de Desarrollo
1.	Se creó la estructura básica en HTML.
2.	Se aplicó diseño visual con CSS (colores, fondos, bordes y sombras).
3.	Se programó la lógica de la calculadora en JavaScript (operaciones, validaciones y eventos).
4.	Se añadió soporte para teclado y control de errores.
5.	Se integró el logotipo institucional y el pie de derechos reservados con el nombre del autor.
6.	Se realizaron pruebas y se subió el proyecto al repositorio GitHub.
________________________________________
🧠 Código Fuente Destacado
Fragmento del archivo script.js que gestiona la entrada desde el teclado:
document.addEventListener('keydown', function(event) {
    const key = event.key;
    if (!isNaN(key) || ['+', '-', '*', '/', '.'].includes(key)) {
        appendValue(key);
    }
    if (key === 'Enter') calculate();
    if (key === 'Backspace') deleteLast();
    if (key === 'Escape') clearDisplay();
});
________________________________________
👨‍💻 Autor
Carlos Jefferson Coppiano Zambrano
© 2025 — Todos los derechos reservados.
Proyecto académico desarrollado en Visual Studio Code para la asignatura Desarrollo de Aplicaciones Web.
________________________________________
🗂️ Repositorio
🔗 GitHub — Calculadora Web Básica
https://github.com/JeffersonCoppiano/Actividad1-Calculadora-B-sica-con-HTML-CSS-y-JS.
________________________________________
🏁 Conclusión
Este proyecto demuestra la integración práctica de HTML, CSS y JavaScript para construir una aplicación web funcional e intuitiva.
Además, refuerza el manejo de eventos del teclado, validación de entradas, diseño centrado en el usuario y buenas prácticas de documentación con GitHub.
________________________________________
🌟 Créditos Adicionales (Opcional)
•	Visual Studio Code — Editor de código fuente.
•	Google Fonts / Segoe UI — Tipografía utilizada.
•	GitHub — Plataforma de alojamiento del repositorio.

