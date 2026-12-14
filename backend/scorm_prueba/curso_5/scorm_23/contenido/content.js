/* OEV · BAIN075 · Guía 1 · Derivación de funciones compuestas.
   Apartado 6; se conservan exclusivamente los cuatro ejemplos resueltos de la guía.
   Los ejercicios son conceptuales, independientes y sin calificación. */
window.OEV_CONTENT = {
  courseId: 'oev-bain075-guia01-ap06-regla-cadena',
  contentVersion: '1',
  title: 'Derivación de funciones compuestas',
  screens: [
    {
      id: 'intro', groupId: 'inicio', groupTitle: 'Introducción',
      title: 'Regla de la cadena', type: 'intro',
      lead: 'Aprende a derivar funciones compuestas identificando las funciones que las forman.',
      body: String.raw`
        <p>Una función puede obtenerse al aplicar una función sobre el resultado de otra. Para derivar estas expresiones, utilizaremos la <strong>regla de la cadena</strong>.</p>
        <div class="callout"><strong>Al finalizar podrás:</strong>
          <ul>
            <li>Reconocer las funciones que forman una composición.</li>
            <li>Aplicar la regla de la cadena a composiciones de dos o más funciones.</li>
            <li>Determinar la derivada de una composición en un punto, a partir de los datos disponibles.</li>
            <li>Comprender cómo se utiliza la regla de la cadena para derivar una función inversa.</li>
          </ul>
        </div>`
    },
    {
      id: 'definicion', groupId: 'dos', groupTitle: 'Composición de dos funciones', navTitle: 'Regla',
      title: 'Regla de la cadena', type: 'theory',
      body: String.raw`
        <p>Si <span data-tex="f"></span> y <span data-tex="g"></span> son funciones para las que la composición está definida, se tiene:</p>
        <div class="math" data-tex="(f\circ g)(x)=f(g(x))"></div>
        <p>La función <span data-tex="g"></span> se aplica primero y su resultado se utiliza como argumento de <span data-tex="f"></span>.</p>
        <div class="definition"><strong>Regla de la cadena</strong>
          <p>Si existen <span data-tex="g'(x)"></span> y <span data-tex="f'(g(x))"></span>, entonces la función compuesta es derivable y:</p>
          <div class="math" data-tex="\boxed{(f\circ g)'(x)=f'(g(x))\cdot g'(x)}"></div>
          <p>Se deriva la función exterior <strong>evaluándola en la función interior</strong> y se multiplica por la derivada de la función interior.</p>
        </div>
        <p>Si <span data-tex="y=f(g(x))"></span> y <span data-tex="u=g(x)"></span>, la misma regla se expresa mediante la notación de Leibniz:</p>
        <div class="math" data-tex="\frac{dy}{dx}=\frac{dy}{du}\cdot\frac{du}{dx}"></div>`
    },
    {
      id: 'ejemplo-seno-cubo', groupId: 'dos', groupTitle: 'Composición de dos funciones', navTitle: 'Ejemplo',
      title: 'Ejemplo', type: 'example',
      body: String.raw`
        <p><strong>Enunciado.</strong> Obtén la derivada de la función:</p>
        <div class="math" data-tex="h(x)=\sin^3(x)"></div>
        <p><strong>Estrategia.</strong> Escribe la función como composición de una potencia cúbica y la función seno. Luego aplica la regla de la cadena.</p>
        <div class="step-list">
          <div class="step"><strong>Paso 1. Identificar las funciones.</strong>
            <div class="math" data-tex="f(u)=u^3,\qquad g(x)=\sin(x)"></div>
            <p>Entonces <span data-tex="h(x)=f(g(x))=[\sin(x)]^3"></span>.</p>
          </div>
          <div class="step"><strong>Paso 2. Calcular las derivadas.</strong>
            <div class="math" data-tex="f'(u)=3u^2,\qquad g'(x)=\cos(x)"></div>
          </div>
          <div class="step"><strong>Paso 3. Aplicar la regla de la cadena.</strong>
            <div class="math" data-tex="h'(x)=f'(g(x))\cdot g'(x)"></div>
            <div class="math" data-tex="h'(x)=3[\sin(x)]^2\cdot\cos(x)"></div>
          </div>
        </div>
        <div class="result-box"><strong>Resultado.</strong>
          <div class="math" data-tex="\boxed{h'(x)=3\sin^2(x)\cos(x)}"></div>
        </div>`
    },
    {
      id: 'ejercicios-dos', groupId: 'dos', groupTitle: 'Composición de dos funciones', navTitle: 'Ejercicios',
      title: 'Ejercicios', type: 'check', questions: [
        {
          id: 'q-formula-cadena',
          prompt: String.raw`Sean <span data-tex="f"></span> y <span data-tex="g"></span> funciones derivables y <span data-tex="h(x)=f(g(x))"></span>. ¿Cuál es la expresión correcta para <span data-tex="h'(x)"></span>?`,
          choices: [
            {id:'factor-puntos', html:String.raw`<span data-tex="f'(x)\cdot g'(x)"></span>`},
            {id:'suma', html:String.raw`<span data-tex="f'(g(x))+g'(x)"></span>`},
            {id:'cadena-correcta', html:String.raw`<span data-tex="f'(g(x))\cdot g'(x)"></span>`},
            {id:'derivar-argumento', html:String.raw`<span data-tex="f(g'(x))"></span>`}
          ],
          correctId: 'cadena-correcta',
          hint: String.raw`La derivada de la función exterior se evalúa en <span data-tex="g(x)"></span> y luego se multiplica por <span data-tex="g'(x)"></span>.`,
          explanation: String.raw`La regla de la cadena establece <span data-tex="(f\circ g)'(x)=f'(g(x))\cdot g'(x)"></span>. Es necesario evaluar <span data-tex="f'"></span> en la función interior y multiplicar por la derivada de esta.`
        },
        {
          id: 'q-identificar-composicion',
          prompt: String.raw`Para <span data-tex="h(x)=\sin^3(x)"></span>, ¿qué elección de funciones permite escribir <span data-tex="h=f\circ g"></span>?`,
          choices: [
            {id:'orden-invertido', html:String.raw`<span data-tex="f(u)=\sin u,\quad g(x)=x^3"></span>`},
            {id:'correcta', html:String.raw`<span data-tex="f(u)=u^3,\quad g(x)=\sin x"></span>`},
            {id:'coseno', html:String.raw`<span data-tex="f(u)=u^3,\quad g(x)=\cos x"></span>`},
            {id:'triple-seno', html:String.raw`<span data-tex="f(u)=3u,\quad g(x)=\sin x"></span>`}
          ],
          correctId: 'correcta',
          hint: String.raw`Primero se calcula el seno y después se eleva ese resultado al cubo.`,
          explanation: String.raw`La función interior es <span data-tex="g(x)=\sin x"></span>; la exterior es <span data-tex="f(u)=u^3"></span>. Por tanto, <span data-tex="f(g(x))=(\sin x)^3=\sin^3 x"></span>.`
        }
      ]
    },
    {
      id: 'tres-funciones', groupId: 'tres', groupTitle: 'Tres funciones', navTitle: 'Regla',
      title: 'Composición de más de dos funciones', type: 'theory',
      body: String.raw`
        <p>La regla de la cadena también se aplica cuando una expresión se forma mediante <strong>tres o más funciones</strong>.</p>
        <p>Si una composición tiene la forma:</p>
        <div class="math" data-tex="h(x)=f_1(f_2(f_3(x)))"></div>
        <div class="definition"><strong>Regla de la cadena para tres funciones</strong>
          <div class="math" data-tex="\boxed{\begin{aligned}h'(x)&=f_1'(f_2(f_3(x)))\\&\quad\cdot f_2'(f_3(x))\cdot f_3'(x)\end{aligned}}"></div>
          <p>Se comienza por derivar la función exterior, manteniendo su argumento; se continúa con la función intermedia y, finalmente, con la interior.</p>
        </div>
        <div class="observation"><strong>Importante.</strong> En una composición de tres funciones, deben aparecer los tres factores de derivación. Omitir la derivada de alguna de las funciones interiores cambia el resultado.</div>`
    },
    {
      id: 'ejemplo-tres', groupId: 'tres', groupTitle: 'Tres funciones', navTitle: 'Ejemplo',
      title: 'Ejemplo', type: 'example',
      body: String.raw`
        <p><strong>Enunciado.</strong> Obtén la derivada de:</p>
        <div class="math" data-tex="h(x)=\sin\bigl(e^{\tan(x)}\bigr)"></div>
        <p><strong>Estrategia.</strong> Identifica las tres funciones que componen la expresión y aplica la regla de la cadena desde la exterior hasta la interior.</p>
        <div class="step-list">
          <div class="step"><strong>Paso 1. Identificar las funciones.</strong>
            <div class="math" data-tex="\begin{aligned}f_1(u)&=\sin u\\f_2(u)&=e^u\\f_3(x)&=\tan x\end{aligned}"></div>
            <p>La composición es <span data-tex="h(x)=f_1(f_2(f_3(x)))"></span>.</p>
          </div>
          <div class="step"><strong>Paso 2. Derivar cada función.</strong>
            <div class="math" data-tex="\begin{aligned}f_1'(u)&=\cos u\\f_2'(u)&=e^u\\f_3'(x)&=\sec^2 x\end{aligned}"></div>
          </div>
          <div class="step"><strong>Paso 3. Aplicar la regla de la cadena.</strong>
            <div class="math" data-tex="\begin{aligned}h'(x)&=f_1'(f_2(f_3(x)))\\&\quad\cdot f_2'(f_3(x))\cdot f_3'(x)\end{aligned}"></div>
            <div class="math" data-tex="\begin{aligned}h'(x)&=\cos\bigl(e^{\tan(x)}\bigr)\\&\quad\cdot e^{\tan(x)}\cdot\sec^2 x\end{aligned}"></div>
          </div>
        </div>
        <div class="result-box"><strong>Resultado.</strong>
          <div class="math" data-tex="\boxed{h'(x)=\cos\bigl(e^{\tan(x)}\bigr)\,e^{\tan(x)}\sec^2 x}"></div>
          <p>La expresión es válida donde <span data-tex="\cos x\ne0"></span>.</p>
        </div>`
    },
    {
      id: 'ejercicios-tres', groupId: 'tres', groupTitle: 'Tres funciones', navTitle: 'Ejercicios',
      title: 'Ejercicios', type: 'check', questions: [
        {
          id: 'q-interior-triple',
          prompt: String.raw`En <span data-tex="h(x)=\sin(e^{\tan x})"></span>, ¿cuál es la función más interior de la composición?`,
          choices: [
            {id:'seno', html:String.raw`<span data-tex="\sin x"></span>`},
            {id:'expo', html:String.raw`<span data-tex="e^x"></span>`},
            {id:'tangente', html:String.raw`<span data-tex="\tan x"></span>`},
            {id:'coseno', html:String.raw`<span data-tex="\cos x"></span>`}
          ],
          correctId:'tangente',
          hint: String.raw`Determina qué operación recibe primero el valor de <span data-tex="x"></span>.`,
          explanation: String.raw`La evaluación comienza con <span data-tex="\tan x"></span>; su resultado pasa a la exponencial y, finalmente, al seno. Por eso <span data-tex="f_3(x)=\tan x"></span> es la función más interior.`
        },
        {
          id: 'q-triple-factores',
          prompt: String.raw`Para <span data-tex="h(x)=f_1(f_2(f_3(x)))"></span>, suponiendo las derivadas necesarias, ¿qué expresión representa <span data-tex="h'(x)"></span>?`,
          choices: [
            {id:'solo-exterior', html:String.raw`<span data-tex="f_1'(f_2(f_3(x)))"></span>`},
            {id:'suma', html:String.raw`<span data-tex="f_1'(x)+f_2'(x)+f_3'(x)"></span>`},
            {id:'fuera-sin-argumentos', html:String.raw`<span data-tex="f_1'(x)f_2'(x)f_3'(x)"></span>`},
            {id:'triple-correcta', html:String.raw`<span data-tex="f_1'(f_2(f_3(x)))\,f_2'(f_3(x))\,f_3'(x)"></span>`}
          ],
          correctId:'triple-correcta',
          hint: String.raw`Cada derivada se evalúa en el argumento correspondiente y se multiplica por las derivadas de las funciones interiores.`,
          explanation: String.raw`Se aplica la regla de la cadena sucesivamente. Resultan tres factores: <span data-tex="f_1'(f_2(f_3(x)))"></span>, <span data-tex="f_2'(f_3(x))"></span> y <span data-tex="f_3'(x)"></span>.`
        }
      ]
    },
    {
      id: 'evaluar-punto', groupId: 'punto', groupTitle: 'Derivada en un punto', navTitle: 'Regla',
      title: 'Derivada de una composición en un punto', type: 'theory',
      body: String.raw`
        <p>La regla de la cadena también permite hallar el valor de la derivada en un punto <span data-tex="a"></span>, aunque no se conozca una fórmula explícita para todas las funciones involucradas.</p>
        <div class="definition"><strong>Regla evaluada en <span data-tex="a"></span></strong>
          <div class="math" data-tex="\boxed{(g\circ f)'(a)=g'(f(a))\cdot f'(a)}"></div>
          <p>En este orden de composición, primero se necesita conocer <span data-tex="f(a)"></span>, para evaluar la derivada de <span data-tex="g"></span> en ese valor. Después se multiplica por <span data-tex="f'(a)"></span>.</p>
        </div>
        <div class="observation"><strong>Importante.</strong> La expresión <span data-tex="g'(f(a))"></span> no es lo mismo que <span data-tex="g'(a)"></span>: la derivada exterior se evalúa en la imagen del punto mediante la función interior.</div>`
    },
    {
      id: 'ejemplo-punto', groupId: 'punto', groupTitle: 'Derivada en un punto', navTitle: 'Ejemplo',
      title: 'Ejemplo', type: 'example',
      body: String.raw`
        <p><strong>Enunciado.</strong> Sabiendo que:</p>
        <div class="math" data-tex="f'(x)=e^{x^2}-\ln x,\quad f(1)=0,\quad g(x)=\frac{3}{x+3}"></div>
        <p>calcula <span data-tex="(g\circ f)'(1)"></span>.</p>
        <p><strong>Estrategia.</strong> Utiliza directamente la regla de la cadena evaluada en un punto. Calcula <span data-tex="g'(f(1))"></span> y <span data-tex="f'(1)"></span> por separado.</p>
        <div class="step-list">
          <div class="step"><strong>Paso 1. Aplicar la regla de la cadena.</strong>
            <div class="math" data-tex="(g\circ f)'(1)=g'(f(1))\cdot f'(1)"></div>
            <p>Como <span data-tex="f(1)=0"></span>, debemos determinar <span data-tex="g'(0)"></span>.</p>
          </div>
          <div class="step"><strong>Paso 2. Calcular la derivada de <span data-tex="g"></span>.</strong>
            <div class="math" data-tex="g(x)=\frac{3}{x+3}=3(x+3)^{-1}"></div>
            <div class="math" data-tex="g'(x)=-\frac{3}{(x+3)^2}"></div>
            <div class="math" data-tex="g'(f(1))=g'(0)=-\frac{3}{3^2}=-\frac13"></div>
          </div>
          <div class="step"><strong>Paso 3. Evaluar <span data-tex="f'(1)"></span>.</strong>
            <div class="math" data-tex="f'(1)=e^{1^2}-\ln(1)=e-0=e"></div>
          </div>
          <div class="step"><strong>Paso 4. Reemplazar los valores.</strong>
            <div class="math" data-tex="(g\circ f)'(1)=-\frac13\cdot e=-\frac e3"></div>
          </div>
        </div>
        <div class="result-box"><strong>Resultado.</strong>
          <div class="math" data-tex="\boxed{(g\circ f)'(1)=-\frac e3}"></div>
        </div>`
    },
    {
      id: 'inversa', groupId: 'inversa', groupTitle: 'Función inversa', navTitle: 'Regla',
      title: 'Regla de la cadena y función inversa', type: 'theory',
      body: String.raw`
        <p>La regla de la cadena también es útil para determinar la derivada de una <strong>función inversa</strong>.</p>
        <p>Si <span data-tex="f"></span> tiene inversa <span data-tex="f^{-1}"></span>, entonces, donde la composición esté definida:</p>
        <div class="math" data-tex="(f\circ f^{-1})(x)=x"></div>
        <div class="definition"><strong>Derivar la identidad de composición</strong>
          <p>Cuando existen las derivadas necesarias, al derivar ambos lados y aplicar la regla de la cadena, obtenemos:</p>
          <div class="math" data-tex="f'(f^{-1}(x))\cdot(f^{-1})'(x)=1"></div>
          <p>Esta igualdad permite despejar la derivada de la función inversa, siempre que el factor por el que se divide sea distinto de cero.</p>
        </div>`
    },
    {
      id: 'ejemplo-log', groupId: 'inversa', groupTitle: 'Función inversa', navTitle: 'Ejemplo',
      title: 'Ejemplo', type: 'example',
      body: String.raw`
        <p><strong>Enunciado.</strong> Calcula <span data-tex="y'"></span>, sabiendo que <span data-tex="y(x)=\ln x"></span>.</p>
        <p><strong>Estrategia.</strong> Utiliza que el logaritmo natural es la función inversa de la exponencial y deriva la identidad mediante la regla de la cadena.</p>
        <div class="step-list">
          <div class="step"><strong>Paso 1. Escribir la composición inversa.</strong>
            <div class="math" data-tex="f(x)=e^x,\qquad f^{-1}(x)=\ln x"></div>
            <div class="math" data-tex="e^{\ln x}=x,\qquad x>0"></div>
          </div>
          <div class="step"><strong>Paso 2. Derivar ambos lados.</strong>
            <p>Al derivar la expresión exponencial, la regla de la cadena aporta el factor <span data-tex="(\ln x)'"></span>.</p>
            <div class="math" data-tex="e^{\ln x}\cdot(\ln x)'=1"></div>
          </div>
          <div class="step"><strong>Paso 3. Despejar y simplificar.</strong>
            <div class="math" data-tex="(\ln x)'=\frac{1}{e^{\ln x}}"></div>
            <p>Como <span data-tex="e^{\ln x}=x"></span>, se obtiene:</p>
            <div class="math" data-tex="(\ln x)'=\frac1x"></div>
          </div>
        </div>
        <div class="result-box"><strong>Resultado.</strong>
          <div class="math" data-tex="\boxed{\frac{d}{dx}[\ln x]=\frac1x},\qquad x>0"></div>
        </div>`
    },
    {
      id: 'ejercicios-aplicacion', groupId: 'inversa', groupTitle: 'Función inversa', navTitle: 'Ejercicios',
      title: 'Ejercicios', type: 'check', questions: [
        {
          id: 'q-evaluar-punto',
          prompt: String.raw`Se sabe que <span data-tex="f(1)=0"></span>, que <span data-tex="f'(1)"></span> existe y que <span data-tex="g"></span> es derivable en <span data-tex="0"></span>. ¿Qué expresión permite calcular <span data-tex="(g\circ f)'(1)"></span>?`,
          choices: [
            {id:'punto-correcto', html:String.raw`<span data-tex="g'(0)\cdot f'(1)"></span>`},
            {id:'intercambio', html:String.raw`<span data-tex="g'(1)\cdot f'(0)"></span>`},
            {id:'derivada-dentro', html:String.raw`<span data-tex="g'(f'(1))\cdot f(1)"></span>`},
            {id:'sumando', html:String.raw`<span data-tex="g'(0)+f'(1)"></span>`}
          ],
          correctId:'punto-correcto',
          hint: String.raw`Para <span data-tex="g\circ f"></span>, primero evalúa <span data-tex="g'"></span> en <span data-tex="f(1)"></span>; luego multiplica por <span data-tex="f'(1)"></span>.`,
          explanation: String.raw`Por la regla de la cadena, <span data-tex="(g\circ f)'(1)=g'(f(1))\,f'(1)"></span>. Como <span data-tex="f(1)=0"></span>, la expresión se convierte en <span data-tex="g'(0)\,f'(1)"></span>.`
        },
        {
          id: 'q-identidad-inversa',
          prompt: String.raw`Si <span data-tex="f(x)=e^x"></span> y <span data-tex="f^{-1}(x)=\ln x"></span>, ¿qué identidad se deriva para obtener <span data-tex="(\ln x)'"></span> mediante la regla de la cadena?`,
          choices: [
            {id:'inversa-otro-orden', html:String.raw`<span data-tex="\ln(e^x)=x"></span>`},
            {id:'inversa-correcta', html:String.raw`<span data-tex="e^{\ln x}=x,\quad x>0"></span>`},
            {id:'producto', html:String.raw`<span data-tex="e^x\ln x=x"></span>`},
            {id:'constante', html:String.raw`<span data-tex="e^{\ln x}=1"></span>`}
          ],
          correctId:'inversa-correcta',
          hint: String.raw`Para derivar <span data-tex="\ln x"></span> como función interior, debe aparecer dentro de la exponencial.`,
          explanation: String.raw`La identidad <span data-tex="e^{\ln x}=x"></span> permite aplicar la regla de la cadena: <span data-tex="e^{\ln x}(\ln x)'=1"></span>. De aquí resulta <span data-tex="(\ln x)'=1/x"></span>, para <span data-tex="x>0"></span>.`
        }
      ]
    },
    {
      id: 'cierre', groupId: 'cierre', groupTitle: 'Síntesis y cierre',
      title: 'Síntesis y cierre', type: 'closing',
      body: String.raw`
        <p>Has estudiado cómo derivar composiciones de funciones mediante la <strong>regla de la cadena</strong>, incluida su aplicación a tres funciones, a un valor puntual y a una función inversa.</p>
        <div class="definition"><strong>Para recordar:</strong>
          <ol class="rule-summary">
            <li><div class="math" data-tex="(f\circ g)'(x)=f'(g(x))\cdot g'(x)"></div></li>
            <li><div class="math" data-tex="\frac{dy}{dx}=\frac{dy}{du}\cdot\frac{du}{dx},\qquad u=g(x)"></div></li>
            <li><div class="math" data-tex="\bigl(f_1(f_2(f_3(x)))\bigr)'=f_1'(f_2(f_3(x)))\,f_2'(f_3(x))\,f_3'(x)"></div></li>
            <li><div class="math" data-tex="(g\circ f)'(a)=g'(f(a))\cdot f'(a)"></div></li>
          </ol>
          <p>Identifica primero el orden de la composición, deriva cada función en el argumento correspondiente y multiplica por las derivadas interiores.</p>
        </div>
        <p>Para registrar la finalización de este recurso, pulsa <strong>Finalizar</strong>.</p>`
    }
  ]
};
