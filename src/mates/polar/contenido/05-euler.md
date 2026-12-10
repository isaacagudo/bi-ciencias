---
slug: euler
titulo: La forma exponencial: e elevado a iθ
nombre: Forma exponencial (Euler)
corto: eⁱᶿ
eyebrow: Apartado 5 · forma exponencial
desc: Qué significa eⁱᶿ, por qué el ángulo se comporta como un exponente y cómo se multiplica, divide, eleva y saca raíces en forma exponencial.
icono: euler
---
## Idea clave: eⁱᶿ es el punto de ángulo θ de la circunferencia unidad

La **fórmula de Euler** define:

**e^(iθ) = cos θ + i sen θ**

Es el complejo de **módulo 1** y argumento θ: un punto de la circunferencia unidad. Si se multiplica por ρ, se estira hasta módulo ρ. Por eso las tres escrituras son el mismo número:

**z = ρ_θ = ρ(cos θ + i sen θ) = ρe^(iθ)**

El **módulo va delante** y el **ángulo va en el exponente**, multiplicado por i. El ángulo, **siempre en radianes**.

[[figura:argand|{"lim":1.7,"ticks":0,"circ":[{"r":1}],"z":[{"p":[0.5,0.866],"t":"eⁱᶿ","pos":"ne"}],"arg":0,"etqArg":"θ","etqMod":"1"}|eⁱᶿ está en la circunferencia de radio 1, en el ángulo θ. Su parte real es cos θ y su parte imaginaria, sen θ.]]

> **¿Por qué «e elevado a» si no se multiplica e por sí mismo i veces?** Porque el ángulo se comporta exactamente como un exponente. Multiplicar complejos suma los ángulos, igual que multiplicar potencias de la misma base suma los exponentes. Con esta notación, las reglas de la forma polar son las reglas de las potencias de siempre (tabla de abajo).

## Valores que conviene saber

| Ángulo | Valor | Por qué |
| --- | --- | --- |
| **0** | **e^(i·0) = 1** | cos 0 = 1, sen 0 = 0 |
| **π/2** | **e^(iπ/2) = i** | cos(π/2) = 0, sen(π/2) = 1 |
| **π** | **e^(iπ) = −1** | media vuelta |
| **3π/2** | **e^(i3π/2) = −i** | tres cuartos de vuelta |
| **2π** | **e^(2πi) = 1** | una vuelta entera: vuelve al 1 |

[[figura:argand|{"lim":1.7,"ticks":0,"rejilla":false,"circ":[{"r":1}],"z":[{"p":[1,0],"t":"θ = 0 → 1","pos":"ne","vec":false},{"p":[0,1],"t":"θ = π/2 → i","pos":"ne","vec":false},{"p":[-1,0],"t":"θ = π → −1","pos":"nw","vec":false,"k":"fr"},{"p":[0,-1],"t":"θ = 3π/2 → −i","pos":"se","vec":false}]}|Los cuatro valores notables, en los ejes.]]

De la fila de π sale la famosa **identidad de Euler**, **e^(iπ) + 1 = 0**, que junta los cinco números más importantes: 0, 1, e, i y π.

> **¿Por qué sumar 2π al ángulo no cambia el número?** Porque θ y θ + 2π son el mismo ángulo: se da una vuelta y se llega al mismo punto, **e^(i(θ + 2π)) = e^(iθ)**. Esa es la razón de que haya n raíces n-ésimas.

## Las reglas: son las de las potencias

| Regla de potencias | Qué dice en complejos | Ejemplo |
| --- | --- | --- |
| **ρ₁e^(iα) · ρ₂e^(iβ) = ρ₁ρ₂ e^(i(α + β))** | Producto: módulos multiplicados, argumentos sumados | **2e^(iπ/3) · 3e^(iπ/6) = 6e^(iπ/2) = 6i** |
| **ρ₁e^(iα)/(ρ₂e^(iβ)) = (ρ₁/ρ₂)e^(i(α − β))** | Cociente: se dividen y se restan | **8e^(iπ)/(2e^(iπ/2)) = 4e^(iπ/2) = 4i** |
| **(ρe^(iθ))ⁿ = ρⁿ e^(inθ)** | **De Moivre** | **(2e^(iπ/4))⁴ = 16e^(iπ) = −16** |
| **ⁿ√(ρe^(iθ)) = ⁿ√ρ · e^(i(θ + 2kπ)/n)** | Raíces n-ésimas, k = 0, …, n − 1 | **√(4e^(iπ)) = 2e^(iπ/2), 2e^(i3π/2)** |
| **z = ρe^(iθ) ⟹ z̄ = ρe^(−iθ)** | Conjugado: simétrico respecto al eje real | **z = 3e^(iπ/4) ⟹ z̄ = 3e^(−iπ/4)** |
| **1/(ρe^(iθ)) = (1/ρ)e^(−iθ)** | Inverso | **1/(2e^(iπ/3)) = (1/2)e^(−iπ/3)** |

## Ejemplo 1 · (1 + i)⁸ sin desarrollar el binomio

1. **A exponencial:** **ρ = √2** y **θ = π/4** (primer cuadrante): **1 + i = √2 e^(iπ/4)**.
2. **Eleva:** **(√2 e^(iπ/4))⁸ = (√2)⁸ e^(i8π/4) = 16 e^(2πi)**.
3. **Simplifica:** **e^(2πi) = 1**, así que **(1 + i)⁸ = 16**.

Comprobación: **(1 + i)² = 2i**, **(2i)² = −4** y **(−4)² = 16** ✔.

## Ejemplo 2 · Un cociente con ángulos que no son del primer cuadrante

Calcula **z = (10e^(i7π/6))/(5e^(iπ/2))** en binómica.

1. **Módulos:** **10/5 = 2**.
2. **Argumentos:** **7π/6 − π/2 = 7π/6 − 3π/6 = 4π/6 = 2π/3**.
3. **z = 2e^(i2π/3) = 2 cos(2π/3) + 2 sen(2π/3) i = −1 + √3 i**.

[[figura:argand|{"lim":2.6,"z":[{"p":[-1.732,-1],"t":"z₁/5","k":"n"},{"p":[0,1],"t":"z₂/5","k":"v","pos":"e"},{"p":[-1,1.732],"t":"z = −1 + √3 i","k":"fr"}]}|Numerador y denominador divididos entre 5 para que quepan. El cociente gira el ángulo 7π/6 hacia atrás π/2: queda en 2π/3, segundo cuadrante.]]

## ¿De dónde sale la fórmula de Euler? (para curiosos)

La función exponencial se puede escribir como una suma infinita de potencias (se verá con las derivadas y las series de Taylor):

**e^x = 1 + x + x²/2 + x³/6 + x⁴/24 + …**

Si se pone x = iθ y se usa i² = −1, i³ = −i, i⁴ = 1:

**e^(iθ) = 1 + iθ − θ²/2 − iθ³/6 + θ⁴/24 + …**

Los términos sin i forman la serie del coseno y los que llevan i, la del seno:

**e^(iθ) = (1 − θ²/2 + θ⁴/24 − …) + i(θ − θ³/6 + …) = cos θ + i sen θ**

Para este curso basta con la definición y con la tabla de reglas.

> **Ojo con…** poner el ángulo en grados (e^(i·90) no es i: hay que escribir e^(iπ/2)); olvidar el ρ delante (2e^(iπ/3) tiene módulo 2 y e^(iπ/3) tiene módulo 1); pensar que e^(iθ) es un número real grande (siempre tiene módulo 1); y sumar en exponencial: **e^(iα) + e^(iβ) no es e^(i(α + β))**. Para sumar, a binómica.

=== P10 | Nuevo | De exponencial a binómica
nivel: 1
pide: Tres números de forma exponencial a binómica
resultado: **4i · −2 · 3 + 3√3 i**
--- enunciado
Pasa a forma binómica: a) **4e^(iπ/2)**   b) **2e^(iπ)**   c) **6e^(iπ/3)**
--- pista Haz el dibujo
El número delante es la longitud de la flecha y el exponente (sin la i) es el ángulo.

[[dibujo:argand|{"lim":6.5,"ticks":2,"z":[{"p":[0,4],"t":"a","pos":"e"},{"p":[-2,0],"t":"b","k":"n","pos":"n"},{"p":[3,5.196],"t":"c","k":"fr"}]}|a) a 90°, b) a 180°, c) a 60°.]]
--- pista La fórmula
ρe^(iθ) = ρ cos θ + ρ sen θ i.
--- solucion
a) **4e^(iπ/2) = 4 cos(π/2) + 4 sen(π/2) i = 4i**

b) **2e^(iπ) = 2 cos π + 2 sen π i = −2**

c) **6e^(iπ/3) = 6(1/2) + 6(√3/2) i = 3 + 3√3 i**

=== P11 | Nuevo | De binómica a exponencial
nivel: 1
pide: −5, 3i, 1 − i y −√3 + i en forma exponencial
resultado: **5e^(iπ) · 3e^(iπ/2) · √2 e^(−iπ/4) · 2e^(i5π/6)**
widget: argand {"a":-1.5,"b":1}
--- enunciado
Escribe en forma exponencial: a) **−5**   b) **3i**   c) **1 − i**   d) **−√3 + i**
--- pista Haz el dibujo
Sitúa cada número: el cuadrante decide el ángulo.

[[dibujo:argand|{"lim":5.5,"z":[{"p":[-5,0],"t":"a","k":"n","pos":"n"},{"p":[0,3],"t":"b","pos":"e"},{"p":[1,-1],"t":"c","k":"fr"},{"p":[-1.732,1],"t":"d","k":"v"}]}|Eje real negativo, eje imaginario positivo, cuarto y segundo cuadrante.]]
--- pista Módulo y ángulo
ρ = √(a² + b²). Para d), el ángulo de referencia es π/6 y está en el segundo cuadrante.
--- solucion
a) **−5 = 5e^(iπ)** (media vuelta).

b) **3i = 3e^(iπ/2)**.

c) **ρ = √2**, cuarto cuadrante con referencia π/4: **1 − i = √2 e^(−iπ/4)** (o **√2 e^(i7π/4)**).

d) **ρ = √(3 + 1) = 2**, segundo cuadrante: **θ = π − π/6 = 5π/6**: **−√3 + i = 2e^(i5π/6)**.

=== P12 | Nuevo | Producto y cociente en exponencial
nivel: 2
pide: Producto y cociente de exponenciales, en binómica
resultado: **6i · −1 + √3 i**
--- enunciado
Calcula en forma exponencial y pasa a binómica: a) **2e^(iπ/3) · 3e^(iπ/6)**   b) **(10e^(i7π/6))/(5e^(iπ/2))**
--- pista Haz el dibujo
En a) los ángulos se suman: π/3 + π/6 está en el eje imaginario. En b) se restan.

[[dibujo:argand|{"lim":6.5,"ticks":2,"z":[{"p":[0,6],"t":"a) 6i","k":"fr","pos":"e"},{"p":[-1,1.732],"t":"b)","k":"v"}]}|a) en el eje imaginario; b) en el segundo cuadrante.]]
--- pista Reglas
Producto: módulos por módulos, ángulos sumados. Cociente: módulos divididos, ángulos restados.
--- solucion
a) **2e^(iπ/3) · 3e^(iπ/6) = 6e^(i(π/3 + π/6)) = 6e^(iπ/2) = 6i**

b) **(10e^(i7π/6))/(5e^(iπ/2)) = 2e^(i(7π/6 − 3π/6)) = 2e^(i2π/3) = −1 + √3 i**

=== P13 | Nuevo | (1 − i)⁶ en exponencial
nivel: 2
pide: Una potencia pasando por la forma exponencial
resultado: **8i**
--- enunciado
Calcula **(1 − i)⁶** escribiendo 1 − i en forma exponencial. Comprueba el resultado en binómica.
--- pista Haz el dibujo
1 − i está en el cuarto cuadrante, a −π/4. Seis veces ese ángulo es −3π/2.

[[dibujo:argand|{"lim":8.5,"ticks":2,"z":[{"p":[1,-1],"t":"1 − i"},{"p":[0,8],"t":"(1 − i)⁶ = 8i","k":"fr","pos":"e"}]}|−3π/2 es lo mismo que π/2: el resultado está en el eje imaginario positivo.]]
--- pista Exponencial
1 − i = √2 e^(−iπ/4) y (√2)⁶ = 8.
--- solucion
**1 − i = √2 e^(−iπ/4)**

**(√2 e^(−iπ/4))⁶ = (√2)⁶ e^(−i6π/4) = 8e^(−i3π/2)**

**−3π/2 + 2π = π/2**, así que **8e^(−i3π/2) = 8e^(iπ/2) = 8i**.

Comprobación: **(1 − i)² = −2i** y **(−2i)³ = −8i³ = 8i** ✔.

=== P14 | Nuevo | Conjugado, inverso y z·z̄
nivel: 2
pide: Conjugado, inverso y producto por el conjugado
resultado: **z̄ = 4e^(−iπ/3) · 1/z = (1/4)e^(−iπ/3) · z·z̄ = 16**
--- enunciado
Dado **z = 4e^(iπ/3)**, escribe en forma exponencial **z̄** y **1/z**, y calcula **z·z̄**.
--- pista Haz el dibujo
El conjugado es el simétrico respecto al eje real; el inverso, en la misma dirección que el conjugado pero con módulo 1/4.

[[dibujo:argand|{"lim":4.5,"z":[{"p":[2,3.464],"t":"z"},{"p":[2,-3.464],"t":"z̄","k":"n"},{"p":[0.125,-0.217],"t":"1/z","k":"fr","pos":"e"}]}|z̄ y 1/z apuntan en la misma dirección.]]
--- pista Reglas
Conjugar cambia el signo del ángulo. Invertir invierte el módulo y cambia el signo del ángulo.
--- solucion
**z̄ = 4e^(−iπ/3)** y **1/z = (1/4)e^(−iπ/3)**.

**z·z̄ = 4e^(iπ/3) · 4e^(−iπ/3) = 16e^(i·0) = 16**. Es **|z|²**, como en binómica.

=== P15 | Nuevo | Raíces cúbicas de 8i en exponencial
nivel: 3
pide: Las raíces cúbicas de 8i en forma exponencial y binómica
resultado: **2e^(iπ/6) = √3 + i · 2e^(i5π/6) = −√3 + i · 2e^(i3π/2) = −2i**
widget: raicesn {"r":8,"t":90,"n":3}
--- enunciado
Calcula las raíces cúbicas de **8i** en forma exponencial y pásalas a binómica.
--- pista Haz el dibujo
Triángulo equilátero de radio ∛8 = 2, con un vértice en −2i.

[[dibujo:argand|{"lim":8.5,"ticks":2,"circ":[{"r":2}],"z":[{"p":[0,8],"t":"8i","k":"n","pos":"e"},{"p":[1.732,1],"t":"w₀"},{"p":[-1.732,1],"t":"w₁","vec":false},{"p":[0,-2],"t":"w₂","vec":false,"pos":"e"}],"pol":[1,2,3]}|Tres raíces en la circunferencia de radio 2.]]
--- pista La fórmula
8i = 8e^(iπ/2). Las raíces son 2e^(i(π/2 + 2kπ)/3) con k = 0, 1, 2.
--- solucion
**8i = 8e^(iπ/2) ⟹ w_k = ∛8 · e^(i(π/2 + 2kπ)/3) = 2e^(i(π/2 + 2kπ)/3)**

- k = 0: **(π/2)/3 = π/6**: **w₀ = 2e^(iπ/6) = √3 + i**
- k = 1: **(π/2 + 2π)/3 = (5π/2)/3 = 5π/6**: **w₁ = 2e^(i5π/6) = −√3 + i**
- k = 2: **(π/2 + 4π)/3 = (9π/2)/3 = 3π/2**: **w₂ = 2e^(i3π/2) = −2i**

Comprobación con la fácil: **(−2i)³ = −8i³ = 8i** ✔.

=== P16 | Nuevo | El coseno con exponenciales
nivel: 3
pide: Escribir el coseno y el seno con exponenciales
resultado: **e^(iπ/3) + e^(−iπ/3) = 1**
--- enunciado
a) Usando la fórmula de Euler, demuestra que **cos θ = (e^(iθ) + e^(−iθ))/2** y **sen θ = (e^(iθ) − e^(−iθ))/(2i)**.

b) Calcula **e^(iπ/3) + e^(−iπ/3)** sin pasar cada uno a binómica.
--- pista Haz el dibujo
e^(iθ) y e^(−iθ) son conjugados: al sumarlos, las partes imaginarias se anulan.

[[dibujo:argand|{"lim":1.7,"ticks":0,"circ":[{"r":1}],"z":[{"p":[0.5,0.866],"t":"eⁱᶿ"},{"p":[0.5,-0.866],"t":"e⁻ⁱᶿ","k":"n"},{"p":[1,0],"t":"suma","k":"fr","pos":"se"}]}|La suma queda en el eje real: 2 cos θ.]]
--- pista Escribe los dos
e^(−iθ) = cos(−θ) + i sen(−θ) = cos θ − i sen θ, porque el coseno es par y el seno impar.
--- solucion
a) **e^(iθ) = cos θ + i sen θ** y **e^(−iθ) = cos θ − i sen θ**.

Sumando: **e^(iθ) + e^(−iθ) = 2 cos θ ⟹ cos θ = (e^(iθ) + e^(−iθ))/2**.

Restando: **e^(iθ) − e^(−iθ) = 2i sen θ ⟹ sen θ = (e^(iθ) − e^(−iθ))/(2i)**.

b) **e^(iπ/3) + e^(−iπ/3) = 2 cos(π/3) = 2 · 1/2 = 1**.
