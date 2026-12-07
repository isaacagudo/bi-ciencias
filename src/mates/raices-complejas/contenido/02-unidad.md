---
slug: raices-unidad
titulo: Raíces de la unidad
nombre: Las raíces n-ésimas de 1
corto: Raíces de la unidad
eyebrow: Apartado 2 · diapositiva 23
desc: Las n raíces de zⁿ = 1 forman un polígono regular con un vértice en 1 y suman 0; las cúbicas cumplen 1 + ω + ω² = 0.
icono: unidadraices
---
## Idea clave: un polígono con un vértice en 1

**1 = 1_(0°)**, así que sus raíces n-ésimas son **1_(360°k/n)**, k = 0, …, n − 1. Por ejemplo, las cúbicas:

**1, ω = −1/2 + (√3/2)i, ω² = −1/2 − (√3/2)i**

Cumplen dos propiedades muy usadas:

- **ω³ = 1**: las potencias de ω se repiten de 3 en 3.
- **1 + ω + ω² = 0**: la suma de los vértices de un polígono regular centrado en el origen es 0.

[[widget:raicesn|{"r":1,"t":0,"n":3}]]

> **¿Por qué 1 + ω + ω² = 0?** Porque ω³ − 1 = (ω − 1)(ω² + ω + 1) = 0 y ω ≠ 1. Además ω̄ = ω²: el conjugado de una raíz de la unidad es otra raíz.

=== N3 | Nuevo | Las raíces cuartas de 1
nivel: 1
pide: Raíces cuartas de la unidad
resultado: **1, i, −1 y −i**
--- enunciado
Halla las raíces cuartas de 1 y dibújalas.
--- pista Haz el dibujo
Un cuadrado con un vértice en 1: los otros a 90°, 180° y 270°.

[[dibujo:argand|{"lim":1.5,"ticks":0,"circ":[{"r":1}],"z":[{"p":[1,0],"t":"1","pos":"ne"},{"p":[0,1],"t":"i","k":"n","pos":"ne"},{"p":[-1,0],"t":"−1","k":"fr","pos":"no"},{"p":[0,-1],"t":"−i","k":"v","pos":"se"}],"pol":[0,1,2,3]}|Las potencias de i.]]
--- pista Fórmula
1_(360°k/4) = 1_(90°k).
--- solucion
**1_(0°) = 1, 1_(90°) = i, 1_(180°) = −1, 1_(270°) = −i**. Son justo las potencias de i (i⁴ = 1).

=== H59 | Hoja, ejercicio 59 | Raíces cúbicas y sextas de 1
nivel: 2
pide: Raíces cúbicas y sextas de la unidad en binómica
resultado: **Cúbicas: 1, −1/2 ± (√3/2)i · sextas: ±1, ±1/2 ± (√3/2)i**
--- enunciado
a) Halla las raíces cúbicas de la unidad en forma binómica y dibújalas.

b) Ídem con las raíces sextas.
--- pista Haz el dibujo
El hexágono contiene al triángulo: las sextas son las cúbicas y sus opuestas.

[[dibujo:argand|{"lim":1.5,"ticks":0,"circ":[{"r":1}],"z":[{"p":[1,0],"t":"1","vec":false},{"p":[0.5,0.866],"t":"","vec":false,"k":"n"},{"p":[-0.5,0.866],"t":"ω","vec":false},{"p":[-1,0],"t":"−1","vec":false,"k":"n","pos":"no"},{"p":[-0.5,-0.866],"t":"ω²","vec":false},{"p":[0.5,-0.866],"t":"","vec":false,"k":"n"}],"pol":[0,2,4]}|Triángulo: las cúbicas. Con los otros tres puntos, el hexágono.]]
--- pista Ángulos
Cúbicas: 0°, 120°, 240°. Sextas: de 60° en 60°.
--- solucion
a) **1_(0°) = 1**, **1_(120°) = −1/2 + (√3/2)i**, **1_(240°) = −1/2 − (√3/2)i**.

b) **1_(0°) = 1**, **1_(60°) = 1/2 + (√3/2)i**, **1_(120°) = −1/2 + (√3/2)i**, **1_(180°) = −1**, **1_(240°) = −1/2 − (√3/2)i**, **1_(300°) = 1/2 − (√3/2)i**.

=== L3·9 | Libro, capítulo 3, ejercicio 9 | z²⁰¹⁹ = −1
nivel: 3
pide: Si z² − z + 1 = 0, probar que z²⁰¹⁹ = −1
resultado: **z³ = −1, y 2019 = 3·673 ⟹ z²⁰¹⁹ = (−1)⁶⁷³ = −1**
--- enunciado
Sabiendo que **z² − z + 1 = 0**, demuestra que **z²⁰¹⁹ = −1**.
--- pista Haz el dibujo
Resuelve la ecuación: z = 1/2 ± (√3/2)i, que es 1_(±60°). Tres giros de 60° son media vuelta.

[[dibujo:argand|{"lim":1.5,"ticks":0,"circ":[{"r":1}],"z":[{"p":[0.5,0.866],"t":"z = 1₆₀°"},{"p":[-1,0],"t":"z³ = −1","k":"fr","pos":"no"}],"giro":[0,1,""]}|z³ = −1.]]
--- pista Multiplica por z + 1
(z + 1)(z² − z + 1) = z³ + 1.
--- solucion
**(z + 1)(z² − z + 1) = z³ + 1**, y como z² − z + 1 = 0, **z³ + 1 = 0 ⟹ z³ = −1**.

**2019 = 3·673 ⟹ z²⁰¹⁹ = (z³)⁶⁷³ = (−1)⁶⁷³ = −1**

> **Con la forma polar:** z = 1_(±60°) y z²⁰¹⁹ = 1_(±121140°); 121140° = 336·360° + 180°, así que es −1.

=== L10·18 | Libro, capítulo 10, ejercicio 18 | Expresiones con ω
nivel: 3
pide: Simplificar (1 + ω + ω*)², (1 + ω + 3ω²)² y (1 + 2ω + 3ω²)(1 + 3ω + 2ω²)
resultado: **a) 0 · b) 4ω · c) 3**
--- enunciado
El complejo ω ≠ 1 es solución de **z³ − 1 = 0**. Simplifica:

a) **(1 + ω + ω*)²**   b) **(1 + ω + 3ω²)²**   c) **(1 + 2ω + 3ω²)(1 + 3ω + 2ω²)**
--- pista Haz el dibujo
1, ω y ω² son el triángulo de las raíces cúbicas; ω* es el reflejo de ω, que es ω².

[[dibujo:argand|{"lim":1.5,"ticks":0,"circ":[{"r":1}],"z":[{"p":[1,0],"t":"1"},{"p":[-0.5,0.866],"t":"ω","k":"n"},{"p":[-0.5,-0.866],"t":"ω² = ω*","k":"fr"}],"pol":[0,1,2]}|La suma de los tres vértices es 0.]]
--- pista Las dos reglas
1 + ω + ω² = 0 y ω³ = 1 (así ω⁴ = ω).
--- solucion
a) **ω* = ω²**, así que **(1 + ω + ω²)² = 0² = 0**.

b) **1 + ω + 3ω² = (1 + ω + ω²) + 2ω² = 2ω²**, y **(2ω²)² = 4ω⁴ = 4ω**.

c) Desarrollando: **1 + 3ω + 2ω² + 2ω + 6ω² + 4ω³ + 3ω² + 9ω³ + 6ω⁴ = 1 + 5ω + 11ω² + 13 + 6ω = 14 + 11(ω + ω²)**, y como ω + ω² = −1, vale **14 − 11 = 3**.
