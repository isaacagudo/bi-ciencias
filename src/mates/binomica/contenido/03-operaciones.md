---
slug: suma-producto
titulo: Suma y producto en binómica
nombre: Sumar, restar y multiplicar
corto: Suma y producto
eyebrow: Apartado 3 · diapositivas 21 y 26
desc: Se suman las partes reales y las imaginarias; se multiplica como dos binomios y se cambia i² por −1.
icono: opcomplejas
---
## Idea clave: como polinomios en i

- **Suma**: **(a + bi) + (c + di) = (a + c) + (b + d)i**. En el plano es la regla del **paralelogramo**, como los vectores.
- **Producto por un real**: **λ(a + bi) = λa + λbi**.
- **Producto**: se multiplica término a término y se usa **i² = −1**:

**(a + bi)(c + di) = ac + adi + bci + bdi² = (ac − bd) + (ad + bc)i**

[[widget:operacion|{"a":3,"b":1,"c":1,"d":2,"op":"suma"}]]

> **¿Por qué no hace falta memorizar la fórmula del producto?** Porque sale sola al desarrollar como (x + 2)(x + 3), cambiando i² por −1. Lo importante es no olvidar ese cambio.

## Ejemplo · (2 + 5i)(3 − 4i)

**6 − 8i + 15i − 20i² = 6 + 7i + 20 = 26 + 7i**

=== B3 | Nuevo | Sumar y multiplicar
nivel: 1
pide: (1 + 2i) + (3 − i), (1 + 2i) − (3 − i) y (1 + 2i)(3 − i)
resultado: **4 + i · −2 + 3i · 5 + 5i**
widget: operacion {"a":1,"b":2,"c":3,"d":-1,"op":"suma"}
--- enunciado
Con **z₁ = 1 + 2i** y **z₂ = 3 − i**, calcula z₁ + z₂, z₁ − z₂ y z₁·z₂.
--- pista Haz el dibujo
Dibuja z₁, z₂ y el paralelogramo: la diagonal es la suma.

[[dibujo:argand|{"lim":[-3,5,-2,4],"z":[{"p":[1,2],"t":"z₁"},{"p":[3,-1],"t":"z₂","k":"n"},{"p":[4,1],"t":"z₁ + z₂","k":"fr"}],"paral":[0,1]}|La suma es la diagonal del paralelogramo.]]
--- pista Producto
Desarrolla (1 + 2i)(3 − i) como dos binomios y cambia i² por −1.
--- solucion
**z₁ + z₂ = (1 + 3) + (2 − 1)i = 4 + i**

**z₁ − z₂ = (1 − 3) + (2 + 1)i = −2 + 3i**

**z₁·z₂ = 3 − i + 6i − 2i² = 3 + 5i + 2 = 5 + 5i**

=== H3 | Hoja, ejercicio 3 | Combinaciones de tres complejos
nivel: 1
pide: z₁ + z₂, z₁ − z₂, 2z₁ − 3z₂ y z₃ − 3z₁ + 4z₂
resultado: **1 + 7i · 3 − i · 7 − 6i · −8 + 2i**
--- enunciado
Dados **z₁ = 2 + 3i**, **z₂ = −1 + 4i** y **z₃ = 2 − 5i**, halla:

a) z₁ + z₂   b) z₁ − z₂   c) 2z₁ − 3z₂   d) z₃ − 3z₁ + 4z₂
--- pista Haz el dibujo
Dibuja z₁ y z₂ y su suma con el paralelogramo; la resta z₁ − z₂ es la otra diagonal.

[[dibujo:argand|{"lim":[-2,4,-2,8],"z":[{"p":[2,3],"t":"z₁"},{"p":[-1,4],"t":"z₂","k":"n"},{"p":[1,7],"t":"z₁ + z₂","k":"fr"}],"paral":[0,1]}|La diagonal larga es la suma.]]
--- pista Por partes
Opera por separado las partes reales y las imaginarias.
--- solucion
a) **z₁ + z₂ = (2 − 1) + (3 + 4)i = 1 + 7i**

b) **z₁ − z₂ = (2 + 1) + (3 − 4)i = 3 − i**

c) **2z₁ − 3z₂ = (4 + 6i) − (−3 + 12i) = 7 − 6i**

d) **z₃ − 3z₁ + 4z₂ = (2 − 5i) − (6 + 9i) + (−4 + 16i) = −8 + 2i**

=== B4 | Nuevo | Potencias de 1 + i
nivel: 1
pide: (1 + i)², (1 + i)⁴ y (1 + i)⁸
resultado: **2i · −4 · 16**
--- enunciado
Calcula **(1 + i)²**, **(1 + i)⁴** y **(1 + i)⁸** sin desarrollar más de un cuadrado cada vez.
--- pista Haz el dibujo
Dibuja 1 + i, 2i, −4 y 16: cada vez el módulo se eleva al cuadrado y el ángulo se duplica (45°, 90°, 180°, 360°).

[[dibujo:argand|{"lim":[-5,3,-2,3],"z":[{"p":[1,1],"t":"1 + i"},{"p":[0,2],"t":"(1 + i)² = 2i","k":"n","pos":"o"},{"p":[-4,0],"t":"(1 + i)⁴ = −4","k":"fr","pos":"n"}]}|El ángulo pasa de 45° a 90° y a 180°.]]
--- pista Eleva al cuadrado lo anterior
(1 + i)⁴ = [(1 + i)²]² y (1 + i)⁸ = [(1 + i)⁴]².
--- solucion
**(1 + i)² = 1 + 2i + i² = 2i**

**(1 + i)⁴ = (2i)² = 4i² = −4**

**(1 + i)⁸ = (−4)² = 16**

> **¿Por qué así?** Porque elevar al cuadrado lo ya calculado es mucho más corto que desarrollar un binomio a la octava. En la sección 3 se verá con la forma polar.

=== H5 | Hoja, ejercicio 5 | Productos
nivel: 2
pide: Cinco productos y cuadrados
resultado: **−14 + 23i · 5 + 2i · 29 · −16 + 30i · 25i**
--- enunciado
Calcula:

a) (2 + 5i)(3 + 4i)   b) (2 − 5i)·i   c) (2 + 5i)(2 − 5i)   d) (3 + 5i)²   e) (4 + 3i)(4 + 2i) − (2 + i)(3 − 4i)
--- pista Haz el dibujo
En c) los dos factores son conjugados: dibújalos. El producto queda en el eje real.

[[dibujo:argand|{"lim":[-1,30,-6,6],"ticks":5,"z":[{"p":[2,5],"t":"2 + 5i"},{"p":[2,-5],"t":"2 − 5i","k":"n"},{"p":[29,0],"t":"29","k":"fr","pos":"n"}]}|Conjugados: el producto es real, |z|² = 29.]]
--- pista i² = −1
En cada producto aparece un término con i²: cámbialo por −1 al final.
--- solucion
a) **6 + 8i + 15i + 20i² = −14 + 23i**

b) **2i − 5i² = 5 + 2i**

c) **4 − 25i² = 4 + 25 = 29**

d) **9 + 30i + 25i² = −16 + 30i**

e) **(16 + 8i + 12i − 6) − (6 − 8i + 3i + 4) = (10 + 20i) − (10 − 5i) = 25i**

=== H6 | Hoja, ejercicio 6 | El producto de dos conjugados
nivel: 2
pide: Cómo es siempre z·z̄
resultado: **Real y no negativo: z·z̄ = a² + b² = \|z\|²**
--- enunciado
¿Cómo es siempre el producto de dos complejos conjugados? Razona la respuesta.
--- pista Haz el dibujo
Dibuja z y z̄: uno sube lo mismo que baja el otro. Prueba con 3 + 4i y 3 − 4i.

[[dibujo:argand|{"lim":5,"z":[{"p":[3,4],"t":"z = 3 + 4i"},{"p":[3,-4],"t":"z̄ = 3 − 4i","k":"fr"}],"seg":[[0,1,{"k":"eje","dash":true}]]}|(3 + 4i)(3 − 4i) = 9 + 16 = 25 = |z|².]]
--- pista Hazlo en general
(a + bi)(a − bi) es una suma por diferencia.
--- solucion
**(a + bi)(a − bi) = a² − (bi)² = a² − b²i² = a² + b² = |z|²**

Es siempre un **número real no negativo** (positivo si z ≠ 0).

> **¿Para qué sirve?** Para dividir: multiplicando arriba y abajo por el conjugado del denominador, el denominador pasa a ser real.

=== D26·5 | Diapositiva 26, ejercicio 5 | Un producto
nivel: 1
pide: (2 + i)(1 + 3i)
resultado: **−1 + 7i**
widget: operacion {"a":2,"b":1,"c":1,"d":3,"op":"producto"}
--- enunciado
Calcula **(2 + i)(1 + 3i)**.
--- pista Haz el dibujo
Dibuja los dos factores y el resultado: el producto gira lo que marca cada factor.

[[dibujo:argand|{"lim":[-2,3,-1,8],"z":[{"p":[2,1],"t":"2 + i"},{"p":[1,3],"t":"1 + 3i","k":"n"},{"p":[-1,7],"t":"−1 + 7i","k":"fr","pos":"o"}]}|El producto está más lejos y más girado.]]
--- pista Desarrolla
Cuatro productos y luego i² = −1.
--- solucion
**(2 + i)(1 + 3i) = 2 + 6i + i + 3i² = 2 + 7i − 3 = −1 + 7i**

=== D26·6 | Diapositiva 26, ejercicio 6 | Operaciones combinadas
nivel: 2
pide: (1 − 3i)² + 2(4 + i)(−2 + 3i)
resultado: **−30 + 14i**
--- enunciado
Calcula **(1 − 3i)² + 2(4 + i)(−2 + 3i)**.
--- pista Haz el dibujo
Dibuja los dos sumandos y súmalos con el paralelogramo.

[[dibujo:argand|{"lim":[-32,4,-8,22],"ticks":5,"z":[{"p":[-8,-6],"t":"(1 − 3i)²"},{"p":[-22,20],"t":"2(4 + i)(−2 + 3i)","k":"n","pos":"e"},{"p":[-30,14],"t":"suma","k":"fr","pos":"o"}],"paral":[0,1]}|−8 − 6i más −22 + 20i.]]
--- pista Por partes
Primero el cuadrado, luego el producto, luego multiplica por 2 y suma.
--- solucion
**(1 − 3i)² = 1 − 6i + 9i² = −8 − 6i**

**(4 + i)(−2 + 3i) = −8 + 12i − 2i + 3i² = −11 + 10i**, y por 2: **−22 + 20i**

Suma: **−8 − 6i − 22 + 20i = −30 + 14i**
