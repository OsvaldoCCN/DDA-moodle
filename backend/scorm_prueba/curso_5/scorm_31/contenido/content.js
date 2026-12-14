/* OEV · Guía 6 · Apartado 1: Funciones racionales.
   Los contenidos provienen exclusivamente del apartado indicado.
   La única ilustración algebraica es la igualdad de fracciones presente en la guía.
   Las preguntas son comprobaciones conceptuales, no ejercicios propuestos de la guía. */
window.OEV_CONTENT = {
  courseId: 'oev-bain075-guia6-ap1-funciones-racionales-20261027',
  contentVersion: '1',
  title: 'Funciones racionales',
  screens: [
    {
      id:'inicio',groupId:'introduccion',groupTitle:'Introducción',title:'Funciones racionales',type:'intro',
      lead:'Comprende qué es una función racional, cómo se clasifica y cómo puede expresarse a través de otras fracciones racionales.',
      body:String.raw`
        <p>Una <strong>función racional</strong> se construye mediante un cociente de polinomios. La relación entre los grados del numerador y del denominador permite distinguir funciones racionales propias e impropias.</p>
        <div class="callout"><strong>Al finalizar podrás:</strong><ul>
          <li>Reconocer una función racional y las restricciones de su dominio.</li>
          <li>Distinguir funciones racionales propias e impropias.</li>
          <li>Comprender la relación entre la división de polinomios y las funciones racionales.</li>
          <li>Interpretar la descomposición en suma de fracciones parciales.</li>
        </ul></div>`
    },
    {
      id:'definicion-racional',groupId:'funciones',groupTitle:'Funciones racionales',navTitle:'Definición',title:'¿Qué es una función racional?',type:'theory',
      body:String.raw`
        <p>Sean <span data-tex="p(x)"></span> y <span data-tex="q(x)"></span> polinomios con coeficientes reales. Se escriben, respectivamente, como:</p>
        <div class="math" data-tex="\begin{aligned}p(x)&=a_nx^n+\cdots+a_1x+a_0,\\[5pt]q(x)&=b_mx^m+\cdots+b_1x+b_0,\end{aligned}"></div>
        <p>donde los coeficientes principales <span data-tex="a_n"></span> y <span data-tex="b_m"></span> son distintos de cero.</p>
        <div class="definition"><strong>Función racional.</strong> Es una función expresada como el cociente de dos polinomios:</div>
        <div class="math" data-tex="\boxed{f(x)=\frac{p(x)}{q(x)}}"></div>
        <p>En el apartado se considera <span data-tex="\operatorname{grad}(q)\geq 1"></span>. Los grados de los polinomios son:</p>
        <div class="math" data-tex="\operatorname{grad}(p)=n,\qquad\operatorname{grad}(q)=m."></div>
        <div class="observation"><strong>Importante.</strong> La función está definida solamente donde <span data-tex="q(x)\ne 0"></span>. Los valores de <span data-tex="x"></span> que anulan el denominador no pertenecen a su dominio.</div>`
    },
    {
      id:'propias-impropias',groupId:'funciones',groupTitle:'Funciones racionales',navTitle:'Propias e impropias',title:'Funciones racionales propias e impropias',type:'theory',
      body:String.raw`
        <p>La clasificación depende de la comparación entre los <strong>grados del numerador y del denominador</strong>, no del tamaño de sus coeficientes.</p>
        <div class="definition"><strong>Función racional propia.</strong><p>El grado del numerador es <strong>menor</strong> que el grado del denominador.</p>
          <div class="math" data-tex="\operatorname{grad}(p)<\operatorname{grad}(q)"></div></div>
        <div class="definition"><strong>Función racional impropia.</strong><p>El grado del numerador es <strong>mayor o igual</strong> que el grado del denominador.</p>
          <div class="math" data-tex="\operatorname{grad}(p)\geq\operatorname{grad}(q)"></div></div>
        <p>Esta diferencia será importante al expresar una función racional impropia como una <strong>parte polinómica</strong> más una <strong>fracción propia</strong>.</p>`
    },
    {
      id:'ejercicios-definicion',groupId:'funciones',groupTitle:'Funciones racionales',navTitle:'Ejercicios',title:'Ejercicios',type:'check',questions:[
        {
          id:'clasificar-grados',prompt:String.raw`Una función racional tiene <span data-tex="\operatorname{grad}(p)=2"></span> y <span data-tex="\operatorname{grad}(q)=5"></span>. ¿Cómo se clasifica?`,
          choices:[
            {id:'cl-impropia-mayor',html:'Impropia, porque el denominador tiene mayor grado.'},
            {id:'cl-no-racional',html:'No es racional, porque los grados son distintos.'},
            {id:'cl-propia',html:'Propia, porque el numerador tiene menor grado.'},
            {id:'cl-impropia-igual',html:'Impropia, porque sus grados deberían ser iguales.'}
          ],correctId:'cl-propia',hint:'Compara el grado del numerador con el del denominador.',
          explanation:String.raw`Una función racional es <strong>propia</strong> si <span data-tex="\operatorname{grad}(p)<\operatorname{grad}(q)"></span>. Aquí <span data-tex="2<5"></span>, por lo que cumple esa condición.`
        },
        {
          id:'restriccion-denominador',prompt:String.raw`Para la función <span data-tex="f(x)=\frac{p(x)}{q(x)}"></span>, ¿qué condición deben cumplir los valores de <span data-tex="x"></span> del dominio?`,
          choices:[
            {id:'dom-q-no-cero',html:String.raw`<span data-tex="q(x)\ne 0"></span>.`},
            {id:'dom-p-no-cero',html:String.raw`<span data-tex="p(x)\ne 0"></span>.`},
            {id:'dom-q-igual-cero',html:String.raw`<span data-tex="q(x)=0"></span>.`},
            {id:'dom-p-igual-q',html:String.raw`<span data-tex="p(x)=q(x)"></span>.`}
          ],correctId:'dom-q-no-cero',hint:'La división por cero no está definida.',
          explanation:String.raw`Como <span data-tex="f(x)=p(x)/q(x)"></span> es un cociente, se exige <span data-tex="q(x)\ne0"></span>. El numerador sí puede valer cero.`
        }
      ]
    },
    {
      id:'division-euclides',groupId:'division',groupTitle:'División de polinomios',navTitle:'Algoritmo de Euclides',title:'División euclidiana de polinomios',type:'theory',
      body:String.raw`
        <p>Cuando una función racional es <strong>impropia</strong>, la división de polinomios permite separar una parte polinómica y una fracción propia.</p>
        <div class="definition"><strong>Algoritmo de la división.</strong> Si <span data-tex="\operatorname{grad}(p)\geq\operatorname{grad}(q)"></span>, existen un <strong>cociente</strong> <span data-tex="d(x)"></span> y un <strong>resto</strong> <span data-tex="r(x)"></span> tales que:</div>
        <div class="math" data-tex="\boxed{p(x)=d(x)q(x)+r(x)}"></div>
        <p>El resto es nulo o, si no es nulo, su grado es menor que el del divisor:</p>
        <div class="math" data-tex="r(x)=0\quad\text{o}\quad\operatorname{grad}(r)<\operatorname{grad}(q)."></div>
        <div class="step-list">
          <div class="step"><strong>Paso 1. Partir de la igualdad de polinomios.</strong>
            <div class="math" data-tex="p(x)=d(x)q(x)+r(x)"></div></div>
          <div class="step"><strong>Paso 2. Dividir ambos lados por <span data-tex="q(x)"></span>.</strong>
            <div class="math" data-tex="\frac{p(x)}{q(x)}=\frac{d(x)q(x)+r(x)}{q(x)}"></div></div>
          <div class="step"><strong>Paso 3. Separar los términos.</strong>
            <div class="math" data-tex="\boxed{\frac{p(x)}{q(x)}=d(x)+\frac{r(x)}{q(x)}}"></div>
            <p>Si <span data-tex="r(x)\ne0"></span>, la segunda parte es una función racional <strong>propia</strong>.</p></div>
        </div>
        <div class="observation"><strong>Importante.</strong> La descomposición conserva el dominio de la expresión original: sigue siendo necesario <span data-tex="q(x)\ne0"></span>.</div>`
    },
    {
      id:'ejercicios-division',groupId:'division',groupTitle:'División de polinomios',navTitle:'Ejercicios',title:'Ejercicios',type:'check',questions:[
        {
          id:'division-primero',prompt:String.raw`Si <span data-tex="\operatorname{grad}(p)=5"></span> y <span data-tex="\operatorname{grad}(q)=3"></span> en <span data-tex="p(x)/q(x)"></span>, ¿qué procedimiento corresponde realizar primero para separar la parte polinómica?`,
          choices:[
            {id:'div-separar-sin',html:'Separar el numerador en fracciones sin usar el denominador.'},
            {id:'div-derivar',html:'Derivar el numerador y el denominador.'},
            {id:'div-igualar-cero',html:'Igualar el numerador a cero.'},
            {id:'div-euclides',html:'Aplicar la división euclidiana de polinomios.'}
          ],correctId:'div-euclides',hint:'Primero verifica si la función racional es propia o impropia.',
          explanation:String.raw`Como <span data-tex="5\geq 3"></span>, la función es impropia. La división de Euclides permite escribir <span data-tex="p(x)/q(x)=d(x)+r(x)/q(x)"></span>, con un resto de menor grado que <span data-tex="q(x)"></span>.`
        },
        {
          id:'division-representacion',prompt:String.raw`Si <span data-tex="p(x)=d(x)q(x)+r(x)"></span> y <span data-tex="q(x)\ne0"></span>, ¿qué expresión es equivalente a <span data-tex="p(x)/q(x)"></span>?`,
          choices:[
            {id:'rep-falso-suma',html:String.raw`<span data-tex="d(x)+q(x)/r(x)"></span>.`},
            {id:'rep-correcto',html:String.raw`<span data-tex="d(x)+r(x)/q(x)"></span>.`},
            {id:'rep-falso-resta',html:String.raw`<span data-tex="d(x)-r(x)/q(x)"></span>.`},
            {id:'rep-falso-prod',html:String.raw`<span data-tex="d(x)\cdot r(x)/q(x)"></span>.`}
          ],correctId:'rep-correcto',hint:'Divide la igualdad p=dq+r por q y separa los sumandos.',
          explanation:String.raw`Al dividir <span data-tex="p(x)=d(x)q(x)+r(x)"></span> entre <span data-tex="q(x)"></span>, resulta <span data-tex="\frac{p(x)}{q(x)}=\frac{d(x)q(x)}{q(x)}+\frac{r(x)}{q(x)}=d(x)+\frac{r(x)}{q(x)}"></span>.`
        }
      ]
    },
    {
      id:'fracciones-parciales',groupId:'fracciones',groupTitle:'Fracciones parciales',navTitle:'Concepto',title:'Suma de fracciones parciales',type:'theory',
      body:String.raw`
        <p>Al <strong>sumar</strong> dos o más funciones racionales se obtiene nuevamente una función racional.</p>
        <div class="definition"><strong>Descomposición en suma de fracciones parciales.</strong>
          <p>Consiste en expresar una función racional mediante una suma de fracciones racionales más simples, cada una de ellas <strong>propia</strong>.</p>
        </div>
        <p>En sentido contrario a la suma de fracciones, la descomposición permite pasar de una expresión racional a una suma de fracciones parciales.</p>
        <div class="callout"><strong>Relación con la clasificación.</strong><p>Si la función racional inicial es <strong>impropia</strong>, antes se emplea la división euclidiana para separar su parte polinómica. Después se trabaja con la fracción propia restante.</p></div>
        <p>La igualdad entre la función original y su descomposición debe verificarse en los valores donde los denominadores están definidos.</p>`
    },
    {
      id:'ejemplo-suma-guia',groupId:'fracciones',groupTitle:'Fracciones parciales',navTitle:'Ejemplo',title:'Ejemplo',type:'example',
      body:String.raw`
        <p><strong>Enunciado.</strong> Considera la suma de funciones racionales:</p>
        <div class="math" data-tex="\frac{1}{x+1}+\frac{2x-1}{x^2+1}+\frac{2}{x-1}."></div>
        <p><strong>Objetivo.</strong> Observar cómo esa suma se expresa como una sola función racional.</p>
        <div class="step-list">
          <div class="step"><strong>Paso 1. Identificar el denominador común.</strong><p>Los denominadores son <span data-tex="x+1"></span>, <span data-tex="x^2+1"></span> y <span data-tex="x-1"></span>.</p>
            <div class="math" data-tex="(x+1)(x^2+1)(x-1)"></div>
            <div class="math" data-tex="=(x^2-1)(x^2+1)."></div>
          </div>
          <div class="step"><strong>Paso 2. Reunir los tres numeradores.</strong>
            <p>Amplificamos cada fracción por los factores que faltan en su denominador.</p>
            <div class="math" data-tex="\begin{gathered}\frac{(x-1)(x^2+1)}{(x^2-1)(x^2+1)}\\[5pt]+\frac{(2x-1)(x^2-1)}{(x^2-1)(x^2+1)}\\[5pt]+\frac{2(x+1)(x^2+1)}{(x^2-1)(x^2+1)}.\end{gathered}"></div>
          </div>
          <div class="step"><strong>Paso 3. Sumar y simplificar el numerador.</strong>
            <div class="math" data-tex="\begin{gathered}(x-1)(x^2+1)+(2x-1)(x^2-1)\\+2(x+1)(x^2+1)\\[5pt]=5x^3+x+2.\end{gathered}"></div>
          </div>
        </div>
        <div class="result-box"><strong>Resultado.</strong>
          <p>La suma de las tres fracciones es:</p>
          <div class="math" data-tex="\boxed{\frac{5x^3+x+2}{(x^2-1)(x^2+1)}}"></div>
          <p>Se cumple para <span data-tex="x\in\mathbb{R}\setminus\{-1,1\}"></span>.</p>
        </div>
        <p>La <strong>descomposición en fracciones parciales</strong> busca realizar el proceso inverso: reconocer una suma de fracciones racionales a partir de una sola.</p>`
    },
    {
      id:'ejercicios-fracciones',groupId:'fracciones',groupTitle:'Fracciones parciales',navTitle:'Ejercicios',title:'Ejercicios',type:'check',questions:[
        {
          id:'fracciones-interpretacion',prompt:String.raw`¿Qué describe la descomposición en fracciones parciales de una función racional propia <span data-tex="p(x)/q(x)"></span>?`,
          choices:[
            {id:'fp-correcta',html:'Expresarla como una suma de fracciones racionales propias más simples.'},
            {id:'fp-producto',html:'Transformarla en el producto de las derivadas de sus polinomios.'},
            {id:'fp-cambiar-dominio',html:'Modificar su denominador para que la función esté definida en todos los reales.'},
            {id:'fp-cociente-polin',html:'Sustituirla siempre por un único polinomio de mayor grado.'}
          ],correctId:'fp-correcta',hint:'Piensa en el proceso contrario a sumar varias fracciones racionales.',
          explanation:'La descomposición en fracciones parciales reescribe una función racional propia como suma de funciones racionales propias. La igualdad debe conservar el valor de la función donde está definida.'
        },
        {
          id:'fracciones-denominador',prompt:String.raw`Para sumar <span data-tex="\frac{1}{x+1}+\frac{2}{x-1}"></span>, ¿cuál es un denominador común correcto?`,
          choices:[
            {id:'com-suma',html:String.raw`<span data-tex="(x+1)+(x-1)"></span>.`},
            {id:'com-uno',html:String.raw`<span data-tex="x+1"></span>.`},
            {id:'com-producto',html:String.raw`<span data-tex="(x+1)(x-1)"></span>.`},
            {id:'com-cuadrado',html:String.raw`<span data-tex="(x+1)^2"></span>.`}
          ],correctId:'com-producto',hint:'El denominador común debe ser múltiplo de ambos denominadores.',
          explanation:String.raw`Para reunir las fracciones se utiliza <span data-tex="(x+1)(x-1)=x^2-1"></span>, que contiene ambos factores. No es válido sustituir el denominador común por la suma de los denominadores.`
        }
      ]
    },
    {
      id:'cierre',groupId:'cierre',groupTitle:'Cierre',title:'Síntesis y cierre',type:'closing',
      body:String.raw`
        <p>Has revisado cómo se definen y clasifican las funciones racionales, y por qué la división de polinomios es útil antes de una descomposición en fracciones parciales.</p>
        <div class="definition"><strong>Para recordar:</strong>
          <div class="math" data-tex="f(x)=\frac{p(x)}{q(x)},\qquad q(x)\ne0"></div>
          <div class="math" data-tex="\begin{aligned}\text{Propia: }&\operatorname{grad}(p)<\operatorname{grad}(q)\\[5pt]\text{Impropia: }&\operatorname{grad}(p)\geq\operatorname{grad}(q)\end{aligned}"></div>
          <div class="math" data-tex="\frac{p(x)}{q(x)}=d(x)+\frac{r(x)}{q(x)}"></div>
          <p>La fracción del resto es propia cuando <span data-tex="r(x)\ne0"></span>, pues <span data-tex="\operatorname{grad}(r)<\operatorname{grad}(q)"></span>. La descomposición en fracciones parciales expresa una función racional propia como suma de fracciones racionales más simples.</p>
        </div>
        <p>Para registrar la finalización de este recurso, pulsa <strong>Finalizar</strong>.</p>`
    }
  ]
};
