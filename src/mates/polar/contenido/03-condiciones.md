---
slug: condiciones
titulo: Condiciones sobre módulo y argumento
nombre: Hallar un complejo con condiciones
corto: Condiciones
eyebrow: Apartado 3 · diapositiva 14
desc: Fijar el módulo es estar en una circunferencia; fijar el argumento, en una semirrecta; fijar Re o Im, en una recta. El complejo buscado está en el corte.
icono: argumento
---
## Idea clave: cada condición es un lugar del plano

| Condición | Dónde está z |
| --- | --- |
| \|z\| = r | en la circunferencia de centro 0 y radio r |
| Arg(z) = θ | en la semirrecta que sale del origen con ángulo θ |
| Re(z) = c | en la recta vertical x = c |
| Im(z) = c | en la recta horizontal y = c |

Dos condiciones a la vez: el complejo está **donde se cortan** los dos lugares. Por eso puede haber dos soluciones, una o ninguna.

[[figura:argand|{"lim":4,"circ":[{"r":3}],"rectas":[[0,-2,{"k":"fr"}]],"z":[{"p":[2.236,-2],"t":"√5 − 2i","vec":false},{"p":[-2.236,-2],"t":"−√5 − 2i","vec":false}]}||z| = 3 e Im(z) = −2: la circunferencia y la recta se cortan en dos puntos (H29).]]

> **¿Por qué es útil el dibujo?** Te dice cuántas soluciones esperar y en qué cuadrante, antes de hacer ninguna cuenta.

=== P4 | Nuevo | Con módulo y argumento dados
nivel: 1
pide: El complejo de módulo 4 y argumento 150°
resultado: **−2√3 + 2i**
--- enunciado
Halla en binómica el complejo de módulo 4 y argumento 150°.
--- pista Haz el dibujo
Segundo cuadrante, a 30° del eje real negativo.

[[dibujo:argand|{"lim":4.5,"z":[{"p":[-3.464,2],"t":"4₁₅₀°"}],"arg":0,"etqArg":"150°","etqMod":"4"}|a negativo, b positivo.]]
--- pista a y b
a = 4 cos 150°, b = 4 sen 150°.
--- solucion
**a = 4 cos 150° = 4(−√3/2) = −2√3** y **b = 4 sen 150° = 4(1/2) = 2**: **z = −2√3 + 2i**.

=== H28 | Hoja, ejercicio 28 | m + 3i con módulo o argumento dado
nivel: 2
pide: m para que m + 3i tenga módulo 5; y para que tenga argumento 60°
resultado: **Módulo 5: m = ±4 · Argumento 60°: m = √3**
--- enunciado
a) Halla m para que **m + 3i** tenga módulo 5. Justifícalo gráficamente.

b) Halla m para que su argumento sea 60°.
--- pista Haz el dibujo
Todos los m + 3i están en la recta horizontal y = 3. Córtala con la circunferencia de radio 5 y con la semirrecta de 60°.

[[dibujo:argand|{"lim":6,"circ":[{"r":5}],"rectas":[[0,3,{"k":"fr"}]],"rayos":[{"ang":60,"k":"v","dash":true}],"z":[{"p":[4,3],"t":"4 + 3i","vec":false},{"p":[-4,3],"t":"−4 + 3i","vec":false,"pos":"no"},{"p":[1.732,3],"t":"√3 + 3i","vec":false,"k":"v","pos":"no"}]}|La recta corta a la circunferencia en dos puntos y a la semirrecta de 60° en uno.]]
--- pista Plantea
a) m² + 9 = 25. b) tan 60° = 3/m, con m > 0.
--- solucion
a) **√(m² + 9) = 5 ⟹ m² = 16 ⟹ m = ±4**. Hay dos: la recta y = 3 corta a la circunferencia de radio 5 en 4 + 3i y −4 + 3i.

b) **tan 60° = 3/m ⟹ m = 3/√3 = √3**. Solo uno, porque la semirrecta de 60° está en el primer cuadrante (m > 0).

=== H29 | Hoja, ejercicio 29 | Módulo 3 y parte imaginaria −2
nivel: 2
pide: z con |z| = 3 e Im(z) = −2
resultado: **z = √5 − 2i** o **z = −√5 − 2i**
--- enunciado
Halla un número complejo tal que **|z| = 3** e **Im(z) = −2**. Justifícalo gráficamente.
--- pista Haz el dibujo
Circunferencia de radio 3 y recta horizontal y = −2.

[[dibujo:argand|{"lim":4,"circ":[{"r":3}],"rectas":[[0,-2,{"k":"fr"}]],"z":[{"p":[2.236,-2],"t":"√5 − 2i"},{"p":[-2.236,-2],"t":"−√5 − 2i"}]}|Dos cortes, simétricos respecto al eje imaginario.]]
--- pista Plantea
z = a − 2i con a² + 4 = 9.
--- solucion
**a² + (−2)² = 9 ⟹ a² = 5 ⟹ a = ±√5**: **z = √5 − 2i** o **z = −√5 − 2i**.

=== H30 | Hoja, ejercicio 30 | En el segundo cuadrante
nivel: 2
pide: z del 2.º cuadrante con módulo 2 y Re(z) = −1, también en polar
resultado: **z = −1 + √3 i = 2 con 120°**
--- enunciado
Halla un complejo del segundo cuadrante con módulo 2 y **Re(z) = −1**. Exprésalo en forma polar y justifícalo gráficamente.
--- pista Haz el dibujo
Circunferencia de radio 2 y recta vertical x = −1: dos cortes, pero solo uno en el 2.º cuadrante.

[[dibujo:argand|{"lim":2.5,"circ":[{"r":2}],"rectas":[["v",-1,{"k":"fr"}]],"z":[{"p":[-1,1.732],"t":"−1 + √3 i"},{"p":[-1,-1.732],"t":"(3.er cuadrante)","vec":false,"k":"eje"}],"arg":0,"etqArg":"120°"}|El de arriba es el del segundo cuadrante.]]
--- pista Plantea
1 + b² = 4, con b > 0.
--- solucion
**(−1)² + b² = 4 ⟹ b = ±√3**, y en el 2.º cuadrante **b = √3**: **z = −1 + √3 i**.

En polar: ρ = 2 y θ = 180° − 60° = 120°: **z = 2_(120°)**.

=== H31 | Hoja, ejercicio 31 | Argumento 45° y una suma de módulo 5
nivel: 3
pide: z con argumento 45° tal que z + (1 + 2i) tenga módulo 5
resultado: **z = 2 + 2i**
--- enunciado
Halla un complejo de argumento 45° tal que, sumado a **1 + 2i**, dé un complejo de módulo 5.
--- pista Haz el dibujo
z = t + ti con t > 0 (en la bisectriz). La suma está en la circunferencia de radio 5.

[[dibujo:argand|{"lim":[-1,6,-1,6],"circ":[],"z":[{"p":[1,2],"t":"1 + 2i","k":"n"},{"p":[2,2],"t":"z = 2 + 2i"},{"p":[3,4],"t":"3 + 4i","k":"fr"}],"paral":[0,1],"rayos":[{"ang":45,"k":"eje","dash":true}]}|1 + 2i más 2 + 2i da 3 + 4i, de módulo 5.]]
--- pista Plantea
(1 + t)² + (2 + t)² = 25.
--- solucion
**z = t + ti**, con t > 0. **z + 1 + 2i = (1 + t) + (2 + t)i**, y su módulo es 5:

**(1 + t)² + (2 + t)² = 25 ⟹ 2t² + 6t − 20 = 0 ⟹ t² + 3t − 10 = 0 ⟹ t = 2 o t = −5**

Con argumento 45°, t > 0: **z = 2 + 2i**. (t = −5 daría argumento 225°.)

=== L10·10 | Libro, capítulo 10, ejercicio 10 | Argumento 1 radián
nivel: 3
pide: a para que (a + 2i)² tenga argumento 1
resultado: **a = 2/tan(1/2) ≈ 3,661**
--- enunciado
Sea **z = (a + 2i)²**, con a real. Halla el valor de a para que **arg z = 1**.
--- pista Haz el dibujo
Al elevar al cuadrado, el argumento se duplica (sección 3). Así que a + 2i debe tener argumento 1/2 rad.

[[dibujo:argand|{"lim":[-1,10,-1,16],"ticks":2,"z":[{"p":[3.661,2],"t":"a + 2i"},{"p":[9.403,14.644],"t":"z = (a + 2i)²","k":"fr"}]}|De ½ rad a 1 rad.]]
--- pista Sin polar
También: z = (a² − 4) + 4ai y tan 1 = 4a/(a² − 4), con z en el primer cuadrante.
--- solucion
Con la forma polar, **arg (a + 2i)² = 2·arg(a + 2i) = 1 ⟹ arg(a + 2i) = 1/2**, con a > 0. Entonces **tan(1/2) = 2/a ⟹ a = 2/tan(1/2) ≈ 3,661**.

Comprobación en binómica: z = (a² − 4) + 4ai ≈ 9,403 + 14,644i y arctan(14,644/9,403) ≈ 1,000 ✔.

> **¿Y la otra raíz de la ecuación de segundo grado?** Si se plantea tan 1 = 4a/(a² − 4) sale también a ≈ −1,093, pero entonces z ≈ −2,81 − 4,37i está en el tercer cuadrante: su argumento es 1 − π, no 1.
