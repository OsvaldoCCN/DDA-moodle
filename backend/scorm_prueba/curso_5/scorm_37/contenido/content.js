/* Proyecto OEV · Cálculo en una variable · Longitud de curva.
   Contenidos limitados al apartado correspondiente de la Guía 7.
   Los dos ejemplos desarrollados pertenecen a la guía. */
window.OEV_CONTENT = {
  courseId:'oev-guia7-longitud-curva-20261028',
  contentVersion:'1',
  title:'Longitud de curva',
  screens:[
    {
      id:'inicio',groupId:'inicio',groupTitle:'Introducción',title:'Longitud de curva',type:'intro',
      lead:'Comprende cómo calcular la longitud de una curva mediante una integral definida.',
      body:String.raw`
        <p>La longitud de una curva puede aproximarse sumando pequeños segmentos rectos que siguen su recorrido. Cuando refinamos esa aproximación, obtenemos una expresión con <strong>integrales definidas</strong>.</p>
        <div class="callout"><strong>Al finalizar podrás:</strong><ul>
          <li>Interpretar la aproximación de una curva mediante segmentos rectos.</li>
          <li>Reconocer las fórmulas de longitud al integrar respecto de <span data-tex="x"></span> o de <span data-tex="y"></span>.</li>
          <li>Comprender cómo se calculan las longitudes en los ejemplos desarrollados.</li>
          <li>Escoger una representación conveniente para la curva.</li>
        </ul></div>`
    },
    {
      id:'segmentos',groupId:'fundamentos',groupTitle:'Longitud de una curva',navTitle:'Aproximación',title:'Aproximación mediante segmentos',type:'theory',
      body:String.raw`
        <p>Consideremos una curva <span data-tex="y=f(x)"></span> definida entre <span data-tex="x=a"></span> y <span data-tex="x=b"></span>. Podemos aproximar su longitud mediante segmentos que unan puntos consecutivos de su gráfica.</p>
        <figure class="area-figure"><img src="assets/aproximacion_poligonal.png" alt="Una curva suave en turquesa junto a una línea poligonal discontinua que une puntos consecutivos de la curva."><figcaption>La línea poligonal aproxima el recorrido de la curva.</figcaption></figure>
        <p>Si dos puntos consecutivos son <span data-tex="P_i=(x_i,y_i)"></span> y <span data-tex="P_{i+1}=(x_{i+1},y_{i+1})"></span>, por el teorema de Pitágoras, la longitud del segmento que los une es:</p>
        <div class="math" data-tex="L_i=\sqrt{(x_{i+1}-x_i)^2+(y_{i+1}-y_i)^2}"></div>
        <p>Como los puntos están sobre la curva, <span data-tex="y_i=f(x_i)"></span>. Al factorizar la diferencia positiva <span data-tex="\Delta x_i=x_{i+1}-x_i"></span>, se obtiene:</p>
        <div class="math" data-tex="L_i=\Delta x_i\sqrt{1+\left(\frac{y_{i+1}-y_i}{x_{i+1}-x_i}\right)^2}"></div>`
    },
    {
      id:'suma',groupId:'fundamentos',groupTitle:'Longitud de una curva',navTitle:'Suma de Riemann',title:'De los segmentos a la integral',type:'theory',
      body:String.raw`
        <p>Sumando las longitudes de todos los segmentos obtenemos una aproximación al largo de la curva:</p>
        <div class="math" data-tex="L\approx\sum_{i=0}^{n-1}L_i"></div>
        <p>Al hacer cada subintervalo más pequeño, el cociente de incrementos se aproxima a la derivada:</p>
        <div class="math" data-tex="\frac{y_{i+1}-y_i}{x_{i+1}-x_i}=\frac{f(x_{i+1})-f(x_i)}{x_{i+1}-x_i}\longrightarrow f'(x)"></div>
        <p>Así, la suma de longitudes se interpreta como una <strong>suma de Riemann</strong> de la función:</p>
        <div class="math" data-tex="x\longmapsto\sqrt{1+[f'(x)]^2}"></div>
        <div class="definition"><strong>Longitud de curva.</strong> En el límite de las aproximaciones poligonales, se obtiene:</div>
        <div class="math" data-tex="\boxed{L=\int_a^b\sqrt{1+[f'(x)]^2}\,dx}"></div>
        <p>Esta expresión permite medir la <strong>longitud sobre la curva</strong>, no el área comprendida entre la curva y el eje horizontal.</p>`
    },
    {
      id:'formula-x',groupId:'fundamentos',groupTitle:'Longitud de una curva',navTitle:'Fórmula en x',title:'Longitud cuando y = f(x)',type:'theory',
      body:String.raw`
        <p>Sea <span data-tex="f:[a,b]\to\mathbb{R}"></span> derivable con derivada continua en el intervalo considerado. Entonces la longitud de la curva <span data-tex="y=f(x)"></span> es:</p>
        <div class="definition"><strong>Fórmula de longitud respecto de <span data-tex="x"></span>.</strong><div class="math" data-tex="\boxed{L=\int_a^b\sqrt{1+[f'(x)]^2}\,dx}"></div></div>
        <div class="step-list">
          <div class="step"><strong>Paso 1. Identificar la curva y el intervalo.</strong><p>Reconocer <span data-tex="f(x)"></span> y los extremos <span data-tex="a,b"></span>.</p></div>
          <div class="step"><strong>Paso 2. Calcular la primera derivada.</strong><p>Determinar <span data-tex="f'(x)"></span> para construir el integrando.</p></div>
          <div class="step"><strong>Paso 3. Integrar en el intervalo.</strong><p>Calcular <span data-tex="\int_a^b\sqrt{1+[f'(x)]^2}\,dx"></span> y expresar el resultado en unidades de longitud.</p></div>
        </div>
        <div class="observation"><strong>Importante.</strong> El cuadrado corresponde a la <strong>primera derivada</strong>: <span data-tex="[f'(x)]^2"></span>. No se reemplaza por la segunda derivada <span data-tex="f''(x)"></span>.</div>`
    },
    {
      id:'ejercicios-fundamentos',groupId:'fundamentos',groupTitle:'Longitud de una curva',navTitle:'Ejercicios',title:'Ejercicios',type:'check',questions:[
        {
          id:'g7l-formula-longitud',prompt:String.raw`<p>Una curva se escribe <span data-tex="y=f(x)"></span> en <span data-tex="[a,b]"></span>, con <span data-tex="f'"></span> continua. ¿Qué expresión calcula su longitud?</p>`,
          choices:[
            {id:'integral-area',html:String.raw`<span data-tex="\int_a^b f(x)\,dx"></span>`},
            {id:'integral-cuadrado',html:String.raw`<span data-tex="\int_a^b[f'(x)]^2\,dx"></span>`},
            {id:'integral-arco',html:String.raw`<span data-tex="\int_a^b\sqrt{1+[f'(x)]^2}\,dx"></span>`},
            {id:'integral-segunda',html:String.raw`<span data-tex="\int_a^b\sqrt{1+f''(x)}\,dx"></span>`}
          ],correctId:'integral-arco',hint:'La fórmula utiliza la primera derivada, elevada al cuadrado, bajo una raíz.',
          explanation:String.raw`La longitud es <span data-tex="L=\int_a^b\sqrt{1+[f'(x)]^2}\,dx"></span>. La integral de <span data-tex="f"></span> no representa, en general, la longitud de su gráfica.`
        },
        {
          id:'g7l-segmentos',prompt:String.raw`<p>Una curva se aproxima mediante segmentos que unen puntos consecutivos de su gráfica. ¿Qué ocurre al hacer más pequeños los subintervalos y sumar las longitudes de esos segmentos?</p>`,
          choices:[
            {id:'aproxima-longitud',html:'La suma se aproxima a la longitud de la curva.'},
            {id:'aproxima-area',html:'La suma se convierte necesariamente en el área bajo la curva.'},
            {id:'solo-recta',html:'La suma siempre coincide con la distancia horizontal entre los extremos.'},
            {id:'solo-derivada',html:'La suma tiende al valor de la segunda derivada de la función.'}
          ],correctId:'aproxima-longitud',hint:'Cada segmento sigue una pequeña parte del recorrido de la curva.',
          explanation:'Al refinar la línea poligonal, la suma de longitudes se aproxima a la longitud de arco; en el límite conduce a la integral de longitud.'
        }
      ]
    },
    {
      id:'formula-y',groupId:'formula-y',groupTitle:'Integración respecto de y',navTitle:'Fórmula en y',title:'Longitud cuando x = g(y)',type:'theory',
      body:String.raw`
        <p>A veces la ecuación de una curva permite escribir <span data-tex="x"></span> como función de <span data-tex="y"></span>. Si <span data-tex="x=g(y)"></span>, con <span data-tex="g'"></span> continua en <span data-tex="[c,d]"></span>, también podemos calcular su longitud mediante:</p>
        <div class="definition"><strong>Fórmula de longitud respecto de <span data-tex="y"></span>.</strong><div class="math" data-tex="\boxed{L=\int_c^d\sqrt{1+[g'(y)]^2}\,dy}"></div></div>
        <p>Los nuevos límites <span data-tex="c"></span> y <span data-tex="d"></span> corresponden a los valores de <span data-tex="y"></span> en los extremos de la curva.</p>
        <p>Las dos fórmulas miden el <strong>mismo recorrido geométrico</strong>, aunque una utilice <span data-tex="dx"></span> y la otra <span data-tex="dy"></span>.</p>
        <div class="observation"><strong>Importante.</strong> Si cambias de la descripción <span data-tex="y=f(x)"></span> a <span data-tex="x=g(y)"></span>, también debes cambiar la derivada, el diferencial y los límites de integración.</div>`
    },
    {
      id:'potencia-planteamiento',groupId:'potencia',groupTitle:'Longitud de y = x elevado a 3/2',navTitle:'Ejemplo: planteamiento',title:'Ejemplo',type:'example',
      body:String.raw`
        <p><strong>Enunciado.</strong> Determina la longitud de la curva:</p>
        <div class="math" data-tex="y=x^{3/2},\qquad x\in[0,4]"></div>
        <figure class="area-figure"><img src="assets/curva_potencia.png" alt="Gráfico de la función y igual a x elevado a tres medios desde x igual a cero hasta x igual a cuatro."><figcaption>Tramo de la curva comprendido entre <span data-tex="x=0"></span> y <span data-tex="x=4"></span>.</figcaption></figure>
        <div class="step-list">
          <div class="step"><strong>Paso 1. Identificar la función y el intervalo.</strong><p>La curva se expresa como <span data-tex="y=f(x)"></span> con <span data-tex="f(x)=x^{3/2}"></span> en <span data-tex="[0,4]"></span>.</p></div>
          <div class="step"><strong>Paso 2. Derivar.</strong><p>La función y su primera derivada son continuas en el intervalo considerado:</p>
            <div class="math" data-tex="f'(x)=\frac32x^{1/2}=\frac32\sqrt{x}"></div></div>
          <div class="step"><strong>Paso 3. Sustituir en la fórmula de longitud.</strong>
            <div class="math" data-tex="L=\int_0^4\sqrt{1+\left(\frac32\sqrt{x}\right)^2}\,dx"></div>
            <div class="math" data-tex="L=\int_0^4\sqrt{1+\frac{9x}{4}}\,dx"></div></div>
        </div>`
    },
    {
      id:'potencia-calculo',groupId:'potencia',groupTitle:'Longitud de y = x elevado a 3/2',navTitle:'Ejemplo: cálculo',title:'Ejemplo',type:'example',
      body:String.raw`
        <p><strong>Enunciado.</strong> Determina la longitud de <span data-tex="y=x^{3/2}"></span> en <span data-tex="[0,4]"></span>.</p>
        <p>La derivada es <span data-tex="f'(x)=\frac32\sqrt{x}"></span>. Por ello:</p>
        <div class="step-list">
          <div class="step"><strong>Paso 4. Simplificar la raíz.</strong>
            <div class="math" data-tex="\begin{aligned}L&=\int_0^4\sqrt{1+\frac{9x}{4}}\,dx\\[5pt]&=\frac12\int_0^4\sqrt{4+9x}\,dx.\end{aligned}"></div></div>
          <div class="step"><strong>Paso 5. Integrar.</strong><p>La primitiva de <span data-tex="\frac12\sqrt{4+9x}"></span> es <span data-tex="\frac{(4+9x)^{3/2}}{27}"></span>. Se evalúa en los extremos del intervalo:</p>
            <div class="math" data-tex="\begin{aligned}L&=\left[\frac{(4+9x)^{3/2}}{27}\right]_0^4\\[5pt]&=\frac{40^{3/2}-4^{3/2}}{27}.\end{aligned}"></div></div>
        </div>
        <div class="result-box"><strong>Resultado.</strong><div class="math" data-tex="\boxed{L=\frac{40^{3/2}-4^{3/2}}{27}\ \text{u}}"></div></div>`
    },
    {
      id:'ejercicios-potencia',groupId:'potencia',groupTitle:'Longitud de y = x elevado a 3/2',navTitle:'Ejercicios',title:'Ejercicios',type:'check',questions:[
        {
          id:'g7l-potencia-integrando',prompt:String.raw`<p>Para calcular la longitud de <span data-tex="y=x^{3/2}"></span> en <span data-tex="[0,4]"></span>, se obtiene <span data-tex="f'(x)=\frac32\sqrt{x}"></span>. ¿Cuál es el integrando correcto de la fórmula de longitud?</p>`,
          choices:[
            {id:'potencia-suma',html:String.raw`<span data-tex="1+\frac{9x}{4}"></span>`},
            {id:'potencia-derivada',html:String.raw`<span data-tex="\frac32\sqrt{x}"></span>`},
            {id:'potencia-area',html:String.raw`<span data-tex="x^{3/2}"></span>`},
            {id:'potencia-raiz',html:String.raw`<span data-tex="\sqrt{1+\frac{9x}{4}}"></span>`}
          ],correctId:'potencia-raiz',hint:'Eleva al cuadrado la derivada y conserva toda la expresión dentro de la raíz.',
          explanation:String.raw`Al reemplazar <span data-tex="[f'(x)]^2=\frac{9x}{4}"></span> en <span data-tex="\sqrt{1+[f'(x)]^2}"></span> se obtiene <span data-tex="\sqrt{1+\frac{9x}{4}}"></span>.`
        },
        {
          id:'g7l-factor-medio',prompt:String.raw`<p>Se transforma <span data-tex="\sqrt{1+\frac{9x}{4}}"></span> en <span data-tex="\frac12\sqrt{4+9x}"></span>. ¿Por qué aparece el factor <span data-tex="\frac12"></span>?</p>`,
          choices:[
            {id:'medio-derivada',html:'Porque la primera derivada se divide entre dos al integrar.'},
            {id:'medio-raiz',html:String.raw`Porque <span data-tex="\sqrt{\frac{4+9x}{4}}=\frac{\sqrt{4+9x}}{2}"></span>.`},
            {id:'medio-intervalo',html:'Porque el intervalo tiene dos extremos.'},
            {id:'medio-longitud',html:'Porque toda longitud de curva es la mitad del área bajo ella.'}
          ],correctId:'medio-raiz',hint:'Escribe la expresión dentro de la raíz como una sola fracción y usa la raíz del denominador.',
          explanation:String.raw`Se tiene <span data-tex="1+\frac{9x}{4}=\frac{4+9x}{4}"></span> y <span data-tex="\sqrt4=2"></span>. Por eso <span data-tex="\sqrt{\frac{4+9x}{4}}=\frac12\sqrt{4+9x}"></span>.`
        }
      ]
    },
    {
      id:'raiz-planteamiento',groupId:'raiz',groupTitle:'Longitud de y = raíz de x',navTitle:'Ejemplo: planteamiento',title:'Ejemplo',type:'example',
      body:String.raw`
        <p><strong>Enunciado.</strong> Calcula la longitud de la curva <span data-tex="y=\sqrt{x}"></span> desde el punto <span data-tex="(1,1)"></span> hasta el punto <span data-tex="(4,2)"></span>.</p>
        <figure class="area-figure"><img src="assets/curva_raiz.png" alt="Curva y igual a raíz cuadrada de x entre los puntos uno coma uno y cuatro coma dos."><figcaption>El mismo tramo se puede describir mediante <span data-tex="y=\sqrt{x}"></span> o <span data-tex="x=y^2"></span>.</figcaption></figure>
        <div class="step-list">
          <div class="step"><strong>Paso 1. Considerar la fórmula respecto de <span data-tex="x"></span>.</strong>
            <div class="math" data-tex="f'(x)=\frac{1}{2\sqrt{x}}"></div>
            <div class="math" data-tex="L=\int_1^4\sqrt{1+\frac1{4x}}\,dx"></div>
            <p>Esta integral no es sencilla de calcular directamente en la forma escrita.</p></div>
          <div class="step"><strong>Paso 2. Reescribir la ecuación de la curva.</strong><p>Es más conveniente describir el mismo recorrido mediante:</p>
            <div class="math" data-tex="x=y^2,\qquad\frac{dx}{dy}=2y"></div>
            <p>Los puntos extremos tienen coordenadas verticales <span data-tex="y=1"></span> y <span data-tex="y=2"></span>.</p></div>
          <div class="step"><strong>Paso 3. Usar la fórmula respecto de <span data-tex="y"></span>.</strong>
            <div class="math" data-tex="\boxed{L=\int_1^2\sqrt{1+4y^2}\,dy}"></div></div>
        </div>`
    },
    {
      id:'raiz-calculo',groupId:'raiz',groupTitle:'Longitud de y = raíz de x',navTitle:'Ejemplo: cálculo',title:'Ejemplo',type:'example',
      body:String.raw`
        <p><strong>Enunciado.</strong> Halla la longitud de <span data-tex="y=\sqrt{x}"></span> entre <span data-tex="(1,1)"></span> y <span data-tex="(4,2)"></span>.</p>
        <p>Al escribir <span data-tex="x=y^2"></span>, con <span data-tex="\frac{dx}{dy}=2y"></span>, se obtiene:</p>
        <div class="math" data-tex="L=\int_1^2\sqrt{1+4y^2}\,dy"></div>
        <div class="step-list">
          <div class="step"><strong>Paso 4. Integrar.</strong><p>La primitiva utilizada es:</p>
            <div class="math" data-tex="\frac14\left(2y\sqrt{1+4y^2}+\ln\left|2y+\sqrt{1+4y^2}\right|\right)"></div>
            <p>Se evalúa esta expresión desde <span data-tex="y=1"></span> hasta <span data-tex="y=2"></span>.</p></div>
          <div class="step"><strong>Paso 5. Evaluar en los límites.</strong>
            <div class="math" data-tex="\begin{aligned}L=\frac14\Big[&4\sqrt{17}+\ln(4+\sqrt{17})\\[-1pt]&-2\sqrt5-\ln(2+\sqrt5)\Big].\end{aligned}"></div></div>
        </div>
        <div class="result-box"><strong>Resultado.</strong>
          <div class="math" data-tex="\begin{aligned}L=\frac14\bigg[&4\sqrt{17}-2\sqrt5\\[3pt]&+\ln\left(\frac{4+\sqrt{17}}{2+\sqrt5}\right)\bigg]\ \text{u}\end{aligned}"></div>
        </div>`
    },
    {
      id:'ejercicios-raiz',groupId:'raiz',groupTitle:'Longitud de y = raíz de x',navTitle:'Ejercicios',title:'Ejercicios',type:'check',questions:[
        {
          id:'g7l-raiz-representacion',prompt:String.raw`<p>Se quiere medir la longitud de <span data-tex="y=\sqrt{x}"></span> desde <span data-tex="(1,1)"></span> hasta <span data-tex="(4,2)"></span>. ¿Qué representación permite usar directamente la fórmula de longitud respecto de <span data-tex="y"></span>?</p>`,
          choices:[
            {id:'raiz-division',html:String.raw`<span data-tex="x=\frac1{y^2}"></span>`},
            {id:'raiz-inversa',html:String.raw`<span data-tex="x=y^2"></span>`},
            {id:'raiz-resta',html:String.raw`<span data-tex="x=y^2-1"></span>`},
            {id:'raiz-igual',html:String.raw`<span data-tex="x=\sqrt{y}"></span>`}
          ],correctId:'raiz-inversa',hint:'Eleva al cuadrado ambos lados de y=√x para despejar x.',
          explanation:String.raw`Como <span data-tex="y=\sqrt{x}"></span> y <span data-tex="y\ge0"></span>, se tiene <span data-tex="x=y^2"></span>; en consecuencia <span data-tex="\frac{dx}{dy}=2y"></span>.`
        },
        {
          id:'g7l-raiz-limites',prompt:String.raw`<p>La curva <span data-tex="y=\sqrt{x}"></span> va de <span data-tex="(1,1)"></span> a <span data-tex="(4,2)"></span>. Si se escribe <span data-tex="x=y^2"></span> y se integra respecto de <span data-tex="y"></span>, ¿cuáles son los límites?</p>`,
          choices:[
            {id:'limites-14',html:String.raw`<span data-tex="[1,4]"></span>`},
            {id:'limites-02',html:String.raw`<span data-tex="[0,2]"></span>`},
            {id:'limites-04',html:String.raw`<span data-tex="[0,4]"></span>`},
            {id:'limites-12',html:String.raw`<span data-tex="[1,2]"></span>`}
          ],correctId:'limites-12',hint:'Con la variable y se toman las coordenadas verticales de los puntos extremos.',
          explanation:String.raw`Los extremos dados son <span data-tex="(1,1)"></span> y <span data-tex="(4,2)"></span>; sus valores de <span data-tex="y"></span> son <span data-tex="1"></span> y <span data-tex="2"></span>. Por ello se integra sobre <span data-tex="[1,2]"></span>.`
        }
      ]
    },
    {
      id:'comparacion',groupId:'sintesis',groupTitle:'Síntesis y cierre',navTitle:'Elección de variable',title:'Elegir cómo representar la curva',type:'theory',
      body:String.raw`
        <p>Las dos descripciones de longitud son equivalentes cuando se aplican al mismo arco y se respetan sus condiciones. Lo importante es trabajar con la variable que <strong>facilite el cálculo</strong>.</p>
        <div class="step-list">
          <div class="step"><strong>Si la curva se expresa como <span data-tex="y=f(x)"></span>.</strong><p>Calcula <span data-tex="f'(x)"></span> e integra entre los valores de <span data-tex="x"></span>:</p><div class="math" data-tex="L=\int_a^b\sqrt{1+[f'(x)]^2}\,dx"></div></div>
          <div class="step"><strong>Si resulta más conveniente escribir <span data-tex="x=g(y)"></span>.</strong><p>Calcula <span data-tex="g'(y)"></span> e integra entre los valores de <span data-tex="y"></span>:</p><div class="math" data-tex="L=\int_c^d\sqrt{1+[g'(y)]^2}\,dy"></div></div>
        </div>
        <div class="observation"><strong>Importante.</strong> La longitud se mide en <strong>unidades lineales</strong>, no cuadradas. No confundas la integral de longitud con una integral de área.</div>`
    },
    {
      id:'ejercicios-sintesis',groupId:'sintesis',groupTitle:'Síntesis y cierre',navTitle:'Ejercicios',title:'Ejercicios',type:'check',questions:[
        {
          id:'g7l-unidades',prompt:String.raw`<p>Se calculó la longitud de una curva y se obtuvo un valor <span data-tex="L"></span>. Si ambos ejes están expresados en unidades <span data-tex="\text{u}"></span>, ¿en qué unidades se informa el resultado?</p>`,
          choices:[
            {id:'long-lineal',html:String.raw`<span data-tex="\text{u}"></span>, porque es una medida de longitud.`},
            {id:'long-area',html:String.raw`<span data-tex="\text{u}^2"></span>, porque se utilizó una integral.`},
            {id:'long-volumen',html:String.raw`<span data-tex="\text{u}^3"></span>, porque la curva puede ser tridimensional.`},
            {id:'long-sin',html:'No se utilizan unidades para las longitudes obtenidas con integrales.'}
          ],correctId:'long-lineal',hint:'Se está midiendo el recorrido de una curva, no la superficie de una región.',
          explanation:String.raw`Una longitud es una magnitud lineal. El resultado se expresa en <span data-tex="\text{u}"></span>, aunque para calcularlo se haya utilizado una integral definida.`
        },
        {
          id:'g7l-formula-y',prompt:String.raw`<p>Sea <span data-tex="x=g(y)"></span> una curva en <span data-tex="y\in[c,d]"></span>, con <span data-tex="g'"></span> continua. ¿Qué fórmula corresponde a su longitud?</p>`,
          choices:[
            {id:'formula-f',html:String.raw`<span data-tex="\int_c^d g(y)\,dy"></span>`},
            {id:'formula-g2',html:String.raw`<span data-tex="\int_c^d\sqrt{1+[g''(y)]^2}\,dy"></span>`},
            {id:'formula-correcta',html:String.raw`<span data-tex="\int_c^d\sqrt{1+[g'(y)]^2}\,dy"></span>`},
            {id:'formula-gx',html:String.raw`<span data-tex="\int_c^d\sqrt{1+[g'(y)]^2}\,dx"></span>`}
          ],correctId:'formula-correcta',hint:'Se necesita la derivada de x respecto de y y el diferencial dy.',
          explanation:String.raw`Si <span data-tex="x=g(y)"></span>, se calcula <span data-tex="L=\int_c^d\sqrt{1+[g'(y)]^2}\,dy"></span> tomando los extremos en la variable <span data-tex="y"></span>.`
        }
      ]
    },
    {
      id:'finalizar',groupId:'sintesis',groupTitle:'Síntesis y cierre',navTitle:'Finalizar',title:'Síntesis y cierre',type:'closing',
      body:String.raw`
        <p>La longitud de curva se obtiene como el límite de una suma de longitudes de segmentos. Este proceso conduce a una integral definida que depende de la primera derivada.</p>
        <div class="definition"><strong>Para recordar:</strong>
          <p>Si <span data-tex="y=f(x)"></span>, se integra respecto de <span data-tex="x"></span>:</p>
          <div class="math" data-tex="\boxed{L=\int_a^b\sqrt{1+[f'(x)]^2}\,dx}"></div>
          <p>Si <span data-tex="x=g(y)"></span>, se integra respecto de <span data-tex="y"></span>:</p>
          <div class="math" data-tex="\boxed{L=\int_c^d\sqrt{1+[g'(y)]^2}\,dy}"></div>
        </div>
        <p>En ambos casos se mide el mismo tipo de magnitud: la <strong>longitud del recorrido</strong>, expresada en unidades lineales.</p>
        <p>Para registrar la finalización de este recurso, pulsa <strong>Finalizar</strong>.</p>`
    }
  ]
};
