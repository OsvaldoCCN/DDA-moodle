/* OEV · Guía 3 · Concavidad y criterio de la segunda derivada. */
window.OEV_CONTENT = {
  courseId:'oev-bain075-guia03-concavidad-segunda-derivada-20261026',
  contentVersion:'1',
  title:'Concavidad y criterio de la segunda derivada',
  screens:[
    {
      id:'inicio',groupId:'introduccion',groupTitle:'Introducción',title:'Concavidad y criterio de la segunda derivada',type:'intro',
      lead:'Comprende cómo la segunda derivada describe la curvatura de una función y ayuda a reconocer extremos locales.',
      body:String.raw`<p>La primera derivada describe la pendiente de una función. Cuando esas pendientes aumentan o disminuyen, aparece una propiedad geométrica importante: la <strong>concavidad</strong>.</p>
      <div class="callout"><strong>Al finalizar podrás:</strong><ul>
        <li>Reconocer la concavidad hacia arriba y hacia abajo a partir de la gráfica.</li>
        <li>Relacionar el signo de <span data-tex="f''(x)"></span> con la concavidad.</li>
        <li>Identificar cambios de concavidad y puntos de inflexión.</li>
        <li>Usar el criterio de la segunda derivada para clasificar extremos locales y reconocer cuándo no es concluyente.</li>
      </ul></div>`
    },
    {
      id:'concavidad-definicion',groupId:'concavidad',groupTitle:'Concavidad',navTitle:'Definición',title:'Concavidad de una función',type:'theory',
      body:String.raw`<p>La posición de una curva respecto de sus rectas tangentes permite distinguir dos comportamientos.</p>
      <div class="definition"><strong>Concavidad.</strong>
        <ul><li>La función es <strong>cóncava hacia arriba</strong> en un intervalo <span data-tex="I"></span> cuando su gráfica queda por encima de sus rectas tangentes en ese intervalo.</li>
        <li>La función es <strong>cóncava hacia abajo</strong> en <span data-tex="I"></span> cuando su gráfica queda por debajo de sus rectas tangentes.</li></ul>
      </div>
      <figure class="figure-math"><img src="assets/concavidad_up.png" alt="Curva cóncava hacia arriba y una recta tangente que permanece por debajo de la curva."><figcaption>Concavidad hacia arriba: la curva se sitúa por encima de la tangente.</figcaption></figure>
      <figure class="figure-math"><img src="assets/concavidad_down.png" alt="Curva cóncava hacia abajo y una recta tangente que permanece por encima de la curva."><figcaption>Concavidad hacia abajo: la curva se sitúa por debajo de la tangente.</figcaption></figure>`
    },
    {
      id:'segunda-derivada-concavidad',groupId:'concavidad',groupTitle:'Concavidad',navTitle:'Signo de la segunda derivada',title:'Segunda derivada y puntos de inflexión',type:'theory',
      body:String.raw`<p>Si las pendientes de las rectas tangentes aumentan de izquierda a derecha, la primera derivada <span data-tex="f'"></span> crece. Si disminuyen, <span data-tex="f'"></span> decrece. Esto se reconoce mediante el signo de <span data-tex="f''"></span>.</p>
      <div class="definition"><strong>Criterio de concavidad.</strong><ul>
        <li>Si <span data-tex="f''(x)>0"></span> en todo el intervalo <span data-tex="I"></span>, la gráfica es <strong>cóncava hacia arriba</strong> en <span data-tex="I"></span>.</li>
        <li>Si <span data-tex="f''(x)<0"></span> en todo <span data-tex="I"></span>, la gráfica es <strong>cóncava hacia abajo</strong> en <span data-tex="I"></span>.</li>
      </ul></div>
      <div class="definition"><strong>Punto de inflexión.</strong><p>Es un punto de la curva donde la función <strong>cambia de concavidad</strong>: de hacia arriba a hacia abajo, o viceversa.</p></div>
      <div class="observation"><strong>Importante.</strong> Que <span data-tex="f''(c)=0"></span>, o que <span data-tex="f''(c)"></span> no exista, no basta para afirmar que <span data-tex="(c,f(c))"></span> es un punto de inflexión. Es necesario comprobar el cambio de concavidad.</div>`
    },
    {
      id:'ejemplo-raiz-derivacion',groupId:'ejemplo-concavidad',groupTitle:'Ejemplo de concavidad',navTitle:'Cálculo de derivadas',title:'Ejemplo',type:'example',
      body:String.raw`<p><strong>Enunciado.</strong> Determina los intervalos de concavidad y los puntos de inflexión de la función:</p>
      <div class="math" data-tex="f(x)=\sqrt[3]{x^3-3x+2}"></div>
      <p><strong>Estrategia.</strong> Calculamos la segunda derivada a partir de la primera y estudiamos su signo.</p>
      <div class="step-list">
        <div class="step"><strong>Paso 1. Factorizar la expresión interior.</strong>
          <div class="math" data-tex="x^3-3x+2=(x-1)^2(x+2)"></div>
          <p>La raíz cúbica está definida para todo número real; por lo tanto, <span data-tex="\operatorname{Dom}(f)=\mathbb R"></span>.</p></div>
        <div class="step"><strong>Paso 2. Obtener la primera derivada.</strong>
          <div class="math" data-tex="f'(x)=\frac{3x^2-3}{3\sqrt[3]{(x^3-3x+2)^2}}"></div>
          <div class="math" data-tex="=\frac{(x-1)(x+1)}{\sqrt[3]{(x-1)^4(x+2)^2}}"></div>
          <div class="math" data-tex="\boxed{f'(x)=\frac{x+1}{\sqrt[3]{(x-1)(x+2)^2}}}"></div>
          <p>Esta fórmula de la derivada se usa para <span data-tex="x\ne-2"></span> y <span data-tex="x\ne1"></span>.</p></div>
        <div class="step"><strong>Paso 3. Preparar la segunda derivada.</strong>
          <p>Derivamos la expresión obtenida utilizando la regla del cociente.</p>
          <div class="math" data-tex="f''(x)=\left(\frac{x+1}{\sqrt[3]{(x-1)(x+2)^2}}\right)'"></div></div>
      </div>`
    },
    {
      id:'ejemplo-raiz-segunda',groupId:'ejemplo-concavidad',groupTitle:'Ejemplo de concavidad',navTitle:'Segunda derivada',title:'Ejemplo',type:'example',
      body:String.raw`<p><strong>Enunciado.</strong> Continuamos el cálculo de la segunda derivada de:</p>
      <div class="math" data-tex="f(x)=\sqrt[3]{x^3-3x+2}"></div>
      <p>Tenemos <span data-tex="f'(x)=\frac{x+1}{\sqrt[3]{(x-1)(x+2)^2}}"></span>.</p>
      <div class="step-list">
        <div class="step"><strong>Paso 1. Derivar el denominador.</strong><p>Para organizar el cálculo, llamamos <span data-tex="v(x)"></span> al denominador de <span data-tex="f'(x)"></span>:</p>
          <div class="math" data-tex="v(x)=\sqrt[3]{(x-1)(x+2)^2}"></div>
          <p>Por la regla de la cadena y la factorización:</p>
          <div class="math" data-tex="v'(x)=\frac{x(x+2)}{\sqrt[3]{(x-1)^2(x+2)^4}}"></div></div>
        <div class="step"><strong>Paso 2. Aplicar la regla del cociente.</strong>
          <p>Como <span data-tex="f'(x)=\frac{x+1}{v(x)}"></span>, la segunda derivada es:</p>
          <div class="math" data-tex="f''(x)=\frac{v(x)-(x+1)v'(x)}{v^2(x)}"></div>
          <p>Sustituyendo <span data-tex="v"></span> y <span data-tex="v'"></span>, reduciendo a un denominador común y simplificando, obtenemos:</p>
          <div class="math" data-tex="f''(x)=\frac{(x-1)(x+2)-x(x+1)}{\sqrt[3]{(x-1)^4(x+2)^5}}"></div></div>
        <div class="step"><strong>Paso 3. Simplificar el numerador.</strong>
          <div class="math" data-tex="(x-1)(x+2)-x(x+1)=-2"></div>
          <div class="math" data-tex="\boxed{f''(x)=\frac{-2}{\sqrt[3]{(x-1)^4(x+2)^5}}}"></div></div>
      </div>
      <p>La segunda derivada no existe en <span data-tex="x=-2"></span> ni en <span data-tex="x=1"></span>. Esto no impide estudiar la concavidad a ambos lados de esos valores.</p>`
    },
    {
      id:'ejemplo-raiz-conclusion',groupId:'ejemplo-concavidad',groupTitle:'Ejemplo de concavidad',navTitle:'Signo y punto de inflexión',title:'Ejemplo',type:'example',
      body:String.raw`<p><strong>Enunciado.</strong> Determina la concavidad y los puntos de inflexión de:</p>
      <div class="math" data-tex="f(x)=\sqrt[3]{x^3-3x+2}"></div>
      <p><strong>Estrategia.</strong> Estudiamos el signo de <span data-tex="f''(x)=\frac{-2}{\sqrt[3]{(x-1)^4(x+2)^5}}"></span> en los intervalos separados por <span data-tex="-2"></span> y <span data-tex="1"></span>.</p>
      <div class="step-list">
        <div class="step"><strong>Paso 1. Estudiar el signo de la segunda derivada.</strong>
          <ul><li>Si <span data-tex="x<-2"></span>, la expresión del denominador es negativa y <span data-tex="f''(x)>0"></span>.</li>
            <li>Si <span data-tex="-2<x<1"></span> o <span data-tex="x>1"></span>, el denominador es positivo y <span data-tex="f''(x)<0"></span>.</li></ul>
          <div class="math" data-tex="\begin{array}{c|ccc}\text{Intervalo}&]-\infty,-2[&]-2,1[&]1,+\infty[\\\hline f''(x)&+&-&-\\\text{Concavidad}&\cup&\cap&\cap\end{array}"></div></div>
        <div class="step"><strong>Paso 2. Identificar cambios de concavidad.</strong>
          <p>En <span data-tex="x=-2"></span> la concavidad cambia de hacia arriba a hacia abajo y <span data-tex="f(-2)=0"></span>: hay un <strong>punto de inflexión</strong> en <span data-tex="(-2,0)"></span>.</p>
          <p>En <span data-tex="x=1"></span> la concavidad es hacia abajo a ambos lados; por eso <strong>no</strong> hay punto de inflexión.</p></div>
      </div>
      <figure class="figure-math"><img src="assets/ejemplo_concavidad_raiz.png" alt="Gráfica de la raíz cúbica de x cúbico menos tres x más dos, que cambia de concavidad en menos dos y no cambia en uno."><figcaption>La función cambia de concavidad en <span data-tex="x=-2"></span>, pero no en <span data-tex="x=1"></span>.</figcaption></figure>
      <div class="result-box"><strong>Conclusión.</strong><p>Cóncava hacia arriba en <span data-tex="]-\infty,-2["></span>, hacia abajo en <span data-tex="]-2,1["></span> y <span data-tex="]1,+\infty["></span>. Único punto de inflexión: <span data-tex="(-2,0)"></span>.</p></div>`
    },
    {
      id:'ejercicios-concavidad',groupId:'ejemplo-concavidad',groupTitle:'Ejemplo de concavidad',navTitle:'Ejercicios',title:'Ejercicios',type:'check',questions:[
        {id:'concavidad-signo',prompt:String.raw`Sea <span data-tex="f"></span> dos veces derivable en un intervalo <span data-tex="I"></span>. Si <span data-tex="f''(x)>0"></span> para todo <span data-tex="x\in I"></span>, ¿qué puedes concluir sobre su gráfica?`,
          choices:[{id:'decrece',html:'La función debe ser decreciente en todo el intervalo.'},
            {id:'arriba',html:'La gráfica es cóncava hacia arriba en el intervalo.'},
            {id:'maximo',html:'Existe necesariamente un máximo local.'},
            {id:'abajo',html:'La gráfica es cóncava hacia abajo en el intervalo.'}],
          correctId:'arriba',hint:'La segunda derivada positiva significa que las pendientes de las tangentes aumentan.',
          explanation:String.raw`Si <span data-tex="f''(x)>0"></span> en el intervalo, <span data-tex="f'"></span> aumenta y la gráfica es cóncava hacia arriba. Esto no determina por sí solo si <span data-tex="f"></span> crece o decrece.`},
        {id:'inflexion-def',prompt:String.raw`Una función es continua en <span data-tex="c"></span>. Su gráfica es cóncava hacia arriba justo a la izquierda de <span data-tex="c"></span> y hacia abajo justo a la derecha. ¿Qué representa <span data-tex="(c,f(c))"></span>?`,
          choices:[{id:'maximo',html:'Un máximo absoluto, necesariamente.'},
            {id:'critico',html:'Un punto donde necesariamente se anula la primera derivada.'},
            {id:'minimo',html:'Un mínimo local, necesariamente.'},
            {id:'inflexion',html:'Un punto de inflexión.'}],
          correctId:'inflexion',hint:'Lo decisivo es el cambio de concavidad, no el valor de la pendiente.',
          explanation:String.raw`La gráfica cambia de concavidad al pasar por <span data-tex="c"></span>, de modo que <span data-tex="(c,f(c))"></span> es un punto de inflexión. No necesariamente es un extremo.`}
      ]
    },
    {
      id:'criterio-segunda',groupId:'criterio',groupTitle:'Criterio de la segunda derivada',navTitle:'Criterio',title:'Criterio de la segunda derivada',type:'theory',
      body:String.raw`<p>La segunda derivada también permite decidir si un punto estacionario corresponde a un máximo o mínimo local, siempre que se cumplan las condiciones necesarias.</p>
      <div class="definition"><strong>Criterio de la segunda derivada.</strong><p>Sea <span data-tex="f"></span> una función con segunda derivada continua en un intervalo que contiene a <span data-tex="c"></span>. Si <span data-tex="f'(c)=0"></span>:</p>
        <ul><li>Si <span data-tex="f''(c)>0"></span>, entonces <span data-tex="f"></span> tiene un <strong>mínimo local</strong> en <span data-tex="c"></span>.</li>
        <li>Si <span data-tex="f''(c)<0"></span>, entonces <span data-tex="f"></span> tiene un <strong>máximo local</strong> en <span data-tex="c"></span>.</li></ul></div>
      <div class="math" data-tex="\begin{array}{c|c}f'(c)=0,\ f''(c)>0&\text{mínimo local}\\f'(c)=0,\ f''(c)<0&\text{máximo local}\end{array}"></div>
      <div class="observation"><strong>Importante.</strong> Para aplicar este criterio no basta conocer el signo de <span data-tex="f''(c)"></span>: también hay que verificar que <span data-tex="f'(c)=0"></span>.</div>`
    },
    {
      id:'ejemplo-exponencial',groupId:'criterio',groupTitle:'Criterio de la segunda derivada',navTitle:'Ejemplo',title:'Ejemplo',type:'example',
      body:String.raw`<p><strong>Enunciado.</strong> Determina los máximos y mínimos locales de la función:</p>
      <div class="math" data-tex="f(x)=xe^x"></div>
      <p><strong>Estrategia.</strong> Buscamos los puntos donde <span data-tex="f'(x)=0"></span> y evaluamos el signo de la segunda derivada.</p>
      <div class="step-list">
        <div class="step"><strong>Paso 1. Calcular la primera derivada.</strong><p>Usamos la regla del producto.</p>
          <div class="math" data-tex="f'(x)=e^x+xe^x=e^x(1+x)"></div>
          <p>Como <span data-tex="e^x\ne0"></span> para todo real, <span data-tex="f'(x)=0"></span> solamente cuando <span data-tex="1+x=0"></span>.</p>
          <div class="math" data-tex="\boxed{c=-1}"></div></div>
        <div class="step"><strong>Paso 2. Obtener la segunda derivada.</strong>
          <div class="math" data-tex="f''(x)=\bigl(e^x(1+x)\bigr)'=e^x(1+x)+e^x"></div>
          <div class="math" data-tex="\boxed{f''(x)=e^x(2+x)}"></div></div>
        <div class="step"><strong>Paso 3. Evaluar en el punto crítico.</strong>
          <div class="math" data-tex="f''(-1)=e^{-1}(2-1)=\frac1e>0"></div>
          <p>El criterio de la segunda derivada indica que <span data-tex="f"></span> tiene un <strong>mínimo local</strong> en <span data-tex="x=-1"></span>.</p></div>
        <div class="step"><strong>Paso 4. Encontrar la coordenada del mínimo.</strong>
          <div class="math" data-tex="f(-1)=(-1)e^{-1}=-\frac1e"></div>
          <p>No existen otros puntos donde se anule <span data-tex="f'"></span> y la función es derivable en todo <span data-tex="\mathbb R"></span>; por tanto, no tiene máximos locales.</p></div>
      </div>
      <div class="result-box"><strong>Conclusión.</strong> El mínimo local está en <span data-tex="\boxed{\left(-1,-\frac1e\right)}"></span>. La función no tiene máximos locales.</div>`
    },
    {
      id:'ejercicios-criterio',groupId:'criterio',groupTitle:'Criterio de la segunda derivada',navTitle:'Ejercicios',title:'Ejercicios',type:'check',questions:[
        {id:'criterio-maximo',prompt:String.raw`Sea <span data-tex="f"></span> con segunda derivada continua cerca de <span data-tex="c"></span>. Si <span data-tex="f'(c)=0"></span> y <span data-tex="f''(c)<0"></span>, ¿qué establece el criterio de la segunda derivada?`,
          choices:[{id:'maximo',html:'Hay un máximo local en c.'},
            {id:'minimo',html:'Hay un mínimo local en c.'},
            {id:'inflexion',html:'Hay necesariamente un punto de inflexión.'},
            {id:'nada',html:'No se puede concluir nada, aunque se cumplan las hipótesis.'}],
          correctId:'maximo',hint:'Con pendiente nula, la curvatura hacia abajo corresponde a la parte alta de la gráfica.',
          explanation:String.raw`El criterio asegura un máximo local cuando <span data-tex="f'(c)=0"></span> y <span data-tex="f''(c)<0"></span>, bajo las hipótesis indicadas.`},
        {id:'criterio-no-cero',prompt:String.raw`Para <span data-tex="f(x)=xe^x"></span> se obtiene <span data-tex="f'(-1)=0"></span> y <span data-tex="f''(-1)=1/e>0"></span>. ¿Qué describe correctamente el punto <span data-tex="x=-1"></span>?`,
          choices:[{id:'maximo',html:'Es un máximo local porque la segunda derivada es positiva.'},
            {id:'ninguno',html:'No puede ser extremo porque la segunda derivada no es cero.'},
            {id:'minimo',html:'Es un mínimo local.'},
            {id:'inflexion',html:'Es necesariamente un punto de inflexión.'}],
          correctId:'minimo',hint:'Primera derivada nula y segunda derivada positiva corresponden a un mínimo local.',
          explanation:String.raw`Como <span data-tex="f'(-1)=0"></span> y <span data-tex="f''(-1)>0"></span>, <span data-tex="f"></span> tiene un mínimo local en <span data-tex="x=-1"></span>. Su valor es <span data-tex="-1/e"></span>.`}
      ]
    },
    {
      id:'criterio-limites',groupId:'observaciones',groupTitle:'Observaciones y cierre',navTitle:'Cuándo no concluye',title:'Cuándo el criterio no es concluyente',type:'theory',
      body:String.raw`<p>Antes de aplicar el criterio de la segunda derivada, es fundamental comprobar que la primera derivada se anula y que existe la segunda derivada en el punto considerado.</p>
      <div class="observation"><strong>Importante.</strong> Si <span data-tex="f'(c)=0"></span> y <span data-tex="f''(c)=0"></span>, el criterio <strong>no es concluyente</strong>: podría existir un máximo, un mínimo o ninguno. Tampoco puede aplicarse cuando <span data-tex="f''(c)"></span> no existe.</div>
      <p>En esos casos, si corresponde, podemos analizar el signo de <span data-tex="f'"></span> a ambos lados del punto mediante el criterio de la primera derivada.</p>
      <div class="definition"><strong>Distinción importante.</strong><ul>
        <li>Para estudiar la <strong>concavidad</strong>, observamos el signo de <span data-tex="f''"></span> en un intervalo.</li>
        <li>Para clasificar un <strong>extremo local</strong> mediante la segunda derivada, necesitamos además <span data-tex="f'(c)=0"></span>.</li>
        <li>Para identificar un <strong>punto de inflexión</strong>, comprobamos que cambia la concavidad.</li>
      </ul></div>`
    },
    {
      id:'ejercicios-observaciones',groupId:'observaciones',groupTitle:'Observaciones y cierre',navTitle:'Ejercicios',title:'Ejercicios',type:'check',questions:[
        {id:'sin-inflexion',prompt:String.raw`Sea <span data-tex="f(x)=\sqrt[3]{x^3-3x+2}"></span>. La segunda derivada no existe en <span data-tex="x=1"></span>, pero la gráfica es cóncava hacia abajo a ambos lados. ¿Qué ocurre en <span data-tex="(1,0)"></span>?`,
          choices:[{id:'cambia',html:'Hay un punto de inflexión porque no existe la segunda derivada.'},
            {id:'nocambia',html:'No hay punto de inflexión, porque la concavidad no cambia.'},
            {id:'max',html:'Hay necesariamente un máximo local por concavidad hacia abajo.'},
            {id:'fuera',html:'El punto no pertenece al dominio de la función.'}],
          correctId:'nocambia',hint:'La existencia o no de la segunda derivada no reemplaza la verificación de un cambio de concavidad.',
          explanation:String.raw`En <span data-tex="x=1"></span> la concavidad es hacia abajo a izquierda y derecha. Por tanto, no hay cambio de concavidad ni punto de inflexión, aunque <span data-tex="f''(1)"></span> no exista.`},
        {id:'derivada-segunda-cero',prompt:String.raw`Una función es dos veces derivable cerca de <span data-tex="c"></span> y cumple <span data-tex="f'(c)=0"></span> y <span data-tex="f''(c)=0"></span>. ¿Qué se puede concluir solo con estos datos?`,
          choices:[{id:'max',html:'Existe necesariamente un máximo local en c.'},
            {id:'min',html:'Existe necesariamente un mínimo local en c.'},
            {id:'infl',html:'Existe necesariamente un punto de inflexión en c.'},
            {id:'noconcluye',html:'El criterio de la segunda derivada no permite decidir.'}],
          correctId:'noconcluye',hint:'Cuando la segunda derivada es cero, el criterio no proporciona una clasificación del punto.',
          explanation:String.raw`Con <span data-tex="f'(c)=0"></span> y <span data-tex="f''(c)=0"></span>, el criterio de la segunda derivada es no concluyente: puede haber un máximo, un mínimo o ninguno. Se requiere otro análisis.`}
      ]
    },
    {
      id:'cierre',groupId:'observaciones',groupTitle:'Observaciones y cierre',navTitle:'Síntesis',title:'Síntesis y cierre',type:'closing',
      body:String.raw`<p>Has estudiado cómo utilizar la segunda derivada para analizar la concavidad de una función, reconocer puntos de inflexión y clasificar extremos locales.</p>
      <div class="definition"><strong>Para recordar:</strong><ul>
        <li><span data-tex="f''(x)>0"></span> en un intervalo: concavidad <strong>hacia arriba</strong>.</li>
        <li><span data-tex="f''(x)<0"></span> en un intervalo: concavidad <strong>hacia abajo</strong>.</li>
        <li><strong>Punto de inflexión:</strong> la función cambia de concavidad.</li>
        <li>Si <span data-tex="f'(c)=0"></span> y <span data-tex="f''(c)>0"></span>: <strong>mínimo local</strong>.</li>
        <li>Si <span data-tex="f'(c)=0"></span> y <span data-tex="f''(c)<0"></span>: <strong>máximo local</strong>.</li>
        <li>Si <span data-tex="f''(c)=0"></span> o no existe, el criterio de la segunda derivada <strong>no concluye</strong>.</li>
      </ul></div>
      <p>Para registrar la finalización de este recurso, pulsa <strong>Finalizar</strong>.</p>`
    }
  ]
};
