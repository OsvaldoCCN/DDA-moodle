/* Guía 5 · Apartado 1 Integral indefinida · Proyecto OEV.
   Ejemplos desarrollados exclusivamente a partir del apartado indicado. */
window.OEV_CONTENT = {
  courseId: 'oev-bain075-guia5-ap1-integral-indefinida-20261026',
  contentVersion: '1',
  title: 'Integral indefinida',
  screens: [
    {
      id:'inicio', groupId:'introduccion',groupTitle:'Introducción',title:'Integral indefinida',type:'intro',
      lead:'Comprende la relación entre derivadas, primitivas e integrales indefinidas y reconoce sus propiedades principales.',
      body:String.raw`
      <p>La <strong>integral indefinida</strong> se relaciona con la derivación mediante un proceso inverso: se conoce la derivada y se busca una función que la produzca.</p>
      <div class="callout"><strong>Al finalizar podrás:</strong><ul>
        <li>Explicar qué significa que una función sea primitiva de otra.</li>
        <li>Reconocer por qué las integrales indefinidas incluyen una constante.</li>
        <li>Identificar primitivas básicas y sus condiciones de uso.</li>
        <li>Aplicar las propiedades de suma y producto por una constante.</li>
      </ul></div>`
    },
    {
      id:'primitiva',groupId:'conceptos',groupTitle:'Primitivas e integral indefinida',navTitle:'Primitiva',title:'Primitiva de una función',type:'theory',
      body:String.raw`
      <p>Una <strong>primitiva</strong> de una función <span data-tex="f"></span> es otra función <span data-tex="F"></span> cuya derivada es <span data-tex="f"></span>.</p>
      <div class="definition"><strong>Definición.</strong> Sean <span data-tex="f,F:[a,b]\to\mathbb{R}"></span>. Decimos que <span data-tex="F"></span> es primitiva de <span data-tex="f"></span> si se cumple:
        <div class="math" data-tex="F'(x)=f(x),\qquad x\in\,]a,b[."></div>
      </div>
      <p>Para verificar que <span data-tex="F"></span> es una primitiva, se deriva <span data-tex="F"></span> y se comprueba que el resultado es la función original <span data-tex="f"></span>.</p>
      <div class="observation"><strong>Importante.</strong> Para encontrar una primitiva no basta con sustituir valores: buscamos una <strong>función</strong> cuya derivada reproduzca el integrando.</div>`
    },
    {
      id:'familia',groupId:'conceptos',groupTitle:'Primitivas e integral indefinida',navTitle:'Familia de primitivas',title:'Familia de primitivas',type:'theory',
      body:String.raw`
      <p>Si <span data-tex="F"></span> es una primitiva de <span data-tex="f"></span>, también lo es <span data-tex="F+C"></span> para cualquier constante real <span data-tex="C"></span>, pues al derivar la constante desaparece.</p>
      <div class="definition"><strong>Propiedad.</strong> Si <span data-tex="F"></span> y <span data-tex="G"></span> son primitivas de la misma función en un intervalo, difieren en una constante:
        <div class="math" data-tex="F(x)=G(x)+C,\qquad C\in\mathbb{R}."></div>
      </div>
      <p>En particular, la guía considera las funciones <span data-tex="F(x)=\operatorname{sen}(x)"></span> y <span data-tex="G(x)=\operatorname{sen}(x)+1"></span>, que son ambas primitivas de <span data-tex="f(x)=\cos(x)"></span>, porque:</p>
      <div class="math" data-tex="F'(x)=G'(x)=\cos(x)."></div>
      <div class="observation"><strong>Importante.</strong> Una función no tiene una sola primitiva, sino una <strong>familia infinita</strong> que difiere en constantes.</div>`
    },
    {
      id:'integral',groupId:'conceptos',groupTitle:'Primitivas e integral indefinida',navTitle:'Integral indefinida',title:'Notación de integral indefinida',type:'theory',
      body:String.raw`
      <p>La <strong>integral indefinida</strong> reúne todas las primitivas de una función <span data-tex="f"></span>.</p>
      <div class="definition"><strong>Definición.</strong> Si <span data-tex="F'(x)=f(x)"></span>, se escribe:
        <div class="math" data-tex="\int f(x)\,dx=F(x)+C,\qquad C\in\mathbb{R}."></div>
        <p>El símbolo <span data-tex="\int"></span> indica integración; <span data-tex="f(x)"></span> es el <strong>integrando</strong> y <span data-tex="dx"></span> señala la variable de integración.</p>
      </div>
      <p>En la guía aparece la identidad:</p>
      <div class="math" data-tex="\int\ln(x)\,dx=x\ln(x)-x+C,\qquad x>0."></div>
      <p>La verificación consiste en derivar el resultado:</p>
      <div class="math" data-tex="\bigl(x\ln(x)-x+C\bigr)'=\ln(x)."></div>
      <div class="observation"><strong>Importante.</strong> La constante de integración <span data-tex="C"></span> es arbitraria. No representa un número que debamos calcular en una integral indefinida.</div>`
    },
    {
      id:'ejercicios-conceptos',groupId:'conceptos',groupTitle:'Primitivas e integral indefinida',navTitle:'Ejercicios',title:'Ejercicios',type:'check',questions:[
        {id:'primitiva-definicion',prompt:String.raw`Sean <span data-tex="f"></span> y <span data-tex="F"></span> funciones derivables en un intervalo. ¿Cuál condición expresa que <span data-tex="F"></span> es primitiva de <span data-tex="f"></span>?`,
          choices:[{id:'igual',html:String.raw`<span data-tex="F(x)=f(x)"></span>`},
            {id:'derivada',html:String.raw`<span data-tex="F'(x)=f(x)"></span>`},
            {id:'opuesta',html:String.raw`<span data-tex="F'(x)=-f(x)"></span>`},
            {id:'producto',html:String.raw`<span data-tex="F'(x)\,f(x)=1"></span>`}],
          correctId:'derivada',hint:'La noción de primitiva se comprueba derivando la función candidata.',
          explanation:String.raw`Por definición, <span data-tex="F"></span> es una primitiva de <span data-tex="f"></span> si <span data-tex="F'=f"></span> en el intervalo considerado.`},
        {id:'constante-integracion',prompt:String.raw`Si <span data-tex="F'(x)=f(x)"></span>, ¿qué afirmación es correcta sobre <span data-tex="F(x)+C"></span>, con <span data-tex="C\in\mathbb R"></span>?`,
          choices:[{id:'solo-cero',html:'Solo es una primitiva cuando la constante es cero.'},
            {id:'derivada-cambia',html:String.raw`Su derivada es <span data-tex="f(x)+C"></span>.`},
            {id:'no-primitiva',html:'Deja de ser una primitiva si la constante es distinta de cero.'},
            {id:'toda-constante',html:'Es una primitiva para cualquier valor real de la constante.'}],
          correctId:'toda-constante',hint:'¿Qué ocurre cuando derivas una constante?',
          explanation:String.raw`La derivada de <span data-tex="C"></span> es cero, por lo que <span data-tex="(F+C)'=F'=f"></span>. Por eso la integral indefinida contiene <span data-tex="+C"></span>.`}
      ]
    },
    {
      id:'basicas-algebra',groupId:'tablas',groupTitle:'Primitivas fundamentales',navTitle:'Constantes, potencias y exponenciales',title:'Primitivas básicas',type:'theory',
      body:String.raw`
      <p>Las primitivas básicas se obtienen invirtiendo las fórmulas de derivación conocidas. La tabla comienza con constantes, potencias y exponenciales.</p>
      <div class="definition"><strong>Constante y potencias.</strong>
        <div class="math" data-tex="\begin{aligned}\int a\,dx&=ax+C,\quad a\in\mathbb R\\[5pt]\int x^n\,dx&=\frac{x^{n+1}}{n+1}+C,\quad n\ne-1\\[5pt]\int\frac1x\,dx&=\ln|x|+C,\quad x\ne0\end{aligned}"></div>
      </div>
      <div class="definition"><strong>Exponenciales.</strong>
        <div class="math" data-tex="\begin{aligned}\int e^x\,dx&=e^x+C\\[5pt]\int a^x\,dx&=\frac{a^x}{\ln a}+C,\quad a>0,\ a\ne1\end{aligned}"></div>
      </div>
      <div class="observation"><strong>Importante.</strong> La fórmula de potencias se aplica cuando <span data-tex="n\ne-1"></span>. Si el exponente es <span data-tex="-1"></span>, corresponde la primitiva logarítmica de <span data-tex="1/x"></span>.</div>`
    },
    {
      id:'basicas-trig',groupId:'tablas',groupTitle:'Primitivas fundamentales',navTitle:'Trigonométricas',title:'Primitivas trigonométricas',type:'theory',
      body:String.raw`
      <p>Estas fórmulas reúnen las primitivas trigonométricas básicas presentadas en la guía:</p>
      <div class="definition"><strong>Primitivas básicas.</strong>
        <div class="math" data-tex="\begin{aligned}\int\cos(x)\,dx&=\operatorname{sen}(x)+C\\[6pt]\int\operatorname{sen}(x)\,dx&=-\cos(x)+C\\[6pt]\int\sec^2(x)\,dx&=\tan(x)+C\\[6pt]\int\operatorname{cosec}^2(x)\,dx&=-\cot(x)+C\end{aligned}"></div>
      </div>
      <p>Reconocer el signo es importante: la derivada de <span data-tex="\cos(x)"></span> es <span data-tex="-\operatorname{sen}(x)"></span>, de modo que la primitiva de <span data-tex="\operatorname{sen}(x)"></span> lleva un signo negativo.</p>
      <div class="observation"><strong>Importante.</strong> Las identidades se entienden en intervalos donde las funciones involucradas están definidas.</div>`
    },
    {
      id:'basicas-inversas',groupId:'tablas',groupTitle:'Primitivas fundamentales',navTitle:'Trigonométricas inversas',title:'Primitivas con funciones inversas',type:'theory',
      body:String.raw`
      <p>La guía también reúne primitivas relacionadas con las derivadas de funciones trigonométricas inversas.</p>
      <div class="definition"><strong>Primitivas básicas.</strong>
        <div class="math" data-tex="\begin{aligned}\int\frac{1}{\sqrt{1-x^2}}\,dx&=\operatorname{arcsen}(x)+C\\[7pt]\int\frac{-1}{\sqrt{1-x^2}}\,dx&=\arccos(x)+C\\[7pt]\int\frac{1}{1+x^2}\,dx&=\arctan(x)+C\end{aligned}"></div>
        <p>Las dos primeras fórmulas son válidas para <span data-tex="x\in\,]-1,1["></span>. La tercera vale para todo <span data-tex="x\in\mathbb R"></span>.</p>
      </div>
      <p>Al reconocer un integrando, busca una derivada conocida que coincida <strong>exactamente</strong> con él, incluyendo su signo.</p>`
    },
    {
      id:'ejercicios-tabla',groupId:'tablas',groupTitle:'Primitivas fundamentales',navTitle:'Ejercicios',title:'Ejercicios',type:'check',questions:[
        {id:'potencia-excepcion',prompt:String.raw`Para <span data-tex="\int x^n\,dx"></span>, ¿en qué caso <strong>no</strong> se puede emplear directamente la fórmula <span data-tex="x^{n+1}/(n+1)+C"></span>?`,
          choices:[{id:'menosuno',html:String.raw`Cuando <span data-tex="n=-1"></span>.`},
            {id:'cero',html:String.raw`Cuando <span data-tex="n=0"></span>.`},
            {id:'dos',html:String.raw`Cuando <span data-tex="n=2"></span>.`},
            {id:'fraccion',html:String.raw`Cuando <span data-tex="n=\tfrac12"></span>.`}],
          correctId:'menosuno',hint:'La fórmula contiene el factor 1/(n+1), que debe estar definido.',
          explanation:String.raw`Si <span data-tex="n=-1"></span>, el denominador <span data-tex="n+1"></span> se anula. En ese caso, <span data-tex="\int x^{-1}\,dx=\ln|x|+C"></span>.`},
        {id:'signo-seno',prompt:String.raw`¿Cuál es una primitiva de <span data-tex="f(x)=\operatorname{sen}(x)"></span>?`,
          choices:[{id:'seno',html:String.raw`<span data-tex="\operatorname{sen}(x)"></span>`},
            {id:'mascos',html:String.raw`<span data-tex="\cos(x)"></span>`},
            {id:'coseno',html:String.raw`<span data-tex="-\cos(x)"></span>`},
            {id:'menoseno',html:String.raw`<span data-tex="-\operatorname{sen}(x)"></span>`}],
          correctId:'coseno',hint:'Deriva las opciones recordando que la derivada de coseno lleva signo negativo.',
          explanation:String.raw`Como <span data-tex="(-\cos x)'=\operatorname{sen}x"></span>, una primitiva es <span data-tex="-\cos x"></span>. La familia completa incluye <span data-tex="+C"></span>.`}
      ]
    },
    {
      id:'otras-log-trig',groupId:'otras',groupTitle:'Otras primitivas importantes',navTitle:'Logaritmos y trigonométricas',title:'Otras primitivas importantes',type:'theory',
      body:String.raw`
      <p>La guía distingue, además de las primitivas básicas, otras fórmulas importantes que conviene reconocer.</p>
      <div class="definition"><strong>Logaritmos.</strong>
        <div class="math" data-tex="\begin{gathered}\int\ln(x)\,dx=x\ln(x)-x+C\\[9pt]\int\log_a(x)\,dx\\=\frac{x}{\ln(a)}(\ln(x)-1)+C\end{gathered}"></div>
        <p>Condiciones: <span data-tex="x>0"></span>; para <span data-tex="\log_a(x)"></span>, además <span data-tex="a>0"></span> y <span data-tex="a\ne1"></span>.</p>
      </div>
      <div class="definition"><strong>Trigonométricas.</strong>
        <div class="math" data-tex="\begin{gathered}\int\tan(x)\,dx=\ln|\sec(x)|+C\\[7pt]\int\cot(x)\,dx=\ln|\operatorname{sen}(x)|+C\\[7pt]\int\sec(x)\,dx\\=\ln|\sec(x)+\tan(x)|+C\end{gathered}"></div>
      </div>
      <p>Estas igualdades se consideran en intervalos donde sus integrandos están definidos.</p>`
    },
    {
      id:'otras-inversas',groupId:'otras',groupTitle:'Otras primitivas importantes',navTitle:'Recíprocas e inversas',title:'Otras primitivas importantes',type:'theory',
      body:String.raw`
      <p>Las restantes fórmulas importantes de la guía son:</p>
      <div class="definition"><strong>Trigonométricas recíprocas.</strong>
        <div class="math" data-tex="\begin{gathered}\int\operatorname{csc}(x)\,dx\\=\ln|\operatorname{csc}(x)-\cot(x)|+C\end{gathered}"></div>
      </div>
      <div class="definition"><strong>Trigonométricas inversas.</strong>
        <div class="math" data-tex="\begin{aligned}\int\frac{-1}{1+x^2}\,dx&=\operatorname{arccot}(x)+C\\[8pt]\int\frac{1}{x\sqrt{x^2-1}}\,dx&=\operatorname{arcsec}(x)+C\\[8pt]\int\frac{-1}{x\sqrt{x^2-1}}\,dx&=\operatorname{arccosec}(x)+C\end{aligned}"></div>
        <p>Las dos últimas fórmulas se muestran aquí para <span data-tex="x>1"></span>, donde las expresiones indicadas son válidas con las ramas habituales de las funciones inversas.</p>
      </div>
      <div class="observation"><strong>Importante.</strong> Para <span data-tex="x<-1"></span>, las expresiones con <span data-tex="\operatorname{arcsec}(x)"></span> y <span data-tex="\operatorname{arccosec}(x)"></span> requieren ajustar el signo o la rama. La versión anterior de las fórmulas se utiliza con <span data-tex="x>1"></span>.</div>`
    },
    {
      id:'ejercicios-otras',groupId:'otras',groupTitle:'Otras primitivas importantes',navTitle:'Ejercicios',title:'Ejercicios',type:'check',questions:[
        {id:'logaritmo-dominio',prompt:String.raw`En la identidad <span data-tex="\int\ln(x)\,dx=x\ln(x)-x+C"></span>, ¿qué condición debe cumplirse al trabajar con funciones reales?`,
          choices:[{id:'cualquiera',html:String.raw`<span data-tex="x\in\mathbb R"></span>, sin restricciones.`},
            {id:'negativo',html:String.raw`<span data-tex="x<0"></span>.`},
            {id:'cero',html:String.raw`<span data-tex="x=0"></span>.`},
            {id:'positivo',html:String.raw`<span data-tex="x>0"></span>.`}],
          correctId:'positivo',hint:'El logaritmo natural real solo se define para argumentos positivos.',
          explanation:String.raw`Para <span data-tex="\ln(x)"></span> real se requiere <span data-tex="x>0"></span>. En ese intervalo, la derivada de <span data-tex="x\ln(x)-x+C"></span> es <span data-tex="\ln(x)"></span>.`},
        {id:'primitiva-tangente',prompt:String.raw`Si trabajamos en un intervalo donde <span data-tex="\tan(x)"></span> está definida, ¿cuál expresión corresponde a una primitiva de <span data-tex="\tan(x)"></span>?`,
          choices:[{id:'logcos',html:String.raw`<span data-tex="\ln|\cos(x)|"></span>`},
            {id:'sec',html:String.raw`<span data-tex="\sec(x)"></span>`},
            {id:'logsec',html:String.raw`<span data-tex="\ln|\sec(x)|"></span>`},
            {id:'costan',html:String.raw`<span data-tex="-\cot(x)"></span>`}],
          correctId:'logsec',hint:'La derivada de ln|sec x| utiliza la derivada de secante.',
          explanation:String.raw`Se cumple <span data-tex="(\ln|\sec(x)|)'=\sec'(x)/\sec(x)=\tan(x)"></span>, donde la expresión está definida. La integral completa añade <span data-tex="+C"></span>.`}
      ]
    },
    {
      id:'linealidad',groupId:'propiedades',groupTitle:'Propiedades y ejemplo',navTitle:'Linealidad',title:'Propiedades de la integral indefinida',type:'theory',
      body:String.raw`
      <p>La integral indefinida conserva la <strong>suma de funciones</strong> y permite separar los factores constantes. Estas son las dos propiedades enunciadas en la guía.</p>
      <div class="definition"><strong>Regla de la suma.</strong>
        <div class="math" data-tex="\begin{gathered}\int(f+g)(x)\,dx\\=\int f(x)\,dx+\int g(x)\,dx\end{gathered}"></div>
      </div>
      <div class="definition"><strong>Producto por una constante.</strong>
        <div class="math" data-tex="\begin{gathered}\int a\,f(x)\,dx\\=a\int f(x)\,dx\end{gathered}"></div><p><span data-tex="a\in\mathbb R"></span> es constante.</p>
      </div>
      <p>Las igualdades se entienden como <strong>familias de primitivas</strong>. Las constantes que aparecen al integrar varios términos se reúnen al final en una única constante <span data-tex="C"></span>.</p>`
    },
    {
      id:'ejemplo-linealidad',groupId:'propiedades',groupTitle:'Propiedades y ejemplo',navTitle:'Ejemplo',title:'Ejemplo',type:'example',
      body:String.raw`
      <p><strong>Enunciado.</strong> Calcula la integral indefinida:</p>
      <div class="math" data-tex="\int\left(e^x+5\cos(x)\right)\,dx."></div>
      <p><strong>Estrategia.</strong> Primero separamos la suma; después extraemos la constante y empleamos las primitivas básicas.</p>
      <div class="step-list">
        <div class="step"><strong>Paso 1. Aplicar la regla de la suma.</strong><p>Integramos por separado los dos términos del integrando.</p>
          <div class="math" data-tex="\begin{gathered}\int(e^x+5\cos x)\,dx\\=\int e^x\,dx+\int 5\cos x\,dx\end{gathered}"></div></div>
        <div class="step"><strong>Paso 2. Extraer la constante.</strong><p>El factor <span data-tex="5"></span> no depende de <span data-tex="x"></span> y puede colocarse fuera de la integral.</p>
          <div class="math" data-tex="=\int e^x\,dx+5\int\cos(x)\,dx"></div></div>
        <div class="step"><strong>Paso 3. Utilizar las primitivas básicas.</strong><p>Las primitivas correspondientes son <span data-tex="e^x"></span> y <span data-tex="\operatorname{sen}(x)"></span>.</p>
          <div class="math" data-tex="=e^x+C_1+5\bigl(\operatorname{sen}(x)+C_2\bigr)"></div></div>
        <div class="step"><strong>Paso 4. Agrupar las constantes.</strong><p>Como <span data-tex="C_1+5C_2"></span> sigue siendo una constante real, la llamamos <span data-tex="C"></span>.</p>
          <div class="math" data-tex="=e^x+5\operatorname{sen}(x)+C"></div></div>
      </div>
      <div class="result-box"><strong>Resultado.</strong><div class="math" data-tex="\begin{gathered}\int(e^x+5\cos x)\,dx\\=\boxed{e^x+5\operatorname{sen}(x)+C}\end{gathered}"></div></div>`
    },
    {
      id:'ejercicios-linealidad',groupId:'propiedades',groupTitle:'Propiedades y ejemplo',navTitle:'Ejercicios',title:'Ejercicios',type:'check',questions:[
        {id:'regla-suma',prompt:String.raw`Si <span data-tex="f"></span> y <span data-tex="g"></span> admiten primitivas en un intervalo, ¿qué propiedad permite integrar <span data-tex="f(x)+g(x)"></span> por separado?`,
          choices:[{id:'producto',html:'La regla del producto de derivadas.'},
            {id:'suma',html:'La regla de la suma de integrales.'},
            {id:'sustituir',html:'La integración por cambio de variable.'},
            {id:'cociente',html:'La regla del cociente de derivadas.'}],
          correctId:'suma',hint:'Observa qué operación une a f y g en el integrando.',
          explanation:String.raw`La linealidad establece <span data-tex="\int(f+g)(x)\,dx=\int f(x)\,dx+\int g(x)\,dx"></span>, agrupando finalmente las constantes de integración.`},
        {id:'constante-ejemplo',prompt:String.raw`Al separar <span data-tex="\int(e^x+5\cos x)\,dx"></span>, ¿qué se hace con el factor <span data-tex="5"></span> del segundo término?`,
          choices:[{id:'saca',html:String.raw`Se escribe <span data-tex="5\int\cos(x)\,dx"></span>.`},
            {id:'elimina',html:'Se elimina porque es una constante.'},
            {id:'deriva',html:'Se reemplaza por su derivada, cero.'},
            {id:'cuadrado',html:String.raw`Se sustituye por <span data-tex="5^2"></span>.`}],
          correctId:'saca',hint:'Recuerda la propiedad de la integral de una constante por una función.',
          explanation:String.raw`La propiedad <span data-tex="\int a f(x)\,dx=a\int f(x)\,dx"></span> permite extraer <span data-tex="5"></span>, manteniendo el mismo integrando <span data-tex="\cos(x)"></span>.`}
      ]
    },
    {
      id:'cierre',groupId:'cierre',groupTitle:'Cierre',title:'Síntesis y cierre',type:'closing',
      body:String.raw`
      <p>Has revisado el significado de <strong>primitiva</strong> e <strong>integral indefinida</strong>, las tablas de primitivas fundamentales y sus propiedades de linealidad.</p>
      <div class="definition"><strong>Para recordar:</strong>
        <div class="math" data-tex="\begin{gathered}F'(x)=f(x)\\\int f(x)\,dx=F(x)+C\\[8pt]\int(f+g)(x)\,dx\\=\int f(x)\,dx+\int g(x)\,dx\\[8pt]\int af(x)\,dx=a\int f(x)\,dx\end{gathered}"></div>
        <p>Para comprobar una primitiva, <strong>deriva el resultado</strong>. Conserva la constante <span data-tex="C"></span> y respeta las condiciones de dominio de cada fórmula.</p>
      </div>
      <p>Para registrar la finalización de este recurso, pulsa <strong>Finalizar</strong>.</p>`
    }
  ]
};
