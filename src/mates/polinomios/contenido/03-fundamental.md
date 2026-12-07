---
slug: teorema-fundamental
titulo: Teorema fundamental y raíces conjugadas
nombre: n raíces en ℂ y parejas conjugadas
corto: Teorema fundamental
eyebrow: Apartado 3 · diapositivas 32 y 33
desc: Un polinomio de grado n tiene n raíces complejas; con coeficientes reales, las no reales van en parejas conjugadas y dan factores x² − 2ax + a² + b².
icono: fundamental
---
## Idea clave: factorizar del todo

**Teorema fundamental del álgebra**: todo polinomio de grado n ≥ 1 tiene **n raíces en ℂ** (contadas con su multiplicidad), y **f(x) = aₙ(x − ω₁)…(x − ωₙ)**.

**Raíz conjugada**: si los coeficientes son **reales** y **a + bi** es raíz, **a − bi** también. Juntas dan un factor real de grado 2:

**(x − (a + bi))(x − (a − bi)) = (x − a)² + b² = x² − 2ax + (a² + b²)**

Método para resolver f(x) = 0:

1. Busca raíces enteras con Ruffini (divisores del término independiente).
2. Cuando quede grado 2, usa la fórmula (si Δ < 0, raíces complejas conjugadas).
3. Si conoces una raíz compleja, su conjugada también lo es: divide entre el factor de grado 2.

> **¿Por qué un polinomio de grado impar con coeficientes reales siempre tiene una raíz real?** Porque las no reales van por parejas: si el grado es impar, sobra al menos una que tiene que ser su propia conjugada, es decir, real.

=== Q3 | Nuevo | Una real y dos imaginarias
nivel: 1
pide: Resolver x³ − x² + x − 1 = 0
resultado: **x = 1, x = i, x = −i**
--- enunciado
Resuelve en ℂ: **x³ − x² + x − 1 = 0**.
--- pista Haz el dibujo
Dibuja las raíces: una en el eje real y dos conjugadas en el imaginario.

[[dibujo:argand|{"lim":2,"z":[{"p":[1,0],"t":"1","vec":false,"pos":"n"},{"p":[0,1],"t":"i","vec":false,"k":"n","pos":"e"},{"p":[0,-1],"t":"−i","vec":false,"k":"fr","pos":"e"}]}|Tres raíces, porque el grado es 3.]]
--- pista Factor común por parejas
x²(x − 1) + (x − 1).
--- solucion
**x³ − x² + x − 1 = x²(x − 1) + (x − 1) = (x − 1)(x² + 1) = 0**

**x = 1** o **x² = −1 ⟹ x = ±i**.

=== H1e | Hoja, ejercicio 1e | Grado 3 con Ruffini
nivel: 2
pide: Resolver x³ − 6x² + 21x − 26 = 0
resultado: **x = 2, x = 2 ± 3i**
widget: ruffini {"p":[1,-6,21,-26],"a":2}
--- enunciado
Resuelve en el campo de los complejos: **x³ − 6x² + 21x − 26 = 0**.
--- pista Haz el dibujo
Prueba Ruffini con los divisores de 26: ±1, ±2, ±13, ±26.

[[dibujo:ruffini|{"coef":[1,-6,21,-26],"a":2}|Con 2 el resto es 0 y queda x² − 4x + 13.]]
--- pista El cociente
x² − 4x + 13 = 0 tiene Δ = 16 − 52 = −36.
--- solucion
Ruffini con 2: **1, −4, 13 | 0** ⟹ **x³ − 6x² + 21x − 26 = (x − 2)(x² − 4x + 13)**.

**x² − 4x + 13 = 0 ⟹ x = (4 ± √(−36))/2 = (4 ± 6i)/2 = 2 ± 3i**.

Soluciones: **2, 2 + 3i, 2 − 3i**.

=== H1f | Hoja, ejercicio 1f–g | x³ + 1 = 0 y x⁴ − 1 = 0
nivel: 2
pide: Resolver x³ + 1 = 0 y x⁴ − 1 = 0
resultado: **−1, 1/2 ± (√3/2)i · ±1, ±i**
--- enunciado
Resuelve en ℂ: a) **x³ + 1 = 0**   b) **x⁴ − 1 = 0**
--- pista Haz el dibujo
a) Las raíces cúbicas de −1: un triángulo con un vértice en −1.

[[dibujo:argand|{"lim":1.5,"ticks":0,"circ":[{"r":1}],"z":[{"p":[-1,0],"t":"−1","pos":"no"},{"p":[0.5,0.866],"t":"1/2 + (√3/2)i","k":"n"},{"p":[0.5,-0.866],"t":"1/2 − (√3/2)i","k":"fr"}],"pol":[0,1,2]}|Triángulo equilátero inscrito en la circunferencia unidad.]]
--- pista Factoriza
x³ + 1 = (x + 1)(x² − x + 1) y x⁴ − 1 = (x² − 1)(x² + 1).
--- solucion
a) **(x + 1)(x² − x + 1) = 0**: **x = −1** o **x = (1 ± √(−3))/2 = 1/2 ± (√3/2)i**.

b) **(x − 1)(x + 1)(x² + 1) = 0**: **x = ±1, x = ±i**.

=== H24 | Hoja, ejercicio 24 | Ecuación con raíces dadas
nivel: 2
pide: Ecuación de grado 2 con raíces 1 ± 3i, y con raíces 5 ± 2i
resultado: **x² − 2x + 10 = 0 · x² − 10x + 29 = 0**
--- enunciado
Halla una ecuación polinómica cuyas raíces sean: a) **1 ± 3i**   b) **5 ± 2i**
--- pista Haz el dibujo
Cada pareja es simétrica respecto al eje real: los factores dan coeficientes reales.

[[dibujo:argand|{"lim":[-1,6,-4,4],"z":[{"p":[1,3],"t":"1 + 3i","vec":false},{"p":[1,-3],"t":"1 − 3i","vec":false},{"p":[5,2],"t":"5 + 2i","vec":false,"k":"fr"},{"p":[5,-2],"t":"5 − 2i","vec":false,"k":"fr"}]}|Dos parejas de conjugados.]]
--- pista Suma y producto
x² − (suma)x + producto. La suma de a ± bi es 2a y el producto, a² + b².
--- solucion
a) Suma **2**, producto **1 + 9 = 10**: **x² − 2x + 10 = 0**.

b) Suma **10**, producto **25 + 4 = 29**: **x² − 10x + 29 = 0**.

> **¿Por qué el producto es a² + b²?** (a + bi)(a − bi) = a² + b² = |a + bi|².

=== H1h | Hoja, ejercicio 1h | Grado 4
nivel: 3
pide: Resolver x⁴ − 3x³ − 2x² + 10x − 12 = 0
resultado: **x = −2, x = 3, x = 1 ± i**
widget: ruffini {"p":[1,-3,-2,10,-12],"a":-2}
--- enunciado
Resuelve en ℂ: **x⁴ − 3x³ − 2x² + 10x − 12 = 0**.
--- pista Haz el dibujo
Dos raíces reales que se encuentran con Ruffini y una pareja conjugada.

[[dibujo:argand|{"lim":[-3,4,-2,2],"z":[{"p":[-2,0],"t":"−2","vec":false,"pos":"n"},{"p":[3,0],"t":"3","vec":false,"pos":"n"},{"p":[1,1],"t":"1 + i","vec":false,"k":"fr"},{"p":[1,-1],"t":"1 − i","vec":false,"k":"fr"}]}|Cuatro raíces: grado 4.]]
--- pista Ruffini dos veces
Prueba −2 y luego 3 sobre el cociente.
--- solucion
Ruffini con −2: **1, −5, 8, −6 | 0**. Con 3 sobre el cociente: **1, −2, 2 | 0**.

**x⁴ − 3x³ − 2x² + 10x − 12 = (x + 2)(x − 3)(x² − 2x + 2)**

**x² − 2x + 2 = 0 ⟹ x = (2 ± √(−4))/2 = 1 ± i**. Soluciones: **−2, 3, 1 + i, 1 − i**.

=== L3·16 | Libro, capítulo 3, ejercicio 16 | Conocida una raíz compleja
nivel: 3
pide: Si 3 − i es raíz de z⁴ − 8z³ + 48z² − 176z + 260, las demás
resultado: **3 + i, 1 + 5i y 1 − 5i**
--- enunciado
**f(z) = z⁴ − 8z³ + 48z² − 176z + 260**, z ∈ ℂ. Sabiendo que **3 − i** es una raíz de f, halla las demás.
--- pista Haz el dibujo
Coeficientes reales: 3 + i también es raíz. Faltan otras dos, que también serán conjugadas.

[[dibujo:argand|{"lim":[-1,4,-6,6],"z":[{"p":[3,-1],"t":"3 − i","vec":false},{"p":[3,1],"t":"3 + i","vec":false},{"p":[1,5],"t":"1 + 5i","vec":false,"k":"fr"},{"p":[1,-5],"t":"1 − 5i","vec":false,"k":"fr"}]}|Dos parejas de conjugados.]]
--- pista El factor de grado 2
(z − (3 − i))(z − (3 + i)) = z² − 6z + 10. Divide f entre él.
--- solucion
Por ser los coeficientes reales, **3 + i** también es raíz, y **(z − 3 + i)(z − 3 − i) = (z − 3)² + 1 = z² − 6z + 10** divide a f.

Dividiendo: **f(z) = (z² − 6z + 10)(z² − 2z + 26)**.

**z² − 2z + 26 = 0 ⟹ z = (2 ± √(4 − 104))/2 = (2 ± 10i)/2 = 1 ± 5i**.

Las otras raíces: **3 + i, 1 + 5i, 1 − 5i**.

> **Comprobación con Cardano-Vieta:** la suma de las cuatro es 6 + 2 = 8 = −(−8)/1 ✔, y el producto, 10·26 = 260 ✔.
