# Agenda Estudio

Agenda Estudio es un prototipo web adaptable para que estudiantes reúnan sus tareas académicas en un solo lugar. Cada tarea muestra su nombre, asignatura, fecha de entrega y estado.

El proyecto aborda una situación cotidiana: cuando las tareas de distintos ramos quedan repartidas entre apuntes y plataformas, cuesta recordar qué falta y cuándo vence. El prototipo se concentra en un solo recorrido: agregar una tarea, encontrarla en la lista y marcarla como terminada.

## Funcionalidades

- Muestra las tareas pendientes ordenadas por fecha y mantiene una lista de tareas terminadas.
- Permite agregar una tarea con nombre, asignatura y fecha de entrega.
- Permite alternar el estado entre pendiente y terminada.
- Guarda los cambios en el almacenamiento local del navegador.
- Se adapta a escritorio y móvil: las listas se muestran en columnas en pantallas amplias y en una sola columna en pantallas estrechas.

El primer uso muestra una tarea de ejemplo para que se entienda la organización de la lista. No hay cuentas ni sincronización entre dispositivos; los datos permanecen en el navegador usado.

## Tecnologías y estructura

El proyecto usa HTML, CSS y JavaScript sin framework, dependencias externas ni proceso de compilación. Cada tecnología tiene una responsabilidad separada:

```text
agenda-estudio/
├── README.md   Propósito, uso, estructura y decisiones del prototipo
├── index.html  Contenido y estructura semántica de la interfaz
├── styles.css  Colores, presentación, foco y diseño adaptable
└── app.js      Validación, tareas, almacenamiento e interacciones
```

El archivo JavaScript agrupa funciones pequeñas por responsabilidad: leer y guardar los datos, construir y ordenar las tarjetas, validar el formulario y cambiar el estado de una tarea. Se mantiene en un solo archivo porque el alcance actual es acotado y así el prototipo puede abrirse sin módulos ni herramientas adicionales.

Al crear las tarjetas, los datos escritos por la persona se insertan como texto, no como código HTML. Las fechas se guardan en formato ISO (`AAAA-MM-DD`) y se presentan con el formato local del navegador.

## Cómo abrir y usar

1. En GitHub, descarga el repositorio con **Code → Download ZIP** y descomprime el archivo.
2. Abre `index.html` en un navegador.
3. Selecciona **Agregar tarea** y completa nombre, asignatura y fecha.
4. Usa el botón de estado para pasar la tarea a Terminadas o devolverla a Pendientes.

No es necesario instalar Node.js ni paquetes. Si el navegador impide guardar datos al abrir el archivo directamente, la página avisa que los cambios no se conservarán al cerrar; las interacciones siguen disponibles durante esa sesión.

## Decisiones de accesibilidad

- La página usa regiones y encabezados semánticos, además de un enlace para saltar al contenido.
- Los campos tienen etiquetas visibles y usan controles HTML nativos, incluido el selector de fecha.
- Los botones y campos se pueden recorrer con teclado; el foco se distingue visualmente.
- Los estados se nombran con texto —**Pendiente** y **Terminada**— y también se distinguen por color.
- Los cambios de estado y los errores del formulario se exponen como mensajes para tecnologías de asistencia.
- El diseño se reorganiza para móvil y respeta la preferencia del navegador por movimiento reducido.

### Contraste de color

Los siguientes pares principales se calcularon con la fórmula de contraste de WCAG. WCAG 2.2 nivel AA requiere 4.5:1 para texto normal y 3:1 para texto grande. Los indicadores visuales necesarios para identificar componentes o estados requieren 3:1 frente a colores adyacentes.

| Uso | Primer plano | Fondo | Contraste |
|---|---|---|---:|
| Texto principal | `#17302e` | `#f5f8f7` | 13.11:1 |
| Texto secundario | `#465d59` | `#f5f8f7` | 6.62:1 |
| Texto de botón principal | `#ffffff` | `#075c52` | 7.89:1 |
| Estado pendiente | `#563d00` | `#fff4d6` | 9.29:1 |
| Estado terminado | `#174b32` | `#e2f2e9` | 8.67:1 |
| Indicador de foco | `#174fce` | `#f5f8f7` | 6.45:1 |
| Borde de campo | `#839792` | `#ffffff` | 3.09:1 |
| Borde de panel | `#748580` | `#f5f8f7` | 3.63:1 |

Los cálculos cubren estos pares, no todos los estados posibles ni todos los criterios WCAG. No equivalen a una certificación de conformidad.

## Alcance y limitaciones

Este trabajo corresponde a un prototipo inicial. No incluye eliminar tareas, cuentas, servidor ni sincronización. El diseño aún no se ha validado mediante pruebas con estudiantes o lectores de pantalla, y el repositorio no incluye pruebas automatizadas.

La información guardada depende del navegador y perfil local: no aparece automáticamente en otros dispositivos. Si el almacenamiento local está bloqueado, la aplicación avisa que no podrá conservar los cambios al cerrar la página.

## Referencias

- W3C. [Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/).
- W3C. [Contrast Minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum).
- W3C. [Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast).
- W3C. [Use of Color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color).

## Licencia

El repositorio todavía no incluye un archivo de licencia. Por eso, no declara permisos de reutilización o distribución del código.
