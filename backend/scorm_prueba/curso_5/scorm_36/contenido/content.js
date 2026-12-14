/* Proyecto OEV · Cálculo en una variable · Área entre curvas.
   Solo ejemplos desarrollados del apartado correspondiente de la Guía 7. */
window.OEV_CONTENT = {
  courseId:'oev-guia7-area-entre-curvas-20261028',
  contentVersion:'1',
  title:'Área entre curvas',
  screens:[
    {
      id:'introduccion',groupId:'inicio',groupTitle:'Introducción',title:'Área entre curvas',type:'intro',
      lead:'Aprende a identificar y calcular el área de una región limitada por dos curvas.',
      body:String.raw`
        <p>Cuando una región está comprendida entre dos gráficas, podemos calcular su área mediante una integral definida. Para hacerlo correctamente, necesitamos reconocer <strong>sus fronteras</strong> y distinguir cuál curva se encuentra por encima de la otra.</p>
        <div class="callout"><strong>Al finalizar podrás:</strong><ul>
          <li>Interpretar geométricamente el área comprendida entre dos curvas.</li>
          <li>Determinar los límites de integración a partir de los puntos de intersección.</li>
          <li>Identificar la función superior e inferior, o la frontera derecha e izquierda.</li>
          <li>Comprender los desarrollos de las tres regiones presentadas en el recurso.</li>
        </ul></div>`
    },
    {
      id:'definicion',groupId:'fundamentos',groupTitle:'Área entre curvas',navTitle:'Definición',title:'Área entre curvas',type:'theory',
      body:String.raw`
        <p>Consideremos dos funciones <span data-tex="f"></span> y <span data-tex="g"></span> continuas en un intervalo cerrado <span data-tex="[a,b]"></span>, tales que:</p>
        <div class="math" data-tex="f(x)\ge g(x)\qquad\forall\,x\in[a,b]"></div>
        <div class="definition"><strong>Definición.</strong> El área de la región limitada por las curvas <span data-tex="y=f(x)"></span> e <span data-tex="y=g(x)"></span>, entre <span data-tex="x=a"></span> y <span data-tex="x=b"></span>, está dada por:
          <div class="math" data-tex="\boxed{A=\int_a^b\bigl[f(x)-g(x)\bigr] \,dx}"></div>
        </div>
        <p>La expresión dentro de la integral es la <strong>diferencia entre la altura de la curva superior y la de la curva inferior</strong> en cada valor de <span data-tex="x"></span>.</p>
        <div class="observation"><strong>Importante.</strong> Para aplicar la fórmula tal como está escrita, verifica que <span data-tex="f(x)\ge g(x)"></span> en todo el intervalo considerado. Invertir el orden de las funciones cambia el signo de la integral.</div>`
    },
    {
      id:'procedimiento',groupId:'fundamentos',groupTitle:'Área entre curvas',navTitle:'Procedimiento',title:'¿Cómo se determina la región?',type:'theory',
      body:String.raw`
        <p>Antes de integrar, conviene analizar geométricamente la región que se desea medir.</p>
        <div class="step-list">
          <div class="step"><strong>Paso 1. Identificar las curvas.</strong><p>Reconoce las ecuaciones que forman el contorno de la región.</p></div>
          <div class="step"><strong>Paso 2. Determinar los puntos de intersección.</strong><p>Cuando las curvas se expresan como <span data-tex="y=f(x)"></span> e <span data-tex="y=g(x)"></span>, resuelve <span data-tex="f(x)=g(x)"></span>. Estos puntos pueden determinar los límites de integración.</p></div>
          <div class="step"><strong>Paso 3. Comparar las curvas.</strong><p>Decide cuál entrega la altura mayor y cuál la menor en el intervalo que encierra la región.</p></div>
          <div class="step"><strong>Paso 4. Plantear y evaluar la integral.</strong><p>Integra la diferencia entre las curvas, con los límites correspondientes, y expresa el resultado en unidades cuadradas.</p></div>
        </div>`
    },
    {
      id:'parabolas-region',groupId:'parabolas',groupTitle:'Región entre parábolas',navTitle:'Ejemplo: región',title:'Ejemplo',type:'example',
      body:String.raw`
        <p><strong>Enunciado.</strong> Halla el área limitada por las parábolas:</p>
        <div class="math" data-tex="y=x^2\qquad\text{e}\qquad y=-x^2+4x"></div>
        <figure class="area-figure"><img src="assets/area_parabolas.png" alt="Dos parábolas que se intersectan en (0,0) y (2,4). La región comprendida entre ellas está sombreada."><figcaption>Región encerrada por las dos parábolas.</figcaption></figure>
        <div class="step-list">
          <div class="step"><strong>Paso 1. Encontrar las intersecciones.</strong><p>Igualamos las funciones, tal como se hace al determinar los límites de la región:</p>
            <div class="math" data-tex="\begin{aligned}x^2&=-x^2+4x\\[4pt]2x^2-4x&=0\\[4pt]2x(x-2)&=0\end{aligned}"></div>
            <p>De aquí obtenemos <span data-tex="x=0"></span> y <span data-tex="x=2"></span>. Los puntos de intersección son <span data-tex="(0,0)"></span> y <span data-tex="(2,4)"></span>.</p></div>
          <div class="step"><strong>Paso 2. Reconocer la curva superior.</strong><p>Entre las intersecciones, <span data-tex="-x^2+4x\ge x^2"></span>. Por tanto, restamos la parábola <span data-tex="y=x^2"></span> a <span data-tex="y=-x^2+4x"></span>.</p></div>
        </div>`
    },
    {
      id:'parabolas-integral',groupId:'parabolas',groupTitle:'Región entre parábolas',navTitle:'Ejemplo: cálculo',title:'Ejemplo',type:'example',
      body:String.raw`
        <p><strong>Enunciado.</strong> Halla el área limitada por <span data-tex="y=x^2"></span> e <span data-tex="y=-x^2+4x"></span>, que se intersectan en <span data-tex="x=0"></span> y <span data-tex="x=2"></span>.</p>
        <div class="step-list">
          <div class="step"><strong>Paso 3. Plantear la integral del área.</strong><p>Restamos la función inferior de la superior:</p>
            <div class="math" data-tex="\begin{aligned} A&=\int_0^2\bigl[(-x^2+4x)-x^2\bigr] \,dx\\[5pt]&=\int_0^2(-2x^2+4x)\,dx.\end{aligned}"></div></div>
          <div class="step"><strong>Paso 4. Integrar y evaluar.</strong><p>Aplicamos las primitivas básicas:</p>
            <div class="math" data-tex="\begin{aligned}A&=\left[-\frac{2x^3}{3}+2x^2\right]_0^2\\[5pt]&=\left(-\frac{16}{3}+8\right)-0\\[5pt]&=\frac{8}{3}.\end{aligned}"></div></div>
        </div>
        <div class="result-box"><strong>Resultado.</strong><div class="math" data-tex="\boxed{A=\frac{8}{3}\ \text{u}^2}"></div><p>El área de la región encerrada por ambas parábolas es <span data-tex="\frac83"></span> unidades cuadradas.</p></div>`
    },
    {
      id:'ejercicios-parabolas',groupId:'parabolas',groupTitle:'Región entre parábolas',navTitle:'Ejercicios',title:'Ejercicios',type:'check',questions:[
        {
          id:'g7e-condicion',prompt:String.raw`<p>Sean <span data-tex="f"></span> y <span data-tex="g"></span> continuas en <span data-tex="[a,b]"></span>, con <span data-tex="f(x)\ge g(x)"></span> en todo el intervalo. ¿Cuál expresión representa el área entre ambas curvas?</p>`,
          choices:[
            {id:'integral-suma',html:String.raw`<span data-tex="\int_a^b[f(x)+g(x)]\,dx"></span>`},
            {id:'integral-invertida',html:String.raw`<span data-tex="\int_a^b[g(x)-f(x)]\,dx"></span>`},
            {id:'integral-correcta',html:String.raw`<span data-tex="\int_a^b[f(x)-g(x)]\,dx"></span>`},
            {id:'integral-derivadas',html:String.raw`<span data-tex="\int_a^b[f'(x)-g'(x)]\,dx"></span>`}
          ],correctId:'integral-correcta',hint:'En cada punto, la altura de la región se mide desde la curva inferior hasta la superior.',
          explanation:String.raw`La altura es <span data-tex="f(x)-g(x)\ge0"></span>. Al integrar esa diferencia entre <span data-tex="a"></span> y <span data-tex="b"></span> obtenemos el área.`
        },
        {
          id:'g7e-intersecciones',prompt:String.raw`<p>Las parábolas <span data-tex="y=x^2"></span> e <span data-tex="y=-x^2+4x"></span> encierran una región. ¿Qué procedimiento permite hallar los valores de <span data-tex="x"></span> que delimitan esa región?</p>`,
          choices:[
            {id:'inter-igualar',html:String.raw`Resolver <span data-tex="x^2=-x^2+4x"></span>.`},
            {id:'inter-derivar',html:'Igualar las derivadas de ambas funciones.'},
            {id:'inter-cero',html:'Resolver únicamente dónde la segunda parábola vale cero.'},
            {id:'inter-sumar',html:'Sumar las dos expresiones de las parábolas.'}
          ],correctId:'inter-igualar',hint:'En un punto de intersección, ambas curvas tienen la misma ordenada.',
          explanation:String.raw`Igualando <span data-tex="x^2=-x^2+4x"></span> se obtiene <span data-tex="2x(x-2)=0"></span>, de modo que las intersecciones están en <span data-tex="x=0"></span> y <span data-tex="x=2"></span>.`
        }
      ]
    },
    {
      id:'log-region',groupId:'logaritmo',groupTitle:'Logaritmo y rectas',navTitle:'Ejemplo: región',title:'Ejemplo',type:'example',
      body:String.raw`
        <p><strong>Enunciado.</strong> Halla el área acotada por las curvas:</p>
        <div class="math" data-tex="y=\ln x,\qquad y=1,\qquad y=1-x"></div>
        <figure class="area-figure"><img src="assets/area_logaritmo.png" alt="Región sombreada entre la curva y igual a logaritmo natural de x, la recta y igual a uno y la recta y igual a uno menos x."><figcaption>La región queda comprendida entre las alturas <span data-tex="y=0"></span> e <span data-tex="y=1"></span>.</figcaption></figure>
        <div class="step-list">
          <div class="step"><strong>Paso 1. Identificar las intersecciones.</strong><p>Las fronteras se encuentran en los puntos <span data-tex="(0,1)"></span>, <span data-tex="(1,0)"></span> y <span data-tex="(e,1)"></span>:</p>
            <div class="math" data-tex="\begin{aligned}1=1-x&\ \Rightarrow\ x=0\\[5pt]\ln x=1-x&\ \Rightarrow\ x=1\\[5pt]\ln x=1&\ \Rightarrow\ x=e.\end{aligned}"></div></div>
          <div class="step"><strong>Paso 2. Expresar las curvas despejando <span data-tex="x"></span>.</strong><p>Para integrar respecto de <span data-tex="y"></span>, escribimos las dos fronteras laterales como:</p>
            <div class="math" data-tex="\begin{aligned}y=\ln x&\ \Rightarrow\ x=e^y\\[5pt]y=1-x&\ \Rightarrow\ x=1-y.\end{aligned}"></div>
            <p>Entre <span data-tex="y=0"></span> e <span data-tex="y=1"></span>, la frontera derecha es <span data-tex="x=e^y"></span> y la izquierda es <span data-tex="x=1-y"></span>.</p></div>
        </div>`
    },
    {
      id:'log-integral',groupId:'logaritmo',groupTitle:'Logaritmo y rectas',navTitle:'Ejemplo: cálculo',title:'Ejemplo',type:'example',
      body:String.raw`
        <p><strong>Enunciado.</strong> Halla el área limitada por <span data-tex="y=\ln x"></span>, <span data-tex="y=1"></span> e <span data-tex="y=1-x"></span>.</p>
        <p>Al integrar respecto de <span data-tex="y"></span>, las fronteras son <span data-tex="x=e^y"></span> (derecha) y <span data-tex="x=1-y"></span> (izquierda), con <span data-tex="0\le y\le1"></span>.</p>
        <div class="step-list">
          <div class="step"><strong>Paso 3. Plantear el área en función de <span data-tex="y"></span>.</strong><p>Se integra la diferencia entre la frontera derecha y la izquierda:</p>
            <div class="math" data-tex="A=\int_0^1\bigl[e^y-(1-y)\bigr] \,dy"></div></div>
          <div class="step"><strong>Paso 4. Integrar y evaluar en los extremos.</strong>
            <div class="math" data-tex="\begin{aligned}A&=\left[e^y-y+\frac{y^2}{2}\right]_0^1\\[5pt]&=\left(e-1+\frac12\right)-1\\[5pt]&=e-\frac32.\end{aligned}"></div></div>
        </div>
        <div class="result-box"><strong>Resultado.</strong><div class="math" data-tex="\boxed{A=e-\frac32\ \text{u}^2}"></div><p>La integral respecto de <span data-tex="y"></span> permite describir toda la región con una sola integral, tal como en el desarrollo de este ejemplo.</p></div>`
    },
    {
      id:'ejercicios-log',groupId:'logaritmo',groupTitle:'Logaritmo y rectas',navTitle:'Ejercicios',title:'Ejercicios',type:'check',questions:[
        {
          id:'g7e-horizontal',prompt:String.raw`<p>Una región está limitada por <span data-tex="y=\ln x"></span>, <span data-tex="y=1"></span> e <span data-tex="y=1-x"></span>. Al integrar respecto de <span data-tex="y"></span>, ¿qué magnitud se resta en cada altura?</p>`,
          choices:[
            {id:'h-sup-inf',html:'La altura superior menos la inferior, sin considerar las fronteras laterales.'},
            {id:'h-izq-der',html:'La frontera izquierda menos la derecha.'},
            {id:'h-suma',html:'La suma de las dos coordenadas horizontales.'},
            {id:'h-der-izq',html:'La coordenada de la frontera derecha menos la de la izquierda.'}
          ],correctId:'h-der-izq',hint:'Una franja horizontal tiene una longitud que se mide de izquierda a derecha.',
          explanation:String.raw`En cada altura <span data-tex="y"></span>, la anchura de la región es <span data-tex="x_{\mathrm{der}}-x_{\mathrm{izq}}"></span>, por eso se integra <span data-tex="e^y-(1-y)"></span>.`
        },
        {
          id:'g7e-despejar',prompt:String.raw`<p>La curva <span data-tex="y=\ln x"></span> forma la frontera derecha de una región que se integra respecto de <span data-tex="y"></span>. ¿Cuál ecuación permite expresar correctamente esa frontera?</p>`,
          choices:[
            {id:'des-x-log',html:String.raw`<span data-tex="x=\ln y"></span>`},
            {id:'des-x-exp',html:String.raw`<span data-tex="x=e^y"></span>`},
            {id:'des-x-inverse',html:String.raw`<span data-tex="x=\frac1y"></span>`},
            {id:'des-x-one',html:String.raw`<span data-tex="x=1-y"></span>`}
          ],correctId:'des-x-exp',hint:'La función exponencial es la inversa del logaritmo natural.',
          explanation:String.raw`Despejando <span data-tex="y=\ln x"></span> se obtiene <span data-tex="x=e^y"></span>, la frontera derecha utilizada para integrar con respecto a <span data-tex="y"></span>.`
        }
      ]
    },
    {
      id:'lemniscata-region',groupId:'lemniscata',groupTitle:'Área de la lemniscata',navTitle:'Ejemplo: simetría',title:'Ejemplo',type:'example',
      body:String.raw`
        <p><strong>Enunciado.</strong> Determina el área encerrada por la curva llamada <strong>lemniscata</strong>:</p>
        <div class="math" data-tex="y^2=x^2-x^4"></div>
        <figure class="area-figure"><img src="assets/area_lemniscata.png" alt="Lemniscata con dos lóbulos simétricos respecto de ambos ejes y regiones interiores sombreadas."><figcaption>La curva tiene simetría con respecto a ambos ejes.</figcaption></figure>
        <div class="step-list">
          <div class="step"><strong>Paso 1. Determinar las intersecciones con el eje <span data-tex="X"></span>.</strong><p>Hacemos <span data-tex="y=0"></span>:</p>
            <div class="math" data-tex="\begin{aligned}x^2-x^4&=0\\[4pt]x^2(1-x^2)&=0\\[4pt]x&=-1,\ 0,\ 1.\end{aligned}"></div></div>
          <div class="step"><strong>Paso 2. Aprovechar la simetría.</strong><p>La gráfica es simétrica respecto de los dos ejes. Por ello, es suficiente calcular el área de la parte situada en el primer cuadrante y multiplicarla por cuatro.</p>
            <div class="math" data-tex="\begin{aligned}y&=\sqrt{x^2-x^4}\\[4pt]&=x\sqrt{1-x^2},\qquad 0\le x\le1.\end{aligned}"></div></div>
        </div>`
    },
    {
      id:'lemniscata-integral',groupId:'lemniscata',groupTitle:'Área de la lemniscata',navTitle:'Ejemplo: cálculo',title:'Ejemplo',type:'example',
      body:String.raw`
        <p><strong>Enunciado.</strong> Determina el área de la curva <span data-tex="y^2=x^2-x^4"></span>.</p>
        <p>Por simetría, el área total es cuatro veces la región del primer cuadrante, donde <span data-tex="y=x\sqrt{1-x^2}"></span> y <span data-tex="0\le x\le1"></span>.</p>
        <div class="step-list">
          <div class="step"><strong>Paso 3. Escribir el área.</strong>
            <div class="math" data-tex="A=4\int_0^1x\sqrt{1-x^2}\,dx"></div></div>
          <div class="step"><strong>Paso 4. Efectuar el cambio de variable.</strong><p>Tal como se desarrolla en este ejemplo, hacemos:</p>
            <div class="math" data-tex="u=1-x^2,\qquad du=-2x\,dx"></div>
            <p>Con <span data-tex="x=0"></span> resulta <span data-tex="u=1"></span>, y con <span data-tex="x=1"></span> resulta <span data-tex="u=0"></span>.</p>
            <div class="math" data-tex="\begin{aligned}A&=-2\int_1^0\sqrt{u}\,du\\[5pt]&=2\int_0^1u^{1/2}\,du.\end{aligned}"></div></div>
          <div class="step"><strong>Paso 5. Integrar y simplificar.</strong>
            <div class="math" data-tex="\begin{aligned}A&=2\left[\frac{2u^{3/2}}{3}\right]_0^1\\[5pt]&=\frac43.\end{aligned}"></div></div>
        </div>
        <div class="result-box"><strong>Resultado.</strong><div class="math" data-tex="\boxed{A=\frac43\ \text{u}^2}"></div></div>`
    },
    {
      id:'ejercicios-lemniscata',groupId:'lemniscata',groupTitle:'Área de la lemniscata',navTitle:'Ejercicios',title:'Ejercicios',type:'check',questions:[
        {
          id:'g7e-simetria',prompt:String.raw`<p>La lemniscata <span data-tex="y^2=x^2-x^4"></span> es simétrica respecto de ambos ejes. ¿Por qué es válido multiplicar por <span data-tex="4"></span> el área de su región del primer cuadrante?</p>`,
          choices:[
            {id:'sim-cuatro',html:'Porque las cuatro regiones determinadas por los ejes tienen la misma área.'},
            {id:'sim-exponente',html:'Porque el polinomio de la ecuación contiene un término de grado cuatro.'},
            {id:'sim-derivada',html:'Porque se debe derivar cuatro veces para encontrar el área.'},
            {id:'sim-limites',html:'Porque cada límite de integración siempre se multiplica por cuatro.'}
          ],correctId:'sim-cuatro',hint:'Reflexiona sobre cómo se refleja el dibujo en los ejes horizontal y vertical.',
          explanation:'La simetría respecto de ambos ejes produce cuatro regiones de igual área. Por eso basta integrar la parte del primer cuadrante y multiplicarla por cuatro.'
        },
        {
          id:'g7e-raiz',prompt:String.raw`<p>Para la lemniscata <span data-tex="y^2=x^2-x^4"></span>, en el primer cuadrante se considera <span data-tex="0\le x\le1"></span>. ¿Cuál expresión representa la rama superior?</p>`,
          choices:[
            {id:'raiz-neg',html:String.raw`<span data-tex="y=-x\sqrt{1-x^2}"></span>`},
            {id:'raiz-unidad',html:String.raw`<span data-tex="y=1-x^2"></span>`},
            {id:'raiz-correct',html:String.raw`<span data-tex="y=x\sqrt{1-x^2}"></span>`},
            {id:'raiz-sin',html:String.raw`<span data-tex="y=x(1-x^2)"></span>`}
          ],correctId:'raiz-correct',hint:'En el primer cuadrante se tiene tanto x no negativo como y no negativo.',
          explanation:String.raw`De <span data-tex="y^2=x^2(1-x^2)"></span> se obtiene <span data-tex="y=\sqrt{x^2}\sqrt{1-x^2}=|x|\sqrt{1-x^2}"></span>. Como <span data-tex="x\in[0,1]"></span>, entonces <span data-tex="|x|=x"></span>.`
        }
      ]
    },
    {
      id:'interpretacion',groupId:'cierre',groupTitle:'Síntesis y cierre',navTitle:'Interpretación',title:'Interpretación del área',type:'theory',
      body:String.raw`
        <p>Los ejemplos permiten reconocer tres decisiones fundamentales para medir una región comprendida entre curvas:</p>
        <div class="step-list">
          <div class="step"><strong>Curvas expresadas en función de <span data-tex="x"></span>.</strong><p>En la región entre parábolas se restó <strong>función superior menos función inferior</strong> y se integró respecto de <span data-tex="x"></span>.</p>
            <div class="math" data-tex="A=\int_0^2\left[(-x^2+4x)-x^2\right] \,dx"></div></div>
          <div class="step"><strong>Curvas expresadas en función de <span data-tex="y"></span>.</strong><p>En la región limitada por el logaritmo y las rectas se restó <strong>frontera derecha menos izquierda</strong> y se integró respecto de <span data-tex="y"></span>.</p>
            <div class="math" data-tex="A=\int_0^1\bigl[e^y-(1-y)\bigr] \,dy"></div></div>
          <div class="step"><strong>Regiones simétricas.</strong><p>En la lemniscata se aprovechó la simetría respecto de ambos ejes para calcular una cuarta parte y multiplicar por cuatro.</p>
            <div class="math" data-tex="A=4\int_0^1x\sqrt{1-x^2}\,dx"></div></div>
        </div>
        <div class="observation"><strong>Importante.</strong> El área geométrica debe ser no negativa. El orden de la resta y la elección de los límites se determinan a partir de la región que se desea medir.</div>`
    },
    {
      id:'ejercicios-sintesis',groupId:'cierre',groupTitle:'Síntesis y cierre',navTitle:'Ejercicios',title:'Ejercicios',type:'check',questions:[
        {
          id:'g7e-area-signo',prompt:String.raw`<p>En <span data-tex="[a,b]"></span> se cumple <span data-tex="f(x)\ge g(x)"></span>. Un estudiante calcula <span data-tex="\int_a^b[g(x)-f(x)]\,dx"></span> y obtiene un número negativo. ¿Qué debe revisar para calcular el área geométrica entre las dos curvas?</p>`,
          choices:[
            {id:'signo-limites',html:'Que los límites sean siempre cero y uno.'},
            {id:'signo-orden',html:'Que se reste la función inferior de la superior.'},
            {id:'signo-derivada',html:'Que las funciones se deriven antes de integrarlas.'},
            {id:'signo-doble',html:'Que se multiplique siempre por dos la integral.'}
          ],correctId:'signo-orden',hint:'La diferencia entre ambas alturas debe ser no negativa si se calcula una superficie.',
          explanation:String.raw`Si <span data-tex="f(x)\ge g(x)"></span>, la altura es <span data-tex="f(x)-g(x)"></span>. El área se obtiene integrando esa diferencia, no el orden inverso.`
        },
        {
          id:'g7e-unidades',prompt:String.raw`<p>En una región entre dos curvas se calcula <span data-tex="A=e-\frac32"></span>. Si los ejes usan unidades de longitud <span data-tex="\text{u}"></span>, ¿cómo debe expresarse el resultado?</p>`,
          choices:[
            {id:'un-metros',html:String.raw`<span data-tex="\left(e-\frac32\right)\,\text{u}"></span>`},
            {id:'un-cubicas',html:String.raw`<span data-tex="\left(e-\frac32\right)\,\text{u}^3"></span>`},
            {id:'un-negativo',html:String.raw`<span data-tex="-\left(e-\frac32\right)\,\text{u}^2"></span>`},
            {id:'un-cuadradas',html:String.raw`<span data-tex="\left(e-\frac32\right)\,\text{u}^2"></span>`}
          ],correctId:'un-cuadradas',hint:'El área tiene dos dimensiones de longitud.',
          explanation:String.raw`Una medida de superficie se expresa en unidades cuadradas, de modo que el área es <span data-tex="\left(e-\frac32\right)\,\text{u}^2"></span>.`
        }
      ]
    },
    {
      id:'final',groupId:'cierre',groupTitle:'Síntesis y cierre',navTitle:'Finalizar',title:'Síntesis y cierre',type:'closing',
      body:String.raw`
        <p>Has revisado cómo el área entre dos curvas se determina mediante una integral definida, identificando la región y sus límites.</p>
        <div class="definition"><strong>Para recordar:</strong><p>Si <span data-tex="f(x)\ge g(x)"></span> en <span data-tex="[a,b]"></span>, entonces:</p>
          <div class="math" data-tex="\boxed{A=\int_a^b[f(x)-g(x)]\,dx}"></div>
          <p>Cuando la región se describe mediante franjas horizontales, se integra la <strong>frontera derecha menos la izquierda</strong> respecto de <span data-tex="y"></span>.</p>
        </div>
        <p>Los ejemplos desarrollados muestran cómo hallar puntos de intersección, elegir los límites apropiados, integrar y aprovechar la simetría de una curva.</p>
        <p>Para registrar la finalización de este recurso, pulsa <strong>Finalizar</strong>.</p>`
    }
  ]
};
