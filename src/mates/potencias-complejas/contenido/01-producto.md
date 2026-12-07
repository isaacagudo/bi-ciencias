---
slug: producto-polar
titulo: Producto y cociente en forma polar
nombre: Producto, cociente y giros
corto: Producto en polar
eyebrow: Apartado 1 · diapositiva 22
desc: Módulos que se multiplican y argumentos que se suman; multiplicar por un complejo de módulo 1 es girar.
icono: giro
---
## Idea clave: (ρ·ρ′) con (α + β)

**ρ_α · ρ′_β = (ρ·ρ′)_(α + β)** y **ρ_α : ρ′_β = (ρ/ρ′)_(α − β)**

Multiplicar por **1_β** no cambia el módulo: es un **giro** de ángulo β. En particular, multiplicar por **i = 1_(90°)** gira 90°.

[[widget:operacion|{"a":2,"b":1,"c":1,"d":1,"op":"producto"}]]

> **¿Por qué se suman los argumentos?** Con la forma trigonométrica: (cos α + i sen α)(cos β + i sen β) = (cos α cos β − sen α sen β) + i(sen α cos β + cos α sen β) = cos(α + β) + i sen(α + β). Son las fórmulas de la suma del Tema 2. Con la exponencial es aún más claro: e^(iα)·e^(iβ) = e^(i(α + β)).

## Ejemplo · 3 con 150° por 4 con 45°

**3_(150°) · 4_(45°) = 12_(195°) = 12 cos 195° + 12 sen 195° i ≈ −11,59 − 3,11i**

=== M1 | Nuevo | Multiplicar y dividir en polar
nivel: 1
pide: 2 con 30° por 3 con 60°, y 6 con 100° entre 2 con 40°
resultado: **6 con 90° = 6i · 3 con 60° = 3/2 + (3√3/2)i**
--- enunciado
Calcula en forma polar y pasa a binómica: a) **2_(30°) · 3_(60°)**   b) **6_(100°) : 2_(40°)**
--- pista Haz el dibujo
En a), el resultado está girado 30° + 60° = 90°: sobre el eje imaginario.

[[dibujo:argand|{"lim":[-1,7,-1,7],"z":[{"p":[1.732,1],"t":"2₃₀°"},{"p":[1.5,2.598],"t":"3₆₀°","k":"n"},{"p":[0,6],"t":"6₉₀° = 6i","k":"fr","pos":"e"}]}|El producto: módulo 6 y ángulo 90°.]]
--- pista Las reglas
Producto: multiplica módulos y suma ángulos. Cociente: divide módulos y resta ángulos.
--- solucion
a) **2_(30°) · 3_(60°) = 6_(90°) = 6i**

b) **6_(100°) : 2_(40°) = 3_(60°) = 3/2 + (3√3/2)i**

=== M2 | Nuevo | Un giro de 45°
nivel: 1
pide: Girar 2 + 2i un ángulo de 45° alrededor del origen
resultado: **2√2 i**
--- enunciado
Gira **z = 2 + 2i** un ángulo de 45° alrededor del origen. ¿Por qué complejo hay que multiplicar?
--- pista Haz el dibujo
z está a 45°; girado 45° más queda sobre el eje imaginario, con el mismo módulo.

[[dibujo:argand|{"lim":[-1,4,-1,4],"z":[{"p":[2,2],"t":"z = 2 + 2i"},{"p":[0,2.828],"t":"2√2 i","k":"fr","pos":"e"}],"giro":[0,1,"45°"]}|El giro no cambia la longitud.]]
--- pista Un complejo de módulo 1
Girar 45° es multiplicar por 1_(45°) = √2/2 + (√2/2)i.
--- solucion
**z = 2√2_(45°)** y **2√2_(45°) · 1_(45°) = 2√2_(90°) = 2√2 i**.

En binómica: **(2 + 2i)(√2/2 + (√2/2)i) = √2 + √2 i + √2 i − √2 = 2√2 i** ✔.

=== H41a | Hoja, ejercicio 41a | Polar y binómica dan lo mismo
nivel: 1
pide: Comprobar 3 con 30° por 5 con 60° en polar y en binómica
resultado: **15 con 90° = 15i**
--- enunciado
Dados **3_(30°)** y **5_(60°)**, comprueba que su producto en forma polar y en forma binómica da el mismo complejo.
--- pista Haz el dibujo
30° + 60° = 90°: el producto está en el eje imaginario positivo.

[[dibujo:argand|{"lim":[-1,16,-1,16],"ticks":3,"z":[{"p":[2.598,1.5],"t":"3₃₀°"},{"p":[2.5,4.33],"t":"5₆₀°","k":"n"},{"p":[0,15],"t":"15i","k":"fr","pos":"e"}]}|El producto: 15 con 90°.]]
--- pista En binómica
3_(30°) = 3√3/2 + (3/2)i y 5_(60°) = 5/2 + (5√3/2)i.
--- solucion
Polar: **3_(30°) · 5_(60°) = 15_(90°) = 15i**.

Binómica: **(3√3/2 + (3/2)i)(5/2 + (5√3/2)i) = 15√3/4 + (45/4)i + (15/4)i + (15√3/4)i² = (15√3/4 − 15√3/4) + (60/4)i = 15i** ✔.

=== H42 | Hoja, ejercicio 42 | Operar en polar
nivel: 2
pide: 3 con 45° por 2 con 15°, 2 con 106° entre 1 con 61°, y (2 con 40°)³
resultado: **6 con 60° = 3 + 3√3 i · 2 con 45° = √2 + √2 i · 8 con 120° = −4 + 4√3 i**
--- enunciado
Efectúa en forma polar y pasa el resultado a binómica:

a) **3_(45°) · 2_(15°)**   b) **2_(106°) : 1_(61°)**   c) **(2_(40°))³**
--- pista Haz el dibujo
Dibuja los tres resultados: 60°, 45° y 120°.

[[dibujo:argand|{"lim":[-5,4,-1,7],"z":[{"p":[3,5.196],"t":"a: 6₆₀°"},{"p":[1.414,1.414],"t":"b: 2₄₅°","k":"n"},{"p":[-4,6.928],"t":"c: 8₁₂₀°","k":"fr"}]}|Los tres resultados en el plano.]]
--- pista Potencia
(2_(40°))³ = 2³ con 3·40°.
--- solucion
a) **3_(45°) · 2_(15°) = 6_(60°) = 3 + 3√3 i**

b) **2_(106°) : 1_(61°) = 2_(45°) = √2 + √2 i**

c) **(2_(40°))³ = 8_(120°) = −4 + 4√3 i**

=== H43 | Hoja, ejercicio 43 | El factor que falta
nivel: 2
pide: El otro factor si 12 con 80° = (3 con 50°)·w
resultado: **w = 4 con 30° = 2√3 + 2i**
--- enunciado
El complejo de argumento 80° y módulo 12 es el producto de dos complejos; uno de ellos tiene módulo 3 y argumento 50°. Escribe en forma binómica el otro.
--- pista Haz el dibujo
El que falta tiene que estirar 4 veces y girar 30°.

[[dibujo:argand|{"lim":[-1,13,-1,13],"ticks":2,"z":[{"p":[1.928,2.298],"t":"3₅₀°"},{"p":[3.464,2],"t":"w","k":"n"},{"p":[2.084,11.818],"t":"12₈₀°","k":"fr"}]}|12/3 = 4 y 80° − 50° = 30°.]]
--- pista Divide
w = 12_(80°) : 3_(50°).
--- solucion
**w = 12_(80°) : 3_(50°) = 4_(30°) = 4(√3/2) + 4(1/2)i = 2√3 + 2i**

=== H46 | Hoja, ejercicio 46 | Elegir el ángulo
nivel: 2
pide: α para que 5 con π entre 3 con α sea real positivo, real negativo o imaginario puro
resultado: **a) α = π · b) α = 0 · c) α = π/2 · d) α = 3π/2**
--- enunciado
Halla α para que el cociente **5_π : 3_α** sea:

a) real positivo   b) real negativo   c) imaginario puro con parte imaginaria positiva   d) imaginario puro con parte imaginaria negativa
--- pista Haz el dibujo
El cociente es (5/3) con argumento π − α. Dibuja dónde tiene que acabar en cada caso: 0, π, π/2 o 3π/2.

[[dibujo:argand|{"lim":2.2,"ticks":0,"z":[{"p":[1.667,0],"t":"a: 0","pos":"n"},{"p":[-1.667,0],"t":"b: π","k":"n","pos":"n"},{"p":[0,1.667],"t":"c: π/2","k":"fr","pos":"e"},{"p":[0,-1.667],"t":"d: 3π/2","k":"v","pos":"e"}],"circ":[{"r":1.667}]}|Los cuatro destinos, todos de módulo 5/3.]]
--- pista Plantea
π − α tiene que valer 0, π, π/2 o 3π/2 (o −π/2).
--- solucion
**5_π : 3_α = (5/3)_(π − α)**.

a) **π − α = 0 ⟹ α = π**.   b) **π − α = π ⟹ α = 0**.

c) **π − α = π/2 ⟹ α = π/2**.   d) **π − α = −π/2 ⟹ α = 3π/2**.

=== H51 | Hoja, ejercicio 51 | Multiplicar por i
nivel: 2
pide: Interpretar geométricamente z·i
resultado: **Un giro de 90° en sentido antihorario alrededor del origen**
--- enunciado
Interpreta geométricamente el resultado de multiplicar el complejo **z = a + bi = r_α** por la unidad imaginaria i.
--- pista Haz el dibujo
Prueba con z = 3 + i: calcula iz y dibuja los dos.

[[dibujo:argand|{"lim":[-2,4,-1,4],"z":[{"p":[3,1],"t":"z = 3 + i"},{"p":[-1,3],"t":"iz = −1 + 3i","k":"fr"}],"giro":[0,1,"90°"]}|Mismo módulo, 90° más.]]
--- pista En las dos formas
En binómica: i(a + bi) = −b + ai. En polar: i = 1_(90°).
--- solucion
En polar: **r_α · 1_(90°) = r_(α + 90°)**: el mismo módulo y 90° más. Es un **giro de 90° en sentido antihorario** alrededor del origen.

En binómica: **i(a + bi) = −b + ai**: el punto (a, b) pasa a (−b, a), que es justo el giro de 90°.

> **¿Y multiplicar por −1 o por −i?** −1 = 1_(180°) es media vuelta, y −i = 1_(270°) es un giro de 90° en sentido horario. Por eso iⁿ va dando vueltas de cuarto en cuarto.

=== H52 | Hoja, ejercicio 52 | cos 75° y sen 75° con un producto
nivel: 3
pide: cos 75° y sen 75° con el producto 1 con 30° por 1 con 45°
resultado: **cos 75° = (√6 − √2)/4 · sen 75° = (√6 + √2)/4**
--- enunciado
Calcula **cos 75°** y **sen 75°** mediante el producto **1_(30°) · 1_(45°)**.
--- pista Haz el dibujo
Los tres complejos están en la circunferencia unidad: 30°, 45° y su producto, 75°.

[[dibujo:argand|{"lim":1.4,"ticks":0,"circ":[{"r":1}],"z":[{"p":[0.866,0.5],"t":"1₃₀°"},{"p":[0.707,0.707],"t":"1₄₅°","k":"n"},{"p":[0.259,0.966],"t":"1₇₅°","k":"fr","pos":"no"}]}|El producto tiene coordenadas (cos 75°, sen 75°).]]
--- pista Haz el producto en binómica
(√3/2 + (1/2)i)(√2/2 + (√2/2)i) y compara con cos 75° + i sen 75°.
--- solucion
En polar: **1_(30°) · 1_(45°) = 1_(75°) = cos 75° + i sen 75°**.

En binómica: **(√3/2 + (1/2)i)(√2/2 + (√2/2)i) = (√6/4 − √2/4) + (√6/4 + √2/4)i**.

Igualando partes reales e imaginarias:

**cos 75° = (√6 − √2)/4 ≈ 0,2588** y **sen 75° = (√6 + √2)/4 ≈ 0,9659**

> **¿Por qué funciona?** Es la fórmula del coseno y del seno de la suma, cos(30° + 45°), escondida dentro del producto.
