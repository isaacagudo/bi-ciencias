---
slug: resto-factor
titulo: Teoremas del resto y del factor
nombre: Resto y factor sin dividir
corto: Resto y factor
eyebrow: Apartado 2 · diapositivas 32 y 34
desc: El resto de dividir entre x − p es f(p); si es 0, x − p es un factor. Con dos condiciones se hallan dos coeficientes.
icono: fundamental
---
## Idea clave: el resto es f(p)

Si **f(x) = (x − p)q(x) + r**, sustituyendo x = p queda **f(p) = r**. Por eso:

- **Teorema del resto**: el resto de f ÷ (x − p) es **f(p)**.
- **Teorema del factor**: **(x − p) es factor de f ⟺ f(p) = 0**.
- **Corolario**: el resto de f ÷ (ax − b) es **f(b/a)**.

Con coeficientes desconocidos a y b, cada dato («es divisible por…», «da resto…») es **una ecuación**. Con dos datos se resuelve un sistema.

> **¿Por qué f(b/a) con ax − b?** Porque ax − b = a(x − b/a): se anula en x = b/a, y el resto es constante.

[[figura:geo|{"ejes":{"x":[-2,3],"y":[-10,10],"ky":4},"pts":{"A":[-1,0],"B":[2,0]},"el":[["curva","x*x*x*x-2*x*x*x+3*x*x-2*x-8",-2,3,{"k":"p"}],["pt","A","no","−1"],["pt","B","ne","2"]],"alto":260}|D34·4: con a = −2 y b = −8, la gráfica pasa por x = −1 y x = 2.]]

=== Q2 | Nuevo | Restos sin dividir
nivel: 1
pide: Resto de x³ − 2x + 5 entre x − 2 y si x + 1 divide a x³ + 1
resultado: **Resto 9 · sí, porque (−1)³ + 1 = 0**
--- enunciado
a) Halla el resto de dividir **x³ − 2x + 5** entre **x − 2**, sin hacer la división.

b) ¿Es **x + 1** un factor de **x³ + 1**?
--- pista Haz el dibujo
Dibuja y = x³ − 2x + 5: el resto es la altura de la gráfica en x = 2.

[[dibujo:geo|{"ejes":{"x":[-2.5,3],"y":[-2,14],"ky":2.5},"pts":{"P":[2,9]},"el":[["curva","x*x*x-2*x+5",-2.5,3,{"k":"p"}],["seg",[2,0],[2,9],{"k":"fr","dash":true}],["pt","P","o","f(2) = 9"]],"alto":250}|f(2) = 9 es el resto.]]
--- pista Sustituye
a) f(2). b) x + 1 = x − (−1): calcula f(−1).
--- solucion
a) **f(2) = 8 − 4 + 5 = 9**: el resto es **9**.

b) **f(−1) = (−1)³ + 1 = 0**: sí, **x + 1 es factor** (x³ + 1 = (x + 1)(x² − x + 1)).

=== D34·4 | Diapositiva 34, ejercicio 4 | Divisible por x + 1 y por x − 2
nivel: 2
pide: a y b para que x⁴ − 2x³ + 3x² + ax + b sea divisible por x + 1 y x − 2
resultado: **a = −2, b = −8**
--- enunciado
El polinomio **f(x) = x⁴ − 2x³ + 3x² + ax + b** es divisible entre **(x + 1)** y **(x − 2)**. Encuentra a y b.
--- pista Haz el dibujo
La gráfica tiene que cortar al eje X en −1 y en 2.

[[dibujo:geo|{"ejes":{"x":[-2,3],"y":[-12,10],"ky":2.5},"pts":{"A":[-1,0],"B":[2,0]},"el":[["curva","x*x*x*x-2*x*x*x+3*x*x-2*x-8",-2,3,{"k":"p"}],["pt","A","no","−1"],["pt","B","ne","2"]],"alto":250}|Raíces en −1 y 2.]]
--- pista Dos ecuaciones
f(−1) = 0 y f(2) = 0.
--- solucion
**f(−1) = 1 + 2 + 3 − a + b = 0 ⟹ −a + b = −6**

**f(2) = 16 − 16 + 12 + 2a + b = 0 ⟹ 2a + b = −12**

Restando: **3a = −6 ⟹ a = −2** y **b = −6 + a = −8**.

=== L3·15 | Libro, capítulo 3, ejercicio 15 | Un factor y un resto
nivel: 2
pide: a y b si 2x³ + ax² − 10x + b tiene el factor x − 1 y da resto 15 entre x + 2
resultado: **a = 1, b = 7**
--- enunciado
El polinomio **2x³ + ax² − 10x + b** tiene un factor **(x − 1)** y da resto **15** al dividirlo entre **(x + 2)**. Halla a y b (a, b ∈ ℝ).
--- pista Haz el dibujo
La gráfica pasa por (1, 0) y por (−2, 15).

[[dibujo:geo|{"ejes":{"x":[-3.2,2.5],"y":[-10,20],"ky":3},"pts":{"A":[1,0],"B":[-2,15]},"el":[["curva","2*x*x*x+x*x-10*x+7",-3.2,2.5,{"k":"p"}],["pt","A","se","(1, 0)"],["pt","B","no","(−2, 15)"]],"alto":250}|f(1) = 0 y f(−2) = 15.]]
--- pista Dos ecuaciones
f(1) = 0 y f(−2) = 15.
--- solucion
**f(1) = 2 + a − 10 + b = 0 ⟹ a + b = 8**

**f(−2) = −16 + 4a + 20 + b = 15 ⟹ 4a + b = 11**

Restando: **3a = 3 ⟹ a = 1**, **b = 7**.

=== D34·5 | Diapositiva 34, ejercicio 5 | Con 2x + 1
nivel: 3
pide: a y b si 4x⁵ + 10x⁴ − 3x³ + ax + b es divisible por 2x + 1 y da resto 20 entre x − 2
resultado: **a = −389/4, b = −99/2**
--- enunciado
El polinomio **f(x) = 4x⁵ + 10x⁴ − 3x³ + ax + b** es divisible por **(2x + 1)** y da resto **20** al dividirlo por **(x − 2)**. Encuentra a y b.
--- pista Haz el dibujo
2x + 1 se anula en x = −1/2: la gráfica pasa por (−1/2, 0) y por (2, 20).

[[dibujo:geo|{"ejes":{"x":[-3,2.3],"y":[-120,140],"ky":30},"pts":{"A":[-0.5,0],"B":[2,20]},"el":[["curva","4*x**5+10*x**4-3*x**3-97.25*x-49.5",-3,2.3,{"k":"p"}],["pt","A","no","−1/2"],["pt","B","e","(2, 20)"]],"alto":260}|f(−1/2) = 0 y f(2) = 20.]]
--- pista Corolario
El resto de dividir entre 2x + 1 es f(−1/2).
--- solucion
**f(−1/2) = 4(−1/32) + 10(1/16) − 3(−1/8) − a/2 + b = 7/8 − a/2 + b = 0**

**f(2) = 128 + 160 − 24 + 2a + b = 20 ⟹ 2a + b = −244**

Restando la primera de la segunda: **(5/2)a = −244 + 7/8 = −1945/8 ⟹ a = −389/4**, y **b = −244 − 2a = −244 + 389/2 = −99/2**.

> **¿Salen fracciones feas?** Sí, y es normal: el enunciado no está pensado para valores bonitos. Comprueba sustituyendo: f(2) = 264 − 389/2 − 99/2 = 264 − 244 = 20 ✔.
