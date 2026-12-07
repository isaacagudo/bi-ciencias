---
slug: gauss
titulo: El método de Gauss
nombre: Sistemas 3 × 3 por Gauss
corto: Gauss
eyebrow: Apartado 2 · diapositivas 36 a 38
desc: Con operaciones por filas se hacen ceros debajo de la diagonal hasta tener un sistema escalonado, que se resuelve de abajo arriba.
icono: gauss
---
## Idea clave: escalonar

Se escribe la **matriz ampliada** (coeficientes | términos independientes) y se hacen ceros por debajo de la diagonal con tres operaciones que no cambian las soluciones:

1. Intercambiar dos filas.
2. Multiplicar una fila por un número distinto de 0.
3. Sumar a una fila un múltiplo de otra: **Fᵢ − kFⱼ**.

Cuando el sistema está **escalonado**, se despeja z en la última ecuación, luego y, luego x. La última fila dice qué tipo de sistema es:

| Última fila | Tipo |
| --- | --- |
| 0 0 c \| d con c ≠ 0 | SCD |
| 0 0 0 \| 0 | SCI |
| 0 0 0 \| d con d ≠ 0 | SI |

[[figura:matriz|{"m":[[1,-2,-3,0],[0,1,1,1],[0,0,8,-8]],"ops":["","","F₃ − 9F₂"]}|D37·4 escalonado: 8z = −8 ⟹ z = −1, y + z = 1 ⟹ y = 2, x − 2y − 3z = 0 ⟹ x = 1.]]

> **¿Por qué no cambian las soluciones?** Porque si (x, y, z) cumple dos ecuaciones, cumple también cualquier combinación de ellas, y la operación se puede deshacer.

=== S3 | Nuevo | Un 3 × 3 para empezar
nivel: 1
pide: Resolver x + y + z = 6, x − y + z = 2, 2x + y − z = 1
resultado: **x = 1, y = 2, z = 3**
--- enunciado
Resuelve por Gauss: **x + y + z = 6**, **x − y + z = 2**, **2x + y − z = 1**.
--- pista Haz el dibujo
Escribe la matriz ampliada y haz ceros en la primera columna con F₂ − F₁ y F₃ − 2F₁.

[[dibujo:matriz|{"m":[[1,1,1,6],[0,-2,0,-4],[0,-1,-3,-11]],"ops":["","F₂ − F₁","F₃ − 2F₁"],"marcar":[[1,0],[2,0]]}|La segunda fila ya da y.]]
--- pista Sigue
−2y = −4 da y = 2; con eso, −y − 3z = −11.
--- solucion
**F₂ − F₁: −2y = −4 ⟹ y = 2**. **F₃ − 2F₁: −y − 3z = −11 ⟹ 3z = 9 ⟹ z = 3**. De la primera, **x = 6 − 2 − 3 = 1**.

Solución **(1, 2, 3)**. Comprobación: 2 + 2 − 3 = 1 ✔.

=== D37·4 | Diapositiva 37, ejercicio 4 | Gauss completo
nivel: 2
pide: Resolver 2x + y − z = 5, x − 2y − 3z = 0, 5x − y + 2z = 1
resultado: **x = 1, y = 2, z = −1**
--- enunciado
Resuelve por Gauss: **2x + y − z = 5**, **x − 2y − 3z = 0**, **5x − y + 2z = 1**.
--- pista Haz el dibujo
Pon arriba la fila que empieza por 1 (intercambia F₁ y F₂) y haz ceros en la primera columna.

[[dibujo:matriz|{"m":[[1,-2,-3,0],[0,5,5,5],[0,9,17,1]],"ops":["","F₂ − 2F₁","F₃ − 5F₁"],"marcar":[[1,0],[2,0]]}|Después del intercambio y los dos primeros ceros.]]
--- pista Simplifica
Divide F₂ entre 5: 0 1 1 | 1. Luego F₃ − 9F₂.
--- solucion
Intercambiando: **(1, −2, −3 | 0), (2, 1, −1 | 5), (5, −1, 2 | 1)**.

**F₂ − 2F₁ = (0, 5, 5 | 5)**, que dividida entre 5 es **(0, 1, 1 | 1)**. **F₃ − 5F₁ = (0, 9, 17 | 1)**.

**F₃ − 9F₂ = (0, 0, 8 | −8) ⟹ z = −1**. Entonces **y = 1 − z = 2** y **x = 2y + 3z = 4 − 3 = 1**.

Solución **(1, 2, −1)**. Comprobación en la tercera: 5 − 2 − 2 = 1 ✔.

=== D38·1 | Diapositiva 38, ejercicio 1 | Un 3 × 3 sin solución
nivel: 2
pide: Resolver x + y + z = 4, −x + 2y − z = 0, 2x − y + 2z = 0
resultado: **Incompatible** (sale 0 = −4)
--- enunciado
Resuelve por Gauss: **x + y + z = 4**, **−x + 2y − z = 0**, **2x − y + 2z = 0**.
--- pista Haz el dibujo
Haz ceros en la primera columna y mira las dos filas que quedan.

[[dibujo:matriz|{"m":[[1,1,1,4],[0,3,0,4],[0,0,0,-4]],"ops":["","F₂ + F₁","F₃ − 2F₁ + F₂"],"marcar":[[2,3]]}|La última fila dice 0 = −4.]]
--- pista Sigue
F₂ + F₁ = (0, 3, 0 | 4) y F₃ − 2F₁ = (0, −3, 0 | −8). Súmalas.
--- solucion
**F₂ + F₁ = (0, 3, 0 | 4)** y **F₃ − 2F₁ = (0, −3, 0 | −8)**. Sumando estas dos: **(0, 0, 0 | −4)**, es decir, **0 = −4**: el sistema es **incompatible**.

> **¿Qué significa?** La segunda dice 3y = 4 y la tercera, −3y = −8: piden dos valores distintos de y a la vez.

=== S4 | Nuevo | Infinitas soluciones
nivel: 2
pide: Resolver x + y + z = 2, x − y + 2z = 1, 2x + 3z = 3
resultado: **SCI: x = (3 − 3t)/2, y = (1 + t)/2, z = t**
--- enunciado
Resuelve por Gauss: **x + y + z = 2**, **x − y + 2z = 1**, **2x + 3z = 3**.
--- pista Haz el dibujo
Haz ceros en la primera columna; las dos filas que quedan son iguales.

[[dibujo:matriz|{"m":[[1,1,1,2],[0,-2,1,-1],[0,0,0,0]],"ops":["","F₂ − F₁","F₃ − 2F₁ − F₂"],"marcar":[[2,0],[2,1],[2,2],[2,3]]}|Una fila de ceros: 0 = 0.]]
--- pista Parámetro
Con dos ecuaciones y tres incógnitas, llama z = t y despeja y y x en función de t.
--- solucion
**F₂ − F₁ = (0, −2, 1 | −1)** y **F₃ − 2F₁ = (0, −2, 1 | −1)**: iguales, así que **F₃ − 2F₁ − (F₂ − F₁)** da **0 = 0**. Es **SCI**.

Con **z = t**: **−2y + t = −1 ⟹ y = (1 + t)/2** y **x = 2 − y − z = (3 − 3t)/2**.

Por ejemplo, t = 1 da (0, 1, 1): 0 + 1 + 1 = 2 ✔, 0 − 1 + 2 = 1 ✔, 0 + 3 = 3 ✔.

> **¿Por qué ha pasado?** La tercera ecuación es la suma de las dos primeras: no aporta información nueva.

=== L3·6 | Libro, capítulo 3, ejercicio 6 | Primero ordenar
nivel: 3
pide: Resolver 3x + z = 2y + 1, 6x + 8y = 3z + 6, 4y − 7z = 12x + 4
resultado: **x = 2/3, y = −1/2, z = −2**
--- enunciado
Resuelve el sistema: **3x + z = 2y + 1**, **6x + 8y = 3z + 6**, **4y − 7z = 12x + 4**.
--- pista Haz el dibujo
Primero pasa las incógnitas a la izquierda y escribe la matriz ampliada.

[[dibujo:matriz|{"m":[[3,-2,1,1],[0,12,-5,4],[0,0,-14,28]],"ops":["","F₂ − 2F₁","3(F₃ + 4F₁) + F₂"],"marcar":[[2,2]]}|−14z = 28 ⟹ z = −2.]]
--- pista Ordenado
3x − 2y + z = 1; 6x + 8y − 3z = 6; −12x + 4y − 7z = 4.
--- solucion
Ordenado: **(3, −2, 1 | 1), (6, 8, −3 | 6), (−12, 4, −7 | 4)**.

**F₂ − 2F₁ = (0, 12, −5 | 4)** y **F₃ + 4F₁ = (0, −4, −3 | 8)**. Multiplicando esta por 3 y sumando F₂: **(0, 0, −14 | 28) ⟹ z = −2**.

**12y + 10 = 4 ⟹ y = −1/2** y **3x + 1 − 2 = 1 ⟹ x = 2/3**.

Solución **(2/3, −1/2, −2)**. Comprobación en la tercera original: 4(−1/2) − 7(−2) = 12 = 12(2/3) + 4 ✔.
