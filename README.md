# Agenda Estudio

Agenda Estudio es un prototipo web adaptable para reunir tareas académicas de distintas asignaturas y consultar sus fechas de entrega y estados en un solo lugar.

El proyecto parte de una situación común durante el semestre: las tareas pueden quedar repartidas entre apuntes, mensajes y plataformas. Cuando eso ocurre, puede costar saber qué falta y cuándo vence. Para abordar ese problema, el prototipo se centra en un recorrido sencillo: agregar una tarea, encontrarla en una lista y marcarla como terminada.

## Qué permite hacer

- Agregar una tarea con su nombre, asignatura y fecha de entrega.
- Consultar las tareas pendientes, ordenadas por fecha.
- Revisar las tareas terminadas.
- Cambiar el estado de una tarea entre pendiente y terminada.
- Guardar los cambios en el almacenamiento local del navegador.
- Usar la interfaz en pantallas amplias y pequeñas.

La primera vez que se abre el prototipo aparece una tarea de ejemplo para mostrar cómo se organiza la lista. No se necesita crear una cuenta, pero los datos quedan guardados en el navegador y perfil local utilizados; no se sincronizan entre dispositivos.

## Boceto inicial

La organización visual de las pantallas se exploró inicialmente en Stitch. El diseño se trasladó a Figma para poder consultarlo sin compartir la conversación de Stitch. Este boceto sirve como referencia visual; el prototipo funcional está en este repositorio.

[Ver el boceto inicial en Figma](https://www.figma.com/design/D7R2APN695ZTLBhHvWkl8J/Agenda-Estudio?node-id=0-1&t=FkOOSChOsUv1F1Ql-1)

## Tecnologías y archivos

El prototipo está hecho con HTML, CSS y JavaScript. No utiliza frameworks, dependencias externas ni un proceso de compilación.

```text
agenda-estudio/
├── README.md   Información del proyecto, uso y decisiones de diseño
├── index.html  Estructura y contenido de la página
├── styles.css  Presentación visual y adaptación a distintos tamaños
└── app.js      Tareas, validación, almacenamiento e interacciones
```

El código se mantiene en tres archivos para separar la estructura de la página, su presentación y las acciones. El archivo JavaScript reúne funciones pequeñas para guardar y leer tareas, ordenarlas, validar el formulario y cambiar su estado. Como el prototipo tiene un alcance acotado, mantenerlo en un solo archivo permite abrirlo sin instalar herramientas adicionales.

Las fechas se guardan en formato ISO (`AAAA-MM-DD`) y se muestran según la configuración local del navegador. El texto ingresado por la persona se incorpora como texto, no como código HTML.

## Cómo abrir y usar

1. En GitHub, selecciona **Code → Download ZIP** y descomprime el archivo.
2. Abre `index.html` en un navegador.
3. Selecciona **Agregar tarea** y completa el nombre, la asignatura y la fecha.
4. Guarda la tarea y búscala en **Pendientes**.
5. Usa el botón de estado para pasarla a **Terminadas** o devolverla a **Pendientes**.

No es necesario instalar Node.js ni otros paquetes. Si el navegador bloquea el almacenamiento local al abrir el archivo directamente, el prototipo avisa que los datos no se conservarán al cerrar la página. Las interacciones siguen disponibles durante esa sesión.

## Decisiones de accesibilidad

En el diseño se consideraron medidas para que la información y las acciones fueran más fáciles de identificar:

- La página organiza el contenido mediante encabezados y regiones semánticas e incluye un enlace para saltar al contenido.
- Los campos tienen etiquetas visibles y se usan controles HTML nativos, como el selector de fecha.
- El foco del teclado se distingue visualmente y los controles pueden activarse con el teclado. En una revisión manual se observó que el orden del foco todavía necesita ajustes; queda como una mejora pendiente.
- Los estados se expresan con texto, además de distinguirse por color.
- Los cambios de estado y los errores del formulario se presentan mediante mensajes para tecnologías de asistencia.
- La interfaz se reorganiza en pantallas pequeñas y respeta la preferencia del navegador por movimiento reducido.

Estas decisiones no equivalen a una evaluación completa de accesibilidad ni a una certificación de conformidad.

### Revisión de contraste

Se calcularon algunas combinaciones de color de la interfaz tomando como referencia WCAG 2.2. El criterio de contraste mínimo establece una relación de 4.5:1 para texto normal y 3:1 para texto grande. Para identificar componentes y elementos visuales necesarios, WCAG establece criterios de contraste no textual.

| Uso | Texto o elemento | Fondo | Contraste |
|---|---|---|---:|
| Texto principal | `#17302e` | `#f5f8f7` | 13.11:1 |
| Texto secundario | `#465d59` | `#f5f8f7` | 6.62:1 |
| Texto del botón principal | `#ffffff` | `#075c52` | 7.89:1 |
| Estado pendiente | `#563d00` | `#fff4d6` | 9.29:1 |
| Estado terminado | `#174b32` | `#e2f2e9` | 8.67:1 |
| Indicador de foco | `#174fce` | `#f5f8f7` | 6.45:1 |
| Borde de campo | `#839792` | `#ffffff` | 3.09:1 |
| Borde de panel | `#748580` | `#f5f8f7` | 3.63:1 |

Estos valores corresponden a las combinaciones indicadas. No cubren todos los estados posibles de la interfaz ni todos los criterios WCAG.

## Alcance y mejoras pendientes

Agenda Estudio es un prototipo inicial y se concentra en el recorrido principal de las tareas. No incluye eliminar tareas, cuentas, servidor ni sincronización. Tampoco se ha probado con estudiantes ni con personas que usen lectores de pantalla. El repositorio no incluye pruebas automatizadas.

La información depende del navegador y perfil local en que se guardó. Por eso, no aparece automáticamente en otros dispositivos. Entre las mejoras pendientes están ajustar el orden de navegación con teclado y evaluar con estudiantes si la organización de las tareas les resulta clara. Funciones como eliminar tareas o volver a explorar el calendario podrían considerarse según lo que esa evaluación indique.

## Referencias

- World Wide Web Consortium. [*Web Content Accessibility Guidelines (WCAG) 2.2*](https://www.w3.org/TR/WCAG22/).
- World Wide Web Consortium. [*Understanding Success Criterion 1.4.3: Contrast (Minimum)*](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum).
- World Wide Web Consortium. [*Understanding Success Criterion 1.4.11: Non-text Contrast*](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast).
- World Wide Web Consortium. [*Understanding Success Criterion 1.4.1: Use of Color*](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color).
