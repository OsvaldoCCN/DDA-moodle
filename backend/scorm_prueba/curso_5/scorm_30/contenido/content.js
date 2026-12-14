/* Guía 5 · Apartado 2 Métodos de integración · Proyecto OEV.
   Los cinco ejemplos corresponden a los ejemplos resueltos de la guía.
   Los ejercicios propuestos de la guía se reservan para evaluaciones formativas externas. */
window.OEV_CONTENT = {
  courseId: 'oev-bain075-guia5-ap2-metodos-integracion-20261026',
  contentVersion: '1',
  title: 'Métodos de integración',
  screens: [
    {
      id:'inicio',groupId:'introduccion',groupTitle:'Introducción',title:'Métodos de integración',type:'intro',
      lead:'Aprende a utilizar la sustitución y la integración por partes para encontrar primitivas.',
      body:String.raw`
        <p>Cuando la primitiva de una función no es evidente, podemos transformar la integral en otra más sencilla mediante un <strong>método de integración</strong>.</p>
        <div class="callout"><strong>Al finalizar podrás:</strong><ul>
          <li>Comprender el cambio de variable o sustitución simple.</li>
          <li>Reconocer cómo se transforma una integral y cómo se recupera la variable original.</li>
          <li>Comprender la fórmula de integración por partes e identificar sus componentes.</li>
          <li>Reconocer cuándo conviene aplicar por partes más de una vez.</li>
        </ul></div>`
    },
    {
      id:'sustitucion',groupId:'sustitucion',groupTitle:'Integración por sustitución',navTitle:'Cambio de variable',title:'Integración por sustitución',type:'theory',
      body:String.raw`
        <p>La <strong>integración por sustitución</strong>, o <strong>cambio de variable</strong>, permite reescribir una integral usando una variable auxiliar <span data-tex="u"></span>. Se relaciona con la regla de la cadena en derivadas.</p>
        <div class="definition"><strong>Regla de cambio de variable.</strong> Si <span data-tex="u=g(x)"></span> es una función diferenciable con inversa derivable, se tiene:
          <div class="math" data-tex="\begin{gathered}\int f(g(x))g'(x)\,dx\\=\int f(u)\,du\end{gathered}"></div>
        </div>
        <p>El objetivo es escoger <span data-tex="u"></span> de modo que la integral en esa nueva variable sea más fácil de resolver.</p>
        <div class="step-list">
          <div class="step"><strong>Paso 1.</strong> Elegir el cambio <span data-tex="u=g(x)"></span>.</div>
          <div class="step"><strong>Paso 2.</strong> Calcular <span data-tex="du=g'(x)\,dx"></span> y transformar toda la integral.</div>
          <div class="step"><strong>Paso 3.</strong> Integrar respecto de <span data-tex="u"></span> y <strong>volver a la variable original</strong>.</div>
        </div>
        <div class="observation"><strong>Importante.</strong> No basta con reemplazar una parte del integrando: también debe transformarse el diferencial <span data-tex="dx"></span> para que la integral quede expresada completamente en <span data-tex="u"></span>.</div>`
    },
    {
      id:'ejemplo-raiz-lineal',groupId:'sustitucion',groupTitle:'Integración por sustitución',navTitle:'Ejemplo · Raíz',title:'Ejemplo',type:'example',
      body:String.raw`
        <p><strong>Enunciado.</strong> Encuentra la integral:</p>
        <div class="math" data-tex="\int\sqrt{3+2x}\,dx."></div>
        <p><strong>Estrategia.</strong> Elegimos como nueva variable la expresión que aparece dentro de la raíz.</p>
        <div class="step-list">
          <div class="step"><strong>Paso 1. Realizar el cambio de variable.</strong>
            <div class="math" data-tex="u=3+2x"></div>
            <p>Al derivar, despejamos el diferencial original:</p>
            <div class="math" data-tex="du=2\,dx\quad\Longrightarrow\quad dx=\frac12\,du."></div>
          </div>
          <div class="step"><strong>Paso 2. Reescribir la integral.</strong><p>La raíz se convierte en <span data-tex="\sqrt{u}=u^{1/2}"></span>.</p>
            <div class="math" data-tex="\begin{aligned}\int\sqrt{3+2x}\,dx&=\int\sqrt{u}\,\frac12\,du\\[5pt]&=\frac12\int u^{1/2}\,du.\end{aligned}"></div>
          </div>
          <div class="step"><strong>Paso 3. Integrar con la regla de potencias.</strong>
            <div class="math" data-tex="\begin{aligned}\frac12\int u^{1/2}\,du&=\frac12\,\frac{u^{3/2}}{3/2}+C\\[5pt]&=\frac13u^{3/2}+C.\end{aligned}"></div>
          </div>
          <div class="step"><strong>Paso 4. Recuperar la variable <span data-tex="x"></span>.</strong><p>Sustituimos <span data-tex="u=3+2x"></span> en la primitiva obtenida.</p>
            <div class="math" data-tex="\frac13u^{3/2}+C=\frac13(3+2x)^{3/2}+C."></div>
          </div>
        </div>
        <div class="result-box"><strong>Resultado.</strong><div class="math" data-tex="\boxed{\int\sqrt{3+2x}\,dx=\frac13(3+2x)^{3/2}+C}"></div></div>`
    },
    {
      id:'ejemplo-sustitucion-raiz',groupId:'sustitucion',groupTitle:'Integración por sustitución',navTitle:'Ejemplo · Cociente',title:'Ejemplo',type:'example',
      body:String.raw`
        <p><strong>Enunciado.</strong> Calcula la integral:</p>
        <div class="math" data-tex="\int\frac{x}{\sqrt{3x+4}}\,dx."></div>
        <p><strong>Estrategia.</strong> Escogemos <span data-tex="u^2=3x+4"></span> para transformar tanto el numerador como el denominador.</p>
        <div class="step-list">
          <div class="step"><strong>Paso 1. Expresar <span data-tex="x"></span> en función de <span data-tex="u"></span>.</strong>
            <div class="math" data-tex="u^2=3x+4\quad\Longrightarrow\quad x=\frac{u^2-4}{3}."></div>
            <p>Tomamos <span data-tex="u=\sqrt{3x+4}>0"></span> en el interior del dominio.</p>
          </div>
          <div class="step"><strong>Paso 2. Transformar el diferencial.</strong><p>Derivamos la relación anterior:</p>
            <div class="math" data-tex="2u\,du=3\,dx\quad\Longrightarrow\quad dx=\frac23u\,du."></div>
          </div>
          <div class="step"><strong>Paso 3. Escribir toda la integral en <span data-tex="u"></span>.</strong>
            <p>Al sustituir <span data-tex="x"></span>, la raíz y el diferencial, obtenemos:</p>
            <div class="math" data-tex="\int\frac{u^2-4}{3u}\cdot\frac{2u}{3}\,du"></div>
            <div class="math" data-tex="=\frac29\int(u^2-4)\,du."></div>
          </div>
          <div class="step"><strong>Paso 4. Integrar.</strong>
            <div class="math" data-tex="\begin{gathered}\frac29\int(u^2-4)\,du\\[5pt]=\frac29\left(\frac{u^3}{3}-4u\right)+C\\[5pt]=\frac{2}{27}u^3-\frac89u+C.\end{gathered}"></div>
          </div>
          <div class="step"><strong>Paso 5. Volver a la variable original.</strong><p>Reemplazamos <span data-tex="u=\sqrt{3x+4}"></span> en el resultado.</p>
            <div class="math" data-tex="\begin{gathered}\frac{2}{27}(3x+4)^{3/2}\\-\frac89\sqrt{3x+4}+C.\end{gathered}"></div>
          </div>
        </div>
        <div class="result-box"><strong>Resultado.</strong>
          <div class="math" data-tex="\begin{gathered}\int\frac{x}{\sqrt{3x+4}}\,dx\\=\frac{2}{27}(3x+4)^{3/2}-\frac89\sqrt{3x+4}+C\end{gathered}"></div>
        </div>`
    },
    {
      id:'ejemplo-trig-sustitucion',groupId:'sustitucion',groupTitle:'Integración por sustitución',navTitle:'Ejemplo · Trigonométrica',title:'Ejemplo',type:'example',
      body:String.raw`
        <p><strong>Enunciado.</strong> Obtén una primitiva de la función <span data-tex="f(\theta)=\operatorname{sen}^2(\theta)\cos(\theta)"></span>.</p>
        <p><strong>Estrategia.</strong> Identificamos una función cuyo diferencial ya está multiplicando al integrando.</p>
        <div class="step-list">
          <div class="step"><strong>Paso 1. Escoger la sustitución.</strong>
            <div class="math" data-tex="u=\operatorname{sen}(\theta)"></div>
            <div class="math" data-tex="du=\cos(\theta)\,d\theta."></div>
          </div>
          <div class="step"><strong>Paso 2. Reescribir la integral.</strong><p>El factor <span data-tex="\cos(\theta)\,d\theta"></span> es justamente <span data-tex="du"></span>.</p>
            <div class="math" data-tex="\begin{gathered}\int\operatorname{sen}^2(\theta)\cos(\theta)\,d\theta\\=\int u^2\,du.\end{gathered}"></div>
          </div>
          <div class="step"><strong>Paso 3. Integrar y restituir la variable.</strong>
            <div class="math" data-tex="\begin{aligned}\int u^2\,du&=\frac{u^3}{3}+C\\[5pt]&=\frac{\operatorname{sen}^3(\theta)}{3}+C.\end{aligned}"></div>
          </div>
        </div>
        <div class="result-box"><strong>Resultado.</strong><div class="math" data-tex="\begin{gathered}\int\operatorname{sen}^2(\theta)\cos(\theta)\,d\theta\\=\boxed{\frac{\operatorname{sen}^3(\theta)}{3}+C}\end{gathered}"></div></div>`
    },
    {
      id:'ejercicios-sustitucion',groupId:'sustitucion',groupTitle:'Integración por sustitución',navTitle:'Ejercicios',title:'Ejercicios',type:'check',questions:[
        {
          id:'sust-diferencial',prompt:String.raw`Al aplicar el cambio de variable <span data-tex="u=3+2x"></span>, ¿cuál es el diferencial correcto?`,
          choices:[{id:'sust-dxmedio',html:String.raw`<span data-tex="du=\frac12\,dx"></span>`},
            {id:'sust-du2dx',html:String.raw`<span data-tex="du=2\,dx"></span>`},
            {id:'sust-du3',html:String.raw`<span data-tex="du=3\,dx"></span>`},
            {id:'sust-dufunc',html:String.raw`<span data-tex="du=(3+2x)\,dx"></span>`}],
          correctId:'sust-du2dx',hint:'Deriva u respecto de x; una constante aditiva tiene derivada cero.',
          explanation:String.raw`Como <span data-tex="u=3+2x"></span>, su derivada es <span data-tex="du/dx=2"></span>. Por tanto, <span data-tex="du=2\,dx"></span> y, al despejar, <span data-tex="dx=\frac12\,du"></span>.`
        },
        {
          id:'sust-factor-trig',prompt:String.raw`Al sustituir <span data-tex="u=\operatorname{sen}(\theta)"></span> en <span data-tex="\int\operatorname{sen}^2(\theta)\cos(\theta)\,d\theta"></span>, ¿qué expresión se convierte en <span data-tex="du"></span>?`,
          choices:[{id:'sust-sen',html:String.raw`<span data-tex="\operatorname{sen}(\theta)\,d\theta"></span>`},
            {id:'sust-costheta',html:String.raw`<span data-tex="\cos(\theta)"></span>, sin el diferencial.`},
            {id:'sust-sen2',html:String.raw`<span data-tex="\operatorname{sen}^2(\theta)\,d\theta"></span>`},
            {id:'sust-cosd',html:String.raw`<span data-tex="\cos(\theta)\,d\theta"></span>`}],
          correctId:'sust-cosd',hint:'El diferencial du incluye la derivada de sen θ y dθ.',
          explanation:String.raw`Al derivar <span data-tex="u=\operatorname{sen}(\theta)"></span> se obtiene <span data-tex="du=\cos(\theta)\,d\theta"></span>. De ese modo, la integral original se convierte en <span data-tex="\int u^2\,du"></span>.`
        }
      ]
    },
    {
      id:'partes',groupId:'partes',groupTitle:'Integración por partes',navTitle:'Fórmula',title:'Integración por partes',type:'theory',
      body:String.raw`
        <p>La <strong>integración por partes</strong> se utiliza para integrar ciertos productos de funciones y se obtiene a partir de la regla del producto para derivadas.</p>
        <div class="definition"><strong>Regla de integración por partes.</strong> Para funciones derivables <span data-tex="f"></span> y <span data-tex="g"></span>, se cumple:
          <div class="math" data-tex="\begin{gathered}\int f(x)g'(x)\,dx\\=f(x)g(x)-\int g(x)f'(x)\,dx\end{gathered}"></div>
          <p>Si <span data-tex="u=f(x)"></span> y <span data-tex="dv=g'(x)\,dx"></span>, entonces <span data-tex="du=f'(x)\,dx"></span> y <span data-tex="v=g(x)"></span>, por lo que:</p>
          <div class="math" data-tex="\boxed{\int u\,dv=u\,v-\int v\,du}"></div>
        </div>
        <p>El objetivo es elegir <span data-tex="u"></span> y <span data-tex="dv"></span> de modo que la integral restante sea más sencilla o se pueda relacionar con la integral inicial.</p>
        <div class="observation"><strong>Importante.</strong> En la fórmula se <strong>resta</strong> la nueva integral <span data-tex="\int v\,du"></span>; no se multiplica simplemente la primitiva de cada factor.</div>`
    },
    {
      id:'ejemplo-partes-logaritmo',groupId:'partes',groupTitle:'Integración por partes',navTitle:'Ejemplo · Logaritmo',title:'Ejemplo',type:'example',
      body:String.raw`
        <p><strong>Enunciado.</strong> Determina la integral:</p>
        <div class="math" data-tex="\int x\ln(x)\,dx,\qquad x>0."></div>
        <p><strong>Estrategia.</strong> Tomamos el logaritmo como <span data-tex="u"></span> y el factor <span data-tex="x\,dx"></span> como <span data-tex="dv"></span>.</p>
        <div class="step-list">
          <div class="step"><strong>Paso 1. Elegir <span data-tex="u"></span> y <span data-tex="dv"></span>.</strong>
            <div class="math" data-tex="u=\ln(x),\qquad dv=x\,dx"></div>
            <p>Calculamos el diferencial y la primitiva respectivos:</p>
            <div class="math" data-tex="du=\frac1x\,dx,\qquad v=\frac{x^2}{2}."></div>
          </div>
          <div class="step"><strong>Paso 2. Aplicar integración por partes.</strong>
            <div class="math" data-tex="\begin{gathered}\int x\ln(x)\,dx\\=\ln(x)\,\frac{x^2}{2}-\int\frac{x^2}{2}\,\frac1x\,dx.\end{gathered}"></div>
          </div>
          <div class="step"><strong>Paso 3. Simplificar la nueva integral.</strong><p>Se cancela un factor <span data-tex="x"></span> en el integrando.</p>
            <div class="math" data-tex="=\frac12x^2\ln(x)-\frac12\int x\,dx."></div>
          </div>
          <div class="step"><strong>Paso 4. Integrar y reunir el resultado.</strong>
            <div class="math" data-tex="\begin{aligned}&=\frac12x^2\ln(x)-\frac12\cdot\frac{x^2}{2}+C\\[5pt]&=\frac12x^2\ln(x)-\frac{x^2}{4}+C.\end{aligned}"></div>
          </div>
        </div>
        <div class="result-box"><strong>Resultado.</strong><div class="math" data-tex="\begin{gathered}\int x\ln(x)\,dx\\=\boxed{\frac12x^2\ln(x)-\frac{x^2}{4}+C}\end{gathered}"></div></div>`
    },
    {
      id:'ejercicios-partes',groupId:'partes',groupTitle:'Integración por partes',navTitle:'Ejercicios',title:'Ejercicios',type:'check',questions:[
        {
          id:'partes-formula',prompt:String.raw`Si <span data-tex="u"></span> y <span data-tex="v"></span> son funciones derivables, ¿cuál es la fórmula correcta para <span data-tex="\int u\,dv"></span>?`,
          choices:[{id:'partes-plus',html:String.raw`<span data-tex="uv+\int v\,du"></span>`},
            {id:'partes-times',html:String.raw`<span data-tex="\left(\int u\right)\left(\int dv\right)"></span>`},
            {id:'partes-minus',html:String.raw`<span data-tex="uv-\int v\,du"></span>`},
            {id:'partes-dif',html:String.raw`<span data-tex="uv-\int u\,dv"></span>`}],
          correctId:'partes-minus',hint:'La fórmula proviene de despejar una integral en la derivada de un producto.',
          explanation:String.raw`La integración por partes establece <span data-tex="\int u\,dv=uv-\int v\,du"></span>. El signo menos y el intercambio entre <span data-tex="u"></span> y <span data-tex="v"></span> son esenciales.`
        },
        {
          id:'partes-eleccion-log',prompt:String.raw`En <span data-tex="\int x\ln(x)\,dx"></span>, ¿por qué resulta útil elegir <span data-tex="u=\ln(x)"></span> y <span data-tex="dv=x\,dx"></span>?`,
          choices:[{id:'partes-simple',html:String.raw`Porque <span data-tex="du=\frac1x\,dx"></span> y el producto <span data-tex="v\,du"></span> se simplifica.`},
            {id:'partes-zero',html:'Porque la derivada del logaritmo es cero.'},
            {id:'partes-v0',html:String.raw`Porque la primitiva de <span data-tex="x"></span> es cero.`},
            {id:'partes-products',html:'Porque la integral de un producto es siempre el producto de dos integrales.'}],
          correctId:'partes-simple',hint:'Piensa en las expresiones du y v que se obtienen con esa elección.',
          explanation:String.raw`Con <span data-tex="u=\ln(x)"></span> y <span data-tex="dv=x\,dx"></span>, se obtiene <span data-tex="du=\frac1x\,dx"></span> y <span data-tex="v=\frac{x^2}{2}"></span>. Así <span data-tex="v\,du=\frac{x}{2}\,dx"></span>, más sencillo de integrar.`
        }
      ]
    },
    {
      id:'ejemplo-partes-repetidas-1',groupId:'partes-repetidas',groupTitle:'Integración por partes sucesivas',navTitle:'Ejemplo · Primera aplicación',title:'Ejemplo',type:'example',
      body:String.raw`
        <p><strong>Enunciado.</strong> Calcula la integral:</p>
        <div class="math" data-tex="\int e^x\operatorname{sen}(x)\,dx."></div>
        <p><strong>Estrategia.</strong> Aplicamos integración por partes dos veces, para obtener una ecuación que permita despejar la integral original.</p>
        <div class="step-list">
          <div class="step"><strong>Paso 1. Elegir los componentes de la primera aplicación.</strong>
            <div class="math" data-tex="\begin{aligned}u&=\operatorname{sen}(x),&du&=\cos(x)\,dx\\dv&=e^x\,dx,&v&=e^x.\end{aligned}"></div>
          </div>
          <div class="step"><strong>Paso 2. Aplicar la fórmula.</strong>
            <div class="math" data-tex="\begin{gathered}\int e^x\operatorname{sen}(x)\,dx\\=e^x\operatorname{sen}(x)-\int e^x\cos(x)\,dx.\end{gathered}"></div>
            <p>La nueva integral, <span data-tex="\int e^x\cos(x)\,dx"></span>, también es un producto y se resuelve mediante integración por partes.</p>
          </div>
        </div>`
    },
    {
      id:'ejemplo-partes-repetidas-2',groupId:'partes-repetidas',groupTitle:'Integración por partes sucesivas',navTitle:'Ejemplo · Continuación',title:'Ejemplo',type:'example',
      body:String.raw`
        <p><strong>Enunciado.</strong> Continuamos el cálculo de <span data-tex="\int e^x\operatorname{sen}(x)\,dx"></span>.</p>
        <div class="step-list">
          <div class="step"><strong>Paso 3. Aplicar integración por partes a la integral restante.</strong>
            <p>Ahora escogemos <span data-tex="u=\cos(x)"></span> y <span data-tex="dv=e^x\,dx"></span>.</p>
            <div class="math" data-tex="\begin{aligned}u&=\cos(x),&du&=-\operatorname{sen}(x)\,dx\\dv&=e^x\,dx,&v&=e^x.\end{aligned}"></div>
            <div class="math" data-tex="\begin{gathered}\int e^x\cos(x)\,dx\\=e^x\cos(x)+\int e^x\operatorname{sen}(x)\,dx.\end{gathered}"></div>
          </div>
          <div class="step"><strong>Paso 4. Sustituir en la igualdad inicial.</strong>
            <div class="math" data-tex="\begin{gathered}\int e^x\operatorname{sen}(x)\,dx\\=e^x\operatorname{sen}(x)-e^x\cos(x)\\-\int e^x\operatorname{sen}(x)\,dx.\end{gathered}"></div>
          </div>
          <div class="step"><strong>Paso 5. Reunir las integrales iguales.</strong><p>La misma integral aparece en ambos lados: la pasamos al lado izquierdo y dividimos por <span data-tex="2"></span>.</p>
            <div class="math" data-tex="\begin{gathered}2\int e^x\operatorname{sen}(x)\,dx\\=e^x\operatorname{sen}(x)-e^x\cos(x).\end{gathered}"></div>
          </div>
        </div>
        <div class="result-box"><strong>Resultado.</strong>
          <div class="math" data-tex="\begin{gathered}\int e^x\operatorname{sen}(x)\,dx\\=\boxed{\frac12\left(e^x\operatorname{sen}(x)-e^x\cos(x)\right)+C}\end{gathered}"></div>
        </div>`
    },
    {
      id:'ejercicios-partes-sucesivas',groupId:'partes-repetidas',groupTitle:'Integración por partes sucesivas',navTitle:'Ejercicios',title:'Ejercicios',type:'check',questions:[
        {
          id:'partes-regresa',prompt:String.raw`Al aplicar dos veces integración por partes a <span data-tex="\int e^x\operatorname{sen}(x)\,dx"></span>, la integral original vuelve a aparecer en la igualdad. ¿Qué se hace a continuación?`,
          choices:[{id:'partes-descarta',html:'Se descarta esa integral porque ya apareció.'},
            {id:'partes-sumac',html:'Se reemplaza la integral por la constante C.'},
            {id:'partes-cambia',html:'Se cambia el signo de todas las funciones sin reorganizar.'},
            {id:'partes-agrupa',html:'Se reúnen las integrales iguales en un mismo lado y se despeja.'}],
          correctId:'partes-agrupa',hint:'Trata la integral repetida como una misma expresión algebraica.',
          explanation:String.raw`Si la igualdad contiene <span data-tex="I=A-I"></span>, se suman ambos términos <span data-tex="I"></span> y resulta <span data-tex="2I=A"></span>. Después se divide por <span data-tex="2"></span>, incorporando <span data-tex="+C"></span> a la primitiva.`
        },
        {
          id:'partes-derivada-cos',prompt:String.raw`En la integración por partes de <span data-tex="\int e^x\cos(x)\,dx"></span>, si elegimos <span data-tex="u=\cos(x)"></span>, ¿cuál es <span data-tex="du"></span>?`,
          choices:[{id:'partes-du-sen+',html:String.raw`<span data-tex="du=\operatorname{sen}(x)\,dx"></span>`},
            {id:'partes-du-sen-',html:String.raw`<span data-tex="du=-\operatorname{sen}(x)\,dx"></span>`},
            {id:'partes-du-cos',html:String.raw`<span data-tex="du=\cos(x)\,dx"></span>`},
            {id:'partes-du-ex',html:String.raw`<span data-tex="du=e^x\,dx"></span>`}],
          correctId:'partes-du-sen-',hint:'La derivada del coseno tiene signo negativo.',
          explanation:String.raw`Como <span data-tex="u=\cos(x)"></span>, al derivar se obtiene <span data-tex="du=-\operatorname{sen}(x)\,dx"></span>. Ese signo explica el signo más que aparece después en <span data-tex="\int e^x\cos(x)\,dx=e^x\cos(x)+\int e^x\operatorname{sen}(x)\,dx"></span>.`
        }
      ]
    },
    {
      id:'comparacion',groupId:'sintesis',groupTitle:'Selección del método',navTitle:'Cómo reconocer el método',title:'Cómo reconocer el método',type:'theory',
      body:String.raw`
        <p>Ambos procedimientos buscan transformar una integral en otra más sencilla, pero lo hacen de formas distintas.</p>
        <div class="definition"><strong>Integración por sustitución.</strong>
          <p>Busca una expresión <span data-tex="u=g(x)"></span> y su diferencial <span data-tex="du=g'(x)\,dx"></span>. Es especialmente útil cuando el integrando contiene una función compuesta y el factor asociado a su derivada.</p>
          <div class="math" data-tex="\int f(g(x))g'(x)\,dx=\int f(u)\,du"></div>
        </div>
        <div class="definition"><strong>Integración por partes.</strong>
          <p>Divide el integrando en los componentes <span data-tex="u"></span> y <span data-tex="dv"></span>, para usar la regla del producto en sentido inverso.</p>
          <div class="math" data-tex="\int u\,dv=uv-\int v\,du"></div>
        </div>
        <p>Antes de elegir un método, observa la <strong>estructura del integrando</strong> y pregunta qué transformación produce una integral más simple.</p>`
    },
    {
      id:'ejercicios-eleccion',groupId:'sintesis',groupTitle:'Selección del método',navTitle:'Ejercicios',title:'Ejercicios',type:'check',questions:[
        {
          id:'seleccion-cadena',prompt:String.raw`Si un integrando contiene una función compuesta <span data-tex="f(g(x))"></span> multiplicada por <span data-tex="g'(x)"></span>, ¿qué método permite transformarlo directamente en <span data-tex="\int f(u)\,du"></span>?`,
          choices:[{id:'sel-partes',html:'Integración por partes, tomando siempre u=f.'},
            {id:'sel-division',html:'Dividir el integrando por su derivada.'},
            {id:'sel-sustitucion',html:'Integración por sustitución, con u=g(x).'},
            {id:'sel-c',html:'Eliminar la función interior como si fuera constante.'}],
          correctId:'sel-sustitucion',hint:'Fíjate en el cambio de variable u=g(x) y en el factor du=g\'(x) dx.',
          explanation:String.raw`La regla de sustitución toma <span data-tex="u=g(x)"></span>, de modo que <span data-tex="du=g'(x)\,dx"></span>. Así la integral se transforma en <span data-tex="\int f(u)\,du"></span>.`
        },
        {
          id:'seleccion-origen',prompt:'¿Cuál afirmación relaciona correctamente los dos métodos de integración con las reglas de derivación?',
          choices:[{id:'sel-correcta',html:'La sustitución se relaciona con la regla de la cadena y la integración por partes con la regla del producto.'},
            {id:'sel-inverso',html:'La sustitución se relaciona con la regla del producto y la integración por partes con la regla de la cadena.'},
            {id:'sel-ambos',html:'Ambos métodos proceden exclusivamente de la regla del cociente.'},
            {id:'sel-ninguno',html:'Ninguno de los métodos guarda relación con las reglas de derivación.'}],
          correctId:'sel-correcta',hint:'Uno reconoce una composición; el otro transforma una integral de un producto.',
          explanation:String.raw`La sustitución corresponde a invertir la regla de la cadena: <span data-tex="\int f(g(x))g'(x)\,dx=\int f(u)\,du"></span>. Por partes proviene de la regla del producto y satisface <span data-tex="\int u\,dv=uv-\int v\,du"></span>.`
        }
      ]
    },
    {
      id:'cierre',groupId:'cierre',groupTitle:'Cierre',title:'Síntesis y cierre',type:'closing',
      body:String.raw`
        <p>Has revisado dos métodos para encontrar primitivas cuando no resulta inmediato reconocer la integral: <strong>sustitución</strong> e <strong>integración por partes</strong>.</p>
        <div class="definition"><strong>Para recordar:</strong>
          <div class="math" data-tex="\begin{gathered}u=g(x),\qquad du=g'(x)\,dx\\[8pt]\int f(g(x))g'(x)\,dx=\int f(u)\,du\\[11pt]\int u\,dv=uv-\int v\,du\end{gathered}"></div>
          <p>Con sustitución, realiza el cambio en <strong>toda</strong> la integral y regresa a la variable original. Por partes, identifica correctamente <span data-tex="u,du,dv,v"></span> y respeta el signo menos de la fórmula.</p>
        </div>
        <p>Para registrar la finalización de este recurso, pulsa <strong>Finalizar</strong>.</p>`
    }
  ]
};
