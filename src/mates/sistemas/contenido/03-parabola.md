---
slug: parabola-tres-puntos
titulo: La parábola que pasa por tres puntos
nombre: y = ax² + bx + c por tres puntos
corto: Tres puntos
eyebrow: Apartado 3 · diapositivas 36 y 37
desc: Cada punto da una ecuación lineal en a, b y c: un sistema 3 × 3.
icono: parabola
---
## Idea clave: cada punto, una ecuación

Si **f(x) = ax² + bx + c** pasa por (x₁, y₁), entonces **ax₁² + bx₁ + c = y₁**: una ecuación **lineal** en las incógnitas a, b y c. Con tres puntos (con x distintas) hay un sistema 3 × 3 con solución única.

[[figura:geo|{"ejes":{"x":[-2,6],"y":[-3,11],"ky":1.6},"pts":{"A":[-1,10],"B":[2,-2],"C":[4,0]},"el":[["curva","x*x-5*x+4",-2,6,{"k":"p"}],["pt","A","e","(−1, 10)"],["pt","B","s","(2, −2)"],["pt","C","se","(4, 0)"]],"alto":260}|D37·5: y = x² − 5x + 4 pasa por los tres puntos.]]

> **¿Por qué el sistema es lineal si la parábola no lo es?** Porque las incógnitas son a, b y c, no x: los x² son números conocidos (los de los puntos).

=== S5 | Nuevo | Una parábola fácil
nivel: 1
pide: Parábola por (0, 1), (1, 2) y (2, 5)
resultado: **y = x² + 1**
--- enunciado
Halla la función **f(x) = ax² + bx + c** que pasa por **(0, 1)**, **(1, 2)** y **(2, 5)**.
--- pista Haz el dibujo
Sitúa los tres puntos: el primero ya te da c.

[[dibujo:geo|{"ejes":{"x":[-2.5,2.5],"y":[-1,6]},"pts":{"A":[0,1],"B":[1,2],"C":[2,5]},"el":[["curva","x*x+1",-2.5,2.5,{"k":"p"}],["pt","A","se","(0, 1)"],["pt","B","se","(1, 2)"],["pt","C","e","(2, 5)"]],"alto":240}|y = x² + 1.]]
--- pista Sustituye
f(0) = c = 1. Después: a + b + 1 = 2 y 4a + 2b + 1 = 5.
--- solucion
**c = 1**, **a + b = 1**, **4a + 2b = 4 ⟹ 2a + b = 2**. Restando: **a = 1**, **b = 0**.

**f(x) = x² + 1**

=== D37·5 | Diapositiva 37, ejercicio 5 | Por tres puntos
nivel: 2
pide: f(x) = ax² + bx + c por (−1, 10), (2, −2) y (4, 0)
resultado: **f(x) = x² − 5x + 4**
--- enunciado
Calcula la función cuadrática **f(x) = ax² + bx + c** que pasa por **(−1, 10)**, **(2, −2)** y **(4, 0)**.
--- pista Haz el dibujo
Dibuja los tres puntos: la parábola se abre hacia arriba y (4, 0) es una raíz.

[[dibujo:geo|{"ejes":{"x":[-2,6],"y":[-3,11],"ky":1.6},"pts":{"A":[-1,10],"B":[2,-2],"C":[4,0]},"el":[["curva","x*x-5*x+4",-2,6,{"k":"p"}],["pt","A","e","(−1, 10)"],["pt","B","s","(2, −2)"],["pt","C","se","(4, 0)"]],"alto":260}|y = x² − 5x + 4.]]
--- pista El sistema
a − b + c = 10; 4a + 2b + c = −2; 16a + 4b + c = 0.
--- solucion
Para eliminar c se resta la primera ecuación a las otras dos:

**(4a + 2b + c) − (a − b + c) = −2 − 10 ⟹ 3a + 3b = −12 ⟹ a + b = −4**

**(16a + 4b + c) − (a − b + c) = 0 − 10 ⟹ 15a + 5b = −10 ⟹ 3a + b = −2**

Restando estas dos: **2a = 2 ⟹ a = 1**, **b = −5**, y de la primera, **c = 10 − a + b = 4**.

**f(x) = x² − 5x + 4**. Comprobación: f(2) = 4 − 10 + 4 = −2 ✔, f(4) = 16 − 20 + 4 = 0 ✔.

=== L3·19 | Libro, capítulo 3, ejercicio 19 | Una parábola hacia abajo
nivel: 3
pide: f(x) = ax² + bx + c por (−1, −5), (3, −1) y (10, −71)
resultado: **f(x) = −x² + 3x − 1**
--- enunciado
Halla la ecuación de la función cuadrática **f(x) = ax² + bx + c** que pasa por **(−1, −5)**, **(3, −1)** y **(10, −71)**.
--- pista Haz el dibujo
El punto (10, −71) está muy abajo: la parábola se abre hacia abajo (a < 0).

[[dibujo:geo|{"ejes":{"x":[-2,11],"y":[-75,5],"ky":7},"pts":{"A":[-1,-5],"B":[3,-1],"C":[10,-71]},"el":[["curva","-x*x+3*x-1",-2,11,{"k":"p"}],["pt","A","o","(−1, −5)"],["pt","B","n","(3, −1)"],["pt","C","o","(10, −71)"]],"alto":260}|y = −x² + 3x − 1.]]
--- pista El sistema
a − b + c = −5; 9a + 3b + c = −1; 100a + 10b + c = −71. Elimina c restando la primera.
--- solucion
**(9a + 3b + c) − (a − b + c) = −1 + 5 ⟹ 8a + 4b = 4 ⟹ 2a + b = 1**

**(100a + 10b + c) − (a − b + c) = −71 + 5 ⟹ 99a + 11b = −66 ⟹ 9a + b = −6**

Restando: **7a = −7 ⟹ a = −1**, **b = 3**, y **c = −5 − a + b = −1**.

**f(x) = −x² + 3x − 1**. Comprobación: f(10) = −100 + 30 − 1 = −71 ✔.
