---
slug: formas
titulo: Formas polar, trigonométrica y exponencial
nombre: Pasar de una forma a otra
corto: Formas
eyebrow: Apartado 2 · diapositivas 15, 16 y 20
desc: Polar, trigonométrica (cis) y exponencial son el mismo número; a binómica con a = ρ cos θ y b = ρ sen θ.
icono: formas
---
## Idea clave: el mismo número, cuatro escrituras

**ρ_θ = ρ(cos θ + i sen θ) = ρ cis θ = ρe^(iθ)**

Para pasar a binómica se calculan **a = ρ cos θ** y **b = ρ sen θ**: son las coordenadas del punto, como en la circunferencia unidad del Tema 2 (pero con radio ρ).

[[figura:argand|{"lim":[-1,5,-1,4],"z":[{"p":[3.464,2],"t":"4₃₀° = 2√3 + 2i"}],"arg":0,"etqArg":"30°","etqMod":"4"}|a = 4 cos 30° = 2√3 y b = 4 sen 30° = 2.]]

> **¿De dónde sale la forma exponencial?** Es la **fórmula de Euler**, e^(iθ) = cos θ + i sen θ. Se demuestra con series, pero lo útil ahora es que las reglas de las potencias (e^x·e^y = e^(x + y)) explican cómo se multiplican los complejos en polar (sección 3).

## Ejemplo · 6 con 225° a binómica

**a = 6 cos 225° = −3√2** y **b = 6 sen 225° = −3√2**: **6_(225°) = −3√2 − 3√2 i**. Tercer cuadrante, como debe ser.

=== P3 | Nuevo | De polar a binómica
nivel: 1
pide: 2 con 60°, 4 con π/2 y 3 cis π en binómica
resultado: **1 + √3 i · 4i · −3**
--- enunciado
Pasa a binómica: **2_(60°)**, **4_(π/2)** y **3 cis π**.
--- pista Haz el dibujo
Dibuja cada flecha con su longitud y su ángulo.

[[dibujo:argand|{"lim":4.5,"z":[{"p":[1,1.732],"t":"2₆₀°"},{"p":[0,4],"t":"4i","k":"n","pos":"e"},{"p":[-3,0],"t":"3 cis π","k":"fr","pos":"n"}]}|60°, 90° y 180°.]]
--- pista Coordenadas
a = ρ cos θ, b = ρ sen θ, con cos 60° = 1/2 y sen 60° = √3/2.
--- solucion
**2_(60°) = 2(1/2) + 2(√3/2)i = 1 + √3 i**

**4_(π/2) = 4(0) + 4(1)i = 4i**

**3 cis π = 3(−1) + 3(0)i = −3**

=== H33 | Hoja, ejercicio 33 | Cuatro a binómica
nivel: 2
pide: 4 con 30°, 2 con 3π/2, 6 con 225° y 4 con 120° en binómica
resultado: **2√3 + 2i · −2i · −3√2 − 3√2 i · −2 + 2√3 i**
--- enunciado
Pasa a forma binómica: a) **4_(30°)**   b) **2_(3π/2)**   c) **6_(225°)**   d) **4_(120°)**
--- pista Haz el dibujo
Sitúa cada uno: así sabes los signos antes de calcular.

[[dibujo:argand|{"lim":6,"z":[{"p":[3.464,2],"t":"a"},{"p":[0,-2],"t":"b","k":"n","pos":"e"},{"p":[-4.243,-4.243],"t":"c","k":"fr"},{"p":[-2,3.464],"t":"d","k":"v"}]}|I, eje imaginario negativo, III y II.]]
--- pista Valores exactos
cos 120° = −1/2, sen 120° = √3/2; cos 225° = sen 225° = −√2/2.
--- solucion
a) **4(√3/2) + 4(1/2)i = 2√3 + 2i**

b) **2 cos(3π/2) + 2 sen(3π/2) i = −2i**

c) **6(−√2/2) + 6(−√2/2)i = −3√2 − 3√2 i**

d) **4(−1/2) + 4(√3/2)i = −2 + 2√3 i**

=== L10·13a | Libro, capítulo 10, ejercicio 13a | 1 − i√3 en forma polar
nivel: 2
pide: Escribir 1 − i√3 en forma polar compleja
resultado: **z = 2 cis(−π/3)** (= 2 con 5π/3)
--- enunciado
Escribe **z = 1 − i√3** en forma polar (cis).
--- pista Haz el dibujo
Cuarto cuadrante, con el triángulo de 60°.

[[dibujo:argand|{"lim":2.5,"z":[{"p":[1,-1.732],"t":"1 − √3 i"}],"arg":0,"etqArg":"−π/3","etqMod":"2"}|Ángulo −π/3 (o 5π/3).]]
--- pista Módulo y ángulo
ρ = √(1 + 3); tan θ = −√3 con a > 0.
--- solucion
**ρ = √(1 + 3) = 2** y **θ = arctan(−√3) = −π/3** (a > 0, cuarto cuadrante).

**z = 2 cis(−π/3) = 2e^(−iπ/3)**, o con ángulo positivo **2 cis(5π/3)**.

=== L10·7 | Libro, capítulo 10, ejercicio 7 | Mezclando formas
nivel: 3
pide: 3z₁ − 2z₂ + z₃/2 con z₁ = 3 + i, z₂ = 5 cis(17π/83), z₃ = 2√2e^(−iπ/4)
resultado: **≈ 2,00 − 4,00i**
--- enunciado
Dados **z₁ = 3 + i**, **z₂ = 5 cis(17π/83)** y **z₃ = 2√2 e^(−iπ/4)**, calcula **3z₁ − 2z₂ + (1/2)z₃** con 3 cifras significativas.
--- pista Haz el dibujo
Pasa todo a binómica y dibuja los tres sumandos: 9 + 3i, −2z₂ y z₃/2.

[[dibujo:argand|{"lim":[-9,10,-7,4],"ticks":2,"z":[{"p":[9,3],"t":"3z₁"},{"p":[-8,-6],"t":"−2z₂","k":"n"},{"p":[1,-1],"t":"z₃/2","k":"v","pos":"e"},{"p":[2,-4],"t":"resultado","k":"fr"}]}|La suma de los tres vectores.]]
--- pista Sumar exige binómica
En polar no se suma. 17π/83 rad ≈ 36,87°: z₂ ≈ 4 + 3i. z₃/2 = √2 e^(−iπ/4) = 1 − i.
--- solucion
**3z₁ = 9 + 3i**. **z₂ = 5 cos(17π/83) + 5 sen(17π/83) i ≈ 4,000 + 3,000i**, así que **2z₂ ≈ 8,000 + 6,000i**. **z₃/2 = √2(cos(π/4) − i sen(π/4)) = 1 − i**.

**3z₁ − 2z₂ + z₃/2 ≈ (9 − 8,000 + 1) + (3 − 6,000 − 1)i ≈ 2,00 − 4,00i**

> **¿Por qué no en polar?** La forma polar es cómoda para multiplicar, dividir y elevar; para **sumar** hay que pasar a binómica.
