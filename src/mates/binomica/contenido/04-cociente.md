---
slug: cociente
titulo: Cociente en binómica
nombre: Dividir con el conjugado
corto: Cociente
eyebrow: Apartado 4 · diapositivas 21 y 26
desc: Se multiplican numerador y denominador por el conjugado del denominador, que así pasa a ser un número real.
icono: opcomplejas
---
## Idea clave: el conjugado del denominador

Como **z·z̄ = |z|²** es real, para dividir se multiplica arriba y abajo por el **conjugado del denominador**:

**z₁/z₂ = z₁·z̄₂/(z₂·z̄₂) = z₁·z̄₂/|z₂|²**

y el resultado se separa en parte real e imaginaria.

[[widget:operacion|{"a":3,"b":5,"c":1,"d":-1,"op":"cociente"}]]

> **¿Por qué no se divide parte a parte?** Porque (a + bi)/(c + di) no es a/c + (b/d)i: el producto mezcla las partes, y el cociente también. Es lo mismo que racionalizar 1/(1 + √2) multiplicando por 1 − √2.

## Ejemplo · (3 + 5i)/(1 − i)

**(3 + 5i)(1 + i)/((1 − i)(1 + i)) = (3 + 3i + 5i + 5i²)/2 = (−2 + 8i)/2 = −1 + 4i**

=== B5 | Nuevo | Inverso y un cociente
nivel: 1
pide: 1/(3 + 4i) y (2 + i)/(1 − i)
resultado: **1/(3 + 4i) = 3/25 − (4/25)i · (2 + i)/(1 − i) = 1/2 + (3/2)i**
widget: operacion {"a":2,"b":1,"c":1,"d":-1,"op":"cociente"}
--- enunciado
Calcula el inverso **1/(3 + 4i)** y el cociente **(2 + i)/(1 − i)**.
--- pista Haz el dibujo
Dibuja 3 + 4i y su inverso: el inverso apunta hacia z̄ y es mucho más corto (módulo 1/5).

[[dibujo:argand|{"lim":[-1,5,-1.5,5],"z":[{"p":[3,4],"t":"3 + 4i"},{"p":[0.12,-0.16],"t":"1/(3 + 4i)","k":"fr","pos":"e"}]}|El inverso tiene módulo 1/5 y el ángulo cambiado de signo.]]
--- pista El conjugado
Para 3 + 4i es 3 − 4i, y (3 + 4i)(3 − 4i) = 25. Para 1 − i es 1 + i.
--- solucion
**1/(3 + 4i) = (3 − 4i)/25 = 3/25 − (4/25)i**

**(2 + i)/(1 − i) = (2 + i)(1 + i)/2 = (2 + 2i + i − 1)/2 = 1/2 + (3/2)i**

> **¿Cómo lo compruebo?** Multiplica el resultado por el denominador: (1/2 + 3i/2)(1 − i) = 1/2 − i/2 + 3i/2 + 3/2 = 2 + i ✔.

=== H10 | Hoja, ejercicio 10 | Cuatro cocientes
nivel: 2
pide: (1 + 3i)/(1 + i), (3 + 5i)/(1 − i), (20 + 30i)/(3 + i) e i/(3 − 2i)
resultado: **2 + i · −1 + 4i · 9 + 7i · −2/13 + (3/13)i**
--- enunciado
Calcula:

a) (1 + 3i)/(1 + i)   b) (3 + 5i)/(1 − i)   c) (20 + 30i)/(3 + i)   d) i/(3 − 2i)
--- pista Haz el dibujo
Dibuja en a) el numerador, el denominador y el cociente: el cociente está «a la distancia y al ángulo que faltan».

[[dibujo:argand|{"lim":[-1,4,-1,4],"z":[{"p":[1,3],"t":"1 + 3i"},{"p":[1,1],"t":"1 + i","k":"n"},{"p":[2,1],"t":"2 + i","k":"fr"}]}|(2 + i)(1 + i) = 1 + 3i.]]
--- pista Denominadores
(1 + i)(1 − i) = 2, (3 + i)(3 − i) = 10, (3 − 2i)(3 + 2i) = 13.
--- solucion
a) **(1 + 3i)(1 − i)/2 = (1 − i + 3i + 3)/2 = (4 + 2i)/2 = 2 + i**

b) **(3 + 5i)(1 + i)/2 = (−2 + 8i)/2 = −1 + 4i**

c) **(20 + 30i)(3 − i)/10 = (60 − 20i + 90i + 30)/10 = (90 + 70i)/10 = 9 + 7i**

d) **i(3 + 2i)/13 = (3i − 2)/13 = −2/13 + (3/13)i**

=== D26·7 | Diapositiva 26, ejercicio 7 | Despejar z
nivel: 2
pide: z tal que z(2 − i) = z + 3 + 2i
resultado: **z = 1/2 + (5/2)i**
--- enunciado
Encuentra z tal que **z(2 − i) = z + 3 + 2i**.
--- pista Haz el dibujo
Dibuja la solución y comprueba en el plano que z(1 − i) cae en 3 + 2i.

[[dibujo:argand|{"lim":[-1,4,-1,4],"z":[{"p":[0.5,2.5],"t":"z"},{"p":[3,2],"t":"z(1 − i) = 3 + 2i","k":"fr"}]}|Multiplicar por 1 − i gira −45° y estira por √2.]]
--- pista Agrupa las z
Pasa la z de la derecha a la izquierda y saca factor común: z(2 − i − 1) = 3 + 2i.
--- solucion
**z(2 − i) − z = 3 + 2i ⟹ z(1 − i) = 3 + 2i ⟹ z = (3 + 2i)/(1 − i)**

**z = (3 + 2i)(1 + i)/2 = (3 + 3i + 2i − 2)/2 = 1/2 + (5/2)i**

> **¿Por qué no despejar a + bi desde el principio?** También vale (se igualan partes reales e imaginarias), pero tratar z como una incógnita y dividir es más corto.
