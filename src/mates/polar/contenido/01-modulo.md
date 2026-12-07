---
slug: modulo-argumento
titulo: Módulo y argumento
nombre: Módulo y argumento según el cuadrante
corto: Módulo y argumento
eyebrow: Apartado 1 · diapositivas 14 y 16
desc: ρ = √(a² + b²) y tan θ = b/a; el dibujo dice en qué cuadrante está θ.
icono: argumento
---
## Idea clave: dibuja antes de calcular

**ρ = √(a² + b²)** y **tan θ = b/a**. La calculadora da **arctan(b/a)** entre −90° y 90°, que solo es el argumento si el punto está a la derecha (a > 0). Por eso **siempre se dibuja primero**:

| Cuadrante | Signos | θ |
| --- | --- | --- |
| I | a > 0, b > 0 | θ = arctan(b/a) |
| II | a < 0, b > 0 | θ = 180° − arctan(\|b/a\|) |
| III | a < 0, b < 0 | θ = 180° + arctan(\|b/a\|) |
| IV | a > 0, b < 0 | θ = 360° − arctan(\|b/a\|) |

Los ejes: 1 → 0°, i → 90°, −1 → 180°, −i → 270°.

[[widget:argand|{"a":-3,"b":4}]]

> **¿Por qué la calculadora se equivoca en el 2.º y el 3.º?** Porque −3 + 4i y 3 − 4i tienen el mismo cociente b/a = −4/3, y arctan solo puede devolver uno de los dos ángulos. El dibujo decide.

## Ejemplo · Diapositiva 16: z = 5√3/2 + (5/2)i

**ρ = √(75/4 + 25/4) = √25 = 5** y **tan θ = (5/2)/(5√3/2) = 1/√3**, en el primer cuadrante: **θ = π/6**. Así, **z = 5_(π/6) = 5 cis(π/6) = 5e^(iπ/6)**.

=== P1 | Nuevo | Los cuatro cuadrantes
nivel: 1
pide: Módulo y argumento de 1 + i, −1 + i, −1 − i y 1 − i
resultado: **Módulo √2 en los cuatro · argumentos 45°, 135°, 225° y 315°**
widget: argand {"a":-1,"b":1}
--- enunciado
Halla el módulo y el argumento de **1 + i**, **−1 + i**, **−1 − i** y **1 − i**.
--- pista Haz el dibujo
Los cuatro están en las diagonales, a la misma distancia del origen.

[[dibujo:argand|{"lim":2,"circ":[{"r":1.414}],"z":[{"p":[1,1],"t":"45°"},{"p":[-1,1],"t":"135°","k":"n"},{"p":[-1,-1],"t":"225°","k":"fr"},{"p":[1,-1],"t":"315°","k":"v"}]}|Una vuelta en pasos de 90°, empezando en 45°.]]
--- pista El ángulo de referencia
En los cuatro |b/a| = 1, así que el ángulo con el eje horizontal es 45°.
--- solucion
**ρ = √(1 + 1) = √2** en los cuatro.

**Arg(1 + i) = 45°**, **Arg(−1 + i) = 180° − 45° = 135°**, **Arg(−1 − i) = 180° + 45° = 225°**, **Arg(1 − i) = 360° − 45° = 315°** (o −45°).

> **¿Vale −45° para 1 − i?** Sí: es el mismo ángulo. Lo importante es ser coherente; la diapositiva usa ángulos entre 0° y 360°.

=== P2 | Nuevo | En los ejes y uno notable
nivel: 1
pide: Forma polar de √3 + i, −2, 3i y −i
resultado: **2 con 30° · 2 con 180° · 3 con 90° · 1 con 270°**
--- enunciado
Escribe en forma polar: **√3 + i**, **−2**, **3i** y **−i**.
--- pista Haz el dibujo
Los que están sobre un eje no necesitan arctan: se ve el ángulo.

[[dibujo:argand|{"lim":3.5,"z":[{"p":[1.732,1],"t":"√3 + i"},{"p":[-2,0],"t":"−2","k":"n","pos":"n"},{"p":[0,3],"t":"3i","k":"fr","pos":"e"},{"p":[0,-1],"t":"−i","k":"v","pos":"e"}]}|Los ejes dan 0°, 90°, 180° y 270°.]]
--- pista √3 + i
tan θ = 1/√3 y el triángulo es el de 30°.
--- solucion
**√3 + i**: ρ = √(3 + 1) = 2 y tan θ = 1/√3, primer cuadrante: **2_(30°)**.

**−2 = 2_(180°)**, **3i = 3_(90°)** y **−i = 1_(270°)**.

=== H26 | Hoja, ejercicio 26 | Representar con opuestos y conjugados
nivel: 1
pide: Representar 3 + 4i, 1 − i, −3 + i, −2 − 5i y 7i con su opuesto y su conjugado
resultado: **Cada z, −z (media vuelta) y z̄ (reflejo en el eje real)**
--- enunciado
Representa los complejos siguientes, sus opuestos y sus conjugados:

a) 3 + 4i   b) 1 − i   c) −3 + i   d) −2 − 5i   e) 7i
--- pista Haz el dibujo
Empieza por uno, por ejemplo −2 − 5i.

[[dibujo:argand|{"lim":6,"z":[{"p":[-2,-5],"t":"z = −2 − 5i"},{"p":[2,5],"t":"−z","k":"n"},{"p":[-2,5],"t":"z̄","k":"fr"}]}|−z = 2 + 5i y z̄ = −2 + 5i.]]
--- pista Las reglas
Opuesto: cambian los dos signos. Conjugado: solo el de la parte imaginaria.
--- solucion
| z | −z | z̄ |
| --- | --- | --- |
| 3 + 4i | −3 − 4i | 3 − 4i |
| 1 − i | −1 + i | 1 + i |
| −3 + i | 3 − i | −3 − i |
| −2 − 5i | 2 + 5i | −2 + 5i |
| 7i | −7i | −7i |

> **¿Por qué en 7i coinciden −z y z̄?** Porque no tiene parte real: el reflejo en el eje real y la media vuelta llevan al mismo punto, −7i.

=== H27 | Hoja, ejercicio 27 | Pasar a polar
nivel: 2
pide: Polar de 4 + 4√3 i, 3 − 3√3 i, −√2 − √2 i, −3 + 4i y −8i
resultado: **8 con 60° · 6 con 300° · 2 con 225° · 5 con 126,87° · 8 con 270°**
--- enunciado
Pasa a forma polar (represéntalos antes para elegir bien el argumento):

a) 4 + 4√3 i   b) 3 − 3√3 i   c) −√2 − √2 i   d) −3 + 4i   e) −8i
--- pista Haz el dibujo
Sitúa cada uno en su cuadrante.

[[dibujo:argand|{"lim":9,"ticks":2,"z":[{"p":[4,6.93],"t":"a"},{"p":[3,-5.2],"t":"b","k":"n"},{"p":[-1.414,-1.414],"t":"c","k":"fr"},{"p":[-3,4],"t":"d","k":"v"},{"p":[0,-8],"t":"e","pos":"e"}]}|a en el I, d en el II, c en el III, b en el IV y e en el eje imaginario negativo.]]
--- pista Ángulo de referencia
En a) y b), |b/a| = √3: 60°. En c), 1: 45°. En d), arctan(4/3) ≈ 53,13°.
--- solucion
a) **ρ = √(16 + 48) = 8**, primer cuadrante, tan θ = √3: **8_(60°)**.

b) **ρ = √(9 + 27) = 6**, cuarto cuadrante: θ = 360° − 60°: **6_(300°)**.

c) **ρ = √(2 + 2) = 2**, tercer cuadrante: θ = 180° + 45°: **2_(225°)**.

d) **ρ = 5**, segundo cuadrante: θ = 180° − 53,13°: **5_(126,87°)** (126° 52′).

e) **8_(270°)**.

=== L10·6 | Libro, capítulo 10, ejercicio 6 | Un argumento en radianes
nivel: 2
pide: Argumento de 23 − 41i en radianes, con 4 cifras significativas
resultado: **Arg ≈ −1,060 rad** (o 5,224 rad si se toma entre 0 y 2π)
--- enunciado
Halla el argumento de **z = 23 − 41i**, en radianes y con 4 cifras significativas.
--- pista Haz el dibujo
Cuarto cuadrante: el ángulo es negativo (o cercano a 2π).

[[dibujo:argand|{"lim":[-10,50,-45,10],"ticks":10,"z":[{"p":[23,-41],"t":"23 − 41i"}],"arg":0,"etqArg":"−1,060 rad"}|Por debajo del eje real, a la derecha.]]
--- pista Calculadora en RAD
Aquí arctan sí sirve directamente, porque a > 0.
--- solucion
Como a = 23 > 0, **θ = arctan(−41/23) ≈ −1,060 rad**. Si se quiere entre 0 y 2π: **2π − 1,060 ≈ 5,224 rad**.

> **¿Por qué aquí sí vale arctan?** Porque el punto está a la derecha del eje imaginario, donde arctan devuelve el ángulo correcto.
