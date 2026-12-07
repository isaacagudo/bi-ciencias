---
slug: discriminante
titulo: El discriminante
nombre: Cuántas soluciones tiene, sin resolver
corto: Discriminante
eyebrow: Apartado 2 · diapositiva 7
desc: Δ = b² − 4ac decide si hay dos raíces reales, una doble o ninguna; con un parámetro, se plantea una condición sobre Δ.
icono: parabola
---
## Idea clave: lo que va dentro de la raíz

En la fórmula **x = (−b ± √Δ)/(2a)** aparece **Δ = b² − 4ac**, el **discriminante**:

| Δ | Soluciones reales | La parábola |
| --- | --- | --- |
| Δ > 0 | dos distintas | corta al eje X dos veces |
| Δ = 0 | una doble, x = −b/(2a) | toca al eje X en el vértice |
| Δ < 0 | ninguna | no toca al eje X |

[[widget:parabola|{"a":1,"b":-4,"c":13}]]

> **¿Por qué Δ < 0 no tiene solución real?** Porque ningún número real al cuadrado da negativo. En la sección 1 se inventa un número, i, con i² = −1, y entonces **sí** hay dos soluciones: dos complejos conjugados. Mueve c en el simulador y mira cómo las raíces salen del eje real.

## Ejemplo · ¿Para qué k tiene x² + kx + 9 = 0 una raíz doble?

**Δ = k² − 36 = 0 ⟹ k = ±6**. Con k = 6, x² + 6x + 9 = (x + 3)², y la raíz doble es x = −3.

=== R2 | Nuevo | Contar sin resolver
nivel: 1
pide: Número de soluciones reales de tres ecuaciones
resultado: **a) una doble · b) ninguna · c) dos**
--- enunciado
Sin resolverlas, ¿cuántas soluciones reales tiene cada ecuación?

a) **x² − 4x + 4 = 0**   b) **2x² + x + 3 = 0**   c) **x² + x − 1 = 0**
--- pista Haz el dibujo
Esboza las tres parábolas: ¿cortan, tocan o no tocan al eje X?

[[dibujo:geo|{"ejes":{"x":[-3,4],"y":[-2,8]},"pts":{"A":[2,0]},"el":[["curva","x*x-4*x+4",-3,4,{"k":"n"}],["curva","2*x*x+x+3",-3,4,{"k":"fr"}],["curva","x*x+x-1",-3,4,{"k":"p"}],["pt","A","se","2"],["txt",[3.5,1.3],"a",{"k":"n"}],["txt",[0.9,6.4],"b",{"k":"fr"}],["txt",[-2.6,4.2],"c",{"k":"p"}]],"alto":260}|a toca en x = 2, b queda por encima, c corta dos veces.]]
--- pista Calcula Δ
Δ = b² − 4ac en cada una; solo importa el signo.
--- solucion
a) **Δ = 16 − 16 = 0**: una raíz doble (x = 2, pues x² − 4x + 4 = (x − 2)²).

b) **Δ = 1 − 24 = −23 < 0**: ninguna real.

c) **Δ = 1 + 4 = 5 > 0**: dos reales distintas.

> **¿Por qué basta el signo?** Porque √Δ solo existe en los reales si Δ ≥ 0, y con Δ = 0 el ± no cambia nada.

=== R5 | Nuevo | Una raíz doble
nivel: 1
pide: m para que x² + 6x + m = 0 tenga una raíz doble
resultado: **m = 9**, raíz doble **x = −3**
--- enunciado
¿Para qué valor de m tiene **x² + 6x + m = 0** una raíz doble? ¿Cuál es?
--- pista Haz el dibujo
La parábola tiene que tocar al eje X justo en el vértice.

[[dibujo:geo|{"ejes":{"x":[-7,1],"y":[-2,7]},"pts":{"V":[-3,0]},"el":[["curva","x*x+6*x+9",-7,1,{"k":"p"}],["pt","V","s","−3"]],"alto":230}|El vértice está sobre el eje X.]]
--- pista Δ = 0
Plantea 36 − 4m = 0.
--- solucion
**Δ = 36 − 4m = 0 ⟹ m = 9**. Entonces **x² + 6x + 9 = (x + 3)² = 0**, y la raíz doble es **x = −3** (= −b/(2a)).

=== L3·11b | Libro, capítulo 3, ejercicio 11b | Ninguna solución real
nivel: 2
pide: k para que 8x² + 6x − 5 = k no tenga soluciones reales
resultado: **k < −49/8**
--- enunciado
Determina los valores de k para los que **8x² + 6x − 5 = k** no tiene soluciones reales.
--- pista Haz el dibujo
Es cortar la parábola y = 8x² + 6x − 5 con la recta horizontal y = k. Si la recta pasa por debajo del vértice, no hay corte.

[[dibujo:geo|{"ejes":{"x":[-1.8,1.2],"y":[-9,6],"ky":3}, "pts":{"V":[-0.375,-6.125]},"el":[["curva","8*x*x+6*x-5",-1.8,1.2,{"k":"p"}],["recta",0,-7.5,{"k":"fr","dash":true}],["pt","V","e","vértice"],["txt",[-1.6,-7.5],"y = k",{"k":"fr","pos":"n"}]],"alto":260}|Por debajo del vértice no hay corte.]]
--- pista Pasa k a la izquierda
8x² + 6x − (5 + k) = 0: ahora a = 8, b = 6 y c = −(5 + k). Plantea Δ < 0.
--- solucion
**8x² + 6x − (5 + k) = 0 ⟹ Δ = 36 + 32(5 + k) = 196 + 32k**

**Δ < 0 ⟺ 32k < −196 ⟺ k < −49/8**

> **¿Por qué coincide con el vértice?** El vértice está en x = −6/16 = −3/8, y allí y = 8·9/64 − 18/8 − 5 = −49/8. La recta y = k no corta si va por debajo: k < −49/8.

=== L3·12 | Libro, capítulo 3, ejercicio 12 | Dos raíces reales con √3
nivel: 3
pide: k para que 3kx² + k√3x + 3 = 0 tenga dos raíces reales
resultado: **k < 0 o k > 12**
--- enunciado
Halla el rango de valores de k para los que la ecuación **3kx² + k√3x + 3 = 0** tiene dos raíces reales.
--- pista Haz el dibujo
Δ es una parábola en la variable k. Dibújala y mira dónde es positiva.

[[dibujo:geo|{"ejes":{"x":[-4,16],"y":[-120,60],"ky":8,"xl":"k"},"pts":{"A":[0,0],"B":[12,0]},"el":[["curva","3*x*x-36*x",-4,16,{"k":"p"}],["seg",[-4,0],[0,0],{"k":"fr","w":5}],["seg",[12,0],[16,0],{"k":"fr","w":5}],["pt","A","no","0"],["pt","B","ne","12"]],"alto":240}|Δ(k) = 3k² − 36k es positivo fuera de [0, 12].]]
--- pista Calcula Δ
a = 3k, b = k√3, c = 3. (k√3)² = 3k².
--- solucion
**Δ = (k√3)² − 4·3k·3 = 3k² − 36k = 3k(k − 12)**

**Δ > 0 ⟺ k < 0 o k > 12**

> **¿Y k = 0?** Con k = 0 la ecuación queda 3 = 0, que ni siquiera es de segundo grado; queda fuera porque Δ = 0. Para una inecuación de segundo grado como 3k(k − 12) > 0, el signo es el de a fuera de las raíces.

=== L3·1 | Libro, capítulo 3, ejercicio 1 | Siempre hay solución real
nivel: 3
calculadora: no
pide: Demostrar que x(x − a − b) = 1 − ab siempre tiene soluciones reales
resultado: **Δ = (a − b)² + 4 > 0** para todo a, b
--- enunciado
Demuestra que la ecuación **x(x − a − b) = 1 − ab** siempre tiene soluciones reales, sean cuales sean a, b ∈ ℝ.
--- pista Haz el dibujo
Prueba con un caso, a = b = 0: x² = 1. ¿Y con a = 2, b = 3? Dibuja y = x² − 5x + 5: corta al eje X. Hay que ver que pasa siempre.

[[dibujo:geo|{"ejes":{"x":[-1,6],"y":[-2,6]},"pts":{},"el":[["curva","x*x-5*x+5",-1,6,{"k":"p"}],["curva","x*x-1",-1,6,{"k":"n"}],["txt",[5.5,3],"a = 2, b = 3",{"k":"p","pos":"e"}],["txt",[1.9,4.2],"a = b = 0",{"k":"n","pos":"o"}]],"alto":230}|En los dos casos la parábola corta al eje X.]]
--- pista Ordena y calcula Δ
x² − (a + b)x + (ab − 1) = 0. Desarrolla Δ y busca un cuadrado.
--- solucion
Ordenada: **x² − (a + b)x + ab − 1 = 0**.

**Δ = (a + b)² − 4(ab − 1) = a² + 2ab + b² − 4ab + 4 = (a − b)² + 4**

Un cuadrado es ≥ 0, así que **Δ ≥ 4 > 0**: siempre hay **dos** soluciones reales distintas.

> **¿Por qué buscar un cuadrado?** Es la forma de ver el signo sin conocer a y b: a² − 2ab + b² = (a − b)², que nunca es negativo.
