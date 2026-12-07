---
slug: plano-argand
titulo: Forma binómica y plano de Argand
nombre: z = a + bi en el plano
corto: Plano de Argand
eyebrow: Apartado 2 · diapositivas 8, 13 y 14
desc: Parte real e imaginaria, opuesto, conjugado y módulo, y cómo se ven en el plano de Argand.
icono: conjugado
---
## Idea clave: un complejo es un punto

**z = a + bi** se dibuja en el punto **(a, b)**: la parte real en el eje horizontal y la imaginaria en el vertical. A partir de ahí:

- **Opuesto**: −z = −a − bi, simétrico respecto al **origen**.
- **Conjugado**: **z̄ = a − bi**, simétrico respecto al **eje real**.
- **Módulo**: **|z| = √(a² + b²)**, la distancia al origen (Pitágoras).

[[widget:argand|{"a":3,"b":2}]]

> **¿Por qué z·z̄ = |z|²?** (a + bi)(a − bi) = a² − abi + abi − b²i² = a² + b². Es real y no negativo: por eso el conjugado sirve para dividir.

## Ejemplo · z = −2 + 5i

Re(z) = −2, Im(z) = 5 (sin la i), −z = 2 − 5i, **z̄ = −2 − 5i**, **|z| = √(4 + 25) = √29**. Está en el segundo cuadrante.

=== B2 | Nuevo | Todo sobre z = −3 + 2i
nivel: 1
pide: Re, Im, opuesto, conjugado, módulo y cuadrante de −3 + 2i
resultado: **Re = −3 · Im = 2 · −z = 3 − 2i · z̄ = −3 − 2i · \|z\| = √13 · 2.º cuadrante**
widget: argand {"a":-3,"b":2}
--- enunciado
Para **z = −3 + 2i**, escribe Re(z), Im(z), el opuesto, el conjugado y el módulo, y di en qué cuadrante está.
--- pista Haz el dibujo
Dibuja z, −z y z̄ en el plano de Argand.

[[dibujo:argand|{"lim":4,"z":[{"p":[-3,2],"t":"z = −3 + 2i"},{"p":[-3,-2],"t":"z̄","k":"fr"},{"p":[3,-2],"t":"−z","k":"n"}]}|El conjugado es el reflejo en el eje real; el opuesto, la media vuelta.]]
--- pista Módulo
Es la hipotenusa de un triángulo de catetos 3 y 2.
--- solucion
**Re(z) = −3**, **Im(z) = 2**, **−z = 3 − 2i**, **z̄ = −3 − 2i** y **|z| = √(9 + 4) = √13 ≈ 3,61**. Como a < 0 y b > 0, está en el **segundo cuadrante**.

> **¿Por qué Im(z) = 2 y no 2i?** La parte imaginaria es el número real que multiplica a i.

=== H2 | Hoja, ejercicio 2 | La tabla
nivel: 1
pide: Re, Im, opuesto y conjugado de 3 − i, 1 + i, 3, −2i e i
resultado: **3 − i: 3, −1, −3 + i, 3 + i** · y el resto en la tabla de la solución
--- enunciado
Completa la tabla (fíjate en el ejemplo):

| z | Re(z) | Im(z) | −z | z̄ |
| --- | --- | --- | --- | --- |
| 2 + 3i | 2 | 3 | −2 − 3i | 2 − 3i |
| 3 − i | | | | |
| 1 + i | | | | |
| 3 | | | | |
| −2i | | | | |
| i | | | | |
--- pista Haz el dibujo
Dibuja cada z con su conjugado. Los reales (3) coinciden con su conjugado; los imaginarios puros cambian de lado.

[[dibujo:argand|{"lim":4,"z":[{"p":[3,-1],"t":"3 − i","vec":false},{"p":[3,1],"t":"conj.","vec":false,"k":"fr"},{"p":[1,1],"t":"1 + i","vec":false,"pos":"no"},{"p":[1,-1],"t":"conj.","vec":false,"k":"fr","pos":"so"},{"p":[0,-2],"t":"−2i","vec":false,"pos":"e"},{"p":[0,2],"t":"conj.","vec":false,"k":"fr","pos":"e"}]}|Cada pareja es simétrica respecto al eje real.]]
--- pista Cuidado con los que no tienen parte real o imaginaria
3 = 3 + 0i y −2i = 0 − 2i.
--- solucion
| z | Re(z) | Im(z) | −z | z̄ |
| --- | --- | --- | --- | --- |
| 3 − i | 3 | −1 | −3 + i | 3 + i |
| 1 + i | 1 | 1 | −1 − i | 1 − i |
| 3 | 3 | 0 | −3 | 3 |
| −2i | 0 | −2 | 2i | 2i |
| i | 0 | 1 | −i | −i |

> **¿Por qué el conjugado de −2i es 2i?** Solo cambia el signo de la parte imaginaria, y aquí no hay parte real. Los imaginarios puros cumplen z̄ = −z; los reales, z̄ = z.

=== D26·4 | Diapositiva 26, ejercicio 4 | Dos módulos
nivel: 1
pide: Módulo de 5 − 12i y de (20i − 21)/29
resultado: **\|5 − 12i\| = 13 · \|(20i − 21)/29\| = 1**
--- enunciado
Calcula el módulo de **5 − 12i** y de **(20i − 21)/29**.
--- pista Haz el dibujo
El módulo es la longitud de la flecha desde el origen: la hipotenusa del triángulo de catetos |a| y |b|.

[[dibujo:argand|{"lim":[-2,14,-13,3],"ticks":2,"z":[{"p":[5,-12],"t":"5 − 12i"}],"arg":0,"sinArco":true,"etqMod":"13"}|Catetos 5 y 12, hipotenusa 13.]]
--- pista Ordena el segundo
(20i − 21)/29 = −21/29 + (20/29)i.
--- solucion
**|5 − 12i| = √(25 + 144) = √169 = 13**

**|(−21 + 20i)/29| = √(21² + 20²)/29 = √(441 + 400)/29 = √841/29 = 29/29 = 1**

> **¿Por qué se puede dividir el módulo entre 29?** Dividir entre un número real positivo divide las dos partes, y el módulo se divide por lo mismo. Un complejo de módulo 1 está en la circunferencia unidad.
