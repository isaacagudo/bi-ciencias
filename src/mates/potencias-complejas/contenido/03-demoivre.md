---
slug: de-moivre
titulo: La fórmula de De Moivre
nombre: De Moivre y la trigonometría
corto: De Moivre
eyebrow: Apartado 3 · diapositiva 23
desc: (cos α + i sen α)ⁿ = cos nα + i sen nα; desarrollando el binomio se obtienen cos nα y sen nα en potencias de cos α y sen α.
icono: demoivre
---
## Idea clave: dos maneras de calcular la misma potencia

**(cos α + i sen α)ⁿ = cos nα + i sen nα** (fórmula de De Moivre)

Si además se desarrolla el lado izquierdo con el **binomio de Newton** (Tema 1) y se igualan las partes real e imaginaria, salen fórmulas para cos nα y sen nα. Con n = 2 se recuperan las del ángulo doble:

**(cos α + i sen α)² = cos²α − sen²α + 2i sen α cos α** ⟹ **cos 2α = cos²α − sen²α, sen 2α = 2 sen α cos α**

> **¿Por qué es cierta?** Porque **cos α + i sen α = 1_α** y, por la regla de las potencias, **(1_α)ⁿ = 1_(nα)**. Se demuestra con todo rigor por inducción, usando las fórmulas de la suma.

Otra herramienta: si **z = cos θ + i sen θ**, entonces **1/z = cos θ − i sen θ** y

**zⁿ + 1/zⁿ = 2 cos nθ, zⁿ − 1/zⁿ = 2i sen nθ**

=== M5 | Nuevo | El ángulo doble con De Moivre
nivel: 2
pide: cos 2α y sen 2α con De Moivre, y comprobarlo con α = 30°
resultado: **cos 2α = cos²α − sen²α · sen 2α = 2 sen α cos α**
--- enunciado
Obtén con la fórmula de De Moivre las expresiones de **cos 2α** y **sen 2α**, y compruébalas con α = 30°.
--- pista Haz el dibujo
Dibuja 1_(30°) y su cuadrado, 1_(60°), en la circunferencia unidad.

[[dibujo:argand|{"lim":1.4,"ticks":0,"circ":[{"r":1}],"z":[{"p":[0.866,0.5],"t":"1₃₀°"},{"p":[0.5,0.866],"t":"1₆₀° = (1₃₀°)²","k":"fr","pos":"no"}],"giro":[0,1,""]}|Elevar al cuadrado duplica el ángulo.]]
--- pista Desarrolla el cuadrado
(c + is)² = c² + 2ics + i²s².
--- solucion
**cos 2α + i sen 2α = (cos α + i sen α)² = (cos²α − sen²α) + 2 sen α cos α · i**

Igualando: **cos 2α = cos²α − sen²α** y **sen 2α = 2 sen α cos α**.

Con α = 30°: cos 60° = 3/4 − 1/4 = 1/2 ✔ y sen 60° = 2·(1/2)(√3/2) = √3/2 ✔.

=== H56 | Hoja, ejercicio 56 | sen 3α y cos 3α
nivel: 3
pide: sen 3α y cos 3α con De Moivre
resultado: **sen 3α = 3 sen α − 4 sen³α · cos 3α = 4 cos³α − 3 cos α**
--- enunciado
Aplicando la fórmula de De Moivre, halla **sen 3α** y **cos 3α**. Comprueba las expresiones con α = 30°.
--- pista Haz el dibujo
Tres giros de α. Con α = 30° se llega a 90°.

[[dibujo:argand|{"lim":1.4,"ticks":0,"circ":[{"r":1}],"z":[{"p":[0.866,0.5],"t":"1₃₀°"},{"p":[0,1],"t":"(1₃₀°)³ = i","k":"fr","pos":"e"}],"giro":[0,1,"60°"]}|Con α = 30°: cos 90° = 0 y sen 90° = 1.]]
--- pista El binomio al cubo
(c + is)³ = c³ + 3c²(is) + 3c(is)² + (is)³, con i² = −1 e i³ = −i.
--- solucion
**(c + is)³ = c³ + 3ic²s − 3cs² − is³ = (c³ − 3cs²) + (3c²s − s³)i**

Por De Moivre es cos 3α + i sen 3α. Igualando y usando sen²α + cos²α = 1:

**cos 3α = cos³α − 3 cos α sen²α = cos³α − 3 cos α(1 − cos²α) = 4 cos³α − 3 cos α**

**sen 3α = 3 cos²α sen α − sen³α = 3(1 − sen²α) sen α − sen³α = 3 sen α − 4 sen³α**

Con α = 30°: 4(√3/2)³ − 3(√3/2) = 3√3/2 − 3√3/2 = 0 = cos 90° ✔; 3/2 − 4/8 = 1 = sen 90° ✔.

=== L10·14 | Libro, capítulo 10, ejercicio 14 | cos 5θ
nivel: 3
pide: Desarrollar (cos θ + i sen θ)⁵ y probar cos 5θ = 16cos⁵θ − 20cos³θ + 5cos θ
resultado: **cos 5θ = 16 cos⁵θ − 20 cos³θ + 5 cos θ**
--- enunciado
a) Usa el binomio de Newton para desarrollar **(cos θ + i sen θ)⁵**.

b) Con De Moivre y el apartado a), demuestra que **cos 5θ ≡ 16 cos⁵θ − 20 cos³θ + 5 cos θ**.
--- pista Haz el dibujo
Fila 5 del triángulo de Pascal: 1, 5, 10, 10, 5, 1. Las potencias de i van 1, i, −1, −i, 1, i.

[[dibujo:geo|{"pts":{},"el":[["txt",[0,2],"1 · 5 · 10 · 10 · 5 · 1",{"size":18,"k":"p"}],["txt",[0,1],"1 · i · −1 · −i · 1 · i",{"size":18,"k":"fr"}],["txt",[0,0],"real: términos 0, 2 y 4",{"size":14}]],"alto":130}|Los coeficientes y las potencias de i.]]
--- pista La parte real
Con c = cos θ y s = sen θ, la parte real es c⁵ − 10c³s² + 5cs⁴. Cambia s² por 1 − c².
--- solucion
a) Con c = cos θ y s = sen θ:

**(c + is)⁵ = c⁵ + 5ic⁴s − 10c³s² − 10ic²s³ + 5cs⁴ + is⁵**

b) Por De Moivre, (c + is)⁵ = cos 5θ + i sen 5θ. La parte real:

**cos 5θ = c⁵ − 10c³s² + 5cs⁴ = c⁵ − 10c³(1 − c²) + 5c(1 − c²)²**

**= c⁵ − 10c³ + 10c⁵ + 5c − 10c³ + 5c⁵ = 16c⁵ − 20c³ + 5c**

> **Comprobación:** con θ = 0, 16 − 20 + 5 = 1 = cos 0 ✔.

=== L10·16 | Libro, capítulo 10, ejercicio 16a–b | zⁿ + 1/zⁿ y cos⁴θ
nivel: 3
pide: Probar zⁿ + 1/zⁿ = 2 cos nθ y deducir cos⁴θ
resultado: **cos⁴θ = (1/16)(2 cos 4θ + 8 cos 2θ + 6)**
--- enunciado
a) Usa la fórmula de De Moivre para demostrar que **zⁿ + 1/zⁿ = 2 cos nθ**, si z = cos θ + i sen θ.

b) Desarrollando **(z + 1/z)⁴**, demuestra que **cos⁴θ ≡ (1/16)(2 cos 4θ + 8 cos 2θ + 6)**.
--- pista Haz el dibujo
zⁿ y 1/zⁿ son conjugados (módulo 1, ángulos ±nθ): su suma es el doble de la parte real.

[[dibujo:argand|{"lim":1.4,"ticks":0,"circ":[{"r":1}],"z":[{"p":[0.5,0.866],"t":"zⁿ"},{"p":[0.5,-0.866],"t":"1/zⁿ","k":"n"},{"p":[1,0],"t":"2 cos nθ","k":"fr","pos":"s"}],"paral":[0,1]}|La diagonal del rombo está en el eje real.]]
--- pista El binomio
(z + 1/z)⁴ = z⁴ + 4z² + 6 + 4/z² + 1/z⁴. Agrupa por parejas.
--- solucion
a) **zⁿ = cos nθ + i sen nθ** y **1/zⁿ = z⁻ⁿ = cos(−nθ) + i sen(−nθ) = cos nθ − i sen nθ**. Sumando: **zⁿ + 1/zⁿ = 2 cos nθ**.

b) Por un lado, **(z + 1/z)⁴ = (2 cos θ)⁴ = 16 cos⁴θ**. Por otro, con el binomio:

**(z + 1/z)⁴ = (z⁴ + 1/z⁴) + 4(z² + 1/z²) + 6 = 2 cos 4θ + 8 cos 2θ + 6**

Igualando: **cos⁴θ = (1/16)(2 cos 4θ + 8 cos 2θ + 6)**.

> **¿Para qué sirve?** Para integrar cos⁴θ más adelante: las potencias pasan a ser cosenos de ángulos múltiplos, que se integran directamente.
