---
slug: ecuaciones-zn
titulo: Ecuaciones zⁿ = w
nombre: Resolver zⁿ = w
corto: Ecuaciones
eyebrow: Apartado 3 · diapositiva 23
desc: Una ecuación zⁿ = w tiene n soluciones: las raíces n-ésimas de w. Si aparece (z − a)ⁿ, se resuelve para z − a y luego se desplaza.
icono: raicesn
---
## Idea clave: despejar y sacar las n raíces

Para **xⁿ + c = 0**: se despeja **xⁿ = −c**, se escribe −c en polar y se calculan las n raíces. Las soluciones son los vértices de un polígono regular.

Si la incógnita aparece como **(z − a)ⁿ = w**, se llama u = z − a, se resuelve uⁿ = w y se suma a: el polígono se **traslada** para que su centro esté en a.

[[widget:raicesn|{"r":16,"t":0,"n":4}]]

> **¿Cuántas soluciones?** Tantas como el grado (teorema fundamental del álgebra, sección 5). Si los coeficientes son reales, las no reales van en parejas conjugadas.

=== N4 | Nuevo | x⁴ = 81
nivel: 1
pide: Resolver x⁴ = 81 en ℂ
resultado: **±3 y ±3i**
--- enunciado
Resuelve **x⁴ = 81** en los complejos.
--- pista Haz el dibujo
Cuadrado de radio 3 con un vértice en 3.

[[dibujo:argand|{"lim":3.6,"circ":[{"r":3}],"z":[{"p":[3,0],"t":"3","pos":"ne"},{"p":[0,3],"t":"3i","k":"n","pos":"ne"},{"p":[-3,0],"t":"−3","k":"fr","pos":"no"},{"p":[0,-3],"t":"−3i","k":"v","pos":"se"}],"pol":[0,1,2,3]}|Las cuatro raíces cuartas de 81.]]
--- pista Factoriza
x⁴ − 81 = (x² − 9)(x² + 9).
--- solucion
**x⁴ − 81 = (x² − 9)(x² + 9) = 0 ⟹ x = ±3 o x = ±3i**

Con la fórmula: 81 = 81_(0°), módulo 3 y ángulos 0°, 90°, 180°, 270°.

=== H60 | Hoja, ejercicio 60 | Tres ecuaciones
nivel: 2
pide: Resolver x³ + 8 = 0, x⁴ − 16 = 0 y x⁴ + 1 = 0
resultado: **−2, 1 ± √3 i · ±2, ±2i · ±√2/2 ± (√2/2)i**
--- enunciado
Resuelve en los complejos y dibuja las raíces:

a) **x³ + 8 = 0**   b) **x⁴ − 16 = 0**   c) **x⁴ + 1 = 0**
--- pista Haz el dibujo
c) x⁴ = −1 = 1_(180°): un cuadrado de radio 1 girado 45°.

[[dibujo:argand|{"lim":1.5,"ticks":0,"circ":[{"r":1}],"z":[{"p":[0.707,0.707],"t":"1₄₅°"},{"p":[-0.707,0.707],"t":"1₁₃₅°","k":"n"},{"p":[-0.707,-0.707],"t":"1₂₂₅°","k":"fr"},{"p":[0.707,-0.707],"t":"1₃₁₅°","k":"v"}],"pol":[0,1,2,3]}|c) Cuadrado con los vértices en las diagonales.]]
--- pista Despeja
x³ = −8 = 8_(180°), x⁴ = 16 = 16_(0°), x⁴ = −1 = 1_(180°).
--- solucion
a) **x = 2_(60° + 120°k)**: **1 + √3 i, −2, 1 − √3 i**.

b) **x = 2_(90°k)**: **2, 2i, −2, −2i**.

c) **x = 1_(45° + 90°k)**: **√2/2 + (√2/2)i, −√2/2 + (√2/2)i, −√2/2 − (√2/2)i, √2/2 − (√2/2)i**.

=== L10·19 | Libro, capítulo 10, ejercicio 19 | (z − 2i)³ = i
nivel: 3
pide: Todas las soluciones de (z − 2i)³ = i
resultado: **z = √3/2 + (5/2)i, −√3/2 + (5/2)i e i**
--- enunciado
Halla todas las soluciones de **(z − 2i)³ = i**, z ∈ ℂ.
--- pista Haz el dibujo
Las raíces cúbicas de i forman un triángulo alrededor del origen; las soluciones son ese triángulo trasladado a 2i.

[[dibujo:argand|{"lim":[-2,2,-1.5,3.5],"circ":[{"r":1,"c":[0,2],"dash":true}],"z":[{"p":[0.866,2.5],"t":"√3/2 + 5i/2","vec":false},{"p":[-0.866,2.5],"t":"−√3/2 + 5i/2","vec":false,"pos":"no"},{"p":[0,1],"t":"i","vec":false,"pos":"e"},{"p":[0,2],"t":"2i","vec":false,"k":"eje","pos":"e"}],"pol":[0,1,2]}|Un triángulo equilátero centrado en 2i.]]
--- pista Cambio de variable
u = z − 2i cumple u³ = i = 1_(90°).
--- solucion
**u³ = 1_(90°) ⟹ u = 1_(30° + 120°k)**: **u₀ = √3/2 + (1/2)i**, **u₁ = −√3/2 + (1/2)i**, **u₂ = −i**.

**z = u + 2i**: **z = √3/2 + (5/2)i**, **z = −√3/2 + (5/2)i**, **z = i**.
