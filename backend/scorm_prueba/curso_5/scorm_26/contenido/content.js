/* OEV · Cálculo en una variable, Guía 3: Máximos y mínimos, incluida la subsección Teorema del valor medio. */
window.OEV_CONTENT = {
  courseId: 'oev-bain075-guia03-maximos-minimos-20261026',
  contentVersion: '1',
  title: 'Máximos y mínimos',
  screens: [
    {
      id:'inicio',groupId:'intro',groupTitle:'Introducción',title:'Máximos y mínimos',type:'intro',
      lead:'Distingue extremos absolutos y locales, reconoce puntos críticos y comprende el teorema del valor medio.',
      body:String.raw`<p>Las funciones pueden alcanzar valores mayores o menores que los demás valores de su dominio, o solo destacar respecto de los puntos cercanos. Estudiaremos esas diferencias y su relación con la derivada.</p>
      <div class="callout"><strong>Al finalizar podrás:</strong><ul>
        <li>Distinguir <strong>máximos y mínimos absolutos</strong> de <strong>extremos locales</strong>.</li>
        <li>Reconocer cuándo un punto es crítico y qué información entrega la derivada.</li>
        <li>Interpretar los ejemplos mediante sus gráficas, considerando el dominio.</li>
        <li>Enunciar e interpretar geométricamente el <strong>teorema del valor medio</strong>.</li>
      </ul></div>`
    },
    {
      id:'extremos-absolutos',groupId:'extremos',groupTitle:'Tipos de extremos',navTitle:'Extremos absolutos',title:'Máximos y mínimos absolutos',type:'theory',
      body:String.raw`<p>Sea <span data-tex="f:A\subseteq\mathbb R\to\mathbb R"></span> una función y <span data-tex="c\in A"></span>.</p>
      <div class="definition"><strong>Máximo absoluto.</strong><p>La función tiene un máximo absoluto en <span data-tex="c"></span> si su valor allí es mayor o igual que el de cualquier otro punto del dominio:</p>
        <div class="math" data-tex="f(x)\le f(c),\qquad\forall x\in A"></div>
      </div>
      <div class="definition"><strong>Mínimo absoluto.</strong><p>La función tiene un mínimo absoluto en <span data-tex="c"></span> si su valor allí es menor o igual que el de cualquier otro punto del dominio:</p>
        <div class="math" data-tex="f(x)\ge f(c),\qquad\forall x\in A"></div>
      </div>
      <p>Los valores máximo y mínimo se denominan <strong>valores extremos</strong> de la función. Es importante distinguir el punto <span data-tex="c"></span> donde se alcanza el extremo del valor <span data-tex="f(c)"></span> que toma la función.</p>`
    },
    {
      id:'extremos-locales',groupId:'extremos',groupTitle:'Tipos de extremos',navTitle:'Extremos locales',title:'Máximos y mínimos locales',type:'theory',
      body:String.raw`<p>Un valor extremo puede ser el mayor o menor de toda la función, o solo de los valores de una región cercana a un punto.</p>
      <div class="definition"><strong>Máximo local o relativo.</strong><p>La función tiene un máximo local en <span data-tex="c\in A"></span> si <span data-tex="f(c)"></span> es el valor máximo en un intervalo del dominio que contiene a <span data-tex="c"></span>.</p></div>
      <div class="definition"><strong>Mínimo local o relativo.</strong><p>La función tiene un mínimo local en <span data-tex="c\in A"></span> si <span data-tex="f(c)"></span> es el valor mínimo en un intervalo del dominio que contiene a <span data-tex="c"></span>.</p></div>
      <p>Un máximo local no necesariamente es máximo absoluto. Para decidirlo, debes comparar con <strong>todos los puntos del dominio</strong>, no solo con los cercanos.</p>
      <div class="observation"><strong>Importante.</strong> Un valor al que la función se aproxima, pero que no alcanza en su dominio, no es un máximo ni un mínimo absoluto.</div>`
    },
    {
      id:'ejemplo-polinomio',groupId:'extremos',groupTitle:'Tipos de extremos',navTitle:'Ejemplo: extremos en un intervalo',title:'Ejemplo',type:'example',
      body:String.raw`<p><strong>Enunciado.</strong> Considera la función y su dominio:</p>
      <div class="math" data-tex="f(x)=3x^4-2x^3-6x^2+6x,\qquad x\in]-2,2]"></div>
      <figure class="figure-math"><img src="assets/ejemplo_polinomio.png" alt="Gráfica de la función polinómica en el intervalo abierto en menos dos y cerrado en dos; máximo no alcanzado al acercarse a menos dos; mínimos en menos uno y uno, máximos locales en un medio y dos."><figcaption>Gráfica con el extremo izquierdo no incluido y el extremo derecho incluido.</figcaption></figure>
      <p><strong>Estrategia.</strong> Examinar los puntos altos y bajos de la gráfica y verificar cuáles pertenecen al dominio.</p>
      <div class="step-list">
        <div class="step"><strong>Paso 1. Reconocer los máximos locales.</strong><p>La función alcanza máximos locales en <span data-tex="x=\frac12"></span> y en el extremo incluido <span data-tex="x=2"></span>:</p>
          <div class="math" data-tex="f\!\left(\frac12\right)=\frac{23}{16},\qquad f(2)=20"></div></div>
        <div class="step"><strong>Paso 2. Reconocer los mínimos locales.</strong><p>En <span data-tex="x=-1"></span> y en <span data-tex="x=1"></span> la gráfica presenta mínimos locales:</p>
          <div class="math" data-tex="f(-1)=-7,\qquad f(1)=1"></div>
          <p>El menor valor de toda la función es <span data-tex="-7"></span>, alcanzado en <span data-tex="-1"></span>.</p></div>
        <div class="step"><strong>Paso 3. Analizar el máximo absoluto.</strong><p>Cuando <span data-tex="x"></span> se acerca a <span data-tex="-2"></span> por la derecha, los valores de <span data-tex="f(x)"></span> se aproximan a <span data-tex="28"></span>. Pero <span data-tex="-2"></span> no pertenece al dominio, de modo que ese valor no se alcanza.</p></div>
      </div>
      <div class="result-box"><strong>Conclusión.</strong><p>El <strong>mínimo absoluto</strong> es <span data-tex="f(-1)=-7"></span>. La función <strong>no tiene máximo absoluto</strong> en <span data-tex="]-2,2]"></span>.</p></div>`
    },
    {
      id:'ejemplo-coseno',groupId:'extremos',groupTitle:'Tipos de extremos',navTitle:'Ejemplo: función coseno',title:'Ejemplo',type:'example',
      body:String.raw`<p><strong>Enunciado.</strong> Analiza los valores máximos y mínimos de la función:</p>
      <div class="math" data-tex="f(x)=\cos x,\qquad x\in\mathbb R"></div>
      <figure class="figure-math"><img src="assets/ejemplo_coseno.png" alt="Gráfica de coseno que oscila entre menos uno y uno, con máximos en múltiplos pares de pi y mínimos en múltiplos impares de pi."><figcaption>Los extremos se repiten periódicamente.</figcaption></figure>
      <div class="step-list"><div class="step"><strong>Paso 1. Identificar los valores más altos.</strong><p>El coseno no supera <span data-tex="1"></span>. Alcanza ese valor en los puntos:</p>
        <div class="math" data-tex="x=2k\pi,\quad\cos(2k\pi)=1,\quad k\in\mathbb Z"></div></div>
        <div class="step"><strong>Paso 2. Identificar los valores más bajos.</strong><p>El coseno no toma valores inferiores a <span data-tex="-1"></span>, y alcanza ese valor en:</p>
        <div class="math" data-tex="x=(2k+1)\pi,\quad\cos((2k+1)\pi)=-1"></div></div></div>
      <div class="result-box"><strong>Conclusión.</strong><p>La función tiene máximo <strong>local y absoluto</strong> igual a <span data-tex="1"></span> y mínimo <strong>local y absoluto</strong> igual a <span data-tex="-1"></span>, en los puntos indicados.</p></div>`
    },
    {
      id:'ejemplo-cuadrado',groupId:'extremos',groupTitle:'Tipos de extremos',navTitle:'Ejemplo: cuadrado',title:'Ejemplo',type:'example',
      body:String.raw`<p><strong>Enunciado.</strong> Determina los extremos de la función:</p>
      <div class="math" data-tex="f(x)=x^2,\qquad x\in\mathbb R"></div>
      <figure class="figure-math"><img src="assets/ejemplo_cuadrado.png" alt="Parábola x al cuadrado, con vértice en cero cero y ramas que ascienden sin cota superior."><figcaption>La parábola alcanza su menor valor en el origen.</figcaption></figure>
      <div class="step-list"><div class="step"><strong>Paso 1. Analizar los valores de la función.</strong><p>Para todo número real se cumple <span data-tex="x^2\ge0"></span>.</p></div>
        <div class="step"><strong>Paso 2. Verificar si se alcanza el mínimo.</strong><p>En <span data-tex="x=0"></span> se obtiene <span data-tex="f(0)=0"></span>. Los valores crecen sin cota al alejarse del origen.</p></div></div>
      <div class="result-box"><strong>Conclusión.</strong><p>La función tiene <strong>mínimo local y absoluto</strong> en <span data-tex="x=0"></span>, con valor <span data-tex="0"></span>. No posee máximos.</p></div>`
    },
    {
      id:'ejemplo-cubo',groupId:'extremos',groupTitle:'Tipos de extremos',navTitle:'Ejemplo: cubo',title:'Ejemplo',type:'example',
      body:String.raw`<p><strong>Enunciado.</strong> Analiza los extremos de la función:</p>
      <div class="math" data-tex="f(x)=x^3,\qquad x\in\mathbb R"></div>
      <figure class="figure-math"><img src="assets/ejemplo_cubo.png" alt="Gráfica de x al cubo que atraviesa el origen sin girar hacia un máximo o un mínimo."><figcaption>La gráfica sigue ascendiendo al atravesar el origen.</figcaption></figure>
      <p>Al observar la curva, se aprecia que alrededor de cualquier punto existen valores de la función mayores y menores que el valor tomado allí. En particular, alrededor de <span data-tex="x=0"></span> hay valores negativos a la izquierda y positivos a la derecha.</p>
      <div class="result-box"><strong>Conclusión.</strong><p>La función <span data-tex="f(x)=x^3"></span> no tiene máximos ni mínimos locales o absolutos.</p></div>`
    },
    {
      id:'ejercicios-extremos',groupId:'extremos',groupTitle:'Tipos de extremos',navTitle:'Ejercicios',title:'Ejercicios',type:'check',questions:[
        {id:'e-global-def',prompt:String.raw`Sea <span data-tex="f:A\to\mathbb R"></span> una función y <span data-tex="c\in A"></span>. ¿Qué condición expresa que <span data-tex="f(c)"></span> es un <strong>máximo absoluto</strong>?`,
          choices:[{id:'vecindad',html:String.raw`<span data-tex="f(x)\le f(c)"></span> solo para valores de <span data-tex="x"></span> cercanos a <span data-tex="c"></span>.`},
            {id:'todo-dominio',html:String.raw`<span data-tex="f(x)\le f(c)"></span> para todo <span data-tex="x\in A"></span>.`},
            {id:'mayor',html:String.raw`<span data-tex="f(x)\ge f(c)"></span> para todo <span data-tex="x\in A"></span>.`},
            {id:'derivada',html:String.raw`<span data-tex="f'(c)>0"></span>, sin otra condición.`}],
          correctId:'todo-dominio',hint:'Un máximo absoluto se compara con toda la función, no solo con sus valores próximos.',
          explanation:String.raw`La definición exige <span data-tex="f(x)\le f(c)"></span> para <strong>todo</strong> <span data-tex="x\in A"></span>. Comparar solo con un intervalo cercano caracteriza un máximo local.`},
        {id:'e-extremo-excluido',prompt:String.raw`Una función está definida en <span data-tex="]-2,2]"></span>. Sus valores se aproximan a <span data-tex="28"></span> cuando <span data-tex="x\to-2^+"></span>, pero son menores que <span data-tex="28"></span> para todos los puntos del dominio. ¿Qué puedes concluir respecto de <span data-tex="28"></span>?`,
          choices:[{id:'minimo',html:'Es el mínimo absoluto.'},{id:'maximo',html:'Es el máximo absoluto, aunque no se alcance.'},
            {id:'local',html:'Es necesariamente un máximo local.'},{id:'no-alcanzado',html:'No es un máximo: ese valor no se alcanza en el dominio.'}],
          correctId:'no-alcanzado',hint:'Para que haya un valor máximo, debe existir un punto del dominio en que la función lo tome.',
          explanation:String.raw`El extremo <span data-tex="-2"></span> no pertenece a <span data-tex="]-2,2]"></span>. Aproximarse a <span data-tex="28"></span> no equivale a alcanzarlo; por lo tanto, <span data-tex="28"></span> no es un máximo.`}
      ]
    },
    {
      id:'extremos-derivada',groupId:'criticos',groupTitle:'Extremos y puntos críticos',navTitle:'Derivada en un extremo',title:'Derivada y extremos locales',type:'theory',
      body:String.raw`<p>La derivada de una función en un punto representa la pendiente de la recta tangente. En un máximo o mínimo <strong>local interior</strong> donde la función es derivable, la recta tangente es horizontal.</p>
      <div class="definition"><strong>Condición necesaria.</strong><p>Si <span data-tex="f"></span> es derivable en una vecindad de <span data-tex="c"></span> y alcanza en <span data-tex="c"></span> un máximo o mínimo local, entonces:</p>
        <div class="math" data-tex="\boxed{f'(c)=0}"></div>
      </div>
      <div class="observation"><strong>Importante.</strong> Esta condición no funciona en sentido inverso: de <span data-tex="f'(c)=0"></span> <strong>no se concluye automáticamente</strong> que exista un extremo. Además, puede haber extremos en puntos donde la derivada no existe.</div>`
    },
    {
      id:'ejemplo-derivada-cubo',groupId:'criticos',groupTitle:'Extremos y puntos críticos',navTitle:'Ejemplo: derivada nula',title:'Ejemplo',type:'example',
      body:String.raw`<p><strong>Enunciado.</strong> Analiza qué sucede cuando la derivada de la siguiente función se anula:</p>
      <div class="math" data-tex="f(x)=x^3"></div>
      <div class="step-list"><div class="step"><strong>Paso 1. Calcular la derivada.</strong><div class="math" data-tex="f'(x)=3x^2"></div></div>
        <div class="step"><strong>Paso 2. Evaluar en cero.</strong><div class="math" data-tex="f'(0)=3\cdot0^2=0"></div></div>
        <div class="step"><strong>Paso 3. Interpretar la gráfica.</strong><p>A pesar de la tangente horizontal, la función tiene valores menores que cero a la izquierda y mayores a la derecha. Por tanto, el origen no es extremo.</p></div></div>
      <figure class="figure-math"><img src="assets/ejemplo_cubo.png" alt="Curva cúbica que atraviesa el origen sin tener un extremo allí."></figure>
      <div class="result-box"><strong>Conclusión.</strong><p><span data-tex="f'(0)=0"></span> no basta para que <span data-tex="f"></span> tenga un máximo o mínimo en <span data-tex="0"></span>.</p></div>`
    },
    {
      id:'ejemplo-absoluto',groupId:'criticos',groupTitle:'Extremos y puntos críticos',navTitle:'Ejemplo: derivada no existe',title:'Ejemplo',type:'example',
      body:String.raw`<p><strong>Enunciado.</strong> Analiza la función valor absoluto:</p><div class="math" data-tex="f(x)=|x|,\qquad x\in\mathbb R"></div>
      <figure class="figure-math"><img src="assets/ejemplo_absoluto.png" alt="Gráfica en forma de V de valor absoluto con un mínimo agudo en el origen."><figcaption>El mínimo está en la punta de la gráfica.</figcaption></figure>
      <div class="step-list"><div class="step"><strong>Paso 1. Determinar el valor más pequeño.</strong><p>Para todo <span data-tex="x\in\mathbb R"></span>, se cumple <span data-tex="|x|\ge0"></span>, y <span data-tex="f(0)=0"></span>.</p></div>
        <div class="step"><strong>Paso 2. Examinar la derivabilidad.</strong><p>En <span data-tex="x=0"></span>, la gráfica presenta una punta. Las pendientes laterales son diferentes, por lo que <span data-tex="f'(0)"></span> no existe.</p></div></div>
      <div class="result-box"><strong>Conclusión.</strong><p>La función tiene un <strong>mínimo absoluto</strong> en <span data-tex="0"></span>, aunque no es derivable en ese punto.</p></div>`
    },
    {
      id:'puntos-criticos',groupId:'criticos',groupTitle:'Extremos y puntos críticos',navTitle:'Definición de punto crítico',title:'Puntos críticos',type:'theory',
      body:String.raw`<p>Para encontrar posibles máximos y mínimos, se buscan los valores del dominio donde la derivada se anula o deja de existir.</p>
      <div class="definition"><strong>Punto crítico.</strong><p>Un valor <span data-tex="c\in\operatorname{Dom}(f)"></span> es un punto crítico de <span data-tex="f"></span> cuando:</p>
        <div class="math" data-tex="f'(c)=0\qquad\text{o}\qquad f'(c)\text{ no existe}"></div>
      </div>
      <p><strong>Procedimiento:</strong> identifica el dominio, calcula la derivada donde exista, resuelve <span data-tex="f'(x)=0"></span> y revisa los valores del dominio donde la derivada no esté definida.</p>
      <div class="observation"><strong>Importante.</strong> Un punto crítico es un <strong>candidato</strong> a máximo o mínimo, no una garantía. Si la función está definida en un intervalo cerrado <span data-tex="[a,b]"></span>, los extremos <span data-tex="a"></span> y <span data-tex="b"></span> también se consideran puntos críticos y se examinan al buscar los extremos de la función.</div>`
    },
    {
      id:'ejemplo-criticos-polinomio',groupId:'criticos',groupTitle:'Extremos y puntos críticos',navTitle:'Ejemplo: polinomio',title:'Ejemplo',type:'example',
      body:String.raw`<p><strong>Enunciado.</strong> Determina los puntos críticos de la función definida en <span data-tex="\mathbb R"></span>:</p>
      <div class="math" data-tex="f(x)=3x^4-4x^3-12x^2+5"></div>
      <div class="step-list"><div class="step"><strong>Paso 1. Calcular la derivada.</strong><div class="math" data-tex="f'(x)=12x^3-12x^2-24x"></div></div>
        <div class="step"><strong>Paso 2. Igualar la derivada a cero.</strong><div class="math" data-tex="12x^3-12x^2-24x=0"></div></div>
        <div class="step"><strong>Paso 3. Factorizar.</strong><div class="math" data-tex="12x(x^2-x-2)=0"></div><div class="math" data-tex="12x(x-2)(x+1)=0"></div></div>
        <div class="step"><strong>Paso 4. Resolver cada factor.</strong><p>Los valores que anulan la derivada son <span data-tex="x=0"></span>, <span data-tex="x=2"></span> y <span data-tex="x=-1"></span>. La derivada polinómica existe en todo <span data-tex="\mathbb R"></span>.</p></div></div>
      <div class="result-box"><strong>Resultado.</strong><div class="math" data-tex="\boxed{x=-1,\quad x=0,\quad x=2}"></div></div>`
    },
    {
      id:'ejemplo-criticos-potencia',groupId:'criticos',groupTitle:'Extremos y puntos críticos',navTitle:'Ejemplo: potencia fraccionaria',title:'Ejemplo',type:'example',
      body:String.raw`<p><strong>Enunciado.</strong> Determina los puntos críticos de la siguiente función, cuyo dominio es <span data-tex="\mathbb R"></span>:</p>
      <div class="math" data-tex="g(x)=x(1-x)^{\frac25}"></div>
      <div class="step-list"><div class="step"><strong>Paso 1. Aplicar la regla del producto.</strong><div class="math" data-tex="g'(x)=(1-x)^{\frac25}-\frac{2x}{5(1-x)^{\frac35}}"></div></div>
        <div class="step"><strong>Paso 2. Reunir las fracciones.</strong><div class="math" data-tex="g'(x)=\frac{5(1-x)-2x}{5(1-x)^{\frac35}}"></div><div class="math" data-tex="g'(x)=\frac{5-7x}{5(1-x)^{\frac35}}"></div></div>
        <div class="step"><strong>Paso 3. Localizar los ceros.</strong><div class="math" data-tex="5-7x=0\quad\Longrightarrow\quad x=\frac57"></div></div>
        <div class="step"><strong>Paso 4. Encontrar dónde no existe la derivada.</strong><p>El denominador de <span data-tex="g'(x)"></span> se anula en <span data-tex="x=1"></span>. Como <span data-tex="g(1)=0"></span> existe, <span data-tex="1"></span> pertenece al dominio de <span data-tex="g"></span> y también es punto crítico.</p></div></div>
      <div class="result-box"><strong>Resultado.</strong><div class="math" data-tex="\boxed{x=\frac57\quad\text{y}\quad x=1}"></div><p>La derivada se anula en <span data-tex="5/7"></span> y no existe en <span data-tex="1"></span>.</p></div>`
    },
    {
      id:'ejercicios-criticos',groupId:'criticos',groupTitle:'Extremos y puntos críticos',navTitle:'Ejercicios',title:'Ejercicios',type:'check',questions:[
        {id:'e-cubo-derivada-cero',prompt:String.raw`La función <span data-tex="f(x)=x^3"></span> cumple <span data-tex="f'(0)=0"></span> y su gráfica atraviesa el origen sin presentar un máximo ni un mínimo. ¿Qué muestra este caso?`,
          choices:[{id:'no-suficiente',html:String.raw`Que <span data-tex="f'(c)=0"></span> no es suficiente para asegurar un extremo.`},
            {id:'minimo-necesario',html:String.raw`Que <span data-tex="f'(0)=0"></span> asegura un mínimo absoluto.`},
            {id:'maximo-necesario',html:String.raw`Que toda tangente horizontal es un máximo local.`},
            {id:'no-puntos',html:String.raw`Que <span data-tex="x=0"></span> no es un punto crítico.`}],
          correctId:'no-suficiente',hint:'La condición de derivada cero es necesaria en un extremo interior derivable, pero no suficiente.',
          explanation:String.raw`La derivada se anula en <span data-tex="0"></span>, de modo que <span data-tex="0"></span> sí es un punto crítico. Sin embargo, la función no tiene allí un extremo.`},
        {id:'e-valor-abs',prompt:String.raw`Considera <span data-tex="f(x)=|x|"></span>, definida en <span data-tex="\mathbb R"></span>, con <span data-tex="f(0)=0"></span> y <span data-tex="f'(0)"></span> inexistente. ¿Cuál es la afirmación correcta?`,
          choices:[{id:'sin-extremo',html:'No puede tener un mínimo porque no es derivable en cero.'},
            {id:'maximo',html:'Tiene un máximo absoluto en cero.'},
            {id:'minimo',html:String.raw`Tiene un mínimo absoluto en <span data-tex="0"></span> y ese punto es crítico.`},
            {id:'no-critico',html:'Cero no es crítico porque la derivada no existe.'}],
          correctId:'minimo',hint:'La definición de punto crítico incluye los puntos del dominio donde no existe la derivada.',
          explanation:String.raw`Como <span data-tex="|x|\ge0"></span> para todo real, <span data-tex="f(0)=0"></span> es mínimo absoluto. Además, <span data-tex="0"></span> es crítico porque la derivada no existe allí.`}
      ]
    },
    {
      id:'ejercicios-criterios',groupId:'criticos',groupTitle:'Extremos y puntos críticos',navTitle:'Ejercicios: puntos críticos',title:'Ejercicios',type:'check',questions:[
        {id:'e-definicion-criticos',prompt:String.raw`Sea <span data-tex="f"></span> una función definida en <span data-tex="\mathbb R"></span>. ¿Cuándo un valor <span data-tex="c"></span> se considera un <strong>punto crítico</strong>?`,
          choices:[{id:'valor-mayor',html:String.raw`Solo si <span data-tex="f(c)"></span> es mayor que todos los demás valores.`},
            {id:'valor-menor',html:String.raw`Solo si <span data-tex="f'(c)>0"></span>.`},
            {id:'extremo-seguro',html:String.raw`Únicamente cuando ya se comprobó un máximo o mínimo.`},
            {id:'derivada',html:String.raw`Si <span data-tex="f'(c)=0"></span> o <span data-tex="f'(c)"></span> no existe.`}],
          correctId:'derivada',hint:'Los puntos críticos son candidatos que se identifican a partir de la derivada.',
          explanation:String.raw`Con <span data-tex="c"></span> en el dominio, se considera crítico cuando <span data-tex="f'(c)=0"></span> o la derivada no existe. Eso no asegura que <span data-tex="f(c)"></span> sea extremo.`},
        {id:'e-punto-en-dominio',prompt:String.raw`En <span data-tex="g(x)=x(1-x)^{\frac25}"></span>, la derivada no existe en <span data-tex="x=1"></span>, pero <span data-tex="g(1)"></span> sí existe. ¿Cómo debe tratarse ese valor al buscar puntos críticos?`,
          choices:[{id:'descartar',html:'Descartarlo porque la derivada no existe.'},
            {id:'critico',html:String.raw`Incluir <span data-tex="x=1"></span> como punto crítico.`},
            {id:'maximo',html:'Clasificarlo automáticamente como máximo absoluto.'},
            {id:'infinito',html:String.raw`Considerar que <span data-tex="g(1)=+\infty"></span>.`}],
          correctId:'critico',hint:'Importa que el punto pertenezca al dominio de la función original, no al de la derivada.',
          explanation:String.raw`Como <span data-tex="g(1)=0"></span> está definido y <span data-tex="g'(1)"></span> no existe, <span data-tex="x=1"></span> es un punto crítico. No se clasifica aquí como extremo solo por esa razón.`}
      ]
    },
    {
      id:'teorema-valor-medio',groupId:'valor-medio',groupTitle:'Teorema del valor medio',navTitle:'Enunciado',title:'Teorema del valor medio',type:'theory',
      body:String.raw`<p>Este teorema relaciona el cambio promedio de una función en un intervalo con su derivada en al menos un punto interior.</p>
      <div class="definition"><strong>Teorema del valor medio.</strong><p>Sea <span data-tex="f:[a,b]\to\mathbb R"></span> continua en <span data-tex="[a,b]"></span> y derivable en <span data-tex="]a,b["></span>. Entonces existe por lo menos un <span data-tex="c\in]a,b["></span> tal que:</p>
        <div class="math" data-tex="\boxed{f'(c)=\frac{f(b)-f(a)}{b-a}}"></div>
      </div>
      <p>El cociente del lado derecho es la <strong>razón de cambio promedio</strong> de la función entre <span data-tex="a"></span> y <span data-tex="b"></span>.</p>
      <div class="observation"><strong>Importante.</strong> Es indispensable verificar continuidad en el intervalo cerrado y derivabilidad en el intervalo abierto. El teorema garantiza que existe al menos un punto <span data-tex="c"></span>; no afirma que sea único.</div>`
    },
    {
      id:'interpretacion-valor-medio',groupId:'valor-medio',groupTitle:'Teorema del valor medio',navTitle:'Interpretación geométrica',title:'Interpretación geométrica',type:'theory',
      body:String.raw`<p>Considera los puntos <span data-tex="A(a,f(a))"></span> y <span data-tex="B(b,f(b))"></span> sobre una curva.</p>
      <div class="math" data-tex="m_{AB}=\frac{f(b)-f(a)}{b-a}"></div>
      <p>Esa expresión representa la pendiente de la <strong>recta secante</strong> que une ambos puntos.</p>
      <figure class="figure-math"><img src="assets/teorema_valor_medio.png" alt="Curva con recta secante entre A y B y una tangente paralela en un punto interior P."><figcaption>En un punto interior existe una tangente paralela a la secante.</figcaption></figure>
      <div class="definition"><strong>Consecuencia geométrica.</strong><p>En algún punto interior <span data-tex="P(c,f(c))"></span>, la pendiente de la tangente <span data-tex="f'(c)"></span> coincide con la pendiente de la secante <span data-tex="m_{AB}"></span>.</p></div>`
    },
    {
      id:'ejemplo-velocidad',groupId:'valor-medio',groupTitle:'Teorema del valor medio',navTitle:'Ejemplo: velocidad',title:'Ejemplo',type:'example',
      body:String.raw`<p><strong>Enunciado.</strong> Interpreta el teorema del valor medio cuando <span data-tex="s=f(t)"></span> describe la posición de un objeto que se mueve en línea recta.</p>
      <div class="step-list"><div class="step"><strong>Paso 1. Interpretar el cociente.</strong><p>Entre los instantes <span data-tex="t=a"></span> y <span data-tex="t=b"></span>, la velocidad promedio es:</p>
        <div class="math" data-tex="v_{\mathrm{prom}}=\frac{f(b)-f(a)}{b-a}"></div></div>
        <div class="step"><strong>Paso 2. Aplicar el teorema.</strong><p>Si la posición es continua en <span data-tex="[a,b]"></span> y derivable en <span data-tex="]a,b["></span>, existe un instante <span data-tex="c\in]a,b["></span> tal que:</p>
          <div class="math" data-tex="f'(c)=v_{\mathrm{prom}}"></div>
          <p>La <strong>velocidad instantánea</strong> coincide, en ese instante, con la velocidad promedio del recorrido.</p></div>
        <div class="step"><strong>Paso 3. Examinar la situación numérica.</strong><p>Si el desplazamiento rectilíneo es de <span data-tex="140\,\mathrm{km}"></span> en <span data-tex="2\,\mathrm{h}"></span>, entonces:</p>
          <div class="math" data-tex="v_{\mathrm{prom}}=\frac{140\,\mathrm{km}}{2\,\mathrm{h}}=70\,\mathrm{km/h}"></div></div></div>
      <div class="result-box"><strong>Conclusión.</strong><p>Bajo las hipótesis del teorema, en algún instante del intervalo la velocidad instantánea fue <span data-tex="70\,\mathrm{km/h}"></span>.</p></div>`
    },
    {
      id:'ejemplo-cota-derivada',groupId:'valor-medio',groupTitle:'Teorema del valor medio',navTitle:'Ejemplo: cotas',title:'Ejemplo',type:'example',
      body:String.raw`<p><strong>Enunciado.</strong> Sea <span data-tex="f:\mathbb R\to\mathbb R"></span> diferenciable y supongamos que:</p>
      <div class="math" data-tex="3\le f'(x)\le5,\qquad\forall x\in\mathbb R"></div>
      <p>Demuestra que <span data-tex="18\le f(8)-f(2)\le30"></span>.</p>
      <div class="step-list"><div class="step"><strong>Paso 1. Aplicar el teorema del valor medio.</strong><p>Como <span data-tex="f"></span> es diferenciable en todo real, cumple las hipótesis en <span data-tex="[2,8]"></span>. Existe <span data-tex="c\in]2,8["></span> tal que:</p>
        <div class="math" data-tex="f'(c)=\frac{f(8)-f(2)}{8-2}"></div></div>
        <div class="step"><strong>Paso 2. Despejar la diferencia.</strong><div class="math" data-tex="f(8)-f(2)=6f'(c)"></div></div>
        <div class="step"><strong>Paso 3. Utilizar la cota de la derivada.</strong><p>En particular, en <span data-tex="c"></span> se cumple:</p><div class="math" data-tex="3\le f'(c)\le5"></div>
          <p>Multiplicando por <span data-tex="6>0"></span> no cambia el sentido de las desigualdades:</p>
          <div class="math" data-tex="6\cdot3\le6f'(c)\le6\cdot5"></div></div>
        <div class="step"><strong>Paso 4. Sustituir la igualdad del paso 2.</strong><div class="math" data-tex="18\le f(8)-f(2)\le30"></div></div></div>
      <div class="result-box"><strong>Resultado.</strong><div class="math" data-tex="\boxed{18\le f(8)-f(2)\le30}"></div></div>`
    },
    {
      id:'ejercicios-valor-medio',groupId:'valor-medio',groupTitle:'Teorema del valor medio',navTitle:'Ejercicios',title:'Ejercicios',type:'check',questions:[
        {id:'e-hipotesis-tvm',prompt:String.raw`Sea <span data-tex="f:[a,b]\to\mathbb R"></span>. ¿Cuáles son las hipótesis de continuidad y derivabilidad del <strong>teorema del valor medio</strong>?`,
          choices:[{id:'solo-der',html:String.raw`Ser derivable solo en los extremos <span data-tex="a"></span> y <span data-tex="b"></span>.`},
            {id:'solo-cont',html:String.raw`Ser continua solo en <span data-tex="]a,b["></span>.`},
            {id:'correcta',html:String.raw`Ser continua en <span data-tex="[a,b]"></span> y derivable en <span data-tex="]a,b["></span>.`},
            {id:'no-condicion',html:'No se requiere continuidad ni derivabilidad.'}],
          correctId:'correcta',hint:'La continuidad se exige en todo el intervalo cerrado y la derivabilidad en su interior.',
          explanation:String.raw`Se requiere continuidad en <span data-tex="[a,b]"></span> y derivabilidad en <span data-tex="]a,b["></span>. Así se garantiza al menos un <span data-tex="c\in]a,b["></span> con <span data-tex="f'(c)=\frac{f(b)-f(a)}{b-a}"></span>.`},
        {id:'e-significado-tvm',prompt:String.raw`Si <span data-tex="s=f(t)"></span> es una función posición continua en <span data-tex="[a,b]"></span> y derivable en <span data-tex="]a,b["></span>, ¿qué garantiza el teorema del valor medio?`,
          choices:[{id:'igualdad-vel',html:'En algún instante interior, la velocidad instantánea coincide con la velocidad promedio.'},
            {id:'vel-constante',html:'La velocidad instantánea es constante durante todo el recorrido.'},
            {id:'detenido',html:'El objeto se detiene necesariamente en algún instante.'},
            {id:'maximo',html:'La posición alcanza necesariamente un máximo absoluto en el interior.'}],
          correctId:'igualdad-vel',hint:'Interpreta la derivada como velocidad instantánea y el cociente de incrementos como velocidad promedio.',
          explanation:String.raw`El teorema garantiza algún <span data-tex="c\in]a,b["></span> con <span data-tex="f'(c)=\frac{f(b)-f(a)}{b-a}"></span>, es decir, la velocidad instantánea coincide con la velocidad promedio en ese instante.`}
      ]
    },
    {
      id:'cierre',groupId:'cierre',groupTitle:'Síntesis y cierre',title:'Síntesis y cierre',type:'closing',
      body:String.raw`<p>Has revisado los tipos de extremos, la relación entre extremos y derivadas, los puntos críticos y el teorema del valor medio.</p>
      <div class="definition"><strong>Para recordar:</strong>
        <ul><li><strong>Máximo absoluto:</strong> <span data-tex="f(x)\le f(c)"></span> para todo <span data-tex="x\in\operatorname{Dom}(f)"></span>.</li>
          <li><strong>Mínimo absoluto:</strong> <span data-tex="f(x)\ge f(c)"></span> para todo <span data-tex="x\in\operatorname{Dom}(f)"></span>.</li>
          <li><strong>Extremo local derivable e interior:</strong> <span data-tex="f'(c)=0"></span> es condición necesaria, no suficiente.</li>
          <li><strong>Punto crítico:</strong> <span data-tex="f'(c)=0"></span> o <span data-tex="f'(c)"></span> no existe, con <span data-tex="c"></span> en el dominio.</li></ul>
        <div class="math" data-tex="\text{Valor medio:}\qquad f'(c)=\frac{f(b)-f(a)}{b-a},\quad c\in]a,b["></div>
      </div>
      <p>Para registrar la finalización de este recurso, pulsa <strong>Finalizar</strong>.</p>`
    }
  ]
};
