# Agenda Estudio

Agenda Estudio es un prototipo web adaptable para organizar tareas académicas. Reúne en un solo lugar la tarea, la asignatura, la fecha de entrega y el estado.

## Problema que aborda

Las tareas de distintas asignaturas pueden quedar repartidas entre apuntes, mensajes y plataformas. Eso hace más difícil recordar qué falta y cuándo vence.

## Recorrido principal

1. Revisar las tareas pendientes por fecha.
2. Agregar una tarea con nombre, asignatura y fecha de entrega.
3. Marcarla como terminada o volver a dejarla pendiente.

El prototipo se adapta a escritorio y móvil. En pantallas amplias, las tareas pendientes y terminadas aparecen en dos columnas; en pantallas estrechas se ordenan en una columna.

## Estructura del proyecto

```text
agenda-estudio/
├── README.md   Descripción, alcance e instrucciones
├── index.html  Estructura y contenido de la interfaz
├── styles.css  Estilos, colores y diseño adaptable
└── app.js      Datos, almacenamiento e interacciones
```

El JavaScript se mantiene en un solo archivo porque el prototipo es pequeño y no usa un sistema de módulos ni herramientas de compilación. Sus funciones están agrupadas por tareas: almacenamiento, presentación, formulario e interacción. Así se puede abrir directamente sin instalar paquetes ni iniciar un servidor.

## Cómo abrirlo

1. Descarga o clona el repositorio.
2. Abre `index.html` en un navegador moderno.
3. Usa **Agregar tarea** para registrar una nueva tarea.
4. Activa **Marcar como terminada** para cambiar su estado.

Las tareas se guardan en el almacenamiento local del navegador. El prototipo inicia con una tarea de ejemplo para mostrar cómo se ve la lista. Si el navegador bloquea el almacenamiento local, las interacciones funcionan durante la sesión, pero los cambios no se conservarán al cerrar la página.

## Decisiones de accesibilidad

- Usa regiones y títulos semánticos, además de un enlace para saltar directamente al contenido.
- Cada campo tiene una etiqueta visible y se usa el control nativo de fecha.
- Los controles se pueden recorrer con teclado y muestran un indicador de foco visible.
- Los estados se comunican con las palabras **Pendiente** y **Terminada**, además de apoyarse en color.
- Los mensajes de estado y errores se exponen para tecnologías de asistencia.
- El diseño se reorganiza en una columna para pantallas pequeñas y respeta la preferencia de movimiento reducido.

### Contraste de color revisado

Los pares principales se calcularon con la fórmula de contraste de WCAG. WCAG 2.2 AA establece 4.5:1 para texto normal y 3:1 para texto grande; los elementos visuales necesarios para identificar controles o estados también requieren 3:1 frente a colores adyacentes.

| Uso | Texto o señal | Fondo | Contraste |
|---|---|---|---:|
| Texto principal | `#17302e` | `#f5f8f7` | 13.11:1 |
| Botón principal | `#ffffff` | `#075c52` | 7.89:1 |
| Estado pendiente | `#563d00` | `#fff4d6` | 9.29:1 |
| Estado terminado | `#174b32` | `#e2f2e9` | 8.67:1 |
| Indicador de foco | `#174fce` | `#f5f8f7` | 6.45:1 |
| Borde del campo | `#839792` | `#ffffff` | 3.09:1 |
| Borde de panel | `#748580` | `#f5f8f7` | 3.63:1 |

Estos cálculos cubren las combinaciones indicadas, no constituyen una auditoría completa de accesibilidad.

## Alcance y límites

Este es un prototipo inicial, no una aplicación publicada. No incluye cuentas, sincronización entre dispositivos ni eliminación de tareas. La propuesta aún debe revisarse con estudiantes, incluyendo personas que usan teclado y lectores de pantalla. El contraste calculado no reemplaza esa revisión ni comprueba por sí solo todos los criterios WCAG.

## Referencias

- W3C. [Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/).
- W3C. [Contrast Minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum).
- W3C. [Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast).
- W3C. [Use of Color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color).
