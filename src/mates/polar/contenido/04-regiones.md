---
slug: regiones
titulo: Regiones del plano complejo
nombre: Regiones del plano
corto: Regiones
eyebrow: Apartado 4 · hoja, ejercicio 39
desc: Igualdades dan líneas (rectas, circunferencias, semirrectas); desigualdades, zonas (bandas, semiplanos, círculos, anillos).
icono: regiones
---
## Idea clave: traducir a x e y

Con **z = x + yi**: Re(z) = x, Im(z) = y, |z| = √(x² + y²) y |z − z₀| es la distancia de z a z₀.

| Condición | Región |
| --- | --- |
| Re(z) = c, Im(z) = c | recta vertical u horizontal |
| a < Re(z) ≤ b | banda vertical |
| \|z\| = r, \|z − z₀\| = r | circunferencia de centro 0 o z₀ |
| \|z\| < r | círculo (sin el borde) |
| r₁ ≤ \|z\| < r₂ | anillo |
| Arg(z) = θ | semirrecta desde el origen |

[[figura:argand|{"lim":4,"circ":[{"r":3,"fill":"p"},{"r":1,"fill":"b","k":"p"}],"ticks":1}|1 ≤ |z| < 3: un anillo (el borde de dentro incluido, el de fuera no).]]

> **¿Cómo se dibuja si el borde está o no incluido?** Con línea continua si está (≤, =) y discontinua si no (<).

=== P5 | Nuevo | Una circunferencia y una recta
nivel: 1
pide: Dibujar |z − 2i| = 1 y Re(z) + Im(z) = 2
resultado: **Circunferencia de centro 2i y radio 1 · recta y = 2 − x**
--- enunciado
Dibuja en el plano complejo: a) **|z − 2i| = 1**   b) **Re(z) + Im(z) = 2**
--- pista Haz el dibujo
a) Son los puntos a distancia 1 de 2i. b) Con z = x + yi, es x + y = 2.

[[dibujo:argand|{"lim":4,"circ":[{"r":1,"c":[0,2],"k":"p","dash":false}],"rectas":[[-1,2,{"k":"fr"}]],"z":[{"p":[0,2],"t":"2i","vec":false}]}|La recta pasa por el centro de la circunferencia.]]
--- pista Traduce
|z − 2i| = |x + (y − 2)i| = √(x² + (y − 2)²).
--- solucion
a) **√(x² + (y − 2)²) = 1 ⟺ x² + (y − 2)² = 1**: circunferencia de **centro 2i y radio 1**.

b) **x + y = 2 ⟺ y = 2 − x**: la recta que pasa por 2 y por 2i (que es además el centro de la circunferencia).

=== H39 | Hoja, ejercicio 39 | Cinco regiones
nivel: 2
pide: Im(z) = −2, −1 < Re(z) ≤ 3, |z| = 5, 1 ≤ |z| < 3 y Arg(z) = 30°
resultado: **Recta horizontal · banda vertical · circunferencia · anillo · semirrecta**
--- enunciado
Representa las regiones del plano complejo:

a) Im(z) = −2   b) −1 < Re(z) ≤ 3   c) |z| = 5   d) 1 ≤ |z| < 3   e) Arg(z) = 30°
--- pista Haz el dibujo
Dibuja cada una en un plano distinto. Por ejemplo, la banda y la semirrecta:

[[dibujo:argand|{"lim":5,"bandas":[{"x":[-1,3]}],"rectas":[[0,-2,{"k":"fr"}],["v",-1,{"k":"p","dash":true}],["v",3,{"k":"p"}]],"rayos":[{"ang":30,"k":"v"}]}|Banda −1 < x ≤ 3 (azul, el borde izquierdo discontinuo), recta y = −2 (rojo) y semirrecta de 30° (marrón).]]
--- pista Traduce a x e y
a) y = −2. b) −1 < x ≤ 3. c) x² + y² = 25. d) 1 ≤ x² + y² < 9.
--- solucion
a) **y = −2**: recta horizontal.

b) **−1 < x ≤ 3**: banda vertical, con el borde x = 3 incluido y el x = −1 no.

c) **x² + y² = 25**: circunferencia de centro el origen y radio 5.

d) **1 ≤ x² + y² < 9**: anillo entre los radios 1 (incluido) y 3 (sin incluir).

e) Semirrecta que sale del origen (sin incluirlo) formando 30° con el eje real positivo; es solo media recta, porque 210° es otro argumento.

[[figura:argand|{"lim":5,"circ":[{"r":5},{"r":3,"fill":"p","dash":true},{"r":1,"fill":"b","k":"p"}]}|c) la circunferencia de radio 5 y d) el anillo.]]
