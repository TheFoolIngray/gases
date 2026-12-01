# Laboratorio de Gases

Aplicación web progresiva (PWA) que resuelve y simula las leyes de los gases, mostrando siempre el procedimiento paso a paso. Funciona en celular (Android y iPhone) y en computadora, y puede instalarse en la pantalla de inicio.

**Aplicación:** https://thefoolingray.github.io/gases/

Proyecto final de **Termodinámica**, Facultad de Ciencias Químicas, Universidad Veracruzana (región Orizaba-Córdoba), grupo IBIO.

## Funciones

- Ley de Boyle, ley de Charles y ley de Gay-Lussac
- Ley combinada de los gases
- Ley de los gases ideales (PV = nRT)
- Ecuación de Van der Waals, con 46 gases y sus constantes a y b, punto crítico, factor Z y simulación interactiva que compara el gas real con el ideal

En cada ley se deja en blanco el dato que se quiere calcular y la aplicación lo despeja. Incluye selector de unidades, validación de datos, ejemplos cargables, gráfica y procedimiento.

## Cómo usarla

1. Abre el enlace de la aplicación en el navegador.
2. Elige una ley en el menú principal.
3. Escribe los datos que conoces y deja vacío el que quieres calcular (o pulsa «Cargar ejemplo»).
4. Pulsa «Calcular» para ver el resultado, la gráfica y el procedimiento.

Para instalarla, usa el botón «Instalar app» o la opción «Agregar a la pantalla de inicio» del navegador.

## Estructura del proyecto

| Archivo | Función |
|---|---|
| `index.html` | Página base |
| `styles.css` | Estilos y diseño adaptable |
| `js/app.js` | Interfaz y navegación |
| `js/laws.js` | Definición de las leyes y tabla de gases |
| `js/solver.js` | Motor de cálculo y procedimiento |
| `js/vdw.js` | Van der Waals (método numérico) |
| `js/units.js` | Constante R y conversión de unidades |
| `js/validation.js` | Validación de datos |
| `js/chart.js` | Gráficas en SVG |
| `js/sim.js` | Simulación de Van der Waals |
| `sw.js`, `manifest.webmanifest` | Uso sin conexión e instalación |

Está hecha con HTML, CSS y JavaScript, sin bibliotecas externas. Para probarla en local basta con servir la carpeta con cualquier servidor estático.

## Integrantes

- Omar Díaz Montalvo
- Abisai Herrera Velasco
- Jesús Serafín Castillo Torres
- Emanuel Tiburcio Romero

Docente: Carlos Alberto Martínez Carmona
