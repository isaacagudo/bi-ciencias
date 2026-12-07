---
slug: igualdad
titulo: Igualdad de complejos y ecuaciones
nombre: Igualar partes reales e imaginarias
corto: Ecuaciones
eyebrow: Apartado 5 · diapositivas 21, 26 y 37
desc: Dos complejos son iguales si coinciden sus partes reales y sus partes imaginarias: cada ecuación compleja son dos ecuaciones reales.
icono: complejo
---
## Idea clave: una ecuación compleja son dos reales

**a + bi = c + di ⟺ a = c y b = d**

Así se resuelven ecuaciones con parámetros reales, ecuaciones en z = a + bi y raíces cuadradas:

- **Real**: la parte imaginaria vale 0. **Imaginario puro**: la parte real vale 0.
- **Raíz cuadrada** de c + di: se busca (a + bi)² = c + di ⟹ **a² − b² = c, 2ab = d**. Ayuda añadir **a² + b² = |c + di|**.

> **¿Por qué dos ecuaciones?** Porque 1 e i son «independientes»: a + bi = 0 solo si a = 0 y b = 0 (si b ≠ 0, i = −a/b sería real).

## Ejemplo · ¿Para qué x es (x + i)(1 + i) real?

**(x + i)(1 + i) = x + xi + i − 1 = (x − 1) + (x + 1)i**. Real ⟺ **x + 1 = 0 ⟺ x = −1**, y vale −2.

=== H4 | Hoja, ejercicio 4 | Igualar partes
nivel: 1
pide: x e y con (2 + xi) + (y + 3i) = 7 + 4i
resultado: **x = 1, y = 5**
--- enunciado
Calcula x e y para que **(2 + xi) + (y + 3i) = 7 + 4i**.
--- pista Haz el dibujo
Dibuja 2 + xi y y + 3i sumándose con el paralelogramo hasta 7 + 4i (con los valores que obtengas).

[[dibujo:argand|{"lim":[-1,8,-1,5],"z":[{"p":[2,1],"t":"2 + i"},{"p":[5,3],"t":"5 + 3i","k":"n"},{"p":[7,4],"t":"7 + 4i","k":"fr"}],"paral":[0,1]}|2 + i más 5 + 3i da 7 + 4i.]]
--- pista Agrupa
(2 + y) + (x + 3)i = 7 + 4i.
--- solucion
**(2 + y) + (x + 3)i = 7 + 4i ⟹ 2 + y = 7 y x + 3 = 4 ⟹ y = 5, x = 1**

=== B6 | Nuevo | Una ecuación con el conjugado
nivel: 2
pide: Resolver 2z + z̄ = 6 − 2i
resultado: **z = 2 − 2i**
--- enunciado
Resuelve **2z + z̄ = 6 − 2i**.
--- pista Haz el dibujo
Dibuja la solución z, su conjugado y 2z: comprueba que 2z + z̄ cae en 6 − 2i.

[[dibujo:argand|{"lim":[-1,7,-5,3],"z":[{"p":[2,-2],"t":"z"},{"p":[2,2],"t":"z̄","k":"n"},{"p":[4,-4],"t":"2z","k":"v"},{"p":[6,-2],"t":"2z + z̄","k":"fr"}],"paral":[2,1]}|4 − 4i más 2 + 2i da 6 − 2i.]]
--- pista z = a + bi
Con z̄ no se puede despejar z directamente: escribe z = a + bi y z̄ = a − bi.
--- solucion
**2(a + bi) + (a − bi) = 3a + bi = 6 − 2i ⟹ 3a = 6, b = −2**

**z = 2 − 2i**

> **¿Por qué no se puede despejar como antes?** Porque z̄ no es un múltiplo de z: hay que pasar a las partes real e imaginaria.

=== H14 | Hoja, ejercicio 14 | Real o imaginario puro
nivel: 2
pide: m para que (m − 2i)(2 + 4i) sea real o imaginario puro
resultado: **Real: m = 1, z = 10 · Imaginario puro: m = −4, z = −20i**
--- enunciado
¿Cuánto ha de valer m para que **z = (m − 2i)(2 + 4i)** sea un número real? ¿E imaginario puro? ¿De qué números se trata?
--- pista Haz el dibujo
Los reales están en el eje horizontal y los imaginarios puros en el vertical. Dibuja z para m = 1 y para m = −4.

[[dibujo:argand|{"lim":[-12,12,-22,4],"ticks":4,"z":[{"p":[10,0],"t":"m = 1: 10","pos":"n"},{"p":[0,-20],"t":"m = −4: −20i","k":"fr","pos":"e"}]}|Uno cae en el eje real y el otro en el imaginario.]]
--- pista Desarrolla
z = (2m + 8) + (4m − 4)i.
--- solucion
**z = 2m + 4mi − 4i − 8i² = (2m + 8) + (4m − 4)i**

- Real: **4m − 4 = 0 ⟹ m = 1**, y **z = 10**.
- Imaginario puro: **2m + 8 = 0 ⟹ m = −4**, y **z = −20i**.

=== H17 | Hoja, ejercicio 17 | Dos incógnitas en un cociente
nivel: 2
pide: x e y con (3 − xi)/(1 + 2i) = y + 2i
resultado: **x = −16, y = 7**
--- enunciado
Halla x e y de modo que **(3 − xi)/(1 + 2i) = y + 2i**.
--- pista Haz el dibujo
Con la solución, dibuja 1 + 2i, y + 2i = 7 + 2i y su producto 3 + 16i.

[[dibujo:argand|{"lim":[-1,9,-1,17],"ticks":2,"z":[{"p":[1,2],"t":"1 + 2i"},{"p":[7,2],"t":"7 + 2i","k":"n"},{"p":[3,16],"t":"3 + 16i","k":"fr"}]}|(7 + 2i)(1 + 2i) = 3 + 16i.]]
--- pista Quita el denominador
Mejor que dividir: 3 − xi = (y + 2i)(1 + 2i).
--- solucion
**3 − xi = (y + 2i)(1 + 2i) = y + 2yi + 2i + 4i² = (y − 4) + (2y + 2)i**

Igualando: **y − 4 = 3 ⟹ y = 7** y **−x = 2y + 2 = 16 ⟹ x = −16**.

> **¿Por qué multiplicar en vez de dividir?** Las incógnitas quedan en un producto sencillo y no aparecen fracciones.

=== D26·8 | Diapositiva 26, ejercicio 8 | La raíz cuadrada de 7 − 24i
nivel: 2
pide: √(7 − 24i)
resultado: **±(4 − 3i)**
--- enunciado
Calcula **√(7 − 24i)**.
--- pista Haz el dibujo
Las dos raíces son opuestas (simétricas respecto al origen) y su ángulo es la mitad del de 7 − 24i.

[[dibujo:argand|{"lim":[-26,26,-26,26],"ticks":8,"rejilla":false,"z":[{"p":[7,-24],"t":"7 − 24i","k":"n"},{"p":[4,-3],"t":"4 − 3i","k":"fr"},{"p":[-4,3],"t":"−4 + 3i","k":"fr"}]}|Dos raíces opuestas, de módulo √25 = 5.]]
--- pista Plantea (a + bi)² = 7 − 24i
a² − b² = 7 y 2ab = −24. Añade a² + b² = |7 − 24i| = 25.
--- solucion
**(a + bi)² = a² − b² + 2abi = 7 − 24i ⟹ a² − b² = 7, ab = −12**

Además **a² + b² = |7 − 24i| = √(49 + 576) = 25**. Sumando: **2a² = 32 ⟹ a = ±4**, y **b = −12/a = ∓3**.

**√(7 − 24i) = ±(4 − 3i)**. Comprobación: (4 − 3i)² = 16 − 24i − 9 = 7 − 24i ✔.

> **¿Por qué a² + b² = 25?** Porque |w²| = |w|², así que |w|² = |7 − 24i| = 25. Ahorra resolver una bicuadrada.

=== H21 | Hoja, ejercicio 21 | Dos complejos con tres pistas
nivel: 3
pide: Diferencia real, suma con parte real 1 y producto −7 + i
resultado: **3 + i y −2 + i**
--- enunciado
Halla dos complejos sabiendo que su diferencia es un número real, su suma tiene parte real igual a 1 y su producto es **−7 + i**.
--- pista Haz el dibujo
Si la diferencia es real, los dos están a la misma altura: tienen la misma parte imaginaria.

[[dibujo:argand|{"lim":[-3,4,-1,3],"z":[{"p":[3,1],"t":"3 + i"},{"p":[-2,1],"t":"−2 + i","k":"n"}],"seg":[[0,1,{"k":"fr","dash":true}]]}|Misma altura: la diferencia, 5, es real.]]
--- pista Plantea
z₁ = a + bi, z₂ = c + bi, con a + c = 1. Desarrolla el producto e iguala a −7 + i.
--- solucion
**z₁z₂ = (ac − b²) + b(a + c)i = (ac − b²) + bi**, porque a + c = 1.

Igualando a −7 + i: **b = 1** y **ac − 1 = −7 ⟹ ac = −6**. Con a + c = 1: a y c son las raíces de t² − t − 6 = 0, **t = 3 o t = −2**.

**z₁ = 3 + i, z₂ = −2 + i** (o al revés).

=== L3·14 | Libro, capítulo 3, ejercicio 14 | ω² = 77 − 36i
nivel: 3
pide: Los ω ∈ ℂ con ω² = 77 − 36i
resultado: **ω = ±(9 − 2i)**
--- enunciado
Halla los posibles valores de **ω ∈ ℂ** que cumplen **ω² = 77 − 36i**.
--- pista Haz el dibujo
Dos soluciones opuestas, de módulo √85 (porque |77 − 36i| = 85).

[[dibujo:argand|{"lim":[-80,80,-80,80],"ticks":20,"rejilla":false,"z":[{"p":[77,-36],"t":"77 − 36i","k":"n"},{"p":[9,-2],"t":"9 − 2i","k":"fr","pos":"n"},{"p":[-9,2],"t":"−9 + 2i","k":"fr","pos":"o"}]}|Las raíces son mucho más cortas: módulo √85 ≈ 9,2.]]
--- pista Tres ecuaciones
a² − b² = 77, ab = −18 y a² + b² = |77 − 36i| = √(77² + 36²).
--- solucion
**ω = a + bi ⟹ a² − b² = 77, 2ab = −36**, y **a² + b² = √(5929 + 1296) = √7225 = 85**.

Sumando: **2a² = 162 ⟹ a = ±9**; restando: **2b² = 8 ⟹ b = ±2**, con ab = −18 < 0 (signos contrarios).

**ω = 9 − 2i** o **ω = −9 + 2i**, es decir, **ω = ±(9 − 2i)**.

=== L3·8 | Libro, capítulo 3, ejercicio 8 | Un sistema con conjugados
nivel: 3
pide: z y ω con z̄ − iω = 3 y ω̄ + iz = 6 − i
resultado: **z = 1 − 3i, ω = 3 + 2i**
--- enunciado
Halla los complejos z y ω tales que **z̄ − iω = 3** y **ω̄ + iz = 6 − i**.
--- pista Haz el dibujo
Dibuja la solución: z, ω y los pasos iω y iz (giros de 90°).

[[dibujo:argand|{"lim":[-4,4,-4,4],"z":[{"p":[1,-3],"t":"z"},{"p":[3,2],"t":"ω","k":"n"},{"p":[-2,3],"t":"iω","k":"v"},{"p":[3,1],"t":"iz","k":"fr","pos":"se"}]}|iω e iz son z y ω girados 90°.]]
--- pista Cuatro incógnitas reales
z = a + bi, ω = c + di. Entonces z̄ = a − bi, iω = −d + ci, ω̄ = c − di, iz = −b + ai.
--- solucion
Primera: **(a + d) + (−b − c)i = 3 ⟹ a + d = 3, b + c = 0**.

Segunda: **(c − b) + (a − d)i = 6 − i ⟹ c − b = 6, a − d = −1**.

De a + d = 3 y a − d = −1: **a = 1, d = 2**. De b + c = 0 y c − b = 6: **c = 3, b = −3**.

**z = 1 − 3i** y **ω = 3 + 2i**. Comprobación: (1 + 3i) − i(3 + 2i) = 1 + 3i − 3i + 2 = 3 ✔.

=== L3·18 | Libro, capítulo 3, ejercicio 18 (y diapositiva 37) | ωz̄ − zω̄ es imaginario puro
nivel: 3
pide: Demostrar que ωz̄ − zω̄ es imaginario puro
resultado: **ωz̄ − zω̄ = 2i·Im(ωz̄)**, con parte real 0
--- enunciado
Demuestra que **ωz̄ − zω̄** es imaginario puro para todo ω, z ∈ ℂ.
--- pista Haz el dibujo
Llama w = ωz̄. El otro término, zω̄, es su conjugado. ¿Qué pasa al restar un complejo y su conjugado?

[[dibujo:argand|{"lim":4,"z":[{"p":[3,2],"t":"w"},{"p":[3,-2],"t":"w̄","k":"n"},{"p":[0,4],"t":"w − w̄ = 4i","k":"fr","pos":"e"}]}|Se cancelan las partes reales y se duplica la imaginaria.]]
--- pista Conjugado de un producto
El conjugado de un producto es el producto de los conjugados: conj(ωz̄) = ω̄·z.
--- solucion
Sea **w = ωz̄**. Como el conjugado de un producto es el producto de los conjugados, **w̄ = ω̄·z = zω̄**. Entonces

**ωz̄ − zω̄ = w − w̄ = (a + bi) − (a − bi) = 2bi**

que tiene parte real 0: es **imaginario puro** (o 0, si b = 0).

> **¿Se puede hacer con letras?** Sí: con ω = p + qi y z = r + si, ωz̄ = (pr + qs) + (qr − ps)i y zω̄ = (pr + qs) − (qr − ps)i. Al restar queda 2(qr − ps)i.
