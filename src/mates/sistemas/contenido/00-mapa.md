---
titulo: Sistemas de ecuaciones
corto: Sistemas
eyebrow: Matemáticas · Tema 3 · Sección 6
desc: Clasificación de sistemas (compatible determinado, indeterminado o incompatible), sistemas 2 × 2 con parámetros, método de Gauss para 3 × 3 y la parábola que pasa por tres puntos (diapositivas 35 a 38).
portada: Clasificar sistemas, rectas que se cortan o son paralelas, el método de Gauss para tres incógnitas y la parábola que pasa por tres puntos.
icono: sistemas
fuentes: los de las diapositivas, «D37·4» = diapositiva 37, ejercicio 4; los del libro, «L3·6» = capítulo 3, ejercicio 6 (alguno lleva la etiqueta «Sin calculadora»). El D37·6 es el mismo que el L3·18, en la sección de forma binómica.
---
## La idea: cuántas soluciones hay

Un sistema de ecuaciones lineales puede ser (diapositiva 35):

- **Compatible determinado (SCD)**: una única solución.
- **Compatible indeterminado (SCI)**: infinitas soluciones, que dependen de un parámetro.
- **Incompatible (SI)**: ninguna solución.

Con dos incógnitas, cada ecuación es una **recta** (diapositiva 36): se cortan (SCD), son paralelas (SI) o coinciden (SCI). Con tres incógnitas, cada ecuación es un **plano**, y se resuelve con el **método de Gauss**.

[[widget:sistema2|{"a1":4,"b1":-1,"c1":1,"a2":3,"b2":-0.75,"c2":2}]]

Un sistema **homogéneo** (todos los términos independientes 0) siempre es compatible: x = y = 0 es solución.

[[apartados]]

## Las fórmulas en una tabla

| Qué | Criterio | Ejemplo |
| --- | --- | --- |
| 2 × 2: ax + by = c, a′x + b′y = c′ | **ab′ − a′b ≠ 0 ⟹ SCD** | Rectas con distinta pendiente |
| Coeficientes proporcionales | **a/a′ = b/b′ ≠ c/c′ ⟹ SI** | Paralelas |
| Todo proporcional | **a/a′ = b/b′ = c/c′ ⟹ SCI** | La misma recta |
| Gauss: fila 0 0 0 \| k con k ≠ 0 | **SI** | 0 = −4 |
| Gauss: fila 0 0 0 \| 0 | **SCI** (si quedan menos ecuaciones que incógnitas) | 0 = 0 |
| Parábola por 3 puntos | **y = ax² + bx + c**: una ecuación por punto | 3 ecuaciones, 3 incógnitas |

## Errores típicos

| Error | Cómo se ve | Cómo evitarlo |
| --- | --- | --- |
| Dividir entre una expresión con parámetro | dividir entre p − 3 sin mirar p = 3 | Estudia aparte los valores que anulan |
| Operar mal una fila | F₂ − 2F₁ cambiando solo algunos números | Opera toda la fila, también el término independiente |
| Confundir SI con SCI | 0 = 0 ⟹ «no tiene solución» | 0 = 0 es SCI; 0 = k ≠ 0 es SI |
| No comprobar | (1, 2, −1) sin sustituir | Sustituye en las tres ecuaciones |

## Vocabulario en inglés

*System of linear equations* (sistema de ecuaciones lineales), *simultaneous equations* (sistema), *unique solution* (solución única), *infinitely many solutions* (infinitas soluciones), *no solution / inconsistent* (incompatible), *Gaussian elimination* (método de Gauss), *row operations* (operaciones por filas), *augmented matrix* (matriz ampliada), *parameter* (parámetro).

## Los ejercicios, clasificados

[[indice]]
