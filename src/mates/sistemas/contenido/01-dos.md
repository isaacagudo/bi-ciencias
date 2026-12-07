---
slug: dos-incognitas
titulo: Sistemas 2 × 2 y su clasificación
nombre: Dos rectas: cortan, paralelas o iguales
corto: Sistemas 2 × 2
eyebrow: Apartado 1 · diapositivas 35 a 38
desc: El sistema es compatible determinado si ab′ − a′b ≠ 0; si es 0, paralelas (SI) o la misma recta (SCI). Con parámetros, se busca el valor que anula ese número.
icono: sistemas
---
## Idea clave: el número ab′ − a′b

Para **ax + by = c**, **a′x + b′y = c′**:

- Si **ab′ − a′b ≠ 0**, las rectas tienen distinta pendiente: **SCD**, con **x = (cb′ − c′b)/(ab′ − a′b)** e **y = (ac′ − a′c)/(ab′ − a′b)**.
- Si **ab′ − a′b = 0**, los coeficientes de x e y son proporcionales: rectas **paralelas (SI)** o **la misma (SCI)**, según lo sea también c.

[[widget:sistema2|{"a1":6,"b1":2,"c1":8,"a2":3,"b2":1,"c2":4}]]

> **¿De dónde sale ab′ − a′b?** Al eliminar y por reducción (multiplicando por b′ y por b y restando) queda (ab′ − a′b)x = cb′ − c′b. Si el número que multiplica a x es 0, no se puede despejar.

## Ejemplo · Un sistema homogéneo (diapositiva 35)

**3x − 4y = 0**, **2x − 16y = 0**: ab′ − a′b = −48 + 8 = −40 ≠ 0, así que es SCD y la única solución es **x = y = 0**.

=== S1 | Nuevo | Los tres casos
nivel: 1
pide: Clasificar tres sistemas sencillos
resultado: **a) SCD (2, 1) · b) SCI · c) SI**
widget: sistema2 {"a1":1,"b1":1,"c1":3,"a2":1,"b2":-1,"c2":1}
--- enunciado
Clasifica y resuelve:

a) x + y = 3, x − y = 1   b) x + y = 3, 2x + 2y = 6   c) x + y = 3, x + y = 5
--- pista Haz el dibujo
Dibuja las parejas de rectas.

[[dibujo:geo|{"ejes":{"x":[-1,6],"y":[-1,6],"rejilla":true},"pts":{"P":[2,1]},"el":[["recta",-1,3,{"k":"p"}],["recta",1,-1,{"k":"n"}],["recta",-1,5,{"k":"fr","dash":true}],["pt","P","e","(2, 1)"],["txt",[0.6,4.6],"x + y = 5",{"k":"fr","pos":"e"}]],"alto":250}|a) se cortan en (2, 1); c) x + y = 5 (rojo) es paralela a x + y = 3. En b) las dos rectas son la misma.]]
--- pista Mira las proporciones
En b) la segunda es el doble de la primera; en c) los coeficientes son iguales y los términos independientes no.
--- solucion
a) Sumando: **2x = 4 ⟹ x = 2, y = 1**. **SCD**.

b) La segunda es el doble de la primera: es la misma recta. **SCI**: y = 3 − x, con x cualquiera.

c) **x + y = 3 y x + y = 5** a la vez es imposible (restando, 0 = 2). **SI**: rectas paralelas.

=== D38·2 | Diapositiva 38, ejercicio 2 | ¿Por Gauss?
nivel: 1
pide: Resolver 3x − 4y = 1, 12x − 16y = 8
resultado: **Incompatible**
widget: sistema2 {"a1":3,"b1":-4,"c1":1,"a2":12,"b2":-16,"c2":8}
--- enunciado
Resuelve por Gauss: **3x − 4y = 1**, **12x − 16y = 8**.
--- pista Haz el dibujo
Escribe la matriz ampliada y haz F₂ − 4F₁.

[[dibujo:matriz|{"m":[[3,-4,1],[0,0,4]],"ops":["","F₂ − 4F₁"],"marcar":[[1,2]]}|La segunda fila dice 0 = 4.]]
--- pista Proporciones
12/3 = −16/(−4) = 4, pero 8/1 = 8.
--- solucion
**F₂ − 4F₁: 0x + 0y = 8 − 4 = 4**, imposible. El sistema es **incompatible**: las rectas son paralelas (misma pendiente 3/4).

=== D37·1 | Diapositiva 37, ejercicio 1 | Sin solución
nivel: 2
pide: m para que 4x − y = 1, 3x + my = 2 no tenga solución
resultado: **m = −3/4**
widget: sistema2 {"a1":4,"b1":-1,"c1":1,"a2":3,"b2":-0.75,"c2":2}
--- enunciado
Dado el sistema **4x − y = 1**, **3x + my = 2**, calcula m para que no tenga solución.
--- pista Haz el dibujo
La primera recta tiene pendiente 4. Para que la segunda sea paralela, también.

[[dibujo:geo|{"ejes":{"x":[-1,2],"y":[-3,4],"rejilla":true},"pts":{},"el":[["recta",4,-1,{"k":"p"}],["recta",4,-2.667,{"k":"n"}],["txt",[1.3,3.6],"y = 4x − 1",{"k":"p","pos":"e"}],["txt",[1.4,2],"y = 4x − 8/3",{"k":"n","pos":"e"}]],"alto":250}|Con m = −3/4, dos rectas paralelas.]]
--- pista Anula ab′ − a′b
4m − 3(−1) = 0.
--- solucion
**ab′ − a′b = 4m + 3 = 0 ⟹ m = −3/4**.

Comprobación: con m = −3/4 la segunda es 3x − (3/4)y = 2, es decir, 4x − y = 8/3, paralela a 4x − y = 1 pero distinta (1 ≠ 8/3): **SI**.

=== D37·3 | Diapositiva 37, ejercicio 3 | Infinitas soluciones
nivel: 2
pide: p para que 6x + py = 8, 3x + y = 4 tenga infinitas soluciones
resultado: **p = 2**
widget: sistema2 {"a1":6,"b1":2,"c1":8,"a2":3,"b2":1,"c2":4}
--- enunciado
Dado el sistema **6x + py = 8**, **3x + y = 4**, calcula p para que tenga infinitas soluciones.
--- pista Haz el dibujo
Para infinitas soluciones las dos rectas tienen que coincidir: la primera tiene que ser el doble de la segunda.

[[dibujo:geo|{"ejes":{"x":[-1,3],"y":[-3,5],"rejilla":true},"pts":{},"el":[["recta",-3,4,{"k":"p"}],["recta",-3,4,{"k":"fr","dash":true}]],"alto":240}|Con p = 2, la misma recta y = 4 − 3x.]]
--- pista Proporcionalidad
6/3 = p/1 = 8/4.
--- solucion
**6/3 = 8/4 = 2**, así que hace falta **p/1 = 2 ⟹ p = 2**. Entonces 6x + 2y = 8 es 2·(3x + y = 4): la misma recta, **SCI**, con y = 4 − 3x.

=== S2 | Nuevo | Un homogéneo con parámetro
nivel: 2
pide: k para que x + ky = 0, 2x + 6y = 0 tenga soluciones distintas de (0, 0)
resultado: **k = 3** (entonces x = −3y)
--- enunciado
El sistema homogéneo **x + ky = 0**, **2x + 6y = 0** siempre tiene la solución (0, 0). ¿Para qué k tiene más soluciones? ¿Cuáles?
--- pista Haz el dibujo
Las dos rectas pasan por el origen: o se cortan solo ahí o son la misma.

[[dibujo:geo|{"ejes":{"x":[-4,4],"y":[-2,2],"rejilla":true},"pts":{"O":[0,0]},"el":[["recta",-0.333,0,{"k":"p"}],["recta",-0.333,0,{"k":"fr","dash":true}],["pt","O","n","(0, 0)"]],"alto":200}|Con k = 3 las dos son y = −x/3.]]
--- pista Anula ab′ − a′b
1·6 − 2k = 0.
--- solucion
**ab′ − a′b = 6 − 2k = 0 ⟹ k = 3**. Con k = 3 la primera es x + 3y = 0 y la segunda, el doble: **SCI**, con **x = −3y** (por ejemplo, (−3, 1), (6, −2)…). Para k ≠ 3, solo (0, 0).

=== D37·2 | Diapositiva 37, ejercicio 2 | Solución única con parámetro
nivel: 3
pide: p para que px + 3y = 2, 2x + (p − 1)y = 1 tenga una sola solución, y calcularla
resultado: **p ≠ 3 y p ≠ −2 · x = (2p − 5)/(p² − p − 6), y = (p − 4)/(p² − p − 6)**
--- enunciado
Dado el sistema **px + 3y = 2**, **2x + (p − 1)y = 1**, calcula p para que tenga una sola solución y calcúlala.
--- pista Haz el dibujo
Dibuja las rectas para p = 3: son paralelas. Busca qué otro valor de p da lo mismo.

[[dibujo:geo|{"ejes":{"x":[-2,2],"y":[-2,2],"rejilla":true},"pts":{},"el":[["recta",-1,0.667,{"k":"p"}],["recta",-1,0.5,{"k":"n"}],["txt",[-1.9,-1.6],"p = 3: paralelas",{"k":"fr","pos":"e"}]],"alto":220}|Con p = 3: 3x + 3y = 2 y 2x + 2y = 1.]]
--- pista El número clave
ab′ − a′b = p(p − 1) − 6 = p² − p − 6 = (p − 3)(p + 2).
--- solucion
**ab′ − a′b = p(p − 1) − 2·3 = p² − p − 6 = (p − 3)(p + 2)**. Hay solución única si **p ≠ 3 y p ≠ −2**, y entonces:

**x = (2(p − 1) − 3)/(p² − p − 6) = (2p − 5)/(p² − p − 6)**

**y = (p·1 − 2·2)/(p² − p − 6) = (p − 4)/(p² − p − 6)**

(Con p = 3: 3x + 3y = 2 y 2x + 2y = 1, paralelas, SI. Con p = −2: −2x + 3y = 2 y 2x − 3y = 1, también paralelas, SI.)

> **Comprobación con p = 0:** el sistema es 3y = 2, 2x − y = 1: y = 2/3, x = 5/6. La fórmula da x = −5/(−6) = 5/6 e y = −4/(−6) = 2/3 ✔.

=== L3·3 | Libro, capítulo 3, ejercicio 3 | Los tres casos según a
nivel: 3
calculadora: no
pide: Estudiar ax + y = 2, x + ay = −2 según a
resultado: **a ≠ ±1: x = 2/(a − 1), y = −2/(a − 1) · a = 1: sin solución · a = −1: infinitas, y = x + 2**
--- enunciado
Se da el sistema **ax + y = 2**, **x + ay = −2**, con a ∈ ℝ.

a) Halla los valores de a para los que tiene solución única y da la solución en función de a.

b) ¿Para qué valor de a no tiene solución? ¿Y para cuál tiene infinitas? En ese caso, escribe la ecuación de la recta.
--- pista Haz el dibujo
Dibuja los casos a = 1 y a = −1.

[[dibujo:geo|{"ejes":{"x":[-4,4],"y":[-4,4],"rejilla":true},"pts":{},"el":[["recta",-1,2,{"k":"p"}],["recta",-1,-2,{"k":"n"}],["recta",1,2,{"k":"fr"}],["txt",[1.6,0.8],"a = 1",{"k":"p","pos":"e"}],["txt",[-3,3],"a = −1: y = x + 2",{"k":"fr","pos":"e"}]],"alto":260}|a = 1: x + y = 2 y x + y = −2, paralelas. a = −1: las dos ecuaciones dan y = x + 2.]]
--- pista El número clave
ab′ − a′b = a² − 1.
--- solucion
a) **ab′ − a′b = a·a − 1·1 = a² − 1 ≠ 0 ⟺ a ≠ ±1**. Entonces

**x = (2a − (−2)·1)/(a² − 1) = 2(a + 1)/((a − 1)(a + 1)) = 2/(a − 1)** e **y = (a(−2) − 2)/(a² − 1) = −2/(a − 1)**.

b) **a = 1**: x + y = 2 y x + y = −2: **sin solución**.

**a = −1**: −x + y = 2 y x − y = −2 son la misma ecuación: **infinitas soluciones**, sobre la recta **y = x + 2**.
