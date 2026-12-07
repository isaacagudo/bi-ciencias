---
titulo: Polinomios
corto: Polinomios
eyebrow: Matemáticas · Tema 3 · Sección 5
desc: División de polinomios y Ruffini, teoremas del resto y del factor, teorema fundamental del álgebra, raíces complejas conjugadas y relaciones entre raíces y coeficientes (diapositivas 31 a 34).
portada: Dividir polinomios, teoremas del resto y del factor, el teorema fundamental del álgebra con raíces complejas y la suma y el producto de las raíces.
icono: fundamental
fuentes: los de las diapositivas, «D34·4» = diapositiva 34, ejercicio 4; los de la hoja de 60 ejercicios, «H24» = ejercicio 24; los del libro, «L3·15» = capítulo 3, ejercicio 15 (alguno lleva la etiqueta «Sin calculadora»).
---
## La idea: los complejos completan los polinomios

Un polinomio de grado n con coeficientes reales **f(x) = aₙxⁿ + … + a₁x + a₀** (diapositivas 31 a 33):

1. Se puede **dividir** entre otro: **f = g·q + r**, con grado(r) < grado(g).
2. **Teorema del resto**: el resto de dividir entre (x − p) es **f(p)**. Si f(p) = 0, **(x − p) es un factor**.
3. **Teorema fundamental del álgebra**: tiene exactamente **n raíces en ℂ** (contando repeticiones), y se factoriza **f(x) = aₙ(x − ω₁)(x − ω₂)…(x − ωₙ)**.
4. **Raíz conjugada**: si los coeficientes son reales y ω es raíz, **ω̄ también lo es**.
5. **Cardano-Vieta**: **x₁ + … + xₙ = −aₙ₋₁/aₙ** y **x₁·…·xₙ = (−1)ⁿa₀/aₙ**.

[[figura:argand|{"lim":[-3,4,-4,4],"z":[{"p":[2,0],"t":"2","vec":false,"pos":"n"},{"p":[2,3],"t":"2 + 3i","vec":false},{"p":[2,-3],"t":"2 − 3i","vec":false,"k":"fr"}],"seg":[[1,2,{"k":"eje","dash":true}]]}|x³ − 6x² + 21x − 26 tiene grado 3: tres raíces, una real y dos complejas conjugadas (H1e).]]

[[apartados]]

## Las fórmulas en una tabla

| Qué | Fórmula | Para qué |
| --- | --- | --- |
| División | **f(x) = g(x)·q(x) + r(x)** | Cociente y resto |
| Teorema del resto | **resto de f ÷ (x − p) = f(p)** | Restos sin dividir |
| Con ax − b | **resto de f ÷ (ax − b) = f(b/a)** | Divisores como 2x + 1 |
| Teorema del factor | **f(p) = 0 ⟺ (x − p) divide a f** | Encontrar factores |
| De dos raíces conjugadas | **(x − (a + bi))(x − (a − bi)) = x² − 2ax + a² + b²** | Polinomio con raíces dadas |
| Cardano-Vieta | **Σxᵢ = −aₙ₋₁/aₙ, Πxᵢ = (−1)ⁿa₀/aₙ** | Sin calcular las raíces |

## Errores típicos

| Error | Cómo se ve | Cómo evitarlo |
| --- | --- | --- |
| Olvidar los huecos | Ruffini de x³ − 7x + 6 con 1, −7, 6 | Con 0: 1, 0, −7, 6 |
| Signo de p | f ÷ (x + 2) ⟹ f(2) | Es f(−2) |
| El resto con el grado alto | dividir entre x² y quedar resto x² + 1 | Se sigue hasta grado(r) < grado(g) |
| Raíz conjugada con coeficientes complejos | z² − 2iz − 1 tiene i y −i | Solo vale con coeficientes reales |
| Signo en el producto de raíces | producto = a₀/aₙ siempre | Lleva (−1)ⁿ |

## Vocabulario en inglés

*Polynomial* (polinomio), *degree* (grado), *coefficient* (coeficiente), *quotient / remainder* (cociente / resto), *synthetic division* (Ruffini), *remainder theorem* (teorema del resto), *factor theorem* (teorema del factor), *fundamental theorem of algebra* (teorema fundamental del álgebra), *conjugate root theorem* (teorema de la raíz conjugada), *sum and product of roots* (suma y producto de raíces), *zero* (raíz o cero).

## Los ejercicios, clasificados

[[indice]]
