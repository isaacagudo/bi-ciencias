---
slug: raices-n
titulo: Raíces n-ésimas de un complejo
nombre: Calcular las n raíces
corto: Raíces n-ésimas
eyebrow: Apartado 1 · diapositivas 23 a 25
desc: Por qué hay n raíces, el método en cinco pasos y una escalera de seis ejemplos, de √(−9) a una ecuación z³ = w.
icono: raicesn
---
## Idea clave: deshacer la potencia con De Moivre

Buscamos los **w** que cumplen **wⁿ = z**. Escribimos los dos en forma polar, **z = ρ_θ** y **w = r_φ**, y elevamos con De Moivre:

**wⁿ = (r_φ)ⁿ = (rⁿ)_(nφ)**

Para que **wⁿ = z** hacen falta dos cosas:

- **Mismo módulo:** **rⁿ = ρ ⟹ r = ⁿ√ρ** (un número real positivo: la raíz «de toda la vida»).
- **Mismo ángulo, salvo vueltas completas:** **nφ = θ + 2kπ ⟹ φ = (θ + 2kπ)/n**.

**w_k = (ⁿ√ρ)_((θ + 2kπ)/n), con k = 0, 1, …, n − 1**

En grados, **φ = (θ + 360°k)/n**. Con k = n se repite la de k = 0, porque se ha dado una vuelta entera: **hay exactamente n raíces**.

[[widget:raicesn|{"r":8,"t":90,"n":3}]]

> **¿Por qué aparece el 2kπ?** Porque θ, θ + 2π, θ + 4π… son el mismo ángulo: al elevar a n no se distinguen. Pero al dividir entre n ya no dan lo mismo: θ/n, (θ + 2π)/n, (θ + 4π)/n… son ángulos distintos, separados **2π/n**. De ahí salen las n raíces.

> **¿Por qué forman un polígono regular?** Todas tienen el mismo módulo ⁿ√ρ (están en una circunferencia) y entre una y la siguiente hay siempre el mismo ángulo, 2π/n. Dos raíces son opuestas, tres forman un triángulo equilátero, cuatro un cuadrado, cinco un pentágono…

## El método en cinco pasos

1. **Pasa z a polar:** **ρ = √(a² + b²)** y θ con el dibujo (cuidado con el cuadrante).
2. **Módulo de todas las raíces:** **ⁿ√ρ**.
3. **Escribe la fórmula de los ángulos:** **φ_k = (θ + 2kπ)/n** (en grados, (θ + 360°k)/n).
4. **Sustituye k = 0, 1, …, n − 1**, uno a uno, y simplifica cada fracción. Salen n ángulos.
5. **Si lo piden en binómica**, a = r cos φ y b = r sen φ. Comprueba una: **(w₀)ⁿ** tiene que dar z.

> **Control rápido:** dos ángulos seguidos tienen que diferir en **2π/n**, y con k = n volverías al primero más una vuelta. Si no pasa, hay una cuenta mal.

> **Ojo con…** dividir solo θ entre n y olvidar el 2kπ (sale una raíz, no n); dividir el módulo entre n en vez de sacar la raíz n-ésima; y empezar en k = 1 (se pierde la raíz de ángulo θ/n). Puedes llamarlas w₀, …, w₅ o w₁, …, w₆; lo importante es que k empiece en 0.

## Escalón 1 · √(−9): un real negativo

En los reales, √(−9) no existe. En los complejos tiene **dos** raíces.

1. **Polar:** −9 está en el eje real negativo: **ρ = 9, θ = π** (180°).
2. **Módulo:** **√9 = 3**.
3. **Fórmula:** **φ_k = (π + 2kπ)/2**.
4. **k = 0:** **π/2** (90°). **k = 1:** **(π + 2π)/2 = 3π/2** (270°).
5. **Binómica:** **w₀ = 3_(π/2) = 3i** y **w₁ = 3_(3π/2) = −3i**.

**√(−9) = ±3i**. Comprobación: (3i)² = 9i² = −9 ✔.

[[figura:argand|{"lim":10,"ticks":3,"circ":[{"r":3}],"z":[{"p":[-9,0],"t":"−9","k":"n","pos":"n"},{"p":[0,3],"t":"w₀ = 3i","pos":"e"},{"p":[0,-3],"t":"w₁ = −3i","k":"fr","pos":"e"}],"seg":[[1,2,{"k":"p","dash":true}]]}|Dos raíces opuestas, en la circunferencia de radio 3.]]

## Escalón 2 · ⁵√32: un real positivo, cinco raíces

1. **Polar:** **ρ = 32, θ = 0**.
2. **Módulo:** **⁵√32 = 2**.
3. **Fórmula:** **φ_k = (0 + 2kπ)/5 = 2kπ/5**.
4. **Sustituye k = 0, …, 4.** Con k = 0 sale la raíz real de siempre, **w₀ = 2**.

| k | (θ + 2kπ)/n | Ángulo | Raíz | Binómica (aprox.) |
| --- | --- | --- | --- | --- |
| 0 | **(0 + 0)/5** | **0** | **2_0** | **2** |
| 1 | **(0 + 2π)/5** | **2π/5** (72°) | **2_(2π/5)** | **0,618 + 1,902i** |
| 2 | **(0 + 4π)/5** | **4π/5** (144°) | **2_(4π/5)** | **−1,618 + 1,176i** |
| 3 | **(0 + 6π)/5** | **6π/5** (216°) | **2_(6π/5)** | **−1,618 − 1,176i** |
| 4 | **(0 + 8π)/5** | **8π/5** (288°) | **2_(8π/5)** | **0,618 − 1,902i** |

[[figura:argand|{"lim":2.9,"ancho":460,"alto":430,"ticks":0,"rejilla":false,"circ":[{"r":2}],"radios":true,"giro":[[0,1,"72°",{"r":44}],[1,2,"72°",{"r":66}]],"z":[{"p":[2,0],"t":"w₀ = 2₀°","pos":"ne","vec":false},{"p":[0.618,1.902],"t":"w₁ = 2₇₂°","vec":false,"pos":"ne"},{"p":[-1.618,1.176],"t":"w₂ = 2₁₄₄°","vec":false,"pos":"no"},{"p":[-1.618,-1.176],"t":"w₃ = 2₂₁₆°","vec":false,"pos":"so"},{"p":[0.618,-1.902],"t":"w₄ = 2₂₈₈°","vec":false,"pos":"se"}],"pol":[0,1,2,3,4]}|Las cinco raíces quintas de 32: todas a distancia 2 del origen (los radios discontinuos) y separadas 72° = 2π/5 (los arcos). Unidas forman un pentágono regular con un vértice en el 2 real.]]

> **¿Y las raíces que no son 2?** Son complejas y van por parejas conjugadas (w₁ con w₄, w₂ con w₃), porque 32 es real: el polígono es simétrico respecto al eje real.

## Escalón 3 · √(2i): un imaginario puro

1. **Polar:** 2i está en el eje imaginario positivo: **ρ = 2, θ = π/2**.
2. **Módulo:** **√2**.
3. **Fórmula:** **φ_k = (π/2 + 2kπ)/2**.
4. **k = 0:** **(π/2)/2 = π/4**. **k = 1:** **(π/2 + 2π)/2 = (5π/2)/2 = 5π/4**.
5. **Binómica:** **w₀ = √2 cos(π/4) + √2 sen(π/4) i = 1 + i** y **w₁ = −1 − i**.

**√(2i) = ±(1 + i)**. Comprobación: (1 + i)² = 1 + 2i + i² = 2i ✔.

[[figura:argand|{"lim":2.4,"circ":[{"r":1.414}],"z":[{"p":[0,2],"t":"2i","k":"n","pos":"e"},{"p":[1,1],"t":"1 + i"},{"p":[-1,-1],"t":"−1 − i","k":"fr"}]}|El ángulo de 2i se reparte a la mitad: π/4.]]

## Escalón 4 · ⁴√(−8 + 8√3 i): primero hay que pasar a polar

Aquí el paso 1 ya tiene trabajo: el número viene en binómica.

1. **Polar:** **ρ = √(64 + 192) = √256 = 16**. Está en el **segundo cuadrante** (a < 0, b > 0), con ángulo de referencia arctan(√3) = π/3, así que **θ = π − π/3 = 2π/3** (120°).
2. **Módulo:** **⁴√16 = 2**.
3. **Fórmula:** **φ_k = (2π/3 + 2kπ)/4**.
4. **Sustituye k = 0, …, 3** (conviene poner 2kπ en tercios: 2π = 6π/3).
5. **Binómica:**

| k | (θ + 2kπ)/n | Ángulo | Raíz | Binómica |
| --- | --- | --- | --- | --- |
| 0 | **(2π/3)/4** | **π/6** (30°) | **2_(π/6)** | **√3 + i** |
| 1 | **(2π/3 + 6π/3)/4 = (8π/3)/4** | **2π/3** (120°) | **2_(2π/3)** | **−1 + √3 i** |
| 2 | **(2π/3 + 12π/3)/4 = (14π/3)/4** | **7π/6** (210°) | **2_(7π/6)** | **−√3 − i** |
| 3 | **(2π/3 + 18π/3)/4 = (20π/3)/4** | **5π/3** (300°) | **2_(5π/3)** | **1 − √3 i** |

Comprobación con w₀: **(√3 + i)² = 2 + 2√3 i** y **(2 + 2√3 i)² = 4 + 8√3 i − 12 = −8 + 8√3 i** ✔.

[[figura:argand|{"lim":2.8,"circ":[{"r":2}],"rayos":[{"ang":120,"k":"n","dash":true}],"z":[{"p":[1.732,1],"t":"w₀ = √3 + i"},{"p":[-1,1.732],"t":"w₁","vec":false},{"p":[-1.732,-1],"t":"w₂","vec":false},{"p":[1,-1.732],"t":"w₃","vec":false}],"pol":[0,1,2,3]}|Las cuatro raíces forman un cuadrado de radio 2. La línea verde marca la dirección de −8 + 8√3 i, que está mucho más lejos (módulo 16).]]

> **¿Por qué no basta con arctan(8√3/(−8))?** La calculadora da −π/3, que es el ángulo del cuarto cuadrante. El dibujo dice que el número está en el segundo: hay que sumar π.

## Escalón 5 · ⁶√(1 + i): raíces que se quedan en polar

1. **Polar:** **ρ = √(1 + 1) = √2** y **θ = arctan(1/1) = π/4** (primer cuadrante).
2. **Módulo:** **⁶√(√2) = ¹²√2 ≈ 1,059** (la raíz sexta de una raíz cuadrada es una raíz duodécima).
3. **Fórmula:** **φ_k = (π/4 + 2kπ)/6** (conviene poner 2kπ en cuartos: 2π = 8π/4).
4. **Sustituye k = 0, …, 5:**

| k | (θ + 2kπ)/n | Ángulo |
| --- | --- | --- |
| 0 | **(π/4)/6** | **π/24** (7,5°) |
| 1 | **(π/4 + 8π/4)/6 = (9π/4)/6** | **9π/24** |
| 2 | **(π/4 + 16π/4)/6 = (17π/4)/6** | **17π/24** |
| 3 | **(π/4 + 24π/4)/6 = (25π/4)/6** | **25π/24** |
| 4 | **(π/4 + 32π/4)/6 = (33π/4)/6** | **33π/24** |
| 5 | **(π/4 + 40π/4)/6 = (41π/4)/6** | **41π/24** |

**w₀ = (¹²√2)_(π/24), w₁ = (¹²√2)_(9π/24), w₂ = (¹²√2)_(17π/24), w₃ = (¹²√2)_(25π/24), w₄ = (¹²√2)_(33π/24), w₅ = (¹²√2)_(41π/24)**

Estos ángulos no son notables, así que las raíces se dejan en polar. Si hace falta la binómica, con la calculadora: w₀ ≈ 1,050 + 0,138i.

[[figura:argand|{"lim":1.4,"ticks":0,"circ":[{"r":1.059}],"z":[{"p":[1.050,0.138],"t":"w₀"},{"p":[0.405,0.979],"t":"w₁","vec":false},{"p":[-0.645,0.841],"t":"w₂","vec":false},{"p":[-1.050,-0.138],"t":"w₃","vec":false},{"p":[-0.405,-0.979],"t":"w₄","vec":false},{"p":[0.645,-0.841],"t":"w₅","vec":false}],"pol":[0,1,2,3,4,5]}|Un hexágono regular de radio ¹²√2, con el primer vértice a π/24 = 7,5° (diapositivas 24 y 25).]]

> **¿Cómo sé que no me he equivocado?** Entre dos ángulos seguidos hay siempre 8π/24 = π/3 = 2π/6, el ángulo del hexágono. Si alguno no cumple eso, revisa esa fila.

## Escalón 6 · z³ = (1 + i)/(1 − i): una ecuación

Resolver **zⁿ = (algo)** es calcular las raíces n-ésimas de ese algo, pero antes hay que dejarlo como un solo número.

1. **Simplifica:** **(1 + i)/(1 − i) = (1 + i)²/((1 − i)(1 + i)) = 2i/2 = i**. La ecuación es **z³ = i**.
2. **Polar:** **i = 1_(π/2)**.
3. **Módulo:** **∛1 = 1**. **Fórmula:** **φ_k = (π/2 + 2kπ)/3**.
4. **k = 0:** **(π/2)/3 = π/6**. **k = 1:** **(π/2 + 2π)/3 = (5π/2)/3 = 5π/6**. **k = 2:** **(π/2 + 4π)/3 = (9π/2)/3 = 3π/2**.
5. **Raíces:** **1_(π/6), 1_(5π/6), 1_(3π/2)**, es decir,

**z = √3/2 + (1/2)i, z = −√3/2 + (1/2)i, z = −i**

Comprobación con la más fácil: **(−i)³ = −i³ = −(−i) = i** ✔.

[[figura:argand|{"lim":1.5,"ticks":0,"circ":[{"r":1}],"z":[{"p":[0,1],"t":"i","k":"n","pos":"ne","vec":false},{"p":[0.866,0.5],"t":"z₀"},{"p":[-0.866,0.5],"t":"z₁","vec":false},{"p":[0,-1],"t":"z₂ = −i","vec":false,"pos":"e"}],"pol":[1,2,3]}|Triángulo equilátero en la circunferencia unidad.]]

=== N5 | Nuevo | √(−25)
nivel: 1
pide: Las raíces cuadradas de −25
resultado: **±5i**
widget: raicesn {"r":25,"t":180,"n":2}
--- enunciado
Calcula las raíces cuadradas de **−25** (como en el escalón 1).
--- pista Haz el dibujo
−25 está en el eje real negativo, a 180°. Sus raíces, en la circunferencia de radio 5, a la mitad de ese ángulo y a la mitad más 180°.

[[dibujo:argand|{"lim":26,"ticks":5,"rejilla":false,"circ":[{"r":5}],"z":[{"p":[-25,0],"t":"−25","k":"n","pos":"n"},{"p":[0,5],"t":"5i","pos":"e"},{"p":[0,-5],"t":"−5i","k":"fr","pos":"e"}]}|Dos raíces opuestas en el eje imaginario.]]
--- pista Los cinco pasos
ρ = 25, θ = π; módulo √25 = 5; ángulos (π + 2kπ)/2 con k = 0 y k = 1.
--- solucion
**−25 = 25_π ⟹ w_k = 5_((π + 2kπ)/2)**. Con k = 0, **(π)/2 = π/2**; con k = 1, **(π + 2π)/2 = 3π/2**: **w₀ = 5_(π/2) = 5i** y **w₁ = 5_(3π/2) = −5i**.

Comprobación: (5i)² = 25i² = −25 ✔.

=== N6 | Nuevo | ⁴√(−4)
nivel: 2
pide: Las raíces cuartas de −4 en binómica
resultado: **1 + i, −1 + i, −1 − i y 1 − i**
widget: raicesn {"r":4,"t":180,"n":4}
--- enunciado
Calcula las raíces cuartas de **−4** y dalas en forma binómica.
--- pista Haz el dibujo
Un cuadrado de radio ⁴√4 = √2, girado: el primer vértice está a π/4.

[[dibujo:argand|{"lim":4.5,"circ":[{"r":1.414}],"z":[{"p":[-4,0],"t":"−4","k":"n","pos":"n"},{"p":[1,1],"t":"1 + i"},{"p":[-1,1],"t":"","vec":false},{"p":[-1,-1],"t":"","vec":false},{"p":[1,-1],"t":"","vec":false}],"pol":[1,2,3,4]}|Los vértices están en las diagonales.]]
--- pista La fórmula
−4 = 4_π, así que los ángulos son (π + 2kπ)/4 con k = 0, 1, 2, 3.
--- solucion
1. **−4 = 4_π**.
2. Módulo: **⁴√4 = √2**.
3. Ángulos **(π + 2kπ)/4**: k = 0 → **π/4**; k = 1 → **3π/4**; k = 2 → **5π/4**; k = 3 → **7π/4**.
4. Binómica: **√2_(π/4) = 1 + i**, **√2_(3π/4) = −1 + i**, **√2_(5π/4) = −1 − i**, **√2_(7π/4) = 1 − i**.

Comprobación: (1 + i)⁴ = ((1 + i)²)² = (2i)² = −4 ✔.

=== N7 | Nuevo | ∛(−4√2 + 4√2 i)
nivel: 3
pide: Las raíces cúbicas de −4√2 + 4√2 i
resultado: **2 con π/4 = √2 + √2 i · 2 con 11π/12 · 2 con 19π/12**
widget: raicesn {"r":8,"t":135,"n":3}
--- enunciado
Calcula las raíces cúbicas de **−4√2 + 4√2 i**. Da en binómica la que tenga un ángulo notable y deja las otras en polar.
--- pista Haz el dibujo
El número está en el segundo cuadrante, en la bisectriz. Sus raíces forman un triángulo equilátero de radio 2.

[[dibujo:argand|{"lim":6.5,"ticks":2,"circ":[{"r":2}],"z":[{"p":[-5.657,5.657],"t":"−4√2 + 4√2 i","k":"n"},{"p":[1.414,1.414],"t":"w₀"},{"p":[-1.932,0.518],"t":"w₁","vec":false},{"p":[0.518,-1.932],"t":"w₂","vec":false}],"pol":[1,2,3]}|Triángulo equilátero con un vértice a π/4.]]
--- pista El paso 1
ρ = √(32 + 32) = 8. Segundo cuadrante con ángulo de referencia π/4: θ = 3π/4.
--- solucion
1. **ρ = √(32 + 32) = √64 = 8** y **θ = π − π/4 = 3π/4** (segundo cuadrante).
2. Módulo: **∛8 = 2**.
3. Ángulos **(3π/4 + 2kπ)/3**, con 2π = 8π/4: k = 0 → **(3π/4)/3 = π/4**; k = 1 → **(11π/4)/3 = 11π/12**; k = 2 → **(19π/4)/3 = 19π/12**.
4. **w₀ = 2_(π/4) = √2 + √2 i**, **w₁ = 2_(11π/12)**, **w₂ = 2_(19π/12)**.

Comprobación con w₀: (√2 + √2 i)² = 4i y 4i(√2 + √2 i) = −4√2 + 4√2 i ✔.

> **¿Por qué 11π/12?** 3π/4 + 2π = 3π/4 + 8π/4 = 11π/4, y al dividir entre 3 queda 11π/12. Control: entre ángulos seguidos hay 8π/12 = 2π/3, el del triángulo.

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
