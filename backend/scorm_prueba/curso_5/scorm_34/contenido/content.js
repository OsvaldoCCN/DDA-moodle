/* OEV · Guía 6, apartado 4 · Sustitución trigonométrica.
   Ejemplos y procedimientos tomados exclusivamente del apartado solicitado.
   Correcciones de dominio: intervalos abiertos cuando tangente/secante no se definen
   o cuando el radicando está en un denominador. */
window.OEV_CONTENT = {
  courseId: 'oev-bain075-guia6-ap4-sustitucion-trigonometrica-20261028',
  contentVersion: '1',
  title: 'Sustitución trigonométrica',
  screens: [
    {id:'inicio',groupId:'inicio',groupTitle:'Introducción',navTitle:'Inicio',title:'Sustitución trigonométrica',type:'intro',
     lead:'Reconoce sustituciones trigonométricas adecuadas e interpreta cómo simplifican integrales con raíces.',body:String.raw`
       <p>Algunas integrales contienen raíces de sumas o diferencias de cuadrados. En esos casos, las <strong>identidades trigonométricas</strong> permiten transformar el integrando en una expresión más sencilla.</p>
       <div class="callout"><strong>Al finalizar podrás:</strong><ul>
         <li>Identificar las tres formas de radicales estudiadas.</li>
         <li>Relacionar cada forma con una sustitución y una identidad trigonométrica.</li>
         <li>Comprender el cambio de diferencial y el regreso a la variable original.</li>
         <li>Interpretar los procedimientos de los ejemplos desarrollados.</li>
       </ul></div>`},
    {id:'metodo',groupId:'conceptos',groupTitle:'Concepto y sustituciones',navTitle:'Método',title:'¿En qué consiste la sustitución trigonométrica?',type:'theory',body:String.raw`
       <p>Cuando aparece una expresión como <span data-tex="\sqrt{a^2-b^2x^2}"></span>, <span data-tex="\sqrt{a^2+b^2x^2}"></span> o <span data-tex="\sqrt{b^2x^2-a^2}"></span>, podemos utilizar una <strong>sustitución inversa</strong> de la forma <span data-tex="x=g(\theta)"></span>.</p>
       <div class="definition"><strong>Sustitución inversa.</strong><p>Si el cambio es invertible y diferenciable en el intervalo considerado, escribimos <span data-tex="dx=g'(\theta)\,d\theta"></span> y utilizamos:</p>
         <div class="math" data-tex="\int f(x)\,dx=\int f(g(\theta))\,g'(\theta)\,d\theta"></div>
       </div>
       <div class="step-list"><div class="step"><strong>Paso 1. Reconocer la forma del radical.</strong><p>Identifica si contiene una diferencia de cuadrados, una suma de cuadrados o la diferencia con el término en <span data-tex="x^2"></span> primero.</p></div>
         <div class="step"><strong>Paso 2. Cambiar de variable.</strong><p>Escoge una sustitución trigonométrica y transforma también el diferencial.</p></div>
         <div class="step"><strong>Paso 3. Integrar y volver a <span data-tex="x"></span>.</strong><p>Utiliza la identidad trigonométrica apropiada y, al finalizar, expresa el resultado en la variable original.</p></div></div>
       <div class="observation"><strong>Importante.</strong> La sustitución se aplica en intervalos donde está bien definida y es invertible; al simplificar raíces cuadradas hay que respetar su signo no negativo.</div>`},
    {id:'tabla',groupId:'conceptos',groupTitle:'Concepto y sustituciones',navTitle:'Tabla de sustituciones',title:'¿Qué sustitución corresponde?',type:'theory',body:String.raw`
      <p>Para <span data-tex="a>0"></span> y <span data-tex="b>0"></span>, cada forma de radical se relaciona con una identidad fundamental.</p>
      <div class="definition"><strong>Diferencia de cuadrados:</strong><div class="math" data-tex="\sqrt{a^2-b^2x^2}"></div>
        <div class="math" data-tex="x=\frac ab\operatorname{sen}\theta"></div>
        <div class="math" data-tex="1-\operatorname{sen}^2\theta=\cos^2\theta"></div>
      </div>
      <div class="definition"><strong>Suma de cuadrados:</strong><div class="math" data-tex="\sqrt{a^2+b^2x^2}"></div>
        <div class="math" data-tex="x=\frac ab\tan\theta"></div>
        <div class="math" data-tex="1+\tan^2\theta=\sec^2\theta"></div>
      </div>
      <div class="definition"><strong>Diferencia con <span data-tex="x^2"></span> primero:</strong><div class="math" data-tex="\sqrt{b^2x^2-a^2}"></div>
        <div class="math" data-tex="x=\frac ab\sec\theta"></div>
        <div class="math" data-tex="\sec^2\theta-1=\tan^2\theta"></div>
      </div>
      <p>Para seno y tangente se puede elegir <span data-tex="\theta\in]-\frac\pi2,\frac\pi2["></span>. Para secante, al considerar las dos ramas <span data-tex="|bx|>a"></span>, pueden elegirse intervalos adecuados en los cuadrantes primero y tercero.</p>
      <div class="observation"><strong>Importante.</strong> En las identidades, <span data-tex="\sqrt{\cos^2\theta}=|\cos\theta|"></span> y <span data-tex="\sqrt{\tan^2\theta}=|\tan\theta|"></span>. Los intervalos de sustitución permiten determinar el signo correcto.</div>`},
    {id:'ejercicios-identidades',groupId:'conceptos',groupTitle:'Concepto y sustituciones',navTitle:'Ejercicios',title:'Ejercicios',type:'check',questions:[
      {id:'q-forma-diferencia',prompt:String.raw`<p>Si un integrando contiene <span data-tex="\sqrt{a^2-b^2x^2}"></span>, con <span data-tex="a,b>0"></span>, ¿qué sustitución corresponde a la identidad <span data-tex="1-\operatorname{sen}^2\theta=\cos^2\theta"></span>?</p>`,choices:[
        {id:'fd-a',html:String.raw`<span data-tex="x=\frac ab\tan\theta"></span>`},
        {id:'fd-b',html:String.raw`<span data-tex="x=\frac ab\sec\theta"></span>`},
        {id:'fd-c',html:String.raw`<span data-tex="x=\frac ab\operatorname{sen}\theta"></span>`},
        {id:'fd-d',html:String.raw`<span data-tex="x=\frac ba\cos\theta"></span>`}],correctId:'fd-c',
       hint:String.raw`La diferencia <span data-tex="1-\operatorname{sen}^2\theta"></span> se convierte en un cuadrado de coseno.`,
       explanation:String.raw`<p>La sustitución <span data-tex="x=\frac ab\operatorname{sen}\theta"></span> transforma el radicando en <span data-tex="a^2(1-\operatorname{sen}^2\theta)=a^2\cos^2\theta"></span>.</p>`},
      {id:'q-forma-suma',prompt:String.raw`<p>Para el radical <span data-tex="\sqrt{a^2+b^2x^2}"></span>, con <span data-tex="a,b>0"></span>, ¿qué identidad permite simplificarlo después de usar <span data-tex="x=\frac ab\tan\theta"></span>?</p>`,choices:[
        {id:'fs-a',html:String.raw`<span data-tex="1+\sec^2\theta=\tan^2\theta"></span>`},
        {id:'fs-b',html:String.raw`<span data-tex="1-\tan^2\theta=\cos^2\theta"></span>`},
        {id:'fs-c',html:String.raw`<span data-tex="1+\sec^2\theta=\tan^2\theta"></span>`},
        {id:'fs-d',html:String.raw`<span data-tex="1-\operatorname{sen}^2\theta=\tan^2\theta"></span>`}],correctId:'fs-a',
       hint:String.raw`Con el cambio indicado aparece <span data-tex="a^2(1+\tan^2\theta)"></span>.`,
       explanation:String.raw`<p>Se utiliza <span data-tex="1+\tan^2\theta=\sec^2\theta"></span>; en el intervalo elegido para <span data-tex="\theta"></span>, la raíz se simplifica respetando el valor absoluto.</p>`}
    ]},
    {id:'ejemplo-seno-eleccion',groupId:'caso-seno',groupTitle:'Sustitución con seno',navTitle:'Elegir el cambio',title:'Ejemplo',type:'example',body:String.raw`
      <p><strong>Enunciado.</strong> Escoger una sustitución adecuada para la integral:</p>
      <div class="math" data-tex="\int\frac{dx}{\sqrt{4-x^2}}"></div>
      <p><strong>Estrategia.</strong> Reconocer una diferencia de cuadrados y aplicar la identidad del seno.</p>
      <div class="step-list">
        <div class="step"><strong>Paso 1. Reescribir el radicando.</strong><div class="math" data-tex="4-x^2=4\left(1-\left(\frac{x}{2}\right)^2\right)"></div></div>
        <div class="step"><strong>Paso 2. Elegir la sustitución.</strong><p>Si <span data-tex="\frac{x}{2}=\operatorname{sen}\theta"></span>, entonces</p><div class="math" data-tex="x=2\operatorname{sen}\theta"></div><div class="math" data-tex="dx=2\cos\theta\,d\theta"></div><p>Elegimos <span data-tex="\theta\in]-\frac\pi2,\frac\pi2["></span>, donde el coseno es positivo.</p></div>
        <div class="step"><strong>Paso 3. Simplificar la raíz.</strong><div class="math" data-tex="\begin{aligned}\sqrt{4-x^2}&=\sqrt{4(1-\operatorname{sen}^2\theta)}\\&=\sqrt{4\cos^2\theta}=2\cos\theta.\end{aligned}"></div></div>
        <div class="step"><strong>Paso 4. Transformar la integral.</strong><div class="math" data-tex="\begin{aligned}\int\frac{dx}{\sqrt{4-x^2}}&=\int\frac{2\cos\theta}{2\cos\theta}\,d\theta\\&=\int d\theta.\end{aligned}"></div></div>
      </div>
      <div class="result-box"><strong>Resultado del cambio.</strong> El radical y el diferencial se simplifican, de manera que queda la integral elemental <span data-tex="\int d\theta"></span>.</div>`},
    {id:'ejemplo-seno-integrar',groupId:'caso-seno',groupTitle:'Sustitución con seno',navTitle:'Integrar y volver',title:'Ejemplo',type:'example',body:String.raw`
      <p><strong>Enunciado.</strong> Calcular, usando <span data-tex="x=2\operatorname{sen}\theta"></span>:</p>
      <div class="math" data-tex="\int\frac{dx}{\sqrt{4-x^2}}"></div>
      <p><strong>Estrategia.</strong> Continuar la sustitución trigonométrica y regresar a la variable <span data-tex="x"></span>.</p>
      <div class="step-list">
        <div class="step"><strong>Paso 1. Cambiar variable y diferencial.</strong><div class="math" data-tex="\begin{aligned}x&=2\operatorname{sen}\theta,\\ dx&=2\cos\theta\,d\theta.\end{aligned}"></div></div>
        <div class="step"><strong>Paso 2. Usar la identidad trigonométrica.</strong><div class="math" data-tex="\sqrt{4-4\operatorname{sen}^2\theta}=2\cos\theta"></div><div class="math" data-tex="\int\frac{2\cos\theta}{2\cos\theta}\,d\theta=\int 1\,d\theta"></div></div>
        <div class="step"><strong>Paso 3. Integrar.</strong><div class="math" data-tex="\int 1\,d\theta=\theta+C"></div></div>
        <div class="step"><strong>Paso 4. Regresar a <span data-tex="x"></span>.</strong><p>Como <span data-tex="\operatorname{sen}\theta=x/2"></span> y usamos el intervalo donde seno es invertible:</p><div class="math" data-tex="\theta=\operatorname{arcsen}\left(\frac{x}{2}\right)"></div></div>
      </div>
      <div class="result-box"><strong>Resultado.</strong><div class="math" data-tex="\boxed{\int\frac{dx}{\sqrt{4-x^2}}=\operatorname{arcsen}\left(\frac{x}{2}\right)+C}"></div><p>Válido en <span data-tex="]-2,2["></span>, donde el integrando está definido.</p></div>`},
    {id:'ejercicios-seno',groupId:'caso-seno',groupTitle:'Sustitución con seno',navTitle:'Ejercicios',title:'Ejercicios',type:'check',questions:[
      {id:'q-diferencial-seno',prompt:String.raw`<p>Si se realiza el cambio <span data-tex="x=2\operatorname{sen}\theta"></span>, ¿cómo debe escribirse <span data-tex="dx"></span>?</p>`,choices:[
        {id:'ds-a',html:String.raw`<span data-tex="dx=2\operatorname{sen}\theta\,d\theta"></span>`},
        {id:'ds-b',html:String.raw`<span data-tex="dx=\cos\theta\,d\theta"></span>`},
        {id:'ds-c',html:String.raw`<span data-tex="dx=2\sec^2\theta\,d\theta"></span>`},
        {id:'ds-d',html:String.raw`<span data-tex="dx=2\cos\theta\,d\theta"></span>`}],correctId:'ds-d',
       hint:String.raw`Deriva la expresión <span data-tex="x=2\operatorname{sen}\theta"></span> respecto de <span data-tex="\theta"></span>.`,
       explanation:String.raw`<p>Como <span data-tex="\frac{dx}{d\theta}=2\cos\theta"></span>, el diferencial se transforma en <span data-tex="dx=2\cos\theta\,d\theta"></span>.</p>`},
      {id:'q-inversa-seno',prompt:String.raw`<p>Al finalizar una sustitución se obtiene <span data-tex="\operatorname{sen}\theta=x/2"></span>, con <span data-tex="\theta\in]-\frac\pi2,\frac\pi2["></span>. ¿Cómo se regresa a la variable original?</p>`,choices:[
        {id:'is-a',html:String.raw`<span data-tex="\theta=\cos(x/2)"></span>`},
        {id:'is-b',html:String.raw`<span data-tex="\theta=\operatorname{arcsen}(x/2)"></span>`},
        {id:'is-c',html:String.raw`<span data-tex="\theta=\tan(x/2)"></span>`},
        {id:'is-d',html:String.raw`<span data-tex="\theta=2\operatorname{sen}(x)"></span>`}],correctId:'is-b',
       hint:String.raw`En el intervalo indicado, la función seno tiene como inversa la función arcseno.`,
       explanation:String.raw`<p>La función <span data-tex="\operatorname{arcsen}"></span> invierte el seno en ese intervalo. Por ello, <span data-tex="\theta=\operatorname{arcsen}(x/2)"></span>.</p>`}
    ]},
    {id:'ejemplo-tangente-cambio',groupId:'caso-tangente',groupTitle:'Sustitución con tangente',navTitle:'Cambio trigonométrico',title:'Ejemplo',type:'example',body:String.raw`
      <p><strong>Enunciado.</strong> Determinar:</p><div class="math" data-tex="\int\frac{x^3}{\sqrt{9+3x^2}}\,dx"></div>
      <p><strong>Estrategia.</strong> Utilizar la sustitución de tangente para transformar la suma de cuadrados, aplicando la identidad de la tangente y la secante.</p>
      <div class="step-list">
        <div class="step"><strong>Paso 1. Elegir el cambio.</strong><div class="math" data-tex="x=\sqrt3\tan\theta"></div><div class="math" data-tex="dx=\sqrt3\sec^2\theta\,d\theta"></div></div>
        <div class="step"><strong>Paso 2. Transformar el denominador.</strong><div class="math" data-tex="\begin{aligned}\sqrt{9+3x^2}&=\sqrt{9+9\tan^2\theta}\\&=3\sqrt{1+\tan^2\theta}\\&=3\sec\theta.\end{aligned}"></div><p>Elegimos <span data-tex="\theta\in]-\frac\pi2,\frac\pi2["></span>, donde <span data-tex="\sec\theta>0"></span>.</p></div>
        <div class="step"><strong>Paso 3. Cambiar la integral.</strong><div class="math" data-tex="\begin{aligned}\int\frac{x^3}{\sqrt{9+3x^2}}\,dx&=\int\frac{3\sqrt3\tan^3\theta}{3\sec\theta}\cdot\sqrt3\sec^2\theta\,d\theta\\&=3\int\tan^3\theta\sec\theta\,d\theta.\end{aligned}"></div></div>
      </div>`},
    {id:'ejemplo-tangente-resolver',groupId:'caso-tangente',groupTitle:'Sustitución con tangente',navTitle:'Segunda sustitución',title:'Ejemplo',type:'example',body:String.raw`
      <p><strong>Enunciado.</strong> Continuar el cálculo de <span data-tex="\int\frac{x^3}{\sqrt{9+3x^2}}\,dx"></span> después de emplear <span data-tex="x=\sqrt3\tan\theta"></span>.</p>
      <p><strong>Estrategia.</strong> Reescribir la función trigonométrica e introducir <span data-tex="u=\cos\theta"></span>, para obtener una integral de potencias.</p>
      <div class="step-list">
        <div class="step"><strong>Paso 1. Expresar tangente y secante.</strong><div class="math" data-tex="3\int\tan^3\theta\sec\theta\,d\theta"></div><p>Escribimos tangente y secante mediante seno y coseno:</p><div class="math" data-tex="3\int\frac{\operatorname{sen}^3\theta}{\cos^4\theta}\,d\theta"></div><p>Usamos <span data-tex="\operatorname{sen}^3\theta=(1-\cos^2\theta)\operatorname{sen}\theta"></span>.</p><div class="math" data-tex="3\int\frac{(1-\cos^2\theta)\operatorname{sen}\theta}{\cos^4\theta}\,d\theta"></div></div>
        <div class="step"><strong>Paso 2. Cambiar a <span data-tex="u=\cos\theta"></span>.</strong><div class="math" data-tex="u=\cos\theta,\qquad du=-\operatorname{sen}\theta\,d\theta"></div><div class="math" data-tex="\begin{aligned}&3\int\frac{(1-\cos^2\theta)\operatorname{sen}\theta}{\cos^4\theta}\,d\theta\\&\qquad=-3\int\frac{1-u^2}{u^4}\,du.\end{aligned}"></div></div>
        <div class="step"><strong>Paso 3. Integrar potencias.</strong><div class="math" data-tex="-3\int(u^{-4}-u^{-2})\,du"></div><div class="math" data-tex="=\frac1{u^3}-\frac3u+C"></div><p>Reemplazamos <span data-tex="u=\cos\theta"></span>:</p><div class="math" data-tex="\frac1{\cos^3\theta}-\frac3{\cos\theta}+C"></div></div>
      </div>`},
    {id:'ejemplo-tangente-final',groupId:'caso-tangente',groupTitle:'Sustitución con tangente',navTitle:'Regresar a x',title:'Ejemplo',type:'example',body:String.raw`
      <p><strong>Enunciado.</strong> Expresar en términos de <span data-tex="x"></span> el resultado de <span data-tex="\int\frac{x^3}{\sqrt{9+3x^2}}\,dx"></span>.</p>
      <div class="step-list">
        <div class="step"><strong>Paso 1. Recuperar el coseno.</strong><p>De <span data-tex="x=\sqrt3\tan\theta"></span> se obtiene <span data-tex="\tan\theta=\frac{x}{\sqrt3}"></span>. Aplicamos la identidad <span data-tex="1+\tan^2\theta=\sec^2\theta"></span>.</p>
          <div class="math" data-tex="\begin{aligned}\cos\theta&=\frac1{\sqrt{1+\tan^2\theta}}\\&=\frac{\sqrt3}{\sqrt{x^2+3}}.\end{aligned}"></div></div>
        <div class="step"><strong>Paso 2. Sustituir en la primitiva.</strong><div class="math" data-tex="\begin{aligned}\frac1{\cos^3\theta}-\frac3{\cos\theta}&=\frac{(x^2+3)^{3/2}}{3\sqrt3}\\&\quad-\frac{3\sqrt{x^2+3}}{\sqrt3}.\end{aligned}"></div></div>
        <div class="step"><strong>Paso 3. Factorizar y simplificar.</strong><div class="math" data-tex="\begin{aligned}&\frac{(x^2+3)^{3/2}-9\sqrt{x^2+3}}{3\sqrt3}\\&\qquad=\frac{(x^2-6)\sqrt{x^2+3}}{3\sqrt3}.\end{aligned}"></div></div>
      </div>
      <div class="result-box"><strong>Resultado.</strong><div class="math" data-tex="\boxed{\int\frac{x^3}{\sqrt{9+3x^2}}\,dx=\frac{(x^2-6)\sqrt{x^2+3}}{3\sqrt3}+C}"></div><p>La fórmula es válida para todo <span data-tex="x\in\mathbb R"></span>.</p></div>`},
    {id:'ejercicios-tangente',groupId:'caso-tangente',groupTitle:'Sustitución con tangente',navTitle:'Ejercicios',title:'Ejercicios',type:'check',questions:[
      {id:'q-tangente-diferencial',prompt:String.raw`<p>Al cambiar <span data-tex="x=\sqrt3\tan\theta"></span>, ¿qué diferencial corresponde a <span data-tex="dx"></span>?</p>`,choices:[
        {id:'td-a',html:String.raw`<span data-tex="dx=\sqrt3\cos\theta\,d\theta"></span>`},
        {id:'td-b',html:String.raw`<span data-tex="dx=3\tan\theta\,d\theta"></span>`},
        {id:'td-c',html:String.raw`<span data-tex="dx=\sqrt3\operatorname{sen}\theta\,d\theta"></span>`},
        {id:'td-d',html:String.raw`<span data-tex="dx=\sqrt3\sec^2\theta\,d\theta"></span>`}],correctId:'td-d',
       hint:String.raw`La derivada de <span data-tex="\tan\theta"></span> es <span data-tex="\sec^2\theta"></span>.`,
       explanation:String.raw`<p>Derivando <span data-tex="x=\sqrt3\tan\theta"></span> respecto de <span data-tex="\theta"></span> se obtiene <span data-tex="dx=\sqrt3\sec^2\theta\,d\theta"></span>.</p>`},
      {id:'q-tangente-segundo-cambio',prompt:String.raw`<p>Una integral se ha transformado en <span data-tex="3\int\frac{(1-\cos^2\theta)\operatorname{sen}\theta}{\cos^4\theta}\,d\theta"></span>. ¿Por qué es útil usar <span data-tex="u=\cos\theta"></span>?</p>`,choices:[
        {id:'ts-a',html:String.raw`Porque <span data-tex="du=-\operatorname{sen}\theta\,d\theta"></span> y la integral se convierte en potencias de <span data-tex="u"></span>.`},
        {id:'ts-b',html:String.raw`Porque <span data-tex="du=\cos\theta\,d\theta"></span> y desaparecen todas las potencias.`},
        {id:'ts-c',html:String.raw`Porque <span data-tex="\cos\theta"></span> es una constante durante la integración.`},
        {id:'ts-d',html:String.raw`Porque convierte <span data-tex="\operatorname{sen}\theta"></span> en <span data-tex="1"></span> sin modificar el diferencial.`}],correctId:'ts-a',
       hint:String.raw`Piensa en qué derivada aparece junto a las potencias de <span data-tex="\cos\theta"></span>.`,
       explanation:String.raw`<p>Como <span data-tex="du=-\operatorname{sen}\theta\,d\theta"></span>, la integral pasa a <span data-tex="-3\int(u^{-4}-u^{-2})\,du"></span>, que se resuelve con la regla de potencias.</p>`}
    ]},
    {id:'ejemplo-secante-cambio',groupId:'caso-secante',groupTitle:'Sustitución con secante',navTitle:'Transformar la integral',title:'Ejemplo',type:'example',body:String.raw`
      <p><strong>Enunciado.</strong> Calcular:</p><div class="math" data-tex="\int\frac{dx}{x^2\sqrt{x^2-16}}"></div>
      <p><strong>Estrategia.</strong> La raíz corresponde a una diferencia con <span data-tex="x^2"></span> primero. Utilizamos la sustitución con secante.</p>
      <div class="step-list">
        <div class="step"><strong>Paso 1. Sustituir.</strong><div class="math" data-tex="x=4\sec\theta"></div><div class="math" data-tex="dx=4\sec\theta\tan\theta\,d\theta"></div></div>
        <div class="step"><strong>Paso 2. Simplificar la raíz.</strong><div class="math" data-tex="\begin{aligned}\sqrt{x^2-16}&=\sqrt{16\sec^2\theta-16}\\&=4\sqrt{\tan^2\theta}\\&=4\tan\theta.\end{aligned}"></div><p>Elegimos una rama donde <span data-tex="\tan\theta>0"></span>: <span data-tex="\theta\in]0,\frac\pi2["></span> o <span data-tex="\theta\in]\pi,\frac{3\pi}{2}["></span>.</p></div>
        <div class="step"><strong>Paso 3. Simplificar el integrando.</strong><div class="math" data-tex="\begin{aligned}&\int\frac{4\sec\theta\tan\theta}{16\sec^2\theta\cdot4\tan\theta}\,d\theta\\&\qquad=\frac1{16}\int\cos\theta\,d\theta.\end{aligned}"></div></div>
        <div class="step"><strong>Paso 4. Integrar.</strong><div class="math" data-tex="\frac1{16}\int\cos\theta\,d\theta=\frac1{16}\operatorname{sen}\theta+C"></div></div>
      </div>`},
    {id:'ejemplo-secante-final',groupId:'caso-secante',groupTitle:'Sustitución con secante',navTitle:'Regresar a x',title:'Ejemplo',body:String.raw`
      <p><strong>Enunciado.</strong> Regresar a la variable <span data-tex="x"></span> en la integral:</p>
      <div class="math" data-tex="\int\frac{dx}{x^2\sqrt{x^2-16}}"></div>
      <div class="step-list">
        <div class="step"><strong>Paso 1. Recuperar las razones trigonométricas.</strong><p>De <span data-tex="x=4\sec\theta"></span> se obtiene <span data-tex="\sec\theta=x/4"></span> y <span data-tex="\cos\theta=4/x"></span>.</p></div>
        <div class="step"><strong>Paso 2. Expresar el seno en términos de <span data-tex="x"></span>.</strong><p>Por la identidad <span data-tex="\operatorname{sen}^2\theta+\cos^2\theta=1"></span>, y respetando la rama elegida:</p><div class="math" data-tex="\begin{aligned}\operatorname{sen}\theta&=\frac{\sqrt{x^2-16}}{x}.\end{aligned}"></div><p>La expresión tiene el signo adecuado tanto si <span data-tex="x>4"></span> como si <span data-tex="x<-4"></span>.</p></div>
        <div class="step"><strong>Paso 3. Sustituir en la primitiva.</strong><div class="math" data-tex="\frac1{16}\operatorname{sen}\theta+C=\frac{\sqrt{x^2-16}}{16x}+C"></div></div>
      </div>
      <div class="result-box"><strong>Resultado.</strong><div class="math" data-tex="\boxed{\int\frac{dx}{x^2\sqrt{x^2-16}}=\frac{\sqrt{x^2-16}}{16x}+C}"></div><p>Válido en cada intervalo del dominio <span data-tex="]-\infty,-4[\ \cup\ ]4,+\infty["></span>.</p></div>`,type:'example'},
    {id:'ejercicios-secante',groupId:'caso-secante',groupTitle:'Sustitución con secante',navTitle:'Ejercicios',title:'Ejercicios',type:'check',questions:[
      {id:'q-secante-identidad',prompt:String.raw`<p>Para simplificar <span data-tex="\sqrt{x^2-16}"></span> con <span data-tex="x=4\sec\theta"></span>, ¿qué identidad trigonométrica se necesita?</p>`,choices:[
        {id:'si-a',html:String.raw`<span data-tex="1+\sec^2\theta=\tan^2\theta"></span>`},
        {id:'si-b',html:String.raw`<span data-tex="\operatorname{sen}^2\theta+\cos^2\theta=0"></span>`},
        {id:'si-c',html:String.raw`<span data-tex="\sec^2\theta-1=\tan^2\theta"></span>`},
        {id:'si-d',html:String.raw`<span data-tex="1-\sec^2\theta=\tan^2\theta"></span>`}],correctId:'si-c',
       hint:String.raw`Tras sustituir aparece <span data-tex="16(\sec^2\theta-1)"></span>.`,
       explanation:String.raw`<p>La identidad <span data-tex="\sec^2\theta-1=\tan^2\theta"></span> convierte la raíz en <span data-tex="4|\tan\theta|"></span>; se elige una rama donde <span data-tex="\tan\theta>0"></span>.</p>`},
      {id:'q-signo-secante',prompt:String.raw`<p>Si <span data-tex="x=4\sec\theta"></span> y se trabaja con <span data-tex="x<-4"></span>, ¿por qué debe cuidarse el signo al regresar de <span data-tex="\theta"></span> a <span data-tex="x"></span>?</p>`,choices:[
        {id:'ss-a',html:String.raw`Porque la raíz <span data-tex="\sqrt{x^2-16}"></span> es negativa si <span data-tex="x<0"></span>.`},
        {id:'ss-b',html:String.raw`Porque <span data-tex="\sqrt{\tan^2\theta}=|\tan\theta|"></span> y la rama de <span data-tex="\theta"></span> determina el signo de las razones trigonométricas.`},
        {id:'ss-c',html:String.raw`Porque <span data-tex="x^2"></span> cambia de signo para valores negativos de <span data-tex="x"></span>.`},
        {id:'ss-d',html:String.raw`Porque <span data-tex="\sec\theta"></span> siempre es positiva.`}],correctId:'ss-b',
       hint:String.raw`La raíz cuadrada representa el valor no negativo; las razones trigonométricas sí pueden tener signo.`,
       explanation:String.raw`<p>Siempre se cumple <span data-tex="\sqrt{\tan^2\theta}=|\tan\theta|"></span>. Para <span data-tex="x<-4"></span> se utiliza una rama con secante negativa, y las fórmulas deben conservar sus signos. Así se obtiene <span data-tex="\operatorname{sen}\theta=\sqrt{x^2-16}/x"></span>.</p>`}
    ]},
    {id:'cierre',groupId:'cierre',groupTitle:'Síntesis y cierre',navTitle:'Cierre',title:'Síntesis y cierre',type:'closing',body:String.raw`
      <p>La sustitución trigonométrica permite simplificar radicales mediante identidades del seno, la tangente y la secante. El paso esencial es <strong>transformar tanto el integrando como el diferencial</strong> y después regresar a la variable original.</p>
      <div class="definition"><strong>Para recordar:</strong>
        <div class="math" data-tex="\sqrt{a^2-b^2x^2}\quad\longrightarrow\quad x=\frac ab\operatorname{sen}\theta"></div>
        <div class="math" data-tex="\sqrt{a^2+b^2x^2}\quad\longrightarrow\quad x=\frac ab\tan\theta"></div>
        <div class="math" data-tex="\sqrt{b^2x^2-a^2}\quad\longrightarrow\quad x=\frac ab\sec\theta"></div>
      </div>
      <p>Recuerda verificar el intervalo de sustitución, el signo de las raíces, las identidades trigonométricas y la constante <span data-tex="C"></span> al finalizar la integración.</p>
      <p>Para registrar la finalización de este recurso, pulsa <strong>Finalizar</strong>.</p>`}
  ]
};
