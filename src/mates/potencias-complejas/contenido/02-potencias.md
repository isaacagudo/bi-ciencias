---
slug: potencias
titulo: Potencias de complejos
nombre: Potencias en forma polar
corto: Potencias
eyebrow: Apartado 2 · diapositiva 23
desc: (ρ con α)ⁿ = ρⁿ con nα: se eleva el módulo y se multiplica el ángulo; luego se quitan las vueltas enteras.
icono: demoivre
---
## Idea clave: (ρⁿ) con nα

**(ρ_α)ⁿ = (ρⁿ)_(nα)**

Se eleva el módulo, se multiplica el argumento y se **quitan las vueltas completas** (múltiplos de 360° o de 2π). Así, (1 + i)²⁰, que en binómica serían 20 multiplicaciones, sale en dos líneas.

[[figura:argand|{"lim":[-5,3,-5,3],"z":[{"p":[1,1],"t":"1 + i","vec":true},{"p":[0,2],"t":"(1 + i)²","k":"n","pos":"e"},{"p":[-2,2],"t":"(1 + i)³","k":"v","pos":"o"},{"p":[-4,0],"t":"(1 + i)⁴","k":"fr","pos":"n"},{"p":[-4,-4],"t":"(1 + i)⁵","k":"p","pos":"so"}]}|Cada potencia gira 45° más y se aleja √2 veces más: una espiral.]]

> **¿Cuándo binómica y cuándo polar?** Para un cuadrado o un cubo, binómica (es corto). Para exponentes grandes, polar. Y si el resultado se pide en binómica, se pasa al final.

## Ejemplo · (1 + i)²⁰

**1 + i = √2_(45°) ⟹ (1 + i)²⁰ = (√2)²⁰_(900°) = 1024_(180°) = −1024**, porque 900° = 2·360° + 180°.

=== M3 | Nuevo | Una potencia cuarta
nivel: 1
pide: (2 con 30°)⁴ en binómica
resultado: **16 con 120° = −8 + 8√3 i**
--- enunciado
Calcula **(2_(30°))⁴** y pásalo a binómica.
--- pista Haz el dibujo
Cuatro giros de 30°: acaba en 120°, en el segundo cuadrante.

[[dibujo:argand|{"lim":[-10,3,-1,15],"ticks":2,"z":[{"p":[1.732,1],"t":"2₃₀°"},{"p":[-8,13.856],"t":"16₁₂₀°","k":"fr"}]}|Módulo 2⁴ = 16 y ángulo 120°.]]
--- pista La regla
Módulo a la cuarta y ángulo por 4.
--- solucion
**(2_(30°))⁴ = 16_(120°) = 16(−1/2) + 16(√3/2)i = −8 + 8√3 i**

=== M4 | Nuevo | (1 + i)⁶ de dos maneras
nivel: 1
pide: (1 + i)⁶ en polar y con (1 + i)² = 2i
resultado: **−8i**
--- enunciado
Calcula **(1 + i)⁶** pasando a polar, y comprueba usando que (1 + i)² = 2i.
--- pista Haz el dibujo
1 + i está a 45°; seis veces 45° son 270°: el eje imaginario negativo.

[[dibujo:argand|{"lim":[-2,3,-9,2],"ticks":2,"z":[{"p":[1,1],"t":"1 + i"},{"p":[0,-8],"t":"−8i","k":"fr","pos":"e"}]}|Módulo (√2)⁶ = 8 y ángulo 270°.]]
--- pista Polar
1 + i = √2_(45°).
--- solucion
**(√2_(45°))⁶ = (√2)⁶_(270°) = 8_(270°) = −8i**

Comprobación: **(1 + i)⁶ = ((1 + i)²)³ = (2i)³ = 8i³ = −8i** ✔.

=== H53 | Hoja, ejercicio 53 | Elegir el método
nivel: 2
pide: (1 + i)²⁰, (−1 + i)³⁰ y (2 − 2i)²
resultado: **−1024 · 2¹⁵ i = 32768i · −8i**
--- enunciado
Calcula aplicando el método más apropiado (en polar o en binómica) y da el resultado en binómica:

a) **(1 + i)²⁰**   b) **(−1 + i)³⁰**   c) **(2 − 2i)²**
--- pista Haz el dibujo
Dibuja las bases: 1 + i a 45°, −1 + i a 135°, 2 − 2i a 315°.

[[dibujo:argand|{"lim":3,"z":[{"p":[1,1],"t":"1 + i"},{"p":[-1,1],"t":"−1 + i","k":"n"},{"p":[2,-2],"t":"2 − 2i","k":"fr"}]}|Las tres tienen el ángulo de referencia de 45°.]]
--- pista Qué método
a) y b) en polar (exponentes grandes); c) en binómica (es un cuadrado).
--- solucion
a) **(√2_(45°))²⁰ = 2¹⁰_(900°) = 1024_(180°) = −1024** (900° = 720° + 180°).

b) **(√2_(135°))³⁰ = 2¹⁵_(4050°) = 2¹⁵_(90°) = 2¹⁵ i = 32768i** (4050° = 11·360° + 90°).

c) **(2 − 2i)² = 4 − 8i + 4i² = −8i**.

=== L10·12 | Libro, capítulo 10, ejercicio 12 | (1 + i)¹⁰ con De Moivre
nivel: 2
pide: (1 + i)¹⁰ con De Moivre
resultado: **32i**
--- enunciado
Usa la fórmula de De Moivre para hallar el valor de **(1 + i)¹⁰**.
--- pista Haz el dibujo
10·45° = 450° = 360° + 90°.

[[dibujo:argand|{"lim":[-3,3,-1,34],"ticks":0,"rejilla":false,"z":[{"p":[1,1],"t":"1 + i"},{"p":[0,32],"t":"32i","k":"fr","pos":"e"}]}|Módulo 2⁵ = 32 y ángulo 90°.]]
--- pista Forma trigonométrica
1 + i = √2(cos(π/4) + i sen(π/4)).
--- solucion
**(1 + i)¹⁰ = (√2)¹⁰ (cos(10π/4) + i sen(10π/4)) = 32(cos(5π/2) + i sen(5π/2)) = 32(0 + i) = 32i**

=== L10·13b | Libro, capítulo 10, ejercicio 13b–c | Potencias de 1 − i√3
nivel: 3
pide: Menor n con zⁿ real positivo, y (1 − i√3)¹⁵
resultado: **b) n = 6 · c) −32768**
--- enunciado
Con **z = 1 − i√3 = 2 cis(−π/3)** (ejercicio L10·13a):

b) Halla el menor n tal que **zⁿ ∈ ℝ⁺**.

c) Halla el valor de **(1 − i√3)¹⁵**.
--- pista Haz el dibujo
Cada potencia gira −60°. ¿Cuántos giros hacen falta para volver al eje real positivo?

[[dibujo:argand|{"lim":[-9,4,-9,4],"ticks":2,"z":[{"p":[1,-1.732],"t":"z"},{"p":[-2,-3.464],"t":"z²","k":"n"},{"p":[-8,0],"t":"z³","k":"v","pos":"n"}]}|z³ = −8: tres giros de −60° son media vuelta. Seis, la vuelta entera.]]
--- pista Plantea
zⁿ = 2ⁿ cis(−nπ/3): real positivo si −nπ/3 es múltiplo de 2π.
--- solucion
b) **zⁿ = 2ⁿ cis(−nπ/3)**. Es real positivo si **nπ/3 = 2kπ ⟹ n = 6k**: el menor es **n = 6** (z⁶ = 64).

c) **z¹⁵ = 2¹⁵ cis(−15π/3) = 2¹⁵ cis(−5π) = 2¹⁵ cis(π) = −32768**

=== L10·11 | Libro, capítulo 10, ejercicio 11 | Tres operaciones en cis
nivel: 3
pide: z₁z₂, (z₁/z₂)³ y (z₁²)* con z₁ = 4 cis(−π/3), z₂ = 3 cis(5π/6)
resultado: **a) 12i · b) (64/27)i · c) −8 + 8√3 i**
--- enunciado
Dados **z₁ = 4 cis(−π/3)** y **z₂ = 3 cis(5π/6)**, halla en la forma a + bi:

a) z₁z₂   b) (z₁/z₂)³   c) (z₁²)* (el conjugado de z₁²)
--- pista Haz el dibujo
Dibuja z₁ y z₂. Sus ángulos suman −π/3 + 5π/6 = π/2.

[[dibujo:argand|{"lim":[-4,4,-4,13],"ticks":2,"z":[{"p":[2,-3.464],"t":"z₁"},{"p":[-2.598,1.5],"t":"z₂","k":"n"},{"p":[0,12],"t":"z₁z₂ = 12i","k":"fr","pos":"e"}]}|Módulo 12 y ángulo π/2.]]
--- pista Conjugado en polar
El conjugado de ρ cis θ es ρ cis(−θ).
--- solucion
a) **z₁z₂ = 12 cis(−π/3 + 5π/6) = 12 cis(π/2) = 12i**

b) **z₁/z₂ = (4/3) cis(−π/3 − 5π/6) = (4/3) cis(−7π/6)**, y al cubo **(64/27) cis(−7π/2) = (64/27) cis(π/2) = (64/27)i** (−7π/2 + 4π = π/2).

c) **z₁² = 16 cis(−2π/3)**, y su conjugado **16 cis(2π/3) = 16(−1/2) + 16(√3/2)i = −8 + 8√3 i**.

=== L10·17 | Libro, capítulo 10, ejercicio 17 | (√3 + i)ⁿ + (√3 − i)ⁿ
nivel: 3
pide: (√3 + i)/(√3 − i) en forma exponencial, y (√3 + i)⁸ + (√3 − i)⁸
resultado: **a) e^(iπ/3) · b) 2ⁿ⁺¹ cos(nπ/6) · −256**
--- enunciado
a) Escribe **(√3 + i)/(√3 − i)** en la forma re^(iθ), con 0 ≤ θ ≤ 2π.

b) i) Demuestra que, para n ∈ ℤ⁺, **(√3 + i)ⁿ + (√3 − i)ⁿ = 2ⁿ⁺¹ cos(nπ/6)**.

ii) Halla **(√3 + i)⁸ + (√3 − i)⁸**.
--- pista Haz el dibujo
√3 + i y √3 − i son conjugados: módulo 2 y ángulos ±π/6.

[[dibujo:argand|{"lim":2.5,"z":[{"p":[1.732,1],"t":"√3 + i"},{"p":[1.732,-1],"t":"√3 − i","k":"n"},{"p":[1,1.732],"t":"cociente: 1 con π/3","k":"fr","pos":"no"}]}|El cociente tiene módulo 1 y ángulo π/6 − (−π/6) = π/3.]]
--- pista La suma de conjugados
Las dos potencias son conjugadas: su suma es el doble de la parte real.
--- solucion
a) **√3 + i = 2e^(iπ/6)** y **√3 − i = 2e^(−iπ/6)**, así que el cociente es **e^(iπ/3)** (r = 1, θ = π/3).

b) i) **(√3 + i)ⁿ + (√3 − i)ⁿ = 2ⁿ[cis(nπ/6) + cis(−nπ/6)] = 2ⁿ·2 cos(nπ/6) = 2ⁿ⁺¹ cos(nπ/6)**, porque las partes imaginarias se anulan (el seno es impar) y las reales se suman (el coseno es par).

ii) Con n = 8: **2⁹ cos(8π/6) = 512 cos(4π/3) = 512(−1/2) = −256**.
