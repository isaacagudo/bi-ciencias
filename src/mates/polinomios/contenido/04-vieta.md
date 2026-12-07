---
slug: suma-producto-raices
titulo: Suma y producto de las raíces
nombre: Relaciones de Cardano-Vieta
corto: Cardano-Vieta
eyebrow: Apartado 4 · diapositivas 33 y 34
desc: La suma de las raíces es −aₙ₋₁/aₙ y el producto, (−1)ⁿa₀/aₙ, sin necesidad de calcularlas.
icono: vieta
---
## Idea clave: mirar los coeficientes

Para **f(x) = aₙxⁿ + aₙ₋₁xⁿ⁻¹ + … + a₁x + a₀** con raíces x₁, …, xₙ (diapositiva 33):

**x₁ + x₂ + … + xₙ = −aₙ₋₁/aₙ**

**x₁·x₂·…·xₙ = (−1)ⁿ a₀/aₙ**

En grado 2: **x₁ + x₂ = −b/a** y **x₁x₂ = c/a**. En grado 3 hay una más: **x₁x₂ + x₁x₃ + x₂x₃ = a₁/a₃**.

> **¿De dónde salen?** De desarrollar aₙ(x − x₁)…(x − xₙ): el coeficiente de xⁿ⁻¹ es −aₙ(x₁ + … + xₙ) y el término independiente, aₙ(−x₁)…(−xₙ) = (−1)ⁿaₙx₁…xₙ.

## Ejemplo · Sin resolver x³ − 6x² + 11x − 6

Suma **6**, producto **(−1)³(−6)/1 = 6**. Efectivamente, las raíces son 1, 2 y 3: suman 6 y multiplican 6.

=== Q4 | Nuevo | Adivinar las raíces
nivel: 1
pide: Suma y producto de las raíces de x² − 7x + 10, y deducirlas
resultado: **Suma 7 · producto 10 · raíces 2 y 5**
--- enunciado
Sin usar la fórmula, halla la suma y el producto de las raíces de **x² − 7x + 10 = 0** y deduce cuáles son.
--- pista Haz el dibujo
La parábola corta al eje X en dos enteros positivos.

[[dibujo:geo|{"ejes":{"x":[-1,7],"y":[-3,8]},"pts":{"A":[2,0],"B":[5,0]},"el":[["curva","x*x-7*x+10",-1,7,{"k":"p"}],["pt","A","no","2"],["pt","B","ne","5"]],"alto":240}|Raíces 2 y 5.]]
--- pista Dos números
Que sumen 7 y multipliquen 10.
--- solucion
**x₁ + x₂ = −(−7)/1 = 7** y **x₁x₂ = 10/1 = 10**. Dos números que suman 7 y multiplican 10: **2 y 5**.

=== D34·6 | Diapositiva 34, ejercicio 6 | Sin calcular las raíces
nivel: 2
pide: x₁ + x₂ + x₃, x₁x₂x₃ y 1/(x₁x₂) + 1/(x₁x₃) + 1/(x₂x₃) para 3x³ + 5x² + 2x − 4
resultado: **−5/3 · 4/3 · −5/4**
--- enunciado
Dada **3x³ + 5x² + 2x − 4 = 0** con raíces x₁, x₂, x₃, calcula sin hallar las raíces:

a) x₁ + x₂ + x₃   b) x₁x₂x₃   c) 1/(x₁x₂) + 1/(x₁x₃) + 1/(x₂x₃)
--- pista Haz el dibujo
La gráfica corta al eje X una sola vez (cerca de 0,6): las otras dos raíces son complejas conjugadas. Las fórmulas valen igual.

[[dibujo:geo|{"ejes":{"x":[-2.5,1.5],"y":[-8,8],"ky":2.5},"pts":{"A":[0.609,0]},"el":[["curva","3*x*x*x+5*x*x+2*x-4",-2.5,1.5,{"k":"p"}],["pt","A","se","x₁ ≈ 0,61"]],"alto":240}|Una raíz real y dos complejas.]]
--- pista Común denominador
1/(x₁x₂) + 1/(x₁x₃) + 1/(x₂x₃) = (x₃ + x₂ + x₁)/(x₁x₂x₃).
--- solucion
a) **x₁ + x₂ + x₃ = −5/3**

b) **x₁x₂x₃ = (−1)³(−4)/3 = 4/3**

c) **(x₁ + x₂ + x₃)/(x₁x₂x₃) = (−5/3)/(4/3) = −5/4**

=== L3·17 | Libro, capítulo 3, ejercicio 17 | Grado 4 y grado 5
nivel: 2
pide: Suma y producto de las raíces de 5x⁴ − 4x³ + 3x² + 2x − 1 y de 5x⁵ − 4x⁴ + 3x³ + 2x² − 7x + 10
resultado: **a) 4/5 y −1/5 · b) 4/5 y −2**
--- enunciado
Halla la suma y el producto de las raíces de cada función:

a) **f(x) = 5x⁴ − 4x³ + 3x² + 2x − 1**   b) **g(x) = 5x⁵ − 4x⁴ + 3x³ + 2x² − 7x + 10**
--- pista Haz el dibujo
Escribe en una tabla aₙ, aₙ₋₁, a₀ y el signo (−1)ⁿ de cada uno.

[[dibujo:geo|{"pts":{},"el":[["txt",[0,2],"f: n = 4 · aₙ = 5 · aₙ₋₁ = −4 · a₀ = −1",{"pos":"e","d":0,"k":"p"}],["txt",[0,1],"g: n = 5 · aₙ = 5 · aₙ₋₁ = −4 · a₀ = 10",{"pos":"e","d":0,"k":"n"}]],"caja":[-0.2,13,0.4,2.6],"alto":120}|Los datos que hacen falta.]]
--- pista Signo
(−1)⁴ = 1 y (−1)⁵ = −1.
--- solucion
a) **Suma = −(−4)/5 = 4/5** y **producto = (−1)⁴(−1)/5 = −1/5**.

b) **Suma = −(−4)/5 = 4/5** y **producto = (−1)⁵·10/5 = −2**.

=== L3·7 | Libro, capítulo 3, ejercicio 7 | Conocido el cuadrado
nivel: 3
pide: Grado de f si (f(x))² = 9x⁴ + 12x³ − 26x² − 20x + 25, y 1/α + 1/β
resultado: **a) grado 2 · b) 1/α + 1/β = 2/5**
--- enunciado
El polinomio f cumple **(f(x))² = 9x⁴ + 12x³ − 26x² − 20x + 25**.

a) ¿Cuál es el grado de f?   b) Si α y β son los ceros de f, halla **1/α + 1/β**.
--- pista Haz el dibujo
Prueba f = 3x² + bx + c y desarrolla su cuadrado: los coeficientes tienen que coincidir.

[[dibujo:geo|{"ejes":{"x":[-2.5,2],"y":[-7,10],"ky":2},"pts":{"A":[-1.667,0],"B":[1,0]},"el":[["curva","3*x*x+2*x-5",-2.5,2,{"k":"p"}],["pt","A","no","α = −5/3"],["pt","B","ne","β = 1"]],"alto":240}|f(x) = 3x² + 2x − 5 tiene ceros −5/3 y 1.]]
--- pista 1/α + 1/β
Es (α + β)/(αβ).
--- solucion
a) El grado de f² es 4, así que **f tiene grado 2**. Con f = 3x² + bx + c: f² = 9x⁴ + 6bx³ + (b² + 6c)x² + 2bcx + c². Igualando: **6b = 12 ⟹ b = 2**, **c² = 25** y **2bc = −20 ⟹ c = −5** (cumple b² + 6c = 4 − 30 = −26 ✔). **f(x) = 3x² + 2x − 5** (o su opuesto).

b) **α + β = −2/3** y **αβ = −5/3**, así que **1/α + 1/β = (α + β)/(αβ) = (−2/3)/(−5/3) = 2/5**.

=== L3·2 | Libro, capítulo 3, ejercicio 2 | Un polinomio de coeficientes enteros
nivel: 3
calculadora: no
pide: z = (1 − i)³ + (1 + i)³, ω = i⁶⁴·i⁶³·…·i¹⁸/(1 − 2i) y el polinomio f
resultado: **z = −4 · ω = 2/5 − (1/5)i · f(x) = 5x³ + 16x² − 15x + 4**
--- enunciado
El polinomio **f(x) = ax³ + bx² + cx + d**, con a, b, c, d ∈ ℤ, tiene dos ceros, z y ω.

a) Demuestra que **z = (1 − i)³ + (1 + i)³ = −4**.

b) Halla **ω = (i⁶⁴ × i⁶³ × … × i¹⁸)/(1 − 2i)** en la forma a + bi.

c) Halla el polinomio f con coeficientes enteros primos entre sí.
--- pista Haz el dibujo
Dibuja las raíces de f: z = −4 en el eje real y ω con su conjugado (f tiene coeficientes reales).

[[dibujo:argand|{"lim":[-5,1.5,-1,1],"ticks":1,"z":[{"p":[-4,0],"t":"z = −4","vec":false,"pos":"n"},{"p":[0.4,-0.2],"t":"ω","vec":false,"k":"fr","pos":"se"},{"p":[0.4,0.2],"t":"ω̄","vec":false,"k":"fr","pos":"ne"}],"ancho":420,"alto":200}|Tres raíces: grado 3.]]
--- pista El exponente de i
El numerador es i elevado a 18 + 19 + … + 64, una suma de 47 términos: (18 + 64)·47/2.
--- solucion
a) **(1 − i)³ = 1 − 3i + 3i² − i³ = −2 − 2i** y **(1 + i)³ = −2 + 2i**: **z = −4**.

b) El exponente es **18 + 19 + … + 64 = (18 + 64)·47/2 = 1927 = 4·481 + 3**, así que el numerador es **i³ = −i**:

**ω = −i/(1 − 2i) = −i(1 + 2i)/5 = (2 − i)/5 = 2/5 − (1/5)i**

c) Por la raíz conjugada, también es raíz **ω̄ = 2/5 + (1/5)i**. Suma de ω y ω̄: 4/5; producto: 4/25 + 1/25 = 1/5. Factor: **x² − (4/5)x + 1/5**, o con enteros, **5x² − 4x + 1**.

**f(x) = (x + 4)(5x² − 4x + 1) = 5x³ + 16x² − 15x + 4**
