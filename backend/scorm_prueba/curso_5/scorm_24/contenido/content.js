/* OEV · BAIN075 · Guía 1 · Derivadas de orden superior.
   Apartado 7 limitado a las derivadas primera y segunda.
   Las tres funciones trabajadas provienen de los ejemplos resueltos de la guía;
   se muestran únicamente los pasos para f' y f'', sin extender a otros órdenes.
   Comprobaciones conceptuales, independientes y sin calificación. */
window.OEV_CONTENT = {
  courseId: 'oev-bain075-guia01-ap07-primera-segunda-derivada',
  contentVersion: '1',
  title: 'Primera y segunda derivada',
  screens: [
    {
      id: 'intro', groupId: 'inicio', groupTitle: 'Introducción',
      title: 'Primera y segunda derivada', type: 'intro',
      lead: 'Comprende cómo se obtiene la segunda derivada a partir de la primera y cómo interpretar su notación.',
      body: String.raw`
        <p>Al derivar una función <span data-tex="f"></span> se obtiene otra función, denominada <strong>primera derivada</strong> y representada por <span data-tex="f'"></span>. Si esta nueva función también es derivable, podemos calcular su <strong>segunda derivada</strong>, representada por <span data-tex="f''"></span>.</p>
        <div class="callout"><strong>Al finalizar podrás:</strong>
          <ul>
            <li>Distinguir entre una función, su primera derivada y su segunda derivada.</li>
            <li>Reconocer las notaciones de la primera y la segunda derivada.</li>
            <li>Obtener la segunda derivada al derivar la primera, siguiendo ejemplos resueltos.</li>
            <li>Reconocer cómo se mantienen las reglas de la suma y del producto por una constante.</li>
          </ul>
        </div>`
    },
    {
      id: 'conceptos', groupId: 'conceptos', groupTitle: 'Primera y segunda derivada', navTitle: 'Conceptos',
      title: 'Primera y segunda derivada', type: 'theory',
      body: String.raw`
        <p>Sea <span data-tex="f"></span> una función derivable. Su <strong>primera derivada</strong> se obtiene derivando <span data-tex="f"></span> respecto de <span data-tex="x"></span>:</p>
        <div class="definition"><strong>Primera derivada</strong>
          <div class="math" data-tex="f'(x)=\frac{df}{dx}(x)"></div>
          <p>La función obtenida se denota <span data-tex="f'"></span>.</p>
        </div>
        <p>Cuando <span data-tex="f'"></span> también es derivable, su derivada se denomina <strong>segunda derivada</strong> de <span data-tex="f"></span>.</p>
        <div class="definition"><strong>Segunda derivada</strong>
          <div class="math" data-tex="\boxed{f''(x)=\frac{d}{dx}f'(x)=\frac{d^2f}{dx^2}(x)}"></div>
          <p>El procedimiento consiste en <strong>derivar dos veces consecutivas</strong>: primero la función original y luego la función que se obtuvo.</p>
        </div>
        <div class="observation"><strong>Importante.</strong> Que exista <span data-tex="f'(a)"></span> no garantiza que exista <span data-tex="f''(a)"></span>. Para calcular la segunda derivada en <span data-tex="a"></span>, la función <span data-tex="f'"></span> también debe ser derivable en ese punto.</div>`
    },
    {
      id: 'ejemplo-racional', groupId: 'conceptos', groupTitle: 'Primera y segunda derivada', navTitle: 'Ejemplo',
      title: 'Ejemplo', type: 'example',
      body: String.raw`
        <p><strong>Enunciado.</strong> Obtén la primera y la segunda derivada de:</p>
        <div class="math" data-tex="f(x)=\frac{2}{x+1},\qquad x\ne-1"></div>
        <p><strong>Estrategia.</strong> Escribe el cociente como potencia, calcula <span data-tex="f'(x)"></span> y luego deriva ese resultado para obtener <span data-tex="f''(x)"></span>.</p>
        <div class="step-list">
          <div class="step"><strong>Paso 1. Reescribir la función.</strong>
            <div class="math" data-tex="f(x)=2(x+1)^{-1}"></div>
            <p>Esta escritura permite utilizar la regla de la potencia, junto con la derivada de <span data-tex="x+1"></span>, que es <span data-tex="1"></span>.</p>
          </div>
          <div class="step"><strong>Paso 2. Calcular la primera derivada.</strong>
            <div class="math" data-tex="f'(x)=2(-1)(x+1)^{-2}\cdot1"></div>
            <div class="math" data-tex="f'(x)=\frac{-2}{(x+1)^2}"></div>
          </div>
          <div class="step"><strong>Paso 3. Derivar nuevamente.</strong>
            <p>La segunda derivada es la derivada de la función obtenida en el paso anterior:</p>
            <div class="math" data-tex="f''(x)=\frac{d}{dx}\left[-2(x+1)^{-2}\right]"></div>
            <div class="math" data-tex="f''(x)=(-2)(-2)(x+1)^{-3}\cdot1"></div>
            <div class="math" data-tex="f''(x)=\frac{4}{(x+1)^3}"></div>
          </div>
        </div>
        <div class="result-box"><strong>Resultado.</strong>
          <div class="math" data-tex="\boxed{f'(x)=\frac{-2}{(x+1)^2}}"></div>
          <div class="math" data-tex="\boxed{f''(x)=\frac{4}{(x+1)^3}},\qquad x\ne-1"></div>
        </div>`
    },
    {
      id: 'ejercicios-concepto', groupId: 'conceptos', groupTitle: 'Primera y segunda derivada', navTitle: 'Ejercicios',
      title: 'Ejercicios', type: 'check', questions: [
        {
          id: 'q-definicion-segunda',
          prompt: String.raw`Si <span data-tex="f"></span> y <span data-tex="f'"></span> son derivables, ¿qué expresión representa la segunda derivada <span data-tex="f''(x)"></span>?`,
          choices: [
            {id:'cuadrado-derivada', html:String.raw`<span data-tex="[f'(x)]^2"></span>`},
            {id:'derivada-original', html:String.raw`<span data-tex="f'(x)"></span>`},
            {id:'derivada-de-primera', html:String.raw`<span data-tex="\dfrac{d}{dx}\bigl(f'(x)\bigr)"></span>`},
            {id:'evaluacion-doble', html:String.raw`<span data-tex="f'(2x)"></span>`}
          ],
          correctId:'derivada-de-primera',
          hint: String.raw`La segunda derivada se obtiene al derivar <span data-tex="f'"></span>, no al elevarla al cuadrado.`,
          explanation: String.raw`La definición es <span data-tex="f''(x)=\frac{d}{dx}(f'(x))"></span>. Se deriva la función original una primera vez y luego se deriva la función resultante.`
        },
        {
          id: 'q-existencia-segunda',
          prompt: String.raw`Se sabe únicamente que <span data-tex="f"></span> es derivable en <span data-tex="x=a"></span>. ¿Qué puede afirmarse sobre <span data-tex="f''(a)"></span>?`,
          choices: [
            {id:'no-basta-primera', html:String.raw`No se puede asegurar que exista; para ello <span data-tex="f'"></span> también debe ser derivable en <span data-tex="a"></span>.`},
            {id:'existe-siempre', html:String.raw`Existe necesariamente, porque <span data-tex="f'(a)"></span> existe.`},
            {id:'segunda-igual-primera', html:String.raw`Existe y es igual a <span data-tex="f'(a)"></span>.`},
            {id:'segunda-cero', html:String.raw`Existe y vale <span data-tex="0"></span> en cualquier punto.`}
          ],
          correctId:'no-basta-primera',
          hint: String.raw`Piensa qué función debe poder derivarse para definir <span data-tex="f''(a)"></span>.`,
          explanation: String.raw`La existencia de la primera derivada en <span data-tex="a"></span> no garantiza la segunda. Es necesario que la función <span data-tex="f'"></span> sea derivable en ese punto.`
        }
      ]
    },
    {
      id: 'propiedades', groupId: 'propiedades', groupTitle: 'Reglas de derivación', navTitle: 'Propiedades',
      title: 'Reglas para la primera y la segunda derivada', type: 'theory',
      body: String.raw`
        <p>Las reglas del álgebra de derivadas se pueden aplicar tanto al derivar una función por primera vez como al derivar la función resultante.</p>
        <p>Sean <span data-tex="f"></span> y <span data-tex="g"></span> funciones dos veces derivables, y sea <span data-tex="c\in\mathbb{R}"></span> una constante.</p>
        <div class="definition"><strong>Regla de la suma</strong>
          <div class="math" data-tex="(f+g)'(x)=f'(x)+g'(x)"></div>
          <div class="math" data-tex="\boxed{(f+g)''(x)=f''(x)+g''(x)}"></div>
          <p>Para obtener la segunda derivada de una suma, se deriva nuevamente cada sumando.</p>
        </div>
        <div class="definition"><strong>Regla del producto por una constante</strong>
          <div class="math" data-tex="(cf)'(x)=c\,f'(x)"></div>
          <div class="math" data-tex="\boxed{(cf)''(x)=c\,f''(x)}"></div>
          <p>La constante se mantiene como factor al derivar por primera y por segunda vez.</p>
        </div>`
    },
    {
      id: 'ejercicios-propiedades', groupId: 'propiedades', groupTitle: 'Reglas de derivación', navTitle: 'Ejercicios',
      title: 'Ejercicios', type: 'check', questions: [
        {
          id:'q-suma-segunda',
          prompt:String.raw`Sean <span data-tex="f"></span> y <span data-tex="g"></span> dos funciones dos veces derivables. ¿Cuál es la segunda derivada de <span data-tex="h(x)=f(x)+g(x)"></span>?`,
          choices:[
            {id:'derivadas-primeras',html:String.raw`<span data-tex="f'(x)+g'(x)"></span>`},
            {id:'producto-segundas',html:String.raw`<span data-tex="f''(x)g''(x)"></span>`},
            {id:'suma-cuadrados',html:String.raw`<span data-tex="[f'(x)]^2+[g'(x)]^2"></span>`},
            {id:'suma-segundas',html:String.raw`<span data-tex="f''(x)+g''(x)"></span>`}
          ],
          correctId:'suma-segundas',
          hint:String.raw`Primero deriva cada sumando para hallar <span data-tex="h'"></span>; luego vuelve a derivar cada uno.`,
          explanation:String.raw`Por linealidad, <span data-tex="h'(x)=f'(x)+g'(x)"></span>. Al derivar otra vez, <span data-tex="h''(x)=f''(x)+g''(x)"></span>.`
        },
        {
          id:'q-constante-segunda',
          prompt:String.raw`Si <span data-tex="c\in\mathbb{R}"></span> es una constante y <span data-tex="f"></span> es dos veces derivable, ¿cuál es la segunda derivada de <span data-tex="h(x)=c\,f(x)"></span>?`,
          choices:[
            {id:'cuadrado-constante',html:String.raw`<span data-tex="c^2f''(x)"></span>`},
            {id:'constante-correcta',html:String.raw`<span data-tex="c\,f''(x)"></span>`},
            {id:'primera-constante',html:String.raw`<span data-tex="c\,f'(x)"></span>`},
            {id:'siempre-cero',html:String.raw`<span data-tex="0"></span>, para cualquier <span data-tex="c"></span> y <span data-tex="f"></span>`}
          ],
          correctId:'constante-correcta',
          hint:String.raw`El factor constante se conserva cada vez que se aplica la derivada.`,
          explanation:String.raw`Primero, <span data-tex="h'(x)=c\,f'(x)"></span>. Al derivar otra vez, <span data-tex="h''(x)=c\,f''(x)"></span>; la constante no se eleva al cuadrado.`
        }
      ]
    },
    {
      id:'ejemplo-seno', groupId:'ejemplos', groupTitle:'Ejemplos de segunda derivada', navTitle:'Función seno',
      title:'Ejemplo', type:'example',
      body:String.raw`
        <p><strong>Enunciado.</strong> Obtén la primera y la segunda derivada de la función:</p>
        <div class="math" data-tex="f(x)=\sin x"></div>
        <p><strong>Estrategia.</strong> Aplica la derivada del seno y, después, deriva el coseno que aparece como resultado.</p>
        <div class="step-list">
          <div class="step"><strong>Paso 1. Calcular la primera derivada.</strong>
            <p>Sabemos que la derivada del seno es el coseno:</p>
            <div class="math" data-tex="f'(x)=\frac{d}{dx}(\sin x)=\cos x"></div>
          </div>
          <div class="step"><strong>Paso 2. Calcular la segunda derivada.</strong>
            <p>Derivamos <span data-tex="f'(x)=\cos x"></span>. La derivada del coseno es el negativo del seno:</p>
            <div class="math" data-tex="f''(x)=\frac{d}{dx}(\cos x)=-\sin x"></div>
          </div>
        </div>
        <div class="result-box"><strong>Resultado.</strong>
          <div class="math" data-tex="\boxed{f'(x)=\cos x}"></div>
          <div class="math" data-tex="\boxed{f''(x)=-\sin x},\qquad x\in\mathbb{R}"></div>
        </div>`
    },
    {
      id:'ejemplo-log', groupId:'ejemplos', groupTitle:'Ejemplos de segunda derivada', navTitle:'Función logaritmo',
      title:'Ejemplo', type:'example',
      body:String.raw`
        <p><strong>Enunciado.</strong> Obtén la primera y la segunda derivada de la función logaritmo natural:</p>
        <div class="math" data-tex="f(x)=\ln x,\qquad x>0"></div>
        <p><strong>Estrategia.</strong> Parte de la derivada conocida del logaritmo natural y utiliza la regla de la potencia para derivar el resultado.</p>
        <div class="step-list">
          <div class="step"><strong>Paso 1. Calcular la primera derivada.</strong>
            <div class="math" data-tex="f'(x)=\frac{d}{dx}(\ln x)=\frac1x"></div>
          </div>
          <div class="step"><strong>Paso 2. Reescribir la primera derivada.</strong>
            <div class="math" data-tex="f'(x)=\frac1x=x^{-1}"></div>
            <p>Así podemos aplicar la regla de la potencia al derivar nuevamente.</p>
          </div>
          <div class="step"><strong>Paso 3. Calcular la segunda derivada.</strong>
            <div class="math" data-tex="f''(x)=\frac{d}{dx}(x^{-1})"></div>
            <div class="math" data-tex="f''(x)=(-1)x^{-2}=-\frac1{x^2}"></div>
          </div>
        </div>
        <div class="result-box"><strong>Resultado.</strong>
          <div class="math" data-tex="\boxed{f'(x)=\frac1x}"></div>
          <div class="math" data-tex="\boxed{f''(x)=-\frac1{x^2}},\qquad x>0"></div>
        </div>`
    },
    {
      id:'ejercicios-ejemplos', groupId:'ejemplos', groupTitle:'Ejemplos de segunda derivada', navTitle:'Ejercicios',
      title:'Ejercicios', type:'check', questions:[
        {
          id:'q-pareja-trig',
          prompt:String.raw`Si <span data-tex="f(x)=\sin x"></span>, ¿qué par expresa correctamente su primera y su segunda derivada?`,
          choices:[
            {id:'trig-correcta',html:String.raw`<span data-tex="f'(x)=\cos x,\quad f''(x)=-\sin x"></span>`},
            {id:'trig-error-signo',html:String.raw`<span data-tex="f'(x)=\cos x,\quad f''(x)=\sin x"></span>`},
            {id:'trig-intercambio',html:String.raw`<span data-tex="f'(x)=-\sin x,\quad f''(x)=\cos x"></span>`},
            {id:'trig-repetir',html:String.raw`<span data-tex="f'(x)=\cos x,\quad f''(x)=\cos x"></span>`}
          ],
          correctId:'trig-correcta',
          hint:String.raw`La primera derivada del seno es el coseno. Recuerda el signo de la derivada del coseno.`,
          explanation:String.raw`La derivada de <span data-tex="\sin x"></span> es <span data-tex="\cos x"></span>. Al derivar nuevamente, <span data-tex="(\cos x)'=-\sin x"></span>.`
        },
        {
          id:'q-signo-log',
          prompt:String.raw`Sea <span data-tex="f(x)=\ln x"></span>, con <span data-tex="x>0"></span>, y <span data-tex="f'(x)=1/x"></span>. ¿Por qué su segunda derivada es <span data-tex="f''(x)=-1/x^2"></span> y no <span data-tex="1/x^2"></span>?`,
          choices:[
            {id:'cero-log',html:String.raw`Porque la segunda derivada de un logaritmo siempre es <span data-tex="0"></span>.`},
            {id:'perder-denominador',html:String.raw`Porque al derivar se elimina el denominador <span data-tex="x"></span>.`},
            {id:'exponente-menos',html:String.raw`Porque <span data-tex="1/x=x^{-1}"></span> y al derivar esa potencia aparece el factor <span data-tex="-1"></span>.`},
            {id:'derivar-inversa',html:String.raw`Porque la derivada del logaritmo natural es <span data-tex="-1/x"></span>.`}
          ],
          correctId:'exponente-menos',
          hint:String.raw`Escribe <span data-tex="1/x"></span> como <span data-tex="x^{-1}"></span> y aplica la regla de la potencia.`,
          explanation:String.raw`La primera derivada es <span data-tex="f'(x)=x^{-1}"></span>. Al derivarla, <span data-tex="f''(x)=-x^{-2}=-1/x^2"></span>. El signo negativo proviene del exponente <span data-tex="-1"></span>.`
        }
      ]
    },
    {
      id:'cierre', groupId:'cierre', groupTitle:'Síntesis y cierre',
      title:'Síntesis y cierre', type:'closing',
      body:String.raw`
        <p>Has estudiado cómo obtener la <strong>primera derivada</strong> de una función y cómo calcular la <strong>segunda derivada</strong> derivando nuevamente el resultado.</p>
        <div class="definition"><strong>Para recordar:</strong>
          <ol class="rule-summary">
            <li><div class="math" data-tex="f'(x)=\frac{df}{dx}(x)"></div></li>
            <li><div class="math" data-tex="f''(x)=\frac{d}{dx}\bigl(f'(x)\bigr)=\frac{d^2f}{dx^2}(x)"></div></li>
            <li><div class="math" data-tex="(f+g)''(x)=f''(x)+g''(x)"></div></li>
            <li><div class="math" data-tex="(cf)''(x)=c\,f''(x),\qquad c\in\mathbb{R}"></div></li>
          </ol>
          <p>Para calcular <span data-tex="f''"></span>, comprueba que <span data-tex="f'"></span> pueda derivarse y aplica nuevamente las reglas correspondientes.</p>
        </div>
        <p>Para registrar la finalización de este recurso, pulsa <strong>Finalizar</strong>.</p>`
    }
  ]
};
