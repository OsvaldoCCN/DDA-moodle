/* OEV · Guía 3 · Monotonía de funciones y criterio de la primera derivada. */
window.OEV_CONTENT = {
  courseId:'oev-bain075-guia03-monotonia-primera-derivada-20261026',
  contentVersion:'1',
  title:'Monotonía y criterio de la primera derivada',
  screens:[
    {
      id:'inicio',groupId:'introduccion',groupTitle:'Introducción',title:'Monotonía de funciones y criterio de la primera derivada',type:'intro',
      lead:'Reconoce dónde crece o decrece una función y cómo identificar sus extremos locales con la primera derivada.',
      body:String.raw`<p>La derivada informa sobre la pendiente de la recta tangente. Su signo permite estudiar el comportamiento de una función y reconocer cuándo aparecen máximos o mínimos locales.</p>
      <div class="callout"><strong>Al finalizar podrás:</strong><ul>
        <li>Relacionar el signo de <span data-tex="f'(x)"></span> con el crecimiento y decrecimiento de <span data-tex="f"></span>.</li>
        <li>Organizar una <strong>tabla de signos</strong> para localizar intervalos de monotonía.</li>
        <li>Aplicar el <strong>criterio de la primera derivada</strong> para clasificar extremos locales.</li>
        <li>Interpretar puntos donde la derivada se anula o no existe, considerando el dominio de la función.</li>
      </ul></div>`
    },
    {
      id:'monotonia-regla',groupId:'monotonia',groupTitle:'Monotonía',navTitle:'Signo de la derivada',title:'Monotonía de funciones',type:'theory',
      body:String.raw`<p>Cuando las rectas tangentes a la gráfica tienen pendiente positiva, la función crece; si sus pendientes son negativas, la función decrece.</p>
      <div class="definition"><strong>Criterio de monotonía.</strong><p>Sea <span data-tex="f"></span> continua en <span data-tex="[a,b]"></span> y derivable en <span data-tex="]a,b["></span>.</p>
        <ul><li>Si <span data-tex="f'(x)>0"></span> para todo <span data-tex="x\in]a,b["></span>, entonces <span data-tex="f"></span> es <strong>creciente</strong> en <span data-tex="[a,b]"></span>.</li>
        <li>Si <span data-tex="f'(x)<0"></span> para todo <span data-tex="x\in]a,b["></span>, entonces <span data-tex="f"></span> es <strong>decreciente</strong> en <span data-tex="[a,b]"></span>.</li></ul>
      </div>
      <p>Para aplicar el criterio, calcula <span data-tex="f'(x)"></span>, encuentra los valores que dividen el dominio en intervalos y determina el signo de la derivada en cada uno.</p>
      <div class="observation"><strong>Importante.</strong> Que <span data-tex="f'(c)=0"></span> en un punto aislado no basta para decidir si allí existe un extremo. Necesitamos estudiar el signo de la derivada a ambos lados.</div>`
    },
    {
      id:'ejemplo-polinomio-derivada',groupId:'monotonia',groupTitle:'Monotonía',navTitle:'Ejemplo: derivada',title:'Ejemplo',type:'example',
      body:String.raw`<p><strong>Enunciado.</strong> Determina los intervalos de crecimiento y decrecimiento de la función:</p>
      <div class="math" data-tex="f(x)=3x^4-4x^3-12x^2+5"></div>
      <p><strong>Estrategia.</strong> Calcula la primera derivada y factorízala para reconocer los valores donde puede cambiar su signo.</p>
      <div class="step-list">
        <div class="step"><strong>Paso 1. Determinar el dominio.</strong><p>Al ser un polinomio, <span data-tex="\operatorname{Dom}(f)=\mathbb R"></span>.</p></div>
        <div class="step"><strong>Paso 2. Derivar término a término.</strong><div class="math" data-tex="f'(x)=12x^3-12x^2-24x"></div></div>
        <div class="step"><strong>Paso 3. Factorizar la derivada.</strong><div class="math" data-tex="f'(x)=12x(x^2-x-2)"></div>
          <div class="math" data-tex="\boxed{f'(x)=12x(x+1)(x-2)}"></div>
          <p>La derivada se anula en <span data-tex="x=-1"></span>, <span data-tex="x=0"></span> y <span data-tex="x=2"></span>.</p></div>
      </div>
      <p>Estos tres valores separan la recta real en intervalos sobre los cuales podemos estudiar el signo de <span data-tex="f'(x)"></span>.</p>`
    },
    {
      id:'ejemplo-polinomio-signos',groupId:'monotonia',groupTitle:'Monotonía',navTitle:'Ejemplo: tabla de signos',title:'Ejemplo',type:'example',
      body:String.raw`<p><strong>Enunciado.</strong> Determina los intervalos de monotonía de:</p>
      <div class="math" data-tex="f(x)=3x^4-4x^3-12x^2+5"></div>
      <p><strong>Estrategia.</strong> Usamos la factorización <span data-tex="f'(x)=12x(x+1)(x-2)"></span> para organizar la tabla de signos.</p>
      <div class="step-list"><div class="step"><strong>Paso 1. Estudiar el signo en cada intervalo.</strong>
        <div class="math" data-tex="\begin{array}{c|cccc}\text{Intervalo}&]-\infty,-1[&]-1,0[&]0,2[&]2,+\infty[\\\hline x+1&-&+&+&+\\x&-&-&+&+\\x-2&-&-&-&+\\\hline f'(x)&-&+&-&+\end{array}"></div>
      </div><div class="step"><strong>Paso 2. Interpretar el signo de la derivada.</strong><p>La función decrece cuando <span data-tex="f'(x)<0"></span> y crece cuando <span data-tex="f'(x)>0"></span>.</p>
        <ul><li><strong>Creciente:</strong> <span data-tex="[-1,0]"></span> y <span data-tex="[2,+\infty["></span>.</li>
          <li><strong>Decreciente:</strong> <span data-tex="]-\infty,-1]"></span> y <span data-tex="[0,2]"></span>.</li></ul></div></div>
      <figure class="figure-math"><img src="assets/ejemplo_polinomio_monotonia.png" alt="Gráfica del polinomio con mínimo local en menos uno, máximo local en cero y mínimo local en dos, mostrando los intervalos alternados de decrecimiento y crecimiento."><figcaption>La gráfica confirma los intervalos obtenidos mediante la tabla de signos.</figcaption></figure>
      <div class="result-box"><strong>Conclusión.</strong><p>El signo de <span data-tex="f'(x)"></span> cambia en cada uno de los tres valores <span data-tex="-1,0,2"></span>, y determina los tramos de crecimiento y decrecimiento indicados.</p></div>`
    },
    {
      id:'ejercicios-monotonia',groupId:'monotonia',groupTitle:'Monotonía',navTitle:'Ejercicios',title:'Ejercicios',type:'check',questions:[
        {id:'mono-positiva',prompt:String.raw`Sea <span data-tex="f"></span> continua en <span data-tex="[a,b]"></span> y derivable en <span data-tex="]a,b["></span>. Si <span data-tex="f'(x)>0"></span> en todo <span data-tex="]a,b["></span>, ¿qué se concluye?`,
          choices:[{id:'constante',html:'La función es constante en todo el intervalo.'},
            {id:'creciente',html:String.raw`La función es creciente en <span data-tex="[a,b]"></span>.`},
            {id:'decreciente',html:String.raw`La función es decreciente en <span data-tex="[a,b]"></span>.`},
            {id:'maximo',html:'La función tiene necesariamente un máximo local en cada punto interior.'}],
          correctId:'creciente',hint:'Una derivada positiva representa pendientes tangentes positivas.',
          explanation:String.raw`Si <span data-tex="f'(x)>0"></span> en todo <span data-tex="]a,b["></span> y se cumplen las hipótesis, el criterio de monotonía establece que <span data-tex="f"></span> es creciente en <span data-tex="[a,b]"></span>.`},
        {id:'mono-signo',prompt:String.raw`Para <span data-tex="f'(x)=12x(x+1)(x-2)"></span>, ¿qué signo tiene la derivada en <span data-tex="]0,2["></span>?`,
          choices:[{id:'pos',html:'Es positiva.'},{id:'cero',html:'Es cero en todo el intervalo.'},
            {id:'noexiste',html:'No existe en el intervalo.'},{id:'neg',html:'Es negativa.'}],
          correctId:'neg',hint:'Entre 0 y 2, los factores x y x+1 son positivos, mientras que x−2 es negativo.',
          explanation:String.raw`Para <span data-tex="0<x<2"></span>, el producto <span data-tex="12x(x+1)(x-2)"></span> tiene dos factores positivos y uno negativo; por tanto, <span data-tex="f'(x)<0"></span> y la función decrece en ese tramo.`}
      ]
    },
    {
      id:'criterio-extremos',groupId:'criterio',groupTitle:'Criterio de la primera derivada',navTitle:'Enunciado',title:'Criterio de la primera derivada',type:'theory',
      body:String.raw`<p>Para clasificar un punto crítico <span data-tex="c"></span> de una función continua, observamos cómo cambia el signo de su primera derivada al pasar de un lado al otro del punto.</p>
      <div class="definition"><strong>Criterio de la primera derivada.</strong><ul>
        <li>Si <span data-tex="f'"></span> cambia de <strong>positiva a negativa</strong> en <span data-tex="c"></span>, entonces <span data-tex="f"></span> tiene un <strong>máximo local</strong> en <span data-tex="c"></span>.</li>
        <li>Si <span data-tex="f'"></span> cambia de <strong>negativa a positiva</strong> en <span data-tex="c"></span>, entonces <span data-tex="f"></span> tiene un <strong>mínimo local</strong> en <span data-tex="c"></span>.</li>
        <li>Si <span data-tex="f'"></span> <strong>no cambia de signo</strong> al cruzar <span data-tex="c"></span>, entonces no hay máximo ni mínimo local en ese punto.</li>
      </ul></div>
      <div class="math" data-tex="\begin{array}{c|c|c}+\ \to\ -&\text{máximo local}\\-\ \to\ +&\text{mínimo local}\\+\ \to\ +\ \text{o}\ -\ \to\ -&\text{sin extremo local}\end{array}"></div>
      <div class="observation"><strong>Importante.</strong> La condición <span data-tex="f'(c)=0"></span>, por sí sola, no garantiza un extremo. También deben considerarse puntos del dominio donde <span data-tex="f'(c)"></span> no existe.</div>`
    },
    {
      id:'ejemplo-polinomio-extremos',groupId:'criterio',groupTitle:'Criterio de la primera derivada',navTitle:'Ejemplo: extremos locales',title:'Ejemplo',type:'example',
      body:String.raw`<p><strong>Enunciado.</strong> Aplica el criterio de la primera derivada a:</p><div class="math" data-tex="f(x)=3x^4-4x^3-12x^2+5"></div>
      <p><strong>Estrategia.</strong> Identificamos los puntos <span data-tex="x=-1,0,2"></span> donde <span data-tex="f'(x)=12x(x+1)(x-2)=0"></span> y comparamos los signos a ambos lados.</p>
      <div class="step-list"><div class="step"><strong>Paso 1. Analizar <span data-tex="x=-1"></span>.</strong><p>La derivada cambia de negativa a positiva: hay un <strong>mínimo local</strong>.</p>
          <div class="math" data-tex="f(-1)=3+4-12+5=0"></div></div>
        <div class="step"><strong>Paso 2. Analizar <span data-tex="x=0"></span>.</strong><p>La derivada cambia de positiva a negativa: hay un <strong>máximo local</strong>.</p>
          <div class="math" data-tex="f(0)=5"></div></div>
        <div class="step"><strong>Paso 3. Analizar <span data-tex="x=2"></span>.</strong><p>La derivada cambia de negativa a positiva: hay otro <strong>mínimo local</strong>.</p>
          <div class="math" data-tex="f(2)=48-32-48+5=-27"></div></div></div>
      <figure class="figure-math"><img src="assets/ejemplo_polinomio_monotonia.png" alt="La función tiene mínimos locales en menos uno y dos, y máximo local en cero."><figcaption>Los cambios de signo de la derivada coinciden con los extremos locales de la gráfica.</figcaption></figure>
      <div class="result-box"><strong>Conclusión.</strong><p>Mínimos locales en <span data-tex="(-1,0)"></span> y <span data-tex="(2,-27)"></span>; máximo local en <span data-tex="(0,5)"></span>.</p></div>`
    },
    {
      id:'ejercicios-criterio',groupId:'criterio',groupTitle:'Criterio de la primera derivada',navTitle:'Ejercicios',title:'Ejercicios',type:'check',questions:[
        {id:'criterio-max',prompt:String.raw`Sea <span data-tex="c"></span> un punto crítico de una función <span data-tex="f"></span> continua. Si <span data-tex="f'"></span> cambia de positiva a negativa al pasar por <span data-tex="c"></span>, ¿qué ocurre?`,
          choices:[{id:'max',html:String.raw`<span data-tex="f"></span> tiene un máximo local en <span data-tex="c"></span>.`},
            {id:'min',html:String.raw`<span data-tex="f"></span> tiene un mínimo local en <span data-tex="c"></span>.`},
            {id:'ninguno',html:'No puede existir un extremo local.'},
            {id:'abs',html:'Se garantiza un máximo absoluto de la función.'}],
          correctId:'max',hint:'Antes de c, la función crece; después de c, decrece.',
          explanation:String.raw`El cambio <span data-tex="+\to-"></span> indica que <span data-tex="f"></span> pasa de crecer a decrecer, por lo que alcanza un máximo local en <span data-tex="c"></span>. No necesariamente es absoluto.`},
        {id:'criterio-cero',prompt:String.raw`Si <span data-tex="f'(c)=0"></span> y <span data-tex="f'"></span> es positiva a ambos lados de <span data-tex="c"></span>, ¿qué permite concluir el criterio de la primera derivada?`,
          choices:[{id:'max',html:'Hay un máximo local en c.'},
            {id:'min',html:'Hay un mínimo local en c.'},
            {id:'ninguno',html:'No hay máximo ni mínimo local en c.'},
            {id:'abs',html:'Hay necesariamente un extremo absoluto.'}],
          correctId:'ninguno',hint:'El criterio se basa en si la derivada cambia de signo, no solamente en que sea cero en el punto.',
          explanation:String.raw`La función es creciente a ambos lados de <span data-tex="c"></span>. Como <span data-tex="f'"></span> no cambia de signo, el punto no es un máximo ni un mínimo local, aunque <span data-tex="f'(c)=0"></span>.`}
      ]
    },
    {
      id:'ejemplo-potencia-derivada',groupId:'potencia',groupTitle:'Extremos con puntos no derivables',navTitle:'Ejemplo: puntos críticos',title:'Ejemplo',type:'example',
      body:String.raw`<p><strong>Enunciado.</strong> Determina los extremos locales de la función:</p>
      <div class="math" data-tex="f(x)=x(1-x)^{\frac25}"></div>
      <p><strong>Estrategia.</strong> La función está definida en todo <span data-tex="\mathbb R"></span>. Hallaremos los puntos donde su derivada es cero o no existe, y luego estudiaremos su signo.</p>
      <div class="step-list"><div class="step"><strong>Paso 1. Aplicar las reglas del producto y de la cadena.</strong>
        <div class="math" data-tex="f'(x)=(1-x)^{\frac25}-\frac{2x}{5(1-x)^{\frac35}}"></div></div>
      <div class="step"><strong>Paso 2. Reducir a una fracción.</strong>
        <div class="math" data-tex="f'(x)=\frac{5(1-x)-2x}{5(1-x)^{\frac35}}"></div>
        <div class="math" data-tex="\boxed{f'(x)=\frac{5-7x}{5(1-x)^{\frac35}}},\quad x\ne1"></div></div>
      <div class="step"><strong>Paso 3. Encontrar los puntos críticos.</strong><p>El numerador se anula en <span data-tex="x=\frac57"></span>. La derivada no existe en <span data-tex="x=1"></span>, aunque <span data-tex="f(1)=0"></span> está definido.</p>
        <div class="math" data-tex="\boxed{x=\frac57\quad\text{y}\quad x=1}"></div></div></div>`
    },
    {
      id:'ejemplo-potencia-signos',groupId:'potencia',groupTitle:'Extremos con puntos no derivables',navTitle:'Ejemplo: clasificación',title:'Ejemplo',type:'example',
      body:String.raw`<p><strong>Enunciado.</strong> Clasifica los extremos locales de <span data-tex="f(x)=x(1-x)^{\frac25}"></span>.</p>
      <p><strong>Estrategia.</strong> Usamos los puntos críticos <span data-tex="\frac57"></span> y <span data-tex="1"></span> junto con la expresión:</p>
      <div class="math" data-tex="f'(x)=\frac{5-7x}{5(1-x)^{\frac35}},\qquad x\ne1"></div>
      <div class="step-list"><div class="step"><strong>Paso 1. Analizar signos y cambios de comportamiento.</strong>
        <div class="math" data-tex="\begin{array}{c|ccc}\text{Intervalo}&]-\infty,\frac57[&]\frac57,1[&]1,+\infty[\\\hline 5-7x&+&-&-\\(1-x)^{\frac35}&+&+&-\\\hline f'(x)&+&-&+\end{array}"></div></div>
      <div class="step"><strong>Paso 2. Clasificar los dos puntos críticos.</strong>
        <ul><li>En <span data-tex="x=\frac57"></span>, <span data-tex="f'"></span> pasa de positiva a negativa: hay un <strong>máximo local</strong>.</li>
          <li>En <span data-tex="x=1"></span>, <span data-tex="f'"></span> pasa de negativa a positiva: hay un <strong>mínimo local</strong>, aunque la derivada no existe allí.</li></ul></div></div>
      <figure class="figure-math"><img src="assets/ejemplo_producto_potencia.png" alt="Gráfica de x por uno menos x elevado a dos quintos, con un máximo local en cinco séptimos y un mínimo local en uno."><figcaption>El gráfico presenta un máximo local suave y un mínimo local en un punto no derivable.</figcaption></figure>
      <div class="result-box"><strong>Conclusión.</strong><p>Máximo local en <span data-tex="x=\frac57"></span> y mínimo local en <span data-tex="x=1"></span>, donde <span data-tex="f(1)=0"></span>.</p></div>`
    },
    {
      id:'ejercicios-no-derivables',groupId:'potencia',groupTitle:'Extremos con puntos no derivables',navTitle:'Ejercicios',title:'Ejercicios',type:'check',questions:[
      {id:'critico-noex',prompt:String.raw`Sea <span data-tex="f(x)=x(1-x)^{\frac25}"></span>. Se sabe que <span data-tex="f(1)=0"></span> y <span data-tex="f'(1)"></span> no existe. ¿Cómo debe considerarse <span data-tex="x=1"></span>?`,
        choices:[{id:'fuera',html:'Se excluye por no pertenecer al dominio.'},
          {id:'max',html:'Es automáticamente un máximo absoluto.'},
          {id:'sin',html:'No puede ser extremo local porque no es derivable.'},
          {id:'crit',html:'Es un punto crítico que debe analizarse.'}],
        correctId:'crit',hint:'Un punto crítico puede tener derivada cero o derivada inexistente, pero debe pertenecer al dominio.',
        explanation:String.raw`Como <span data-tex="f(1)"></span> existe, y <span data-tex="f'(1)"></span> no existe, <span data-tex="x=1"></span> es punto crítico. Para clasificarlo hay que revisar los signos de <span data-tex="f'"></span> a ambos lados.`},
      {id:'cambio-min',prompt:String.raw`Para una función continua <span data-tex="f"></span>, la derivada cambia de negativa a positiva alrededor de un punto crítico <span data-tex="c"></span>, aunque <span data-tex="f'(c)"></span> no existe. ¿Cuál es la clasificación correcta?`,
        choices:[{id:'min',html:'Mínimo local.'},{id:'max',html:'Máximo local.'},
          {id:'ninguno',html:'Ninguno, porque la derivada no existe en c.'},{id:'abs',html:'Máximo absoluto necesariamente.'}],
        correctId:'min',hint:'Antes de c la función decrece; después de c, crece.',
        explanation:String.raw`El cambio de signo <span data-tex="-\to+"></span> significa que <span data-tex="f"></span> pasa de decrecer a crecer. Si es continua en <span data-tex="c"></span>, allí se produce un mínimo local, aunque la derivada no exista.`}
      ]
    },
    {
      id:'ejemplo-raiz-derivada',groupId:'raiz',groupTitle:'Análisis de una raíz cúbica',navTitle:'Ejemplo: derivada',title:'Ejemplo',type:'example',
      body:String.raw`<p><strong>Enunciado.</strong> Encuentra los puntos extremos locales y absolutos de:</p>
      <div class="math" data-tex="f(x)=\sqrt[3]{x^3-3x+2}"></div>
      <p><strong>Estrategia.</strong> La función tiene dominio <span data-tex="\mathbb R"></span>. Hallaremos los puntos críticos mediante la primera derivada.</p>
      <div class="step-list"><div class="step"><strong>Paso 1. Derivar la raíz cúbica.</strong>
        <div class="math" data-tex="f'(x)=\frac{3x^2-3}{3\sqrt[3]{(x^3-3x+2)^2}}"></div></div>
      <div class="step"><strong>Paso 2. Factorizar y simplificar.</strong>
        <div class="math" data-tex="x^3-3x+2=(x-1)^2(x+2)"></div>
        <div class="math" data-tex="f'(x)=\frac{(x-1)(x+1)}{\sqrt[3]{(x-1)^4(x+2)^2}}"></div>
        <div class="math" data-tex="\boxed{f'(x)=\frac{x+1}{\sqrt[3]{(x-1)(x+2)^2}}}"></div>
        <p>La última expresión es válida cuando <span data-tex="x\ne-2"></span> y <span data-tex="x\ne1"></span>.</p></div>
      <div class="step"><strong>Paso 3. Identificar los puntos críticos.</strong><p>La derivada se anula en <span data-tex="x=-1"></span>. No existe en <span data-tex="x=-2"></span> ni en <span data-tex="x=1"></span>; los tres valores pertenecen al dominio de <span data-tex="f"></span>.</p>
        <div class="math" data-tex="\boxed{x=-2,\quad x=-1,\quad x=1}"></div></div></div>`
    },
    {
      id:'ejemplo-raiz-signos',groupId:'raiz',groupTitle:'Análisis de una raíz cúbica',navTitle:'Ejemplo: clasificación',title:'Ejemplo',type:'example',
      body:String.raw`<p><strong>Enunciado.</strong> Clasifica los puntos críticos de:</p>
      <div class="math" data-tex="f(x)=\sqrt[3]{x^3-3x+2}"></div>
      <p><strong>Estrategia.</strong> Examinamos el signo de <span data-tex="f'(x)=\frac{x+1}{\sqrt[3]{(x-1)(x+2)^2}}"></span> en los intervalos que separan <span data-tex="-2,-1,1"></span>.</p>
      <div class="step-list"><div class="step"><strong>Paso 1. Organizar el signo de la derivada.</strong>
        <div class="math" data-tex="\begin{array}{c|cccc}\text{Intervalo}&]-\infty,-2[&]-2,-1[&]-1,1[&]1,+\infty[\\\hline x+1&-&-&+&+\\\sqrt[3]{(x-1)(x+2)^2}&-&-&-&+\\\hline f'(x)&+&+&-&+\end{array}"></div></div>
      <div class="step"><strong>Paso 2. Clasificar cada punto.</strong>
        <ul><li>En <span data-tex="x=-2"></span> no hay cambio de signo (<span data-tex="+\to+"></span>): <strong>no existe extremo local</strong>.</li>
          <li>En <span data-tex="x=-1"></span> la derivada pasa de <span data-tex="+"></span> a <span data-tex="-"></span>: hay <strong>máximo local</strong> con <span data-tex="f(-1)=\sqrt[3]{4}"></span>.</li>
          <li>En <span data-tex="x=1"></span> pasa de <span data-tex="-"></span> a <span data-tex="+"></span>: hay <strong>mínimo local</strong> con <span data-tex="f(1)=0"></span>.</li></ul></div>
      <div class="step"><strong>Paso 3. Analizar los extremos absolutos.</strong><p>Como <span data-tex="f(x)\to-\infty"></span> cuando <span data-tex="x\to-\infty"></span>, y <span data-tex="f(x)\to+\infty"></span> cuando <span data-tex="x\to+\infty"></span>, la función <strong>no tiene máximo ni mínimo absolutos</strong>.</p></div></div>
      <figure class="figure-math"><img src="assets/ejemplo_raiz_cubica.png" alt="Gráfica de la raíz cúbica de x cúbico menos tres x más dos, con punto sin extremo en menos dos, máximo local en menos uno y mínimo local en uno."><figcaption>Un punto donde no existe la derivada puede no ser un extremo, como ocurre en x = −2.</figcaption></figure>
      <div class="result-box"><strong>Conclusión.</strong><p>Máximo local en <span data-tex="(-1,\sqrt[3]{4})"></span> y mínimo local en <span data-tex="(1,0)"></span>. No hay extremos absolutos.</p></div>`
    },
    {
      id:'ejercicios-raiz',groupId:'raiz',groupTitle:'Análisis de una raíz cúbica',navTitle:'Ejercicios',title:'Ejercicios',type:'check',questions:[
      {id:'sin-cambio',prompt:String.raw`Sea <span data-tex="f(x)=\sqrt[3]{x^3-3x+2}"></span>. La derivada no existe en <span data-tex="x=-2"></span>, pero <span data-tex="f'(x)>0"></span> a ambos lados. ¿Qué ocurre en <span data-tex="x=-2"></span>?`,
        choices:[{id:'max',html:'Hay un máximo local.'},{id:'no',html:'No hay máximo ni mínimo local.'},
          {id:'abs',html:'Hay necesariamente un mínimo absoluto.'},{id:'min',html:'Hay un mínimo local.'}],
        correctId:'no',hint:'Un punto crítico no es automáticamente un extremo: el signo de la derivada debe cambiar.',
        explanation:String.raw`La función crece a ambos lados de <span data-tex="x=-2"></span>. Como la derivada no cambia de signo (<span data-tex="+\to+"></span>), no existe un extremo local allí.`},
      {id:'local-absoluto',prompt:String.raw`La función <span data-tex="f(x)=\sqrt[3]{x^3-3x+2}"></span> tiene un máximo local en <span data-tex="x=-1"></span>, pero <span data-tex="f(x)\to+\infty"></span> cuando <span data-tex="x\to+\infty"></span>. ¿Qué puede afirmarse?`,
        choices:[{id:'esabsoluto',html:'El máximo local también debe ser absoluto.'},
          {id:'nocrit',html:'No puede existir un máximo local.'},
          {id:'noabs',html:'El máximo local no es un máximo absoluto.'},
          {id:'dom',html:'La función solo está definida para x negativo.'}],
        correctId:'noabs',hint:'Un extremo absoluto se compara con todos los valores del dominio, no solo con puntos cercanos.',
        explanation:String.raw`Aunque <span data-tex="f(-1)"></span> es un máximo <em>local</em>, la función toma valores arbitrariamente grandes cuando <span data-tex="x\to+\infty"></span>. Por eso no existe máximo absoluto.`}
      ]
    },
    {
      id:'cierre',groupId:'cierre',groupTitle:'Síntesis y cierre',title:'Síntesis y cierre',type:'closing',
      body:String.raw`<p>Has estudiado la relación entre el signo de la primera derivada, la monotonía y los extremos locales de una función.</p>
      <div class="definition"><strong>Para recordar:</strong>
        <ul><li>Si <span data-tex="f'(x)>0"></span> en un intervalo y se cumplen las hipótesis, la función es <strong>creciente</strong>.</li>
          <li>Si <span data-tex="f'(x)<0"></span> en un intervalo y se cumplen las hipótesis, la función es <strong>decreciente</strong>.</li>
          <li><strong>Máximo local:</strong> el signo de <span data-tex="f'"></span> cambia de <span data-tex="+"></span> a <span data-tex="-"></span>.</li>
          <li><strong>Mínimo local:</strong> el signo cambia de <span data-tex="-"></span> a <span data-tex="+"></span>.</li>
          <li><strong>Sin cambio de signo:</strong> no hay extremo local en ese punto crítico.</li></ul>
      </div>
      <p>Al organizar la tabla de signos, considera también los puntos donde la derivada no existe, siempre que pertenezcan al dominio de la función.</p>
      <p>Para registrar la finalización de este recurso, pulsa <strong>Finalizar</strong>.</p>`
    }
  ]
};
