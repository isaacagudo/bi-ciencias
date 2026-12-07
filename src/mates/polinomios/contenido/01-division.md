---
slug: division
titulo: División de polinomios y Ruffini
nombre: Dividir polinomios
corto: División
eyebrow: Apartado 1 · diapositivas 31 y 34
desc: f = g·q + r: la división larga para cualquier divisor y Ruffini cuando el divisor es x − p.
icono: fundamental
---
## Idea clave: f = g·q + r

Dados f y g, hay un único cociente q y un único resto r con **f(x) = g(x)·q(x) + r(x)** y **grado(r) < grado(g)**.

- **División larga**: se divide el término de mayor grado de f entre el de g, se multiplica, se resta y se repite.
- **Ruffini**: atajo cuando g = x − p. Se baja el primer coeficiente, se multiplica por p y se suma, columna a columna. El último número es el resto.

[[widget:ruffini|{"p":[3,11,-7,-19],"a":-2}]]

> **¿Por qué el último número de Ruffini es f(p)?** Ruffini calcula f(p) por el método de Horner: ((3p + 11)p − 7)p − 19. Por eso el resto es f(p) (teorema del resto).

## Ejemplo · (x³ − 7x + 6) : (x − 2)

Coeficientes **1, 0, −7, 6** (con el 0 del x²). Ruffini con 2: 1; 2 → 2; 4 → −3; −6 → 0. **Cociente x² + 2x − 3, resto 0**.

=== Q1 | Nuevo | Ruffini con resto 0
nivel: 1
pide: (x³ − 6x² + 11x − 6) : (x − 1) y factorizar
resultado: **Cociente x² − 5x + 6 · resto 0 · (x − 1)(x − 2)(x − 3)**
widget: ruffini {"p":[1,-6,11,-6],"a":1}
--- enunciado
Divide **x³ − 6x² + 11x − 6** entre **x − 1** con Ruffini y factoriza el polinomio.
--- pista Haz el dibujo
Haz el esquema de Ruffini con a = 1.

[[dibujo:ruffini|{"coef":[1,-6,11,-6],"a":1}|Resto 0: x − 1 es un factor.]]
--- pista El cociente
El cociente x² − 5x + 6 se factoriza con la suma y el producto (sección 0).
--- solucion
Ruffini: **1, −5, 6 | 0**: cociente **x² − 5x + 6** y resto **0**.

**x³ − 6x² + 11x − 6 = (x − 1)(x² − 5x + 6) = (x − 1)(x − 2)(x − 3)**

=== D34·3 | Diapositiva 34, ejercicio 3 | Entre x + 2
nivel: 1
pide: (3x³ + 11x² − 7x − 19) : (x + 2)
resultado: **Cociente 3x² + 5x − 17 · resto 15**
widget: ruffini {"p":[3,11,-7,-19],"a":-2}
--- enunciado
Divide **3x³ + 11x² − 7x − 19** entre **x + 2**.
--- pista Haz el dibujo
x + 2 = x − (−2): Ruffini con −2.

[[dibujo:ruffini|{"coef":[3,11,-7,-19],"a":-2}|El último número, 15, es el resto.]]
--- pista Comprueba
El resto tiene que ser f(−2).
--- solucion
Ruffini con −2: **3; −6 → 5; −10 → −17; 34 → 15**.

**Cociente 3x² + 5x − 17, resto 15**. Comprobación: f(−2) = −24 + 44 + 14 − 19 = 15 ✔.

=== D34·1 | Diapositiva 34, ejercicio 1 | Entre un polinomio de grado 2
nivel: 2
pide: (3x⁴ + 4x³ + 2x² + 3x − 1) : (x² + x − 2)
resultado: **Cociente 3x² + x + 7 · resto −2x + 13**
--- enunciado
Divide **3x⁴ + 4x³ + 2x² + 3x − 1** entre **x² + x − 2**.
--- pista Haz el dibujo
Escribe la división larga: cada paso elimina el término de mayor grado.

[[dibujo:geo|{"pts":{},"el":[["txt",[0,6],"3x⁴ + 4x³ + 2x² + 3x − 1",{"pos":"e","d":0}],["txt",[9.2,6],"x² + x − 2",{"pos":"e","d":0,"k":"n"}],["txt",[9.2,5],"3x² + x + 7",{"pos":"e","d":0,"k":"fr","bold":true}],["txt",[0,5],"−3x⁴ − 3x³ + 6x²",{"pos":"e","d":0,"k":"p"}],["txt",[1,4],"x³ + 8x² + 3x − 1",{"pos":"e","d":0}],["txt",[1,3],"−x³ − x² + 2x",{"pos":"e","d":0,"k":"p"}],["txt",[2,2],"7x² + 5x − 1",{"pos":"e","d":0}],["txt",[2,1],"−7x² − 7x + 14",{"pos":"e","d":0,"k":"p"}],["txt",[3.3,0],"−2x + 13",{"pos":"e","d":0,"k":"fr","bold":true}],["seg",[9,6.5],[9,4.5]],["seg",[9,5.5],[13,5.5]]],"caja":[-0.3,13.2,-0.5,6.6],"alto":300}|Tres pasos: 3x², x y 7. Queda −2x + 13, de grado menor que 2.]]
--- pista El primer paso
3x⁴ : x² = 3x². Multiplica 3x²(x² + x − 2) y réstalo.
--- solucion
- **3x⁴ : x² = 3x²**: restando 3x⁴ + 3x³ − 6x² queda **x³ + 8x² + 3x − 1**.
- **x³ : x² = x**: restando x³ + x² − 2x queda **7x² + 5x − 1**.
- **7x² : x² = 7**: restando 7x² + 7x − 14 queda **−2x + 13**.

**Cociente 3x² + x + 7, resto −2x + 13**. Comprobación con x = 0: (−2)(7) + 13 = −1 = f(0) ✔.

=== D34·2 | Diapositiva 34, ejercicio 2 | Con huecos
nivel: 2
pide: (3x⁵ + x⁴ + 6x³ + 5x² + 6) : (x² + 2)
resultado: **Cociente 3x³ + x² + 3 · resto 0**
--- enunciado
Divide **3x⁵ + x⁴ + 6x³ + 5x² + 6** entre **x² + 2**.
--- pista Haz el dibujo
Deja hueco para el término en x que falta: 3x⁵ + x⁴ + 6x³ + 5x² + 0x + 6.

[[dibujo:geo|{"pts":{},"el":[["txt",[0,6],"3x⁵ + x⁴ + 6x³ + 5x² + 0x + 6",{"pos":"e","d":0}],["txt",[10.2,6],"x² + 2",{"pos":"e","d":0,"k":"n"}],["txt",[10.2,5],"3x³ + x² + 3",{"pos":"e","d":0,"k":"fr","bold":true}],["txt",[0,5],"−3x⁵ − 6x³",{"pos":"e","d":0,"k":"p"}],["txt",[1,4],"x⁴ + 5x² + 0x + 6",{"pos":"e","d":0}],["txt",[1,3],"−x⁴ − 2x²",{"pos":"e","d":0,"k":"p"}],["txt",[2.6,2],"3x² + 6",{"pos":"e","d":0}],["txt",[2.6,1],"−3x² − 6",{"pos":"e","d":0,"k":"p"}],["txt",[3.8,0],"0",{"pos":"e","d":0,"k":"fr","bold":true}],["seg",[10,6.5],[10,4.5]],["seg",[10,5.5],[13.5,5.5]]],"caja":[-0.3,13.7,-0.5,6.6],"alto":300}|Resto 0: x² + 2 es un factor.]]
--- pista Primer paso
3x⁵ : x² = 3x³.
--- solucion
- **3x³(x² + 2) = 3x⁵ + 6x³**: queda **x⁴ + 5x² + 6**.
- **x²(x² + 2) = x⁴ + 2x²**: queda **3x² + 6**.
- **3(x² + 2) = 3x² + 6**: queda **0**.

**Cociente 3x³ + x² + 3, resto 0**: **3x⁵ + x⁴ + 6x³ + 5x² + 6 = (x² + 2)(3x³ + x² + 3)**.

> **¿Qué dice el resto 0?** Que x² + 2 divide al polinomio, así que sus raíces, ±√2 i, son raíces de f.
