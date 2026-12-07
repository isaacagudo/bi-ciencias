---
slug: sistemas-sencillos
titulo: Sistemas 2 × 2 sencillos
nombre: Sistemas 2 × 2 (repaso)
corto: Sistemas
eyebrow: Apartado 4 · diapositiva 6
desc: Sustitución, igualación o reducción; geométricamente, dos rectas que se cortan, son paralelas o coinciden.
icono: sistemas
---
## Idea clave: dos rectas

Cada ecuación lineal con dos incógnitas es una recta. Resolver el sistema es buscar el punto común:

- **Se cortan**: una solución (compatible determinado).
- **Paralelas**: ninguna (incompatible). Al resolver sale algo imposible, como −1 = 0.
- **Coinciden**: infinitas (compatible indeterminado). Sale 0 = 0.

[[widget:sistema2|{"a1":1,"b1":1,"c1":5,"a2":2,"b2":-1,"c2":1}]]

> **¿Qué método uso?** **Sustitución** si una incógnita ya está despejada; **reducción** si al multiplicar una ecuación se elimina una incógnita. En la sección 6 se generaliza a 3 × 3 con el método de Gauss.

=== R4 | Nuevo | Por reducción
nivel: 1
pide: Resolver x + y = 5, 2x − y = 1
resultado: **x = 2, y = 3**
widget: sistema2 {"a1":1,"b1":1,"c1":5,"a2":2,"b2":-1,"c2":1}
--- enunciado
Resuelve el sistema **x + y = 5**, **2x − y = 1**.
--- pista Haz el dibujo
Dibuja las dos rectas, y = 5 − x e y = 2x − 1, y busca el punto de corte.

[[dibujo:geo|{"ejes":{"x":[-1,6],"y":[-2,6],"rejilla":true},"pts":{"P":[2,3]},"el":[["recta",-1,5,{"k":"p"}],["recta",2,-1,{"k":"n"}],["pt","P","e","(2, 3)"]],"alto":240}|Se cortan en (2, 3).]]
--- pista Suma las ecuaciones
La y tiene coeficientes opuestos.
--- solucion
Sumando: **3x = 6 ⟹ x = 2**, y de la primera **y = 5 − 2 = 3**.

Comprobación: 2·2 − 3 = 1 ✔.

=== D6·3 | Diapositiva 6, ejercicio 3 | Un sistema sin solución
nivel: 2
pide: Resolver x = 5y + 1, 2x − 3 = 10y
resultado: **Incompatible**: no tiene solución (rectas paralelas)
widget: sistema2 {"a1":1,"b1":-5,"c1":1,"a2":2,"b2":-10,"c2":3}
--- enunciado
Resuelve el sistema **x = 5y + 1**, **2x − 3 = 10y**.
--- pista Haz el dibujo
Despeja y en las dos: y = (x − 1)/5 e y = (2x − 3)/10. ¿Qué pendiente tiene cada recta?

[[dibujo:geo|{"ejes":{"x":[-2,6],"y":[-1.5,1.5],"rejilla":true},"pts":{},"el":[["recta",0.2,-0.2,{"k":"p"}],["recta",0.2,-0.3,{"k":"n"}],["txt",[5,0.95],"y = (x − 1)/5",{"k":"p","pos":"n"}],["txt",[5,0.55],"y = (2x − 3)/10",{"k":"n","pos":"s"}]],"alto":220}|Misma pendiente, 1/5, y distinta ordenada: paralelas.]]
--- pista Sustituye
La x ya está despejada en la primera: llévala a la segunda.
--- solucion
**2(5y + 1) − 3 = 10y ⟹ 10y − 1 = 10y ⟹ −1 = 0**, que es imposible: el sistema es **incompatible**.

> **¿Por qué desaparece la y?** Porque las dos rectas tienen la misma pendiente, 1/5: son paralelas y nunca se cortan. Si además hubiera salido 0 = 0, serían la misma recta.
