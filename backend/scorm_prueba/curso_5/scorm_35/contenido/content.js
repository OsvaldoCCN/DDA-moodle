/* Guía 7 — Apartado 4: Área Bajo la Curva.
   Ejemplos desarrollados exclusivamente a partir de los dos presentes en la guía. */
window.OEV_CONTENT = {
  courseId: 'oev-guia7-area-bajo-curva-20261028',
  contentVersion: '1',
  title: 'Área bajo la curva',
  screens: [
    {
      id:'intro',groupId:'inicio',groupTitle:'Introducción',title:'Área bajo la curva',type:'intro',
      lead:'Comprende cómo una integral definida permite calcular el área de una región situada sobre el eje X.',
      body:String.raw`
        <p>La integral definida tiene una interpretación geométrica importante: permite determinar el área de una región limitada por la gráfica de una función y el eje <span data-tex="X"></span>, bajo condiciones precisas.</p>
        <div class="callout"><strong>Al finalizar podrás:</strong><ul>
          <li>Identificar cuándo una integral definida representa el área bajo una curva.</li>
          <li>Reconocer las fronteras de la región y los límites de integración.</li>
          <li>Comprender los procedimientos de los ejemplos con una parábola y una semicircunferencia.</li>
          <li>Interpretar correctamente las unidades de superficie.</li>
        </ul></div>`
    },
    {
      id:'definicion',groupId:'concepto',groupTitle:'Área bajo la curva',navTitle:'Definición',title:'Área bajo la curva',type:'theory',
      body:String.raw`
        <p>Sea <span data-tex="f"></span> una función <strong>integrable</strong> en el intervalo cerrado <span data-tex="[a,b]"></span>, y supongamos que</p>
        <div class="math" data-tex="f(x)\geq 0\qquad\forall\,x\in[a,b]"></div>
        <div class="definition"><strong>Definición.</strong> El área de la región delimitada por la curva <span data-tex="y=f(x)"></span>, el eje <span data-tex="X"></span> y las rectas <span data-tex="x=a"></span> y <span data-tex="x=b"></span> es:
          <div class="math" data-tex="\boxed{A=\int_a^b f(x)\,dx}"></div>
        </div>
        <p>El valor de la integral se interpreta como una <strong>medida de superficie</strong>, porque la función no toma valores negativos en el intervalo considerado.</p>`
    },
    {
      id:'region',groupId:'concepto',groupTitle:'Área bajo la curva',navTitle:'Interpretación geométrica',title:'¿Qué región se está midiendo?',type:'theory',
      body:String.raw`
        <p>Para reconocer el área, identifica sus cuatro fronteras:</p>
        <div class="step-list">
          <div class="step"><strong>La parte superior.</strong> La gráfica <span data-tex="y=f(x)"></span>, que permanece sobre el eje <span data-tex="X"></span> o lo toca.</div>
          <div class="step"><strong>La parte inferior.</strong> El eje <span data-tex="X"></span>, cuya ecuación es <span data-tex="y=0"></span>.</div>
          <div class="step"><strong>Los extremos laterales.</strong> Las rectas verticales <span data-tex="x=a"></span> y <span data-tex="x=b"></span>.</div>
        </div>
        <div class="observation"><strong>Importante.</strong> Antes de interpretar la integral como área geométrica, verifica que la función sea integrable y que <span data-tex="f(x)\geq0"></span> en todo <span data-tex="[a,b]"></span>. Si esta última condición no se cumple, la igualdad anterior no puede utilizarse directamente como medida del área de la región.</div>`
    },
    {
      id:'ejemplo-parabola',groupId:'parabola',groupTitle:'Área de una parábola',navTitle:'Ejemplo',title:'Ejemplo',type:'example',
      body:String.raw`
        <p><strong>Enunciado.</strong> Calcula el área bajo la curva <span data-tex="y=x^2"></span>, entre las rectas <span data-tex="x=2"></span> y <span data-tex="x=3"></span>.</p>
        <figure class="area-figure"><img src="assets/area_parabola.png" alt="Gráfica de y igual a x al cuadrado, con la región entre x igual a dos y x igual a tres sombreada."><figcaption>Región bajo la curva de <span data-tex="x^2"></span> en <span data-tex="[2,3]"></span>.</figcaption></figure>
        <div class="step-list">
          <div class="step"><strong>Paso 1. Verificar la condición geométrica.</strong><p>La función <span data-tex="f(x)=x^2"></span> es continua, por lo que es integrable en <span data-tex="[2,3]"></span>. Además, <span data-tex="x^2>0"></span> en ese intervalo.</p></div>
          <div class="step"><strong>Paso 2. Plantear el área como integral definida.</strong>
            <div class="math" data-tex="A=\int_2^3 x^2\,dx"></div></div>
          <div class="step"><strong>Paso 3. Encontrar una primitiva y evaluarla.</strong><p>Una primitiva de <span data-tex="x^2"></span> es <span data-tex="x^3/3"></span>. Aplicamos el Teorema Fundamental del Cálculo:</p>
            <div class="math" data-tex="\begin{aligned}A&=\left[\frac{x^3}{3}\right]_2^3\\[4pt]&=\frac{3^3}{3}-\frac{2^3}{3}\\[4pt]&=\frac{27-8}{3}.\end{aligned}"></div></div>
        </div>
        <div class="result-box"><strong>Resultado.</strong><div class="math" data-tex="\boxed{A=\frac{19}{3}\ \text{u}^2}"></div><p>La medida se expresa en <strong>unidades cuadradas</strong>, porque corresponde a un área.</p></div>`
    },
    {
      id:'ejercicios-parabola',groupId:'parabola',groupTitle:'Área de una parábola',navTitle:'Ejercicios',title:'Ejercicios',type:'check',questions:[
        {
          id:'g7a-region-fronteras',prompt:String.raw`<p>Para <span data-tex="f(x)=x^2"></span> en <span data-tex="[2,3]"></span>, ¿qué límites laterales delimitan el área bajo la curva?</p>`,
          choices:[
            {id:'left-y',html:String.raw`Las rectas <span data-tex="y=2"></span> y <span data-tex="y=3"></span>.`},
            {id:'left-axes',html:String.raw`Los ejes <span data-tex="X"></span> e <span data-tex="Y"></span>.`},
            {id:'left-x',html:String.raw`Las rectas <span data-tex="x=2"></span> y <span data-tex="x=3"></span>.`},
            {id:'left-curve',html:String.raw`Las curvas <span data-tex="y=x"></span> y <span data-tex="y=3x"></span>.`}
          ],correctId:'left-x',
          hint:String.raw`Observa que los extremos de integración son valores de <span data-tex="x"></span>, no alturas.`,
          explanation:String.raw`Las rectas verticales <span data-tex="x=2"></span> y <span data-tex="x=3"></span> delimitan lateralmente la región. Sus otras fronteras son <span data-tex="y=x^2"></span> y el eje <span data-tex="X"></span>.`
        },
        {
          id:'g7a-parabola-area',prompt:String.raw`<p>Si <span data-tex="f(x)=x^2"></span> en <span data-tex="[2,3]"></span>, ¿por qué <span data-tex="\int_2^3 x^2\,dx"></span> representa directamente un área geométrica?</p>`,
          choices:[
            {id:'par-cont',html:'Porque la función es integrable y no negativa en todo el intervalo.'},
            {id:'par-sym',html:'Porque el intervalo está centrado en el origen.'},
            {id:'par-limits',html:'Porque todos los integrales definidos representan áreas positivas.'},
            {id:'par-zero',html:'Porque la curva es una recta horizontal.'}
          ],correctId:'par-cont',
          hint:String.raw`La definición exige integrabilidad y <span data-tex="f(x)\geq0"></span>.`,
          explanation:String.raw`Como <span data-tex="x^2"></span> es continua e incluso estrictamente positiva en <span data-tex="[2,3]"></span>, la integral coincide con el área de la región delimitada por la curva, el eje <span data-tex="X"></span> y las rectas laterales.`
        }
      ]
    },
    {
      id:'semicirculo-idea',groupId:'semicirculo',groupTitle:'Área del semicírculo',navTitle:'Interpretación geométrica',title:'Una semicircunferencia como gráfica',type:'theory',
      body:String.raw`
        <p>La ecuación de la circunferencia de radio <span data-tex="2"></span>, centrada en el origen, es:</p>
        <div class="math" data-tex="x^2+y^2=4"></div>
        <p>Para describir la <strong>semicircunferencia superior</strong>, despejamos <span data-tex="y"></span> tomando la raíz no negativa:</p>
        <div class="definition"><div class="math" data-tex="y=\sqrt{4-x^2},\qquad x\in[-2,2]"></div></div>
        <figure class="area-figure"><img src="assets/area_semicirculo.png" alt="Semicircunferencia superior de radio dos, entre x igual a menos dos y x igual a dos, sombreada hasta el eje horizontal."><figcaption>La región sombreada es la mitad de un círculo de radio <span data-tex="2"></span>.</figcaption></figure>
        <p>Como <span data-tex="\sqrt{4-x^2}\geq0"></span> en <span data-tex="[-2,2]"></span>, el área bajo esta curva también se puede expresar mediante una integral definida.</p>`
    },
    {
      id:'ejemplo-semicirculo',groupId:'semicirculo',groupTitle:'Área del semicírculo',navTitle:'Ejemplo',title:'Ejemplo',type:'example',
      body:String.raw`
        <p><strong>Enunciado.</strong> Interpreta geométricamente y encuentra el valor de:</p>
        <div class="math" data-tex="\int_{-2}^{2}\sqrt{4-x^2}\,dx"></div>
        <p><strong>Estrategia.</strong> Utiliza la forma de la gráfica y la fórmula conocida del área de un círculo.</p>
        <div class="step-list">
          <div class="step"><strong>Paso 1. Reconocer la curva.</strong><p>La función <span data-tex="f(x)=\sqrt{4-x^2}"></span>, con <span data-tex="x\in[-2,2]"></span>, describe la mitad superior de una circunferencia de radio <span data-tex="r=2"></span>.</p></div>
          <div class="step"><strong>Paso 2. Calcular el área del círculo completo.</strong><p>La fórmula geométrica es <span data-tex="A_{\text{círculo}}=\pi r^2"></span>. Con <span data-tex="r=2"></span>:</p>
            <div class="math" data-tex="A_{\text{círculo}}=\pi\cdot 2^2=4\pi\ \text{u}^2"></div></div>
          <div class="step"><strong>Paso 3. Tomar la mitad del área.</strong><p>La región bajo la curva es un <strong>semicírculo</strong>, por lo que corresponde a la mitad del área anterior.</p>
            <div class="math" data-tex="A_{\text{semicírculo}}=\frac{4\pi}{2}=2\pi\ \text{u}^2"></div></div>
          <div class="step"><strong>Paso 4. Interpretar la integral.</strong><p>La función es continua y no negativa en <span data-tex="[-2,2]"></span>; por eso la integral coincide con el área del semicírculo.</p></div>
        </div>
        <div class="result-box"><strong>Resultado.</strong><div class="math" data-tex="\boxed{\int_{-2}^{2}\sqrt{4-x^2}\,dx=2\pi}"></div><p>El área geométrica correspondiente es <span data-tex="2\pi\ \text{u}^2"></span>.</p></div>`
    },
    {
      id:'ejercicios-semicirculo',groupId:'semicirculo',groupTitle:'Área del semicírculo',navTitle:'Ejercicios',title:'Ejercicios',type:'check',questions:[
        {
          id:'g7a-semifunc',prompt:String.raw`<p>La función <span data-tex="y=\sqrt{4-x^2}"></span>, definida en <span data-tex="[-2,2]"></span>, representa ¿qué parte de la circunferencia <span data-tex="x^2+y^2=4"></span>?</p>`,
          choices:[
            {id:'semi-bottom',html:'La semicircunferencia inferior.'},
            {id:'semi-right',html:'La semicircunferencia derecha.'},
            {id:'semi-total',html:'La circunferencia completa.'},
            {id:'semi-top',html:'La semicircunferencia superior.'}
          ],correctId:'semi-top',
          hint:String.raw`La raíz cuadrada principal <span data-tex="\sqrt{4-x^2}"></span> es siempre no negativa.`,
          explanation:String.raw`Al despejar <span data-tex="y\geq0"></span> de <span data-tex="x^2+y^2=4"></span>, se obtiene <span data-tex="y=\sqrt{4-x^2}"></span>. Esa curva es la mitad situada sobre el eje <span data-tex="X"></span>.`
        },
        {
          id:'g7a-mitad',prompt:String.raw`<p>Un círculo de radio <span data-tex="r=2"></span> tiene área <span data-tex="4\pi"></span>. ¿Qué área tiene el semicírculo correspondiente?</p>`,
          choices:[
            {id:'half-full',html:String.raw`<span data-tex="4\pi\ \text{u}^2"></span>`},
            {id:'half-correct',html:String.raw`<span data-tex="2\pi\ \text{u}^2"></span>`},
            {id:'half-double',html:String.raw`<span data-tex="8\pi\ \text{u}^2"></span>`},
            {id:'half-radius',html:String.raw`<span data-tex="\pi\ \text{u}^2"></span>`}
          ],correctId:'half-correct',
          hint:'Una semicircunferencia encierra la mitad de la superficie del círculo.',
          explanation:String.raw`Como <span data-tex="A_{\text{círculo}}=4\pi\ \text{u}^2"></span>, el área de una mitad es <span data-tex="4\pi/2=2\pi\ \text{u}^2"></span>.`
        }
      ]
    },
    {
      id:'interpretacion',groupId:'sintesis',groupTitle:'Interpretación del área',navTitle:'Condiciones y unidades',title:'Interpretar correctamente el resultado',type:'theory',
      body:String.raw`
        <p>Los dos ejemplos presentan regiones <strong>situadas sobre el eje</strong> <span data-tex="X"></span>. Por eso es válido utilizar la integral definida como medida del área.</p>
        <div class="definition"><strong>Condiciones esenciales.</strong><div class="math" data-tex="f\text{ integrable en }[a,b],\qquad f(x)\geq0"></div><div class="math" data-tex="A=\int_a^b f(x)\,dx"></div></div>
        <p>Al interpretar un resultado, distingue siempre entre el <strong>valor numérico de la integral</strong> y sus <strong>unidades de superficie</strong>. En los ejemplos de este recurso:</p>
        <div class="math" data-tex="A_{\text{parábola}}=\frac{19}{3}\ \text{u}^2"></div>
        <div class="math" data-tex="A_{\text{semicírculo}}=2\pi\ \text{u}^2"></div>
        <p>Para una región geométrica, el área no se expresa en unidades de longitud, sino en <strong>unidades cuadradas</strong>.</p>`
    },
    {
      id:'ejercicios-interpretacion',groupId:'sintesis',groupTitle:'Interpretación del área',navTitle:'Ejercicios',title:'Ejercicios',type:'check',questions:[
        {
          id:'g7a-condicion',prompt:String.raw`<p>Una función <span data-tex="f"></span> es integrable en <span data-tex="[a,b]"></span>, pero toma valores negativos en una parte del intervalo. ¿Qué puedes afirmar acerca de <span data-tex="\int_a^b f(x)\,dx"></span>?</p>`,
          choices:[
            {id:'cond-correct',html:'No puede interpretarse directamente como el área geométrica bajo la curva usando la definición para funciones no negativas.'},
            {id:'cond-all',html:'Siempre representa el área geométrica sin hacer ningún análisis adicional.'},
            {id:'cond-undef',html:'La integral necesariamente deja de existir.'},
            {id:'cond-zero',html:'La integral necesariamente es igual a cero.'}
          ],correctId:'cond-correct',
          hint:String.raw`La definición de área bajo la curva exige <span data-tex="f(x)\geq0"></span> en todo el intervalo.`,
          explanation:String.raw`La integrabilidad no obliga a que <span data-tex="f(x)\geq0"></span>. Si hay valores negativos, la integral puede reflejar contribuciones con signo; no puede tratarse directamente como el área no negativa de la región sin un análisis adicional.`
        },
        {
          id:'g7a-unidades',prompt:String.raw`<p>Se obtiene <span data-tex="\int_2^3 x^2\,dx=\frac{19}{3}"></span>, y se interpreta como área geométrica. Si los ejes miden longitudes en unidades <span data-tex="\text{u}"></span>, ¿cómo se expresa esa área?</p>`,
          choices:[
            {id:'unit-length',html:String.raw`<span data-tex="\frac{19}{3}\ \text{u}"></span>`},
            {id:'unit-none',html:String.raw`<span data-tex="\frac{19}{3}"></span> unidades cúbicas.`},
            {id:'unit-area',html:String.raw`<span data-tex="\frac{19}{3}\ \text{u}^2"></span>`},
            {id:'unit-double',html:String.raw`<span data-tex="\frac{38}{3}\ \text{u}^2"></span>`}
          ],correctId:'unit-area',
          hint:'El área es el producto de dos longitudes.',
          explanation:String.raw`Una medida de superficie lleva unidades cuadradas. Por tanto, el área vale <span data-tex="\frac{19}{3}\ \text{u}^2"></span>.`
        }
      ]
    },
    {
      id:'cierre',groupId:'cierre',groupTitle:'Síntesis y cierre',title:'Síntesis y cierre',type:'closing',
      body:String.raw`
        <p>Has revisado cómo una integral definida puede representar el área de una región delimitada por una curva y el eje <span data-tex="X"></span>.</p>
        <div class="definition"><strong>Para recordar:</strong>
          <div class="math" data-tex="\boxed{A=\int_a^b f(x)\,dx}"></div>
          <p>Esta interpretación corresponde a una función integrable que satisface <span data-tex="f(x)\geq0"></span> para todo <span data-tex="x\in[a,b]"></span>.</p>
        </div>
        <p>En la parábola se calculó el área integrando <span data-tex="x^2"></span> entre dos extremos; en la semicircunferencia se aprovechó la interpretación geométrica para obtener la mitad del área de un círculo.</p>
        <p>Para registrar la finalización de este recurso, pulsa <strong>Finalizar</strong>.</p>`
    }
  ]
};
