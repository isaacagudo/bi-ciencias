---
slug: raices-n
titulo: Raíces n-ésimas de un complejo
nombre: Calcular las n raíces
corto: Raíces n-ésimas
eyebrow: Apartado 1 · diapositivas 23 a 25
desc: Módulo ⁿ√ρ y argumentos (θ + 360°k)/n: las raíces son los vértices de un polígono regular.
icono: raicesn
---
## Idea clave: deshacer la potencia

Si **w = r_φ** cumple **wⁿ = ρ_θ**, por la regla de las potencias **rⁿ = ρ** y **nφ = θ + 360°k** (los ángulos que difieren en vueltas completas dan el mismo número). Por eso:

**r = ⁿ√ρ, φ = (θ + 360°k)/n, con k = 0, 1, …, n − 1**

Con k = n se repite la de k = 0 (se ha dado una vuelta entera).

[[widget:raicesn|{"r":8,"t":90,"n":3}]]

> **¿Por qué solo n raíces y no infinitas?** Porque al sumar 360° a θ, el ángulo de la raíz avanza 360°/n; tras n pasos se ha dado la vuelta completa y se vuelve a la primera.

## Ejemplo · Diapositivas 24 y 25: ⁶√(1 + i)

**1 + i = √2_(π/4)**. Módulo de las raíces: **⁶√(√2) = ¹²√2 ≈ 1,059**. Argumentos: **(π/4 + 2kπ)/6 = π/24 + kπ/3**:

**w₀ = (¹²√2)_(π/24), w₁ = (¹²√2)_(9π/24), w₂ = (¹²√2)_(17π/24), w₃ = (¹²√2)_(25π/24), w₄ = (¹²√2)_(33π/24), w₅ = (¹²√2)_(41π/24)**

[[figura:argand|{"lim":1.4,"ticks":0,"circ":[{"r":1.059}],"z":[{"p":[1.050,0.138],"t":"w₀"},{"p":[0.405,0.979],"t":"w₁","vec":false},{"p":[-0.645,0.841],"t":"w₂","vec":false},{"p":[-1.050,-0.138],"t":"w₃","vec":false},{"p":[-0.405,-0.979],"t":"w₄","vec":false},{"p":[0.645,-0.841],"t":"w₅","vec":false}],"pol":[0,1,2,3,4,5]}|Un hexágono regular de radio ¹²√2, con el primer vértice a π/24 = 7,5°.]]

=== N1 | Nuevo | √(4i)
nivel: 1
pide: Las dos raíces cuadradas de 4i
resultado: **±(√2 + √2 i)**
widget: raicesn {"r":4,"t":90,"n":2}
--- enunciado
Calcula las raíces cuadradas de **4i**.
--- pista Haz el dibujo
4i está a 90°; sus raíces, a 45° y a 45° + 180°: opuestas.

[[dibujo:argand|{"lim":4.5,"circ":[{"r":2}],"z":[{"p":[0,4],"t":"4i","k":"n","pos":"e"},{"p":[1.414,1.414],"t":"w₀"},{"p":[-1.414,-1.414],"t":"w₁","k":"fr"}]}|Dos raíces opuestas de módulo 2.]]
--- pista Polar
4i = 4_(90°). Módulo √4 = 2 y ángulos (90° + 360°k)/2.
--- solucion
**4i = 4_(90°) ⟹ w_k = 2_((90° + 360°k)/2)**: **w₀ = 2_(45°) = √2 + √2 i** y **w₁ = 2_(225°) = −√2 − √2 i**.

Comprobación: (√2 + √2 i)² = 2 + 4i − 2 = 4i ✔.

=== N2 | Nuevo | Las raíces cúbicas de −8
nivel: 1
pide: ∛(−8) en binómica
resultado: **1 + √3 i, −2 y 1 − √3 i**
widget: raicesn {"r":8,"t":180,"n":3}
--- enunciado
Calcula las tres raíces cúbicas de **−8** y dalas en binómica.
--- pista Haz el dibujo
Una de ellas es real, −2. Las otras dos completan un triángulo equilátero.

[[dibujo:argand|{"lim":2.6,"circ":[{"r":2}],"z":[{"p":[1,1.732],"t":"1 + √3 i"},{"p":[-2,0],"t":"−2","k":"n","pos":"n"},{"p":[1,-1.732],"t":"1 − √3 i","k":"fr"}],"pol":[0,1,2]}|Triángulo equilátero de radio 2.]]
--- pista Polar
−8 = 8_(180°): módulo 2 y ángulos (180° + 360°k)/3 = 60° + 120°k.
--- solucion
**w_k = 2_(60° + 120°k)**: **w₀ = 2_(60°) = 1 + √3 i**, **w₁ = 2_(180°) = −2**, **w₂ = 2_(300°) = 1 − √3 i**.

> **¿Y la raíz cúbica «normal» de −8?** Es −2, la única real. Las otras dos son complejas conjugadas.

=== D24 | Diapositivas 24 y 25 | Las raíces sextas de 1 + i
nivel: 2
pide: ⁶√(1 + i) en forma polar
resultado: **Módulo ¹²√2 · argumentos π/24 + kπ/3 (k = 0, …, 5)**
widget: raicesn {"r":1.414,"t":45,"n":6}
--- enunciado
Calcula **⁶√(1 + i)** en forma polar.
--- pista Haz el dibujo
Seis vértices de un hexágono regular, separados 60° (π/3).

[[dibujo:argand|{"lim":1.4,"ticks":0,"circ":[{"r":1.059}],"z":[{"p":[1.050,0.138],"t":"w₀"},{"p":[0.405,0.979],"t":"w₁","vec":false},{"p":[-0.645,0.841],"t":"w₂","vec":false},{"p":[-1.050,-0.138],"t":"w₃","vec":false},{"p":[-0.405,-0.979],"t":"w₄","vec":false},{"p":[0.645,-0.841],"t":"w₅","vec":false}],"pol":[0,1,2,3,4,5]}|El primer vértice a π/24.]]
--- pista Módulo y argumento de 1 + i
1 + i = √2_(π/4). La raíz sexta de √2 es la duodécima de 2.
--- solucion
**ρ = √2** y **θ = π/4**. Módulo: **⁶√(√2) = ¹²√2**. Argumentos: **(π/4 + 2kπ)/6 = π/24 + kπ/3**.

**w₀ = (¹²√2)_(π/24), w₁ = (¹²√2)_(9π/24), w₂ = (¹²√2)_(17π/24), w₃ = (¹²√2)_(25π/24), w₄ = (¹²√2)_(33π/24), w₅ = (¹²√2)_(41π/24)**

=== H57 | Hoja, ejercicio 57 | Tres raíces de la hoja
nivel: 2
pide: ∛(8i), ⁴√(−16) y ⁵√(−243)
resultado: a) **√3 + i, −√3 + i, −2i** · b) **±√2 ± √2 i** · c) módulo 3 y argumentos 36°, 108°, 180°, 252° y 324°
--- enunciado
Calcula y representa: a) **∛(8i)** (en binómica)   b) **⁴√(−16)** (en binómica)   c) **⁵√(−243)** (en polar)
--- pista Haz el dibujo
a) triángulo de radio 2; b) cuadrado de radio 2; c) pentágono de radio 3 con un vértice en −3.

[[dibujo:argand|{"lim":3.6,"circ":[{"r":3}],"z":[{"p":[2.427,1.763],"t":"3₃₆°","vec":false},{"p":[-0.927,2.853],"t":"3₁₀₈°","vec":false},{"p":[-3,0],"t":"−3","vec":false,"pos":"no"},{"p":[-0.927,-2.853],"t":"3₂₅₂°","vec":false},{"p":[2.427,-1.763],"t":"3₃₂₄°","vec":false}],"pol":[0,1,2,3,4]}|c) Pentágono regular de radio 3; −3 es una de las raíces.]]
--- pista Polar
8i = 8_(90°), −16 = 16_(180°), −243 = 243_(180°).
--- solucion
a) **w_k = 2_(30° + 120°k)**: **2_(30°) = √3 + i**, **2_(150°) = −√3 + i**, **2_(270°) = −2i**.

b) **w_k = 2_(45° + 90°k)**: **2_(45°) = √2 + √2 i**, **2_(135°) = −√2 + √2 i**, **2_(225°) = −√2 − √2 i**, **2_(315°) = √2 − √2 i**.

c) **⁵√243 = 3** y ángulos **(180° + 360°k)/5 = 36° + 72°k**: **3_(36°), 3_(108°), 3_(180°) = −3, 3_(252°), 3_(324°)**.

=== H58a | Hoja, ejercicio 58a | Conocida una raíz, las demás
nivel: 2
pide: Si 4 + 3i es raíz cuarta de z, las otras tres
resultado: **−3 + 4i, −4 − 3i y 3 − 4i**
--- enunciado
El número **4 + 3i** es una raíz cuarta de un cierto complejo z. Halla las otras tres raíces.
--- pista Haz el dibujo
Las cuatro forman un cuadrado: cada una es la anterior girada 90°.

[[dibujo:argand|{"lim":5.5,"circ":[{"r":5}],"z":[{"p":[4,3],"t":"4 + 3i"},{"p":[-3,4],"t":"−3 + 4i","k":"n"},{"p":[-4,-3],"t":"−4 − 3i","k":"fr"},{"p":[3,-4],"t":"3 − 4i","k":"v"}],"pol":[0,1,2,3]}|Un cuadrado inscrito en la circunferencia de radio 5.]]
--- pista Girar 90° es multiplicar por i
Multiplica 4 + 3i por i, por i² = −1 y por i³ = −i.
--- solucion
Las raíces cuartas están separadas 90°, así que se obtienen multiplicando por i:

**i(4 + 3i) = −3 + 4i**, **−(4 + 3i) = −4 − 3i**, **−i(4 + 3i) = 3 − 4i**

(Y z = (4 + 3i)⁴ = −527 + 336i.)

> **¿Por qué funciona?** Si w⁴ = z, entonces (iw)⁴ = i⁴w⁴ = z: multiplicar una raíz por una raíz cuarta de 1 da otra raíz.

=== L10·15 | Libro, capítulo 10, ejercicio 15 | Un triángulo en el plano
nivel: 3
pide: Raíces cúbicas de −27i en forma polar y área del triángulo que forman
resultado: **3 cis(π/2), 3 cis(7π/6), 3 cis(11π/6) · área 27√3/4 ≈ 11,69**
--- enunciado
a) Halla, en forma polar, las raíces cúbicas de **−27i**.

b) Las tres raíces son los vértices de un triángulo en el diagrama de Argand. Halla el área exacta.
--- pista Haz el dibujo
Triángulo equilátero inscrito en una circunferencia de radio 3, con un vértice en 3i.

[[dibujo:argand|{"lim":3.6,"circ":[{"r":3}],"z":[{"p":[0,3],"t":"3i","pos":"e"},{"p":[-2.598,-1.5],"t":"3 cis(7π/6)","k":"n","pos":"so"},{"p":[2.598,-1.5],"t":"3 cis(11π/6)","k":"fr","pos":"se"}],"pol":[0,1,2]}|Los tres radios dividen el triángulo en tres triángulos iguales con ángulo central 120°.]]
--- pista El área
Tres triángulos de lados 3 y 3 con ángulo 120° entre ellos: área de cada uno (1/2)·3·3·sen 120°.
--- solucion
a) **−27i = 27 cis(3π/2)**. Módulo **∛27 = 3** y ángulos **(3π/2 + 2kπ)/3 = π/2 + 2kπ/3**:

**3 cis(π/2) = 3i**, **3 cis(7π/6) = −3√3/2 − (3/2)i**, **3 cis(11π/6) = 3√3/2 − (3/2)i**

b) **Área = 3·(1/2)·3·3·sen 120° = (27/2)(√3/2) = 27√3/4 ≈ 11,69**

> **Otra forma:** el lado mide 3√3 (de 3√3/2 a −3√3/2), y el área del equilátero es (√3/4)·lado² = (√3/4)·27.

=== L10·9 | Libro, capítulo 10, ejercicio 9 | El pentágono de z⁵ = −32i
nivel: 3
pide: Área del pentágono regular cuyos vértices son las soluciones de z⁵ = −32i
resultado: **Área = 10 sen 72° ≈ 9,51**
--- enunciado
Halla el área del pentágono regular cuyos vértices son las soluciones de **z⁵ = −32i**, con 2 decimales.
--- pista Haz el dibujo
Radio ⁵√32 = 2. Cinco triángulos isósceles con ángulo central 72°.

[[dibujo:argand|{"lim":2.5,"circ":[{"r":2}],"z":[{"p":[1.176,1.618],"t":"","vec":false},{"p":[-1.176,1.618],"t":"","vec":false},{"p":[-1.902,-0.618],"t":"","vec":false},{"p":[0,-2],"t":"−2i","vec":false,"pos":"e"},{"p":[1.902,-0.618],"t":"","vec":false}],"pol":[0,1,2,3,4],"seg":[[0,3,{"k":"eje","dash":true}]]}|Uno de los vértices es −2i.]]
--- pista Solo hace falta el radio
El área no depende de dónde esté girado el pentágono: 5·(1/2)·r²·sen 72°.
--- solucion
**|z|⁵ = |−32i| = 32 ⟹ r = 2**. Las raíces forman un pentágono regular de radio 2 (una de ellas es −2i, porque (−2i)⁵ = −32i⁵ = −32i).

**Área = 5·(1/2)·2·2·sen 72° = 10 sen 72° ≈ 9,51**
