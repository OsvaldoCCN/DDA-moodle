/* OEV · BAIN075 · Álgebra de derivadas.
   Versión 5: ajustes de redacción y desarrollo detallado de los dos ejemplos (pantallas 4 y 8). */
window.OEV_CONTENT = {
  courseId: 'oev-bain075-guia01-ap05-algebra-derivadas',
  contentVersion: '5',
  title: 'Álgebra de derivadas',
  screens: [
    {
      id: 'intro', groupId: 'inicio', groupTitle: 'Introducción',
      title: 'Álgebra de derivadas', type: 'intro',
      lead: 'Aprende a derivar sumas, productos y divisiones de funciones sin recurrir cada vez a la definición de derivada.',
      body: String.raw`
        <p>Muchas funciones se construyen a partir de operaciones entre otras funciones. En lugar de calcular cada derivada mediante un límite, utilizaremos <strong>reglas de derivación</strong> que simplifican el procedimiento.</p>
        <div class="callout"><strong>Al finalizar podrás:</strong>
          <ul>
            <li>Aplicar las reglas de la suma, de la diferencia y del producto por una constante.</li>
            <li>Derivar productos y divisiones identificando cada función y su derivada.</li>
            <li>Utilizar las derivadas de las funciones trigonométricas básicas.</li>
            <li>Reconocer errores frecuentes y comprobar tus resultados.</li>
          </ul>
        </div>
`
    },
    {
      id: 'reglas-basicas', groupId: 'basicas', groupTitle: 'Reglas básicas', navTitle: 'Constante y potencia',
      title: 'Reglas básicas de derivación', type: 'theory',
      body: String.raw`
        <p>Para comenzar, estudiaremos dos reglas básicas de derivación: la regla de la constante y la regla de la potencia.</p>
        <p>Estas nos permitirán calcular las derivadas de funciones sencillas y servirán como base para aplicar otras reglas.</p>
        <div class="definition"><strong>Regla de la constante</strong>
          <p>La derivada de una función constante es cero. Esto se debe a que su gráfica es una recta horizontal, cuya pendiente es igual a cero.</p>
          <p>Si <span data-tex="f(a)=K"></span>, donde <span data-tex="K"></span> es una constante, entonces:</p>
          <div class="math" data-tex="f'(a)=0"></div>
        </div>
        <div class="definition"><strong>Regla de la potencia</strong>
          <p>Para derivar una potencia de <span data-tex="x"></span>, multiplicamos por el exponente y disminuimos dicho exponente en una unidad.</p>
          <p>Si <span data-tex="f(a)=a^r"></span>, donde <span data-tex="r"></span> es cualquier número real, entonces, en los puntos donde la función está definida y es derivable:</p>
          <div class="math" data-tex="f'(a)=r\,a^{r-1}"></div>
        </div>`
    },
    {
      id: 'linealidad', groupId: 'lineal', groupTitle: 'Suma y constantes', navTitle: 'Reglas',
      title: 'Reglas de la suma, la diferencia y el producto por una constante', type: 'theory',
      body: String.raw`
        <p>Muchas funciones están formadas por sumas, diferencias o productos por una constante.</p>
        <p>Las siguientes reglas permiten derivar estas expresiones utilizando las derivadas de las funciones que las componen.</p>
        <p>Sean <span data-tex="f"></span> y <span data-tex="g"></span> funciones derivables en un punto <span data-tex="a\in\mathbb{R}"></span> y <span data-tex="c"></span> una constante.</p>
        <div class="definition"><strong>Regla de la suma y de la diferencia</strong>
          <p>La derivada de la suma (o diferencia) de dos funciones <span data-tex="f"></span> y <span data-tex="g"></span> es igual a la suma (o diferencia) de sus derivadas.</p>
          <div class="math" data-tex="(f\pm g)'(a)=f'(a)\pm g'(a)"></div>
        </div>
        <div class="definition"><strong>Regla del producto por una constante</strong>
          <p>Cuando una función está multiplicada por una constante, podemos conservar esa constante y derivar únicamente la función.</p>
          <div class="math" data-tex="(c\,f)'(a)=c\,f'(a),\qquad c\in\mathbb{R}"></div>
        </div>`
    },
    {
      id: 'ejemplo09', groupId: 'lineal', groupTitle: 'Suma y constantes', navTitle: 'Ejemplo resuelto',
      title: 'Ejemplo', type: 'example',
      body: String.raw`
        <p><strong>Enunciado.</strong> Calcula la derivada de la función:</p>
        <div class="math" data-tex="f(x)=4x^5-3x^3+\frac{1}{x},\qquad x\ne0"></div>
        <p><strong>Estrategia.</strong> Primero expresaremos la división como una potencia de exponente negativo. Luego aplicaremos las reglas de derivación estudiadas para calcular la derivada de cada término por separado.</p>
        <div class="step-list">
          <div class="step"><strong>Paso 1. Reescribir la función.</strong>
            <p>Sabemos que:</p>
            <div class="math" data-tex="\frac{1}{x}=x^{-1}"></div>
            <p>Por lo tanto, podemos expresar la función como:</p>
            <div class="math" data-tex="f(x)=4x^5-3x^3+x^{-1}"></div>
            <p>De esta manera, todos los términos quedan expresados como potencias de <span data-tex="x"></span>.</p>
          </div>
          <div class="step"><strong>Paso 2. Derivar cada término por separado.</strong>
            <p>Aplicamos las reglas de la suma, la diferencia y el producto por una constante:</p>
            <div class="math" data-tex="f'(x)=4\cdot(x^5)'-3\cdot(x^3)'+(x^{-1})'"></div>
            <p>Ahora utilizamos la regla de la potencia para calcular cada derivada.</p>
            <p><strong>Primer término: <span data-tex="4x^5"></span></strong></p>
            <p>Conservamos la constante <span data-tex="4"></span> y derivamos <span data-tex="x^5"></span>:</p>
            <div class="math" data-tex="(4x^5)'=4\cdot5x^4=20x^4"></div>
            <p><strong>Segundo término: <span data-tex="-3x^3"></span></strong></p>
            <p>Conservamos la constante <span data-tex="-3"></span> y derivamos <span data-tex="x^3"></span>:</p>
            <div class="math" data-tex="(-3x^3)'=-3\cdot3x^2=-9x^2"></div>
            <p><strong>Tercer término: <span data-tex="x^{-1}"></span></strong></p>
            <p>Aplicamos la regla de la potencia, multiplicando por el exponente <span data-tex="-1"></span> y disminuyéndolo en una unidad:</p>
            <div class="math" data-tex="\begin{aligned}(x^{-1})'&=(-1)\cdot x^{-1-1}\\[4pt]&=-x^{-2}\end{aligned}"></div>
          </div>
          <div class="step"><strong>Paso 3. Reunir los resultados y simplificar.</strong>
            <p>Sustituimos las derivadas obtenidas en la expresión de <span data-tex="f'(x)"></span>:</p>
            <div class="math" data-tex="f'(x)=20x^4-9x^2-x^{-2}"></div>
            <p>Finalmente, expresamos la potencia de exponente negativo como una fracción:</p>
            <div class="math" data-tex="x^{-2}=\frac{1}{x^2}"></div>
          </div>
        </div>
        <div class="result-box"><strong>Resultado.</strong>
          <p>La derivada de la función es:</p>
          <div class="math" data-tex="\boxed{f'(x)=20x^4-9x^2-\frac{1}{x^2}}"></div>
          <div class="math" data-tex="x\ne0"></div>
        </div>`
    },
    {
      id: 'check-lineal', groupId: 'lineal', groupTitle: 'Suma y constantes', navTitle: 'Ejercicios',
      title: 'Ejercicios', type: 'check',
      questions: [
        {
          id: 'q-lineal-concepto-v2',
          prompt: String.raw`Si <span data-tex="f"></span> y <span data-tex="g"></span> son derivables, ¿cuál de las siguientes afirmaciones aplica correctamente la regla de la suma o diferencia?`,
          choices: [
            {id:'producto-derivadas', html:String.raw`<span data-tex="(f+g)'=f'\,g'"></span>`},
            {id:'derivar-solo-primero', html:String.raw`<span data-tex="(f-g)'=f'-g"></span>`},
            {id:'resta-correcta', html:String.raw`<span data-tex="(f-g)'=f'-g'"></span>`},
            {id:'signo-equivocado', html:String.raw`<span data-tex="(f-g)'=f'+g'"></span>`}
          ],
          correctId: 'resta-correcta',
          hint: String.raw`En una suma o diferencia, deriva <strong>cada función</strong> y conserva el signo que las separa.`,
          explanation: String.raw`La regla establece <span data-tex="(f\pm g)'=f'\pm g'"></span>. En particular, al derivar <span data-tex="f-g"></span>, el resultado es <span data-tex="f'-g'"></span>. No se multiplican las derivadas ni se deja una función sin derivar.`
        },
        {
          id: 'q-constante-concepto-v4',
          prompt: String.raw`Sean <span data-tex="f"></span> una función derivable en <span data-tex="a\in\mathbb{R}"></span> y <span data-tex="c\in\mathbb{R}"></span> una constante. ¿Cuál es la derivada de <span data-tex="c\cdot f"></span> en <span data-tex="a"></span>?`,
          choices: [
            {id:'constante-derivada', html:String.raw`<span data-tex="(cf)'(a)=c'\,f'(a)"></span>`},
            {id:'constante-correcta', html:String.raw`<span data-tex="(cf)'(a)=c\,f'(a)"></span>`},
            {id:'constante-suma', html:String.raw`<span data-tex="(cf)'(a)=c+f'(a)"></span>`},
            {id:'constante-no-deriva', html:String.raw`<span data-tex="(cf)'(a)=c\,f(a)"></span>`}
          ],
          correctId: 'constante-correcta',
          hint: String.raw`El factor <span data-tex="c"></span> es constante, por lo que se conserva al derivar la función.`,
          explanation: String.raw`La regla del producto por una constante establece <span data-tex="(c\cdot f)'(a)=c\cdot f'(a)"></span>. El factor <span data-tex="c"></span> permanece sin cambios; se deriva únicamente <span data-tex="f"></span>.`
        }
      ]
    },
    {
      id: 'producto-division', groupId: 'producto-division-grupo', groupTitle: 'Producto y división', navTitle: 'Producto',
      title: 'Regla del producto', type: 'theory',
      body: String.raw`
        <p>Anteriormente vimos cómo derivar una función multiplicada por una constante. Ahora estudiaremos qué ocurre cuando multiplicamos dos funciones.</p>
        <p>Podríamos pensar que basta con multiplicar sus derivadas, pero esto no es correcto.</p>
        <p>Por ejemplo, consideremos:</p>
        <div class="math" data-tex="h(x)=x\cdot x=x^2"></div>
        <p>Sabemos que su derivada es <span data-tex="h'(x)=2x"></span>. Sin embargo, si multiplicáramos las derivadas de ambos factores, obtendríamos:</p>
        <div class="math" data-tex="(x)'\cdot(x)'=1\cdot1=1"></div>
        <p>Este resultado no corresponde a la derivada de <span data-tex="x^2"></span>. Por ello, necesitamos utilizar la regla del producto.</p>
        <div class="definition"><strong>Regla del producto o de Leibniz</strong>
          <p>Sean <span data-tex="f"></span> y <span data-tex="g"></span> funciones derivables en un punto <span data-tex="a\in\mathbb{R}"></span>. Entonces:</p>
          <div class="math" data-tex="(f\cdot g)'(a)=f'(a)\cdot g(a)+f(a)\cdot g'(a)"></div>
          <p>Esto significa que debemos sumar dos términos:</p>
          <ul>
            <li>La derivada de la primera función multiplicada por la segunda sin derivar.</li>
            <li>La primera función sin derivar multiplicada por la derivada de la segunda.</li>
          </ul>
        </div>
        <div class="observation"><strong>Importante.</strong> En general, <span data-tex="(f\cdot g)'\ne f'\cdot g'"></span>.</div>`
    },
    {
      id: 'regla-division', groupId: 'producto-division-grupo', groupTitle: 'Producto y división', navTitle: 'División',
      title: 'Regla de la división', type: 'theory',
      body: String.raw`
        <p>Cuando una función está expresada como la división de otras dos funciones, necesitamos aplicar la regla de la división.</p>
        <p>Al igual que ocurre con el producto, no podemos calcular la derivada simplemente dividiendo las derivadas del numerador y del denominador.</p>
        <div class="definition"><strong>Regla de la división</strong>
          <p>Sean <span data-tex="f"></span> y <span data-tex="g"></span> funciones derivables en un punto <span data-tex="a\in\mathbb{R}"></span>, con <span data-tex="g(a)\ne0"></span>. Entonces:</p>
          <div class="math" data-tex="\left(\frac{f}{g}\right)'(a)=\frac{f'(a)\cdot g(a)-f(a)\cdot g'(a)}{g^2(a)}"></div>
          <p>Para aplicar esta regla:</p>
          <ul>
            <li>Multiplicamos la derivada del numerador por el denominador sin derivar.</li>
            <li>Restamos el producto del numerador sin derivar por la derivada del denominador.</li>
            <li>Dividimos el resultado por el cuadrado del denominador original.</li>
          </ul>
        </div>
        <div class="observation"><strong>Importante.</strong> Es importante respetar el orden de los términos de la resta.</div>`
    },
    {
      id: 'ejemplo10', groupId: 'producto-division-grupo', groupTitle: 'Producto y división', navTitle: 'Ejemplo resuelto',
      title: 'Ejemplo', type: 'example',
      body: String.raw`
        <p><strong>Enunciado.</strong> Calcula la derivada de la función:</p>
        <div class="math" data-tex="f(x)=\tan(x)"></div>
        <p><strong>Estrategia.</strong> Expresaremos la tangente como una división entre seno y coseno. Luego aplicaremos la regla de la división y utilizaremos una identidad trigonométrica para simplificar el resultado.</p>
        <div class="step-list">
          <div class="step"><strong>Paso 1. Expresar la tangente como una división.</strong>
            <p>Recordemos que la función tangente puede escribirse como el seno dividido por el coseno:</p>
            <div class="math" data-tex="\tan(x)=\frac{\sin(x)}{\cos(x)}"></div>
            <p>Identificamos las funciones del numerador y del denominador:</p>
            <div class="math" data-tex="g(x)=\sin(x),\qquad h(x)=\cos(x)"></div>
            <p>Sus derivadas son:</p>
            <div class="math" data-tex="g'(x)=\cos(x),\qquad h'(x)=-\sin(x)"></div>
          </div>
          <div class="step"><strong>Paso 2. Aplicar la regla de la división.</strong>
            <p>Aplicamos la regla de la división utilizando las funciones y sus derivadas identificadas en el paso anterior:</p>
            <div class="math" data-tex="f'(x)=\frac{\cos(x)\cdot\cos(x)-\sin(x)\cdot(-\sin(x))}{\cos^2(x)}"></div>
            <p>Como estamos restando un producto negativo, los signos se simplifican y obtenemos:</p>
            <div class="math" data-tex="f'(x)=\frac{\cos^2(x)+\sin^2(x)}{\cos^2(x)}"></div>
          </div>
          <div class="step"><strong>Paso 3. Simplificar utilizando una identidad trigonométrica.</strong>
            <p>Utilizamos la identidad trigonométrica:</p>
            <div class="math" data-tex="\sin^2(x)+\cos^2(x)=1"></div>
            <p>Por lo tanto, el numerador se simplifica a 1:</p>
            <div class="math" data-tex="f'(x)=\frac{1}{\cos^2(x)}"></div>
            <p>Finalmente, recordamos que:</p>
            <div class="math" data-tex="\sec(x)=\frac{1}{\cos(x)}"></div>
            <p>En consecuencia:</p>
            <div class="math" data-tex="f'(x)=\sec^2(x)"></div>
          </div>
        </div>
        <div class="result-box"><strong>Resultado.</strong>
          <p>La derivada de la función tangente es:</p>
          <div class="math" data-tex="\boxed{f'(x)=\sec^2(x)}"></div>
          <div class="math" data-tex="\cos(x)\ne0"></div>
        </div>`
    },
    {
      id: 'check-producto-division', groupId: 'producto-division-grupo', groupTitle: 'Producto y división', navTitle: 'Ejercicios',
      title: 'Ejercicios', type: 'check',
      questions: [
        {
        id: 'q-producto-concepto-v2',
        prompt: String.raw`Sean <span data-tex="f"></span> y <span data-tex="g"></span> funciones derivables y considera <span data-tex="H(x)=f(x)\,g(x)"></span>. ¿Qué expresión corresponde a <span data-tex="H'(x)"></span>?`,
        choices: [
          {id:'leibniz-correcta', html:String.raw`<span data-tex="H'=f'g+fg'"></span>`},
          {id:'solo-producto', html:String.raw`<span data-tex="H'=f'g'"></span>`},
          {id:'resta-producto', html:String.raw`<span data-tex="H'=f'g-fg'"></span>`},
          {id:'solo-suma', html:String.raw`<span data-tex="H'=f'+g'"></span>`}
        ],
        correctId: 'leibniz-correcta',
        hint: String.raw`La regla de Leibniz tiene <strong>dos sumandos</strong>: se deriva un factor cada vez y se mantiene el otro.`,
        explanation: String.raw`Para derivar un producto se usa <span data-tex="(fg)'=f'g+fg'"></span>. El primer sumando deriva <span data-tex="f"></span>; el segundo deriva <span data-tex="g"></span>. Derivar ambos factores y multiplicarlos no equivale a la regla del producto.`
      },
        {
        id: 'q-cociente-concepto-v2',
        prompt: String.raw`Si <span data-tex="f"></span> y <span data-tex="g"></span> son derivables en <span data-tex="a"></span> y <span data-tex="g(a)\ne 0"></span>, ¿cuál fórmula corresponde a la regla de la división?`,
        choices: [
          {id:'cociente-derivadas', html:String.raw`<span data-tex="\left(\frac fg\right)'(a)=\frac{f'(a)}{g'(a)}"></span>`},
          {id:'denominador-lineal', html:String.raw`<span data-tex="\left(\frac fg\right)'(a)=\frac{f'(a)g(a)-f(a)g'(a)}{g(a)}"></span>`},
          {id:'signo-suma', html:String.raw`<span data-tex="\left(\frac fg\right)'(a)=\frac{f'(a)g(a)+f(a)g'(a)}{g^2(a)}"></span>`},
          {id:'division-correcta', html:String.raw`<span data-tex="\left(\frac fg\right)'(a)=\frac{f'(a)g(a)-f(a)g'(a)}{g^2(a)}"></span>`}
        ],
        correctId: 'division-correcta',
        hint: String.raw`En el numerador aparece una <strong>resta</strong>; debajo va el <strong>cuadrado</strong> del denominador original.`,
        explanation: String.raw`La regla de la división es <span data-tex="(f/g)'=(f'g-fg')/g^2"></span>, con <span data-tex="g\ne0"></span>. No se pueden dividir simplemente <span data-tex="f'"></span> y <span data-tex="g'"></span>: también se necesitan las funciones originales.`
      }
      ]
    },
    {
      id: 'tabla-trig', groupId: 'trig', groupTitle: 'Derivadas trigonométricas', navTitle: 'Tabla trigonométrica',
      title: 'Derivadas de funciones trigonométricas', type: 'theory',
      body: String.raw`
        <p>Las funciones trigonométricas también pueden derivarse utilizando fórmulas específicas. Algunas de estas derivadas pueden obtenerse a partir de las reglas que ya estudiamos.</p>
        <p>Como vimos anteriormente, la función tangente puede expresarse como una división,</p>
        <div class="math" data-tex="\tan x=\frac{\sin x}{\cos x}"></div>
        <p>y podemos utilizar la regla de la división para obtener su derivada.</p>
        <p>A continuación, se presentan las fórmulas de derivación de las seis funciones trigonométricas básicas.</p>
        <div class="definition"><strong>Derivadas de funciones trigonométricas</strong>
          <div class="math" data-tex="\begin{aligned}(\sin x)'&=\cos x\\(\cos x)'&=-\sin x\\(\tan x)'&=\sec^2x\\(\cot x)'&=-\csc^2x\\(\sec x)'&=\sec x\,\tan x\\(\csc x)'&=-\csc x\,\cot x\end{aligned}"></div>
        </div>`
    },
    {
      id: 'check-trig', groupId: 'trig', groupTitle: 'Derivadas trigonométricas', navTitle: 'Ejercicio',
      title: 'Ejercicio', type: 'check',
      question: {
        id: 'q-trig-concepto-v2',
        prompt: String.raw`Considera <span data-tex="f(x)=\tan x=\frac{\sin x}{\cos x}"></span>, con <span data-tex="\cos x\ne0"></span>. ¿Qué regla permite obtener <span data-tex="f'(x)"></span> a partir de esta división?`,
        choices: [
          {id:'regla-producto', html:String.raw`La regla del producto, porque aparecen dos funciones trigonométricas.`},
          {id:'regla-division', html:String.raw`La regla de la división, usando las derivadas del seno y el coseno.`},
          {id:'regla-suma', html:String.raw`La regla de la suma, porque ambas funciones son derivables.`},
          {id:'cociente-derivadas', html:String.raw`Basta con dividir <span data-tex="(\sin x)'"></span> entre <span data-tex="(\cos x)'"></span>.`}
        ],
        correctId: 'regla-division',
        hint: String.raw`Observa que <span data-tex="\sin x"></span> es el numerador y <span data-tex="\cos x"></span> es el denominador.`,
        explanation: String.raw`Como <span data-tex="\tan x=\sin x/\cos x"></span>, se usa la regla de la división. Con <span data-tex="(\sin x)'=\cos x"></span> y <span data-tex="(\cos x)'=-\sin x"></span>, resulta <span data-tex="(\tan x)'=1/\cos^2 x=\sec^2 x"></span> donde <span data-tex="\cos x\ne0"></span>.`
      }
    },
    {
      id: 'cierre', groupId: 'fin', groupTitle: 'Síntesis y cierre',
      title: 'Síntesis y cierre', type: 'closing',
      body: String.raw`
        <p>Como hemos observado a lo largo de este recurso, es poco frecuente que necesitemos aplicar una sola regla de derivación para calcular la derivada de una función determinada.</p>
        <div class="definition"><strong>Para recordar:</strong>
          <ol class="rule-summary">
            <li><div class="math" data-tex="f(a)=K,\qquad f'(a)=0,\qquad K\in\mathbb{R}"></div></li>
            <li><div class="math" data-tex="f(a)=a^r,\qquad f'(a)=r\,a^{r-1},\qquad r\in\mathbb{R}"></div></li>
            <li><div class="math" data-tex="(f\pm g)'(a)=f'(a)\pm g'(a)"></div></li>
            <li><div class="math" data-tex="(f\cdot g)'(a)=f'(a)\cdot g(a)+f(a)\cdot g'(a)"></div></li>
            <li><div class="math" data-tex="\left(\frac{f}{g}\right)'(a)=\frac{f'(a)\cdot g(a)-f(a)\cdot g'(a)}{g^2(a)},\quad g(a)\ne0"></div></li>
            <li><div class="math" data-tex="(c\cdot f)'(a)=c\cdot f'(a),\quad\forall c\in\mathbb{R}"></div></li>
          </ol>
        </div>
        <p>Para registrar la finalización de este recurso, pulsa <strong>Finalizar</strong>.</p>`
    }
  ]
};
