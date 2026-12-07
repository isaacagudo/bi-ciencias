---
slug: inecuaciones
titulo: Inecuaciones de segundo grado
nombre: Inecuaciones de segundo grado
corto: Inecuaciones
eyebrow: Apartado 3 · diapositivas 6 y 26
desc: Se pasa todo a un lado, se hallan las raíces y se mira el dibujo de la parábola: dentro o fuera de las raíces.
icono: inecuacion
---
## Idea clave: dentro o fuera de las raíces

Para resolver **ax² + bx + c > 0** (o <, ≤, ≥):

1. Pasa todo a un lado y ordena.
2. Halla las raíces x₁ < x₂.
3. **Dibuja la parábola**: si a > 0 se abre hacia arriba, y es **negativa entre las raíces** y positiva fuera.

[[figura:geo|{"ejes":{"x":[-3,5],"y":[-5,6]},"pts":{"A":[-1,0],"B":[3,0]},"el":[["curva","x*x-2*x-3",-3,5,{"k":"p"}],["seg",[-1,0],[3,0],{"k":"fr","w":5}],["pt","A","no","−1"],["pt","B","ne","3"],["txt",[1,-1.3],"< 0 dentro",{"k":"fr"}],["txt",[4.2,3.2],"> 0 fuera",{"k":"p"}]],"alto":260}|x² − 2x − 3 = (x + 1)(x − 3): negativo en −1 < x < 3 y positivo fuera.]]

> **¿Por qué no basta con despejar?** Porque x² ≤ 9 no es «x ≤ 3»: también x = −5 cumple x ≤ 3 y no cumple x² ≤ 9. Con la parábola se ve el intervalo entero.

| Si a > 0 | Solución |
| --- | --- |
| ax² + bx + c < 0 | x₁ < x < x₂ (entre las raíces) |
| ax² + bx + c > 0 | x < x₁ o x > x₂ (fuera) |
| Δ < 0 | siempre positivo: > 0 todo ℝ, < 0 ninguna |

=== R3 | Nuevo | x² ≤ 9 y x² > 9
nivel: 1
pide: Resolver x² ≤ 9 y x² > 9
resultado: **x² ≤ 9: −3 ≤ x ≤ 3** · **x² > 9: x < −3 o x > 3**
--- enunciado
Resuelve: a) **x² ≤ 9**   b) **x² > 9**
--- pista Haz el dibujo
Dibuja y = x² − 9 y marca dónde está por debajo del eje X.

[[dibujo:geo|{"ejes":{"x":[-5,5],"y":[-10,10],"ky":2},"pts":{"A":[-3,0],"B":[3,0]},"el":[["curva","x*x-9",-5,5,{"k":"p"}],["seg",[-3,0],[3,0],{"k":"fr","w":5}],["pt","A","no","−3"],["pt","B","ne","3"]],"alto":250}|Entre −3 y 3 la parábola está por debajo.]]
--- pista Raíces
x² − 9 = 0 ⟹ x = ±3.
--- solucion
a) **x² − 9 ≤ 0**: la parábola está por debajo **entre las raíces**: **−3 ≤ x ≤ 3**, es decir, [−3, 3].

b) Lo contrario, sin incluir las raíces: **x < −3 o x > 3**.

> **¿Por qué no x ≤ ±3?** «x ≤ ±3» no significa nada; la raíz de x² es |x|, y |x| ≤ 3 es −3 ≤ x ≤ 3.

=== D26·3 | Diapositiva 26, ejercicio 3 | Fuera de las raíces
nivel: 1
pide: Resolver 2x² − 5x − 3 ≥ 0
resultado: **x ≤ −1/2 o x ≥ 3**
--- enunciado
Resuelve **2x² − 5x − 3 ≥ 0**.
--- pista Haz el dibujo
Parábola hacia arriba: es ≥ 0 fuera de las raíces.

[[dibujo:geo|{"ejes":{"x":[-2,5],"y":[-7,8],"ky":2},"pts":{"A":[-0.5,0],"B":[3,0]},"el":[["curva","2*x*x-5*x-3",-2,5,{"k":"p"}],["seg",[-2,0],[-0.5,0],{"k":"fr","w":5}],["seg",[3,0],[5,0],{"k":"fr","w":5}],["pt","A","no","−1/2"],["pt","B","ne","3"]],"alto":250}|Positiva a la izquierda de −1/2 y a la derecha de 3.]]
--- pista Raíces
Δ = 25 + 24 = 49.
--- solucion
**x = (5 ± 7)/4 ⟹ x = 3 o x = −1/2**, y **2x² − 5x − 3 = (2x + 1)(x − 3)**.

Como a = 2 > 0, es ≥ 0 fuera de las raíces y en ellas: **x ≤ −1/2 o x ≥ 3**.

=== D6·2 | Diapositiva 6, ejercicio 2 | Todo a un lado
nivel: 2
pide: Resolver 3x² − 2x ≤ 2 + 5x − x²
resultado: **−1/4 ≤ x ≤ 2**
--- enunciado
Resuelve **3x² − 2x ≤ 2 + 5x − x²**.
--- pista Haz el dibujo
Primero pasa todo a la izquierda; luego dibuja la parábola resultante y mira dónde es negativa.

[[dibujo:geo|{"ejes":{"x":[-1,3],"y":[-6,6],"ky":2},"pts":{"A":[-0.25,0],"B":[2,0]},"el":[["curva","4*x*x-7*x-2",-1,3,{"k":"p"}],["seg",[-0.25,0],[2,0],{"k":"fr","w":5}],["pt","A","no","−1/4"],["pt","B","ne","2"]],"alto":240}|y = 4x² − 7x − 2 es ≤ 0 entre −1/4 y 2.]]
--- pista Ordena
Debe quedarte 4x² − 7x − 2 ≤ 0.
--- solucion
**4x² − 7x − 2 ≤ 0**. Raíces: **Δ = 49 + 32 = 81**, **x = (7 ± 9)/8 ⟹ x = 2 o x = −1/4**.

a = 4 > 0: es ≤ 0 entre las raíces: **−1/4 ≤ x ≤ 2**.

=== L3·10b | Libro, capítulo 3, ejercicio 10b | Con raíces irracionales
nivel: 2
pide: Resolver x² − 6x − 43 ≤ 0
resultado: **3 − 2√13 ≤ x ≤ 3 + 2√13** (≈ −4,21 ≤ x ≤ 10,21)
--- enunciado
Usando el ejercicio L3·10a, resuelve **x² − 6x − 43 ≤ 0**.
--- pista Haz el dibujo
Ya conoces las raíces, 3 ± 2√13. La parábola se abre hacia arriba.

[[dibujo:geo|{"ejes":{"x":[-6,12],"y":[-55,20],"ky":4},"pts":{"A":[-4.21,0],"B":[10.21,0]},"el":[["curva","x*x-6*x-43",-6,12,{"k":"p"}],["seg",[-4.21,0],[10.21,0],{"k":"fr","w":5}],["pt","A","no","3 − 2√13"],["pt","B","ne","3 + 2√13"]],"alto":250}|Por debajo entre las dos raíces.]]
--- pista Dentro o fuera
≤ 0 con a > 0: entre las raíces, incluidas.
--- solucion
**3 − 2√13 ≤ x ≤ 3 + 2√13**, es decir, el intervalo [3 − 2√13, 3 + 2√13] (aproximadamente [−4,21; 10,21]).

=== L3·13 | Libro, capítulo 3, ejercicio 13 | Dos inecuaciones a la vez
nivel: 3
pide: Resolver (x + 4)(3 − x) > 0, 2x² − 11x + 9 < 0 y las dos a la vez
resultado: **a) −4 < x < 3 · b) 1 < x < 9/2 · c) 1 < x < 3**
--- enunciado
a) Resuelve **(x + 4)(3 − x) > 0**.

b) Resuelve **2x² − 11x + 9 < 0**.

c) Halla los x que cumplen las dos.
--- pista Haz el dibujo
Dibuja las dos parábolas y marca en el eje X la parte buena de cada una; c) es donde se solapan.

[[dibujo:geo|{"ejes":{"x":[-6,6],"y":[-8,14],"ky":2},"pts":{"A":[-4,0],"B":[3,0],"C":[1,0],"D":[4.5,0]},"el":[["curva","(x+4)*(3-x)",-6,6,{"k":"p"}],["curva","2*x*x-11*x+9",-1,6,{"k":"n"}],["seg",[1,0],[3,0],{"k":"fr","w":6}],["pt","A","no","−4"],["pt","B","ne","3"],["pt","C","so","1"],["pt","D","se","9/2"]],"alto":260}|La parte común es 1 < x < 3.]]
--- pista Ojo con el signo de a
(x + 4)(3 − x) = −x² − x + 12: la parábola se abre hacia abajo, así que es positiva entre las raíces.
--- solucion
a) Raíces −4 y 3, y la parábola se abre hacia **abajo** (a = −1): es > 0 **entre** las raíces: **−4 < x < 3**.

b) **Δ = 121 − 72 = 49**, **x = (11 ± 7)/4 ⟹ x = 9/2 o x = 1**. Hacia arriba: < 0 entre ellas: **1 < x < 9/2**.

c) La intersección de (−4, 3) y (1, 9/2): **1 < x < 3**.

> **¿Por qué en a) es «entre» si es > 0?** Porque a < 0. Si prefieres, multiplica por −1 y cambia el sentido: (x + 4)(x − 3) < 0.
