---
slug: segundo-grado
titulo: Ecuaciones de segundo grado
nombre: Resolver ax² + bx + c = 0
corto: Segundo grado
eyebrow: Apartado 1 · diapositivas 6, 7 y 26
desc: Tres caminos: la fórmula, factorizar (también con Ruffini) y completar cuadrados, que es de donde sale la fórmula.
icono: parabola
---
## Idea clave: tres caminos para la misma ecuación

Para **ax² + bx + c = 0** con a ≠ 0:

- **Fórmula**: **x = (−b ± √(b² − 4ac))/(2a)**. Funciona siempre.
- **Factorizar**: si se ve **a(x − x₁)(x − x₂) = 0**, cada paréntesis da una raíz. Si no se ve, Ruffini prueba los divisores de c.
- **Completar cuadrados**: se escribe la ecuación como **(x + p)² = q** y se saca la raíz. Es lo que hay detrás de la fórmula.

[[widget:parabola|{"a":1,"b":-5,"c":6}]]

> **¿Por qué hay dos soluciones?** Porque el número que se eleva al cuadrado puede ser positivo o negativo: (x + p)² = 9 da x + p = 3 o x + p = −3. Por eso aparece el ±.

## Ejemplo · Completar cuadrados en x² + 6x − 7 = 0

Se pasa el término independiente: **x² + 6x = 7**. La mitad de 6 es 3: se suma **3² = 9** a los dos lados.

**x² + 6x + 9 = 16 ⟹ (x + 3)² = 16 ⟹ x + 3 = ±4**: **x = 1** o **x = −7**.

> **¿Por qué la mitad del coeficiente de x?** Porque (x + p)² = x² + 2px + p²: el término en x es 2p, así que p es la mitad, y lo que falta para el cuadrado es p².

[[figura:geo|{"pts":{},"el":[["pol",[[0,0],[3,0],[3,3],[0,3]],{"fill":"p"}],["pol",[[3,0],[4.2,0],[4.2,3],[3,3]],{"fill":"n"}],["pol",[[0,3],[3,3],[3,4.2],[0,4.2]],{"fill":"n"}],["pol",[[3,3],[4.2,3],[4.2,4.2],[3,4.2]],{"fill":"fr"}],["pol",[[0,0],[4.2,0],[4.2,4.2],[0,4.2]],{}],["txt",[1.5,1.5],"x²",{"k":"p","size":18}],["txt",[3.6,1.5],"3x",{"k":"n"}],["txt",[1.5,3.6],"3x",{"k":"n"}],["txt",[3.6,3.6],"9",{"k":"fr"}],["txt",[1.5,-0.3],"x",{}],["txt",[3.6,-0.3],"3",{}]],"alto":240}|x² + 6x son un cuadrado y dos rectángulos de 3x; para completar el cuadrado de lado x + 3 falta la esquina de 9.]]

=== R1 | Nuevo | Tres caminos para x² − 5x + 6 = 0
nivel: 1
pide: Resolver x² − 5x + 6 = 0 con la fórmula y factorizando
resultado: **x = 2** y **x = 3**
widget: parabola {"a":1,"b":-5,"c":6}
--- enunciado
Resuelve **x² − 5x + 6 = 0**:

a) con la fórmula cuadrática;

b) factorizando (busca dos números que sumen 5 y multipliquen 6).
--- pista Haz el dibujo
Dibuja la parábola y = x² − 5x + 6: las soluciones son los puntos donde corta al eje X.

[[dibujo:geo|{"ejes":{"x":[-1,6],"y":[-1,6]},"pts":{"A":[2,0],"B":[3,0]},"el":[["curva","x*x-5*x+6",-1,6,{"k":"p"}],["pt","A","no","2"],["pt","B","ne","3"]],"alto":260}|Corta al eje X en x = 2 y x = 3.]]
--- pista Los coeficientes
a = 1, b = −5, c = 6. Ojo: −b = 5.
--- solucion
a) **Δ = (−5)² − 4·1·6 = 25 − 24 = 1**, así que **x = (5 ± 1)/2**: **x = 3** o **x = 2**.

b) 2 + 3 = 5 y 2·3 = 6: **x² − 5x + 6 = (x − 2)(x − 3) = 0**, y cada paréntesis da una raíz.

> **¿Por qué funciona el truco de la suma y el producto?** (x − x₁)(x − x₂) = x² − (x₁ + x₂)x + x₁x₂. Comparando con x² − 5x + 6, las raíces suman 5 y multiplican 6.

=== D6·5 | Diapositiva 6, ejercicio 5 | Un cuadrado perfecto
nivel: 1
pide: k para que x² + 8x + k sea un cuadrado perfecto
resultado: **k = 16**: x² + 8x + 16 = (x + 4)²
--- enunciado
Sea **x² + 8x + k**. Calcula k para que sea un cuadrado perfecto.
--- pista Haz el dibujo
Dibuja un cuadrado de lado x y pega dos rectángulos de x por 4 (suman 8x). ¿Qué esquina falta para tener un cuadrado de lado x + 4?

[[dibujo:geo|{"pts":{},"el":[["pol",[[0,0],[3,0],[3,3],[0,3]],{"fill":"p"}],["pol",[[3,0],[4.4,0],[4.4,3],[3,3]],{"fill":"n"}],["pol",[[0,3],[3,3],[3,4.4],[0,4.4]],{"fill":"n"}],["pol",[[3,3],[4.4,3],[4.4,4.4],[3,4.4]],{"fill":"fr"}],["pol",[[0,0],[4.4,0],[4.4,4.4],[0,4.4]],{}],["txt",[1.5,1.5],"x²",{"k":"p","size":18}],["txt",[3.7,1.5],"4x",{"k":"n"}],["txt",[1.5,3.7],"4x",{"k":"n"}],["txt",[3.7,3.7],"k = 16",{"k":"fr"}]],"alto":220}|La esquina que falta es un cuadrado de 4 por 4.]]
--- pista Compara con (x + p)²
(x + p)² = x² + 2px + p². ¿Cuánto vale p si 2p = 8?
--- solucion
**(x + p)² = x² + 2px + p²**. Comparando, 2p = 8 ⟹ p = 4, y **k = p² = 16**:

**x² + 8x + 16 = (x + 4)²**

> **¿Por qué la mitad al cuadrado?** El término en x de (x + p)² es 2px, así que p es la mitad del coeficiente de x y el término independiente es p².

=== D6·1 | Diapositiva 6, ejercicio 1 | Una incompleta
nivel: 1
pide: Resolver 11x² + 11 = 1102
resultado: **x = ±3√11 ≈ ±9,95**
--- enunciado
Resuelve **11x² + 11 = 1102**.
--- pista Haz el dibujo
No hay término en x: la parábola es simétrica respecto al eje Y y las dos soluciones son opuestas.

[[dibujo:geo|{"ejes":{"x":[-12,12],"y":[-110,60],"ky":7},"pts":{"A":[-9.95,0],"B":[9.95,0]},"el":[["curva","x*x-99",-12,12,{"k":"p"}],["pt","A","no","−3√11"],["pt","B","ne","3√11"]],"alto":260}|y = x² − 99 corta al eje X en dos puntos opuestos.]]
--- pista Despeja x²
Divide entre 11 antes de nada.
--- solucion
Dividiendo entre 11: **x² + 1 = 100 ⟹ x² = 99**.

**x = ±√99 = ±√(9·11) = ±3√11 ≈ ±9,95**

> **¿Por qué no hace falta la fórmula?** Sin término en x basta despejar x². Y no olvides el ±: (−3√11)² también es 99.

=== D6·4 | Diapositiva 6, ejercicio 4 | Factorizar con Ruffini
nivel: 1
pide: Resolver x² + 8x + 15 = 0 factorizando (Ruffini)
resultado: **x = −3** y **x = −5**
widget: ruffini {"p":[1,8,15],"a":-3}
--- enunciado
Resuelve factorizando (Ruffini): **x² + 8x + 15 = 0**.
--- pista Haz el dibujo
Prueba con Ruffini los divisores de 15 (±1, ±3, ±5, ±15). Como todos los coeficientes son positivos, las raíces tienen que ser negativas.

[[dibujo:ruffini|{"coef":[1,8,15],"a":-3}|Con a = −3 el resto es 0: x + 3 es un factor y queda x + 5.]]
--- pista El cociente
Si x = −3 es raíz, el cociente es de primer grado: su raíz es la otra solución.
--- solucion
Ruffini con −3: se baja el 1; 1·(−3) = −3, 8 − 3 = 5; 5·(−3) = −15, 15 − 15 = **0**. Resto 0, así que

**x² + 8x + 15 = (x + 3)(x + 5) = 0 ⟹ x = −3 o x = −5**

> **¿Por qué solo los divisores de 15?** Si x = r es raíz entera, r divide al término independiente: r·(r + 8) = −15. Comprobación: −3 + (−5) = −8 = −b y (−3)(−5) = 15 = c.

=== D6·6 | Diapositiva 6, ejercicio 6 | Completar cuadrados
nivel: 2
pide: Resolver x² + 5x − 24 = 0 completando cuadrados
resultado: **x = 3** y **x = −8**
--- enunciado
Completa cuadrados y resuelve **x² + 5x − 24 = 0**.
--- pista Haz el dibujo
Dibuja la parábola: el eje de simetría pasa por el vértice, en x = −5/2. Las dos raíces están a la misma distancia del eje.

[[dibujo:geo|{"ejes":{"x":[-10,5],"y":[-32,12],"ky":3},"pts":{"A":[-8,0],"B":[3,0],"V":[-2.5,-30.25]},"el":[["curva","x*x+5*x-24",-10,5,{"k":"p"}],["recta","v",-2.5,{"k":"eje","dash":true}],["pt","A","no","−8"],["pt","B","ne","3"],["pt","V","e","vértice"]],"alto":280}|Las raíces están a 11/2 del eje x = −5/2.]]
--- pista Suma (5/2)²
Pasa el −24 al otro lado y suma el cuadrado de la mitad de 5 a los dos miembros.
--- solucion
**x² + 5x = 24**. La mitad de 5 es 5/2: se suma **(5/2)² = 25/4**.

**(x + 5/2)² = 24 + 25/4 = 121/4 ⟹ x + 5/2 = ±11/2**

**x = −5/2 + 11/2 = 3** o **x = −5/2 − 11/2 = −8**

> **¿Por qué se suma a los dos lados?** Para que la igualdad no cambie: se añade lo que falta para el cuadrado perfecto. Comprobación: 3·(−8) = −24 = c y 3 + (−8) = −5 = −b.

=== D26·2 | Diapositiva 26, ejercicio 2 | Con un parámetro
nivel: 2
pide: Resolver px² + 3 = 3px + x, con p ≠ 0
resultado: **x = 3** y **x = 1/p**
--- enunciado
Resuelve **px² + 3 = 3px + x**, con p ≠ 0.
--- pista Haz el dibujo
Dibuja la parábola para un valor concreto, por ejemplo p = 2: y = 2x² − 7x + 3. Mira dónde corta y adivina qué raíz no depende de p.

[[dibujo:geo|{"ejes":{"x":[-1,4.5],"y":[-4,6]},"pts":{"A":[0.5,0],"B":[3,0]},"el":[["curva","2*x*x-7*x+3",-1,4.5,{"k":"p"}],["pt","A","no","1/2"],["pt","B","ne","3"]],"alto":240}|Con p = 2 las raíces son 1/2 = 1/p y 3.]]
--- pista Ordena
Pasa todo a la izquierda y agrupa: px² − (3p + 1)x + 3 = 0. Calcula Δ: es un cuadrado perfecto.
--- solucion
Ordenada: **px² − (3p + 1)x + 3 = 0**.

**Δ = (3p + 1)² − 12p = 9p² − 6p + 1 = (3p − 1)²**

**x = (3p + 1 ± (3p − 1))/(2p)**: con + sale **6p/(2p) = 3**; con − sale **2/(2p) = 1/p**.

> **¿Por qué hace falta p ≠ 0?** Con p = 0 no es de segundo grado (queda −x + 3 = 0) y además se divide entre 2p. También se puede factorizar: px² − 3px − x + 3 = px(x − 3) − (x − 3) = (x − 3)(px − 1).

=== L3·11a | Libro, capítulo 3, ejercicio 11a | Factorizar 8x² + 6x − 5
nivel: 2
pide: Resolver 8x² + 6x − 5 = 0 factorizando
resultado: **x = 1/2** y **x = −5/4**
--- enunciado
Resuelve **8x² + 6x − 5 = 0** factorizando.
--- pista Haz el dibujo
Esboza la parábola: una raíz positiva pequeña y otra negativa algo mayor en valor absoluto.

[[dibujo:geo|{"ejes":{"x":[-2,1.5],"y":[-7,8],"ky":4},"pts":{"A":[-1.25,0],"B":[0.5,0]},"el":[["curva","8*x*x+6*x-5",-2,1.5,{"k":"p"}],["pt","A","no","−5/4"],["pt","B","ne","1/2"]],"alto":240}|Las raíces son 1/2 y −5/4.]]
--- pista Dos números
Busca dos números que multipliquen 8·(−5) = −40 y sumen 6: 10 y −4. Divide 6x en 10x − 4x y agrupa.
--- solucion
**8x² + 10x − 4x − 5 = 2x(4x + 5) − (4x + 5) = (2x − 1)(4x + 5) = 0**

**x = 1/2** o **x = −5/4**

> **¿Por qué se parte 6x en dos?** Para poder sacar factor común por parejas. Comprobación con la fórmula: Δ = 36 + 160 = 196 = 14², x = (−6 ± 14)/16.

=== L3·10a | Libro, capítulo 3, ejercicio 10a | La forma p ± q√13
nivel: 2
pide: Escribir las soluciones de x² − 6x − 43 = 0 como p ± q√13
resultado: **x = 3 ± 2√13** (p = 3, q = 2)
--- enunciado
Demuestra que las soluciones de **x² − 6x − 43 = 0** pueden escribirse como **x = p ± q√13**, con p y q enteros positivos.
--- pista Haz el dibujo
El eje de la parábola está en x = 3 (la mitad de 6): ese es p. Las raíces están a la misma distancia q√13 a cada lado.

[[dibujo:geo|{"ejes":{"x":[-6,12],"y":[-55,20],"ky":4},"pts":{"A":[-4.21,0],"B":[10.21,0]},"el":[["curva","x*x-6*x-43",-6,12,{"k":"p"}],["recta","v",3,{"k":"eje","dash":true}],["pt","A","no","3 − 2√13"],["pt","B","ne","3 + 2√13"]],"alto":260}|Simétricas respecto a x = 3.]]
--- pista Completa cuadrados
x² − 6x = 43: suma 9.
--- solucion
**x² − 6x + 9 = 52 ⟹ (x − 3)² = 52 ⟹ x − 3 = ±√52 = ±2√13**

**x = 3 ± 2√13**, es decir, **p = 3** y **q = 2**.

> **¿Por qué √52 = 2√13?** 52 = 4·13 y √4 = 2. Hay que simplificar la raíz para que quede √13.

=== D26·1 | Diapositiva 26, ejercicio 1 | Deducir la fórmula
nivel: 3
pide: Deducir la fórmula de la ecuación de segundo grado
resultado: **x = (−b ± √(b² − 4ac))/(2a)**
--- enunciado
Deduce la fórmula de la ecuación de segundo grado **ax² + bx + c = 0**, con a ≠ 0.
--- pista Haz el dibujo
Haz el dibujo del cuadrado de lado x con dos rectángulos de lado b/(2a): lo que falta en la esquina es (b/(2a))².

[[dibujo:geo|{"pts":{},"el":[["pol",[[0,0],[3,0],[3,3],[0,3]],{"fill":"p"}],["pol",[[3,0],[4.3,0],[4.3,3],[3,3]],{"fill":"n"}],["pol",[[0,3],[3,3],[3,4.3],[0,4.3]],{"fill":"n"}],["pol",[[3,3],[4.3,3],[4.3,4.3],[3,4.3]],{"fill":"fr"}],["pol",[[0,0],[4.3,0],[4.3,4.3],[0,4.3]],{}],["txt",[1.5,1.5],"x²",{"k":"p","size":18}],["txt",[3.65,1.5],"(b/2a)x",{"k":"n","size":11}],["txt",[1.5,3.65],"(b/2a)x",{"k":"n","size":11}],["txt",[3.65,3.65],"(b/2a)²",{"k":"fr","size":11}]],"alto":230}|x² + (b/a)x más la esquina (b/2a)² es el cuadrado de x + b/(2a).]]
--- pista Divide entre a
Divide toda la ecuación entre a y pasa c/a al otro lado: x² + (b/a)x = −c/a. Ahora completa cuadrados.
--- solucion
Dividiendo entre a: **x² + (b/a)x = −c/a**. Se suma (b/(2a))² a los dos lados:

**(x + b/(2a))² = b²/(4a²) − c/a = (b² − 4ac)/(4a²)**

Sacando la raíz: **x + b/(2a) = ±√(b² − 4ac)/(2a)**, y despejando,

**x = (−b ± √(b² − 4ac))/(2a)**

> **¿Por qué el denominador sale 2a y no 2|a|?** √(4a²) = 2|a|, pero como delante va ±, da igual el signo de a: se cubren las dos soluciones.

> **¿Para qué sirve deducirla?** Lo que hay dentro de la raíz, Δ = b² − 4ac, decide cuántas soluciones reales hay. Si Δ < 0, la raíz no existe en los reales… y ahí entran los números complejos.
