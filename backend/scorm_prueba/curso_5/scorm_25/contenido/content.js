/* OEV · Guía 2, Regla de L'Hôpital. Contenidos propios del apartado 3. */
window.OEV_CONTENT = {
  courseId: 'oev-bain075-guia02-regla-lhopital-20261026',
  contentVersion: '1',
  title: 'Regla de L’Hôpital',
  screens: [
    {
      id:'inicio',groupId:'inicio',groupTitle:'Introducción',title:'Regla de L’Hôpital',type:'intro',
      lead:'Aprende a reconocer cuándo puede utilizarse esta regla y cómo resolver límites indeterminados.',
      body:String.raw`
        <p>Al calcular un límite, algunas expresiones no permiten obtener un resultado mediante sustitución directa. La <strong>regla de L’Hôpital</strong> utiliza derivadas para estudiar ciertos cocientes indeterminados.</p>
        <div class="callout"><strong>Al finalizar podrás:</strong><ul>
          <li>Reconocer las formas indeterminadas y verificar las condiciones de aplicación.</li>
          <li>Derivar separadamente el numerador y el denominador cuando corresponda.</li>
          <li>Identificar cuándo hay que repetir la regla y cuándo no se debe utilizar.</li>
          <li>Transformar diferencias, productos y potencias indeterminadas para estudiar sus límites.</li>
        </ul></div>`
    },
    {
      id:'regla',groupId:'fundamentos',groupTitle:'La regla y sus condiciones',navTitle:'Condiciones',title:'Regla de L’Hôpital',type:'theory',
      body:String.raw`
        <p>Sean <span data-tex="f"></span> y <span data-tex="g"></span> funciones derivables en una vecindad reducida del punto al que se aproxima <span data-tex="x"></span>, y supongamos que <span data-tex="g'(x)\ne0"></span> allí.</p>
        <div class="definition"><strong>Regla de L’Hôpital</strong>
          <p>Si el cociente presenta una indeterminación de tipo <span data-tex="\dfrac{0}{0}"></span> o <span data-tex="\dfrac{\infty}{\infty}"></span> y existe el límite del cociente de las derivadas (finito o infinito), entonces:</p>
          <div class="math" data-tex="\boxed{\lim_{x\to a}\frac{f(x)}{g(x)}=\lim_{x\to a}\frac{f'(x)}{g'(x)}}"></div>
        </div>
        <p><strong>Antes de utilizarla:</strong> examina por separado el límite del numerador y del denominador. Verifica que la forma sea una de las admitidas.</p>
        <div class="observation"><strong>Importante.</strong> Se deriva <strong>por separado</strong> el numerador y el denominador: no se aplica la regla de derivación de un cociente. Si la nueva expresión sigue siendo indeterminada, puedes volver a aplicar L’Hôpital, siempre que se cumplan sus condiciones.</div>
        <p>La regla también puede utilizarse en límites laterales y cuando <span data-tex="x\to+\infty"></span> o <span data-tex="x\to-\infty"></span>.</p>`
    },
    {
      id:'ejemplo-coseno',groupId:'fundamentos',groupTitle:'La regla y sus condiciones',navTitle:'Ejemplo: primera aplicación',title:'Ejemplo',type:'example',
      body:String.raw`
        <p><strong>Enunciado.</strong> Calcula el límite:</p>
        <div class="math" data-tex="\lim_{x\to0}\frac{1-\cos x}{x}"></div>
        <p><strong>Estrategia.</strong> Verificar la forma indeterminada y derivar numerador y denominador por separado.</p>
        <div class="step-list">
          <div class="step"><strong>Paso 1. Verificar la indeterminación.</strong>
            <div class="math" data-tex="1-\cos0=0,\qquad x\to0"></div>
            <p>Se obtiene la forma <span data-tex="\frac00"></span>.</p></div>
          <div class="step"><strong>Paso 2. Aplicar la regla.</strong>
            <div class="math" data-tex="\lim_{x\to0}\frac{(1-\cos x)'}{(x)'}=\lim_{x\to0}\frac{\sin x}{1}"></div>
            <p>La derivada de <span data-tex="1-\cos x"></span> es <span data-tex="\sin x"></span>; la de <span data-tex="x"></span> es <span data-tex="1"></span>.</p></div>
          <div class="step"><strong>Paso 3. Evaluar el límite resultante.</strong>
            <div class="math" data-tex="\lim_{x\to0}\sin x=\sin0=0"></div></div>
        </div>
        <div class="result-box"><strong>Resultado.</strong><div class="math" data-tex="\boxed{\lim_{x\to0}\frac{1-\cos x}{x}=0}"></div></div>`
    },
    {
      id:'ejemplo-trig-repetida',groupId:'fundamentos',groupTitle:'La regla y sus condiciones',navTitle:'Ejemplo: aplicación repetida',title:'Ejemplo',type:'example',
      body:String.raw`
        <p><strong>Enunciado.</strong> Calcula:</p>
        <div class="math" data-tex="\lim_{x\to0}\frac{\tan x-\sin x}{\sin^3x}"></div>
        <p><strong>Estrategia.</strong> Aplicar L’Hôpital y comprobar nuevamente si persiste la indeterminación.</p>
        <div class="step-list">
          <div class="step"><strong>Paso 1. Verificar los límites.</strong>
            <div class="math" data-tex="\lim_{x\to0}(\tan x-\sin x)=0"></div>
            <div class="math" data-tex="\lim_{x\to0}\sin^3x=0"></div>
            <p>Se tiene la forma <span data-tex="\frac00"></span>.</p></div>
          <div class="step"><strong>Paso 2. Derivar por separado.</strong>
            <div class="math" data-tex="\lim_{x\to0}\frac{\sec^2x-\cos x}{3\sin^2x\cos x}"></div>
            <p>Usando <span data-tex="\sec^2x=\frac1{\cos^2x}"></span>, se obtiene:</p>
            <div class="math" data-tex="\lim_{x\to0}\frac{1-\cos^3x}{3\sin^2x\cos^3x}"></div>
            <p>Este cociente todavía presenta la forma <span data-tex="\frac00"></span>.</p></div>
          <div class="step"><strong>Paso 3. Aplicar L’Hôpital nuevamente.</strong>
            <div class="math" data-tex="\lim_{x\to0}\frac{3\cos^2x\sin x}{6\sin x\cos^4x-9\sin^3x\cos^2x}"></div>
            <p>Factoriza y simplifica los factores comunes para <span data-tex="x\ne0"></span> suficientemente cercano a cero:</p>
            <div class="math" data-tex="\lim_{x\to0}\frac{1}{2\cos^2x-3\sin^2x}"></div></div>
          <div class="step"><strong>Paso 4. Sustituir.</strong>
            <div class="math" data-tex="\frac{1}{2\cos^20-3\sin^20}=\frac12"></div></div>
        </div>
        <div class="result-box"><strong>Resultado.</strong><div class="math" data-tex="\boxed{\lim_{x\to0}\frac{\tan x-\sin x}{\sin^3x}=\frac12}"></div></div>`
    },
    {
      id:'ejercicios-regla',groupId:'fundamentos',groupTitle:'La regla y sus condiciones',navTitle:'Ejercicios',title:'Ejercicios',type:'check',questions:[
        {id:'condicion-00',prompt:String.raw`Considera <span data-tex="\lim_{x\to a}\frac{f(x)}{g(x)}"></span>, con <span data-tex="f"></span> y <span data-tex="g"></span> derivables cerca de <span data-tex="a"></span>. ¿Qué información permite identificar la indeterminación <span data-tex="\frac00"></span>?`,
          choices:[
            {id:'ambos-cero',html:String.raw`<span data-tex="\lim_{x\to a}f(x)=0"></span> y <span data-tex="\lim_{x\to a}g(x)=0"></span>.`},
            {id:'solo-den',html:String.raw`Solo <span data-tex="\lim_{x\to a}g(x)=0"></span>.`},
            {id:'ambos-uno',html:String.raw`Ambos límites son iguales a <span data-tex="1"></span>.`},
            {id:'uno-infinito',html:String.raw`El numerador tiende a <span data-tex="1"></span> y el denominador a <span data-tex="+\infty"></span>.`}
          ],correctId:'ambos-cero',hint:String.raw`Observa qué valor debe aproximar cada parte del cociente para obtener <span data-tex="\frac00"></span>.`,explanation:String.raw`La forma <span data-tex="\frac00"></span> aparece cuando el numerador y el denominador tienden ambos a cero. Eso permite verificar la forma; también deben comprobarse las demás condiciones para aplicar la regla.`},
        {id:'no-cociente',prompt:String.raw`Si se cumplen las condiciones para aplicar L’Hôpital a <span data-tex="\lim_{x\to a}\frac{f(x)}{g(x)}"></span>, ¿qué cociente se estudia?`,
          choices:[
            {id:'deriv-prod',html:String.raw`<span data-tex="\frac{f'(x)g(x)-f(x)g'(x)}{g^2(x)}"></span>.`},
            {id:'solo-numerador',html:String.raw`<span data-tex="\frac{f'(x)}{g(x)}"></span>.`},
            {id:'separado',html:String.raw`<span data-tex="\frac{f'(x)}{g'(x)}"></span>.`},
            {id:'inversa',html:String.raw`<span data-tex="\frac{g'(x)}{f'(x)}"></span>.`}
          ],correctId:'separado',hint:String.raw`La regla no consiste en derivar la función cociente: se deriva cada función por separado.`,explanation:String.raw`Se estudia <span data-tex="\lim_{x\to a}\frac{f'(x)}{g'(x)}"></span>, siempre que las hipótesis se satisfagan y el nuevo límite exista (finito o infinito).`}
      ]
    },
    {
      id:'limites-infinitos',groupId:'otros-casos',groupTitle:'Límites al infinito y límites laterales',navTitle:'Tipos de límite',title:'Otras situaciones de aplicación',type:'theory',
      body:String.raw`
        <p>La forma <span data-tex="\frac{\infty}{\infty}"></span> también permite emplear L’Hôpital cuando se cumplen sus condiciones. Los signos de los infinitos pueden ser distintos.</p>
        <div class="definition"><strong>Aplicación a distintos acercamientos</strong>
          <div class="math" data-tex="x\to a^+,\qquad x\to a^-,\qquad x\to+\infty,\qquad x\to-\infty"></div>
          <p>El procedimiento sigue siendo verificar la forma del cociente y después derivar ambas funciones por separado.</p>
        </div>
        <div class="observation"><strong>Importante.</strong> Un denominador que tiende a cero no convierte automáticamente una expresión en <span data-tex="\frac00"></span> o <span data-tex="\frac\infty\infty"></span>. Por ejemplo, si el numerador tiende a un número no nulo, no se cumple ninguna de estas formas.</div>`
    },
    {
      id:'ejemplo-log-cot',groupId:'otros-casos',groupTitle:'Límites al infinito y límites laterales',navTitle:'Ejemplo: límite lateral',title:'Ejemplo',type:'example',
      body:String.raw`
        <p><strong>Enunciado.</strong> Calcula el límite lateral:</p>
        <div class="math" data-tex="\lim_{x\to0^+}\frac{\ln x}{\cot x}"></div>
        <p><strong>Estrategia.</strong> Identificar la forma infinita y utilizar L’Hôpital, evaluando si es necesario repetirla.</p>
        <div class="step-list">
          <div class="step"><strong>Paso 1. Verificar la forma.</strong>
            <div class="math" data-tex="\lim_{x\to0^+}\ln x=-\infty"></div>
            <div class="math" data-tex="\lim_{x\to0^+}\cot x=+\infty"></div>
            <p>Corresponde a una forma del tipo <span data-tex="\frac{\infty}{\infty}"></span>.</p></div>
          <div class="step"><strong>Paso 2. Derivar numerador y denominador.</strong>
            <div class="math" data-tex="\lim_{x\to0^+}\frac{1/x}{-\csc^2x}"></div>
            <p>Reescribe la expresión utilizando <span data-tex="\csc^2x=\frac1{\sin^2x}"></span>:</p>
            <div class="math" data-tex="-\lim_{x\to0^+}\frac{\sin^2x}{x}"></div></div>
          <div class="step"><strong>Paso 3. Aplicar nuevamente la regla.</strong>
            <p>Se mantiene la forma <span data-tex="\frac00"></span>. Por lo tanto:</p>
            <div class="math" data-tex="-\lim_{x\to0^+}\frac{2\sin x\cos x}{1}=0"></div></div>
        </div>
        <div class="result-box"><strong>Resultado.</strong><div class="math" data-tex="\boxed{\lim_{x\to0^+}\frac{\ln x}{\cot x}=0}"></div></div>`
    },
    {
      id:'ejemplo-exponencial-infinito',groupId:'otros-casos',groupTitle:'Límites al infinito y límites laterales',navTitle:'Ejemplo: revisar hipótesis',title:'Ejemplo',type:'example',
      body:String.raw`
        <p><strong>Enunciado.</strong> Determina el límite:</p>
        <div class="math" data-tex="\lim_{x\to+\infty}\frac{e^x}{x^{-2}}"></div>
        <p><strong>Estrategia.</strong> Antes de utilizar L’Hôpital, comprobar si la forma del cociente es realmente indeterminada.</p>
        <div class="step-list">
          <div class="step"><strong>Paso 1. Revisar los límites por separado.</strong>
            <div class="math" data-tex="\lim_{x\to+\infty}e^x=+\infty"></div>
            <div class="math" data-tex="\lim_{x\to+\infty}x^{-2}=0^+"></div>
            <p>El cociente no tiene forma <span data-tex="\frac\infty\infty"></span>: <strong>no corresponde aplicar directamente L’Hôpital</strong>.</p></div>
          <div class="step"><strong>Paso 2. Reescribir el cociente.</strong>
            <div class="math" data-tex="\frac{e^x}{x^{-2}}=x^2e^x"></div>
            <p>Cuando <span data-tex="x\to+\infty"></span>, ambos factores son positivos y crecen sin cota.</p></div>
          <div class="step"><strong>Paso 3. Concluir.</strong>
            <div class="math" data-tex="\lim_{x\to+\infty}x^2e^x=+\infty"></div></div>
        </div>
        <div class="observation"><strong>Importante.</strong> El exponente negativo del denominador determina la técnica. Confundir <span data-tex="x^{-2}"></span> con <span data-tex="x^2"></span> haría aplicar L’Hôpital a una expresión que no cumple sus hipótesis.</div>
        <div class="result-box"><strong>Resultado.</strong><div class="math" data-tex="\boxed{\lim_{x\to+\infty}\frac{e^x}{x^{-2}}=+\infty}"></div></div>`
    },
    {
      id:'ejemplo-no-aplica',groupId:'otros-casos',groupTitle:'Límites al infinito y límites laterales',navTitle:'Ejemplo: sin indeterminación',title:'Ejemplo',type:'example',
      body:String.raw`
        <p><strong>Enunciado.</strong> Determina:</p>
        <div class="math" data-tex="\lim_{x\to\pi}\frac{\sin x}{1-\cos x}"></div>
        <p><strong>Estrategia.</strong> Comprobar si hace falta alguna regla adicional antes de derivar.</p>
        <div class="step-list">
          <div class="step"><strong>Paso 1. Evaluar por separado.</strong>
            <div class="math" data-tex="\sin\pi=0,\qquad 1-\cos\pi=2"></div>
            <p>El denominador no tiende a cero.</p></div>
          <div class="step"><strong>Paso 2. Sustituir directamente.</strong>
            <div class="math" data-tex="\lim_{x\to\pi}\frac{\sin x}{1-\cos x}=\frac{0}{2}=0"></div></div>
        </div>
        <div class="result-box"><strong>Resultado.</strong><div class="math" data-tex="\boxed{\lim_{x\to\pi}\frac{\sin x}{1-\cos x}=0}"></div></div>
        <div class="observation"><strong>Importante.</strong> Aplicar L’Hôpital aquí sería incorrecto. Siempre debes comprobar primero la indeterminación.</div>`
    },
    {
      id:'ejercicios-hipotesis',groupId:'otros-casos',groupTitle:'Límites al infinito y límites laterales',navTitle:'Ejercicios',title:'Ejercicios',type:'check',questions:[
        {id:'no-aplicacion',prompt:String.raw`Para <span data-tex="\lim_{x\to\pi}\frac{\sin x}{1-\cos x}"></span>, ¿qué procedimiento corresponde primero?`,choices:[
          {id:'dos-lh',html:'Aplicar L’Hôpital dos veces.'},
          {id:'sustitucion',html:String.raw`Sustituir directamente porque el denominador tiende a <span data-tex="2\ne0"></span>.`},
          {id:'infinito',html:String.raw`Considerar el límite una forma <span data-tex="\frac\infty\infty"></span>.`},
          {id:'derivar-porque-cero',html:'Derivar porque el numerador tiende a cero.'}
        ],correctId:'sustitucion',hint:'Calcula mentalmente el valor de seno y coseno en el punto indicado.',explanation:String.raw`<span data-tex="\sin\pi=0"></span> y <span data-tex="1-\cos\pi=2"></span>, de modo que el límite es <span data-tex="0/2=0"></span>. No hay indeterminación.`},
        {id:'repetir-lhopital',prompt:String.raw`Tras aplicar L’Hôpital a un cociente con forma <span data-tex="\frac00"></span>, el nuevo cociente también tiene forma <span data-tex="\frac00"></span>. ¿Qué puedes hacer?`,choices:[
          {id:'parar-cero',html:'Concluir automáticamente que el límite vale cero.'},
          {id:'producto',html:'Multiplicar las derivadas obtenidas.'},
          {id:'repetir-sin-cond',html:'Repetir L’Hôpital sin revisar ninguna condición.'},
          {id:'revisar-repetir',html:'Comprobar de nuevo las hipótesis y, si se satisfacen, volver a aplicar la regla.'}
        ],correctId:'revisar-repetir',hint:'La regla puede aplicarse más de una vez, pero sus condiciones deben seguir cumpliéndose.',explanation:'Se puede aplicar L’Hôpital nuevamente si persiste una forma admitida y se cumplen las hipótesis correspondientes en esta nueva etapa.'}
      ]
    },
    {
      id:'diferencias',groupId:'diferencias',groupTitle:'Diferencias indeterminadas',navTitle:'Transformación',title:'Diferencias indeterminadas',type:'theory',
      body:String.raw`
        <p>Cuando dos términos crecen sin límite, una diferencia puede dar lugar a la forma indeterminada <span data-tex="\infty-\infty"></span>.</p>
        <div class="definition"><strong>Procedimiento</strong>
          <p>Antes de utilizar L’Hôpital, transforma la diferencia en un <strong>cociente</strong> mediante operaciones algebraicas. Según las expresiones, puede ser útil buscar denominador común, racionalizar o factorizar.</p>
          <div class="math" data-tex="\infty-\infty\quad\longrightarrow\quad\frac00\ \text{o}\ \frac\infty\infty"></div>
        </div>
        <p>Una vez obtenido el cociente, revisa de nuevo sus límites y las hipótesis de la regla.</p>`
    },
    {
      id:'ejemplo-diferencia',groupId:'diferencias',groupTitle:'Diferencias indeterminadas',navTitle:'Ejemplo',title:'Ejemplo',type:'example',
      body:String.raw`
        <p><strong>Enunciado.</strong> Calcula:</p>
        <div class="math" data-tex="\lim_{x\to0^+}\left(\frac1x-\frac1{e^x-1}\right)"></div>
        <p><strong>Estrategia.</strong> Transformar la diferencia <span data-tex="+\infty-\infty"></span> en un cociente y luego aplicar la regla.</p>
        <div class="step-list">
          <div class="step"><strong>Paso 1. Reunir las fracciones.</strong>
            <div class="math" data-tex="\frac1x-\frac1{e^x-1}=\frac{e^x-1-x}{x(e^x-1)}"></div>
            <p>Ahora el cociente presenta la forma <span data-tex="\frac00"></span>.</p></div>
          <div class="step"><strong>Paso 2. Aplicar L’Hôpital.</strong>
            <div class="math" data-tex="\lim_{x\to0^+}\frac{e^x-1}{e^x-1+xe^x}"></div>
            <p>El nuevo cociente sigue siendo de tipo <span data-tex="\frac00"></span>.</p></div>
          <div class="step"><strong>Paso 3. Aplicar nuevamente la regla.</strong>
            <div class="math" data-tex="\lim_{x\to0^+}\frac{e^x}{e^x(2+x)}"></div>
            <div class="math" data-tex="\lim_{x\to0^+}\frac1{2+x}=\frac12"></div></div>
        </div>
        <div class="result-box"><strong>Resultado.</strong><div class="math" data-tex="\boxed{\lim_{x\to0^+}\left(\frac1x-\frac1{e^x-1}\right)=\frac12}"></div></div>`
    },
    {
      id:'ejercicio-diferencia',groupId:'diferencias',groupTitle:'Diferencias indeterminadas',navTitle:'Ejercicio',title:'Ejercicio',type:'check',question:{
        id:'diferencia-primero',prompt:String.raw`Si <span data-tex="\lim_{x\to a}f(x)=+\infty"></span> y <span data-tex="\lim_{x\to a}g(x)=+\infty"></span>, ¿qué conviene hacer para estudiar <span data-tex="\lim_{x\to a}[f(x)-g(x)]"></span> mediante L’Hôpital?`,
        choices:[
          {id:'derivar-resta',html:String.raw`Aplicar L’Hôpital directamente a <span data-tex="f(x)-g(x)"></span>.`},
          {id:'concluir-cero',html:String.raw`Concluir que <span data-tex="+\infty-\infty=0"></span>.`},
          {id:'transforma',html:String.raw`Transformar la diferencia en un cociente con forma <span data-tex="\frac00"></span> o <span data-tex="\frac\infty\infty"></span>.`},
          {id:'solo-f',html:String.raw`Calcular únicamente <span data-tex="\lim_{x\to a}f(x)"></span>.`}
        ],correctId:'transforma',hint:'La regla se aplica a cocientes indeterminados, no directamente a una resta.',explanation:String.raw`Primero se reescribe <span data-tex="f(x)-g(x)"></span> como un cociente mediante un procedimiento algebraico; solo entonces se comprueban las condiciones de L’Hôpital.`}
    },
    {
      id:'productos',groupId:'productos',groupTitle:'Productos indeterminados',navTitle:'Transformación',title:'Productos indeterminados',type:'theory',
      body:String.raw`
        <p>Si un factor tiende a cero y otro crece sin límite, aparece la forma indeterminada <span data-tex="0\cdot\infty"></span>.</p>
        <div class="definition"><strong>Reescritura como cociente</strong>
          <div class="math" data-tex="f(x)\,g(x)=\frac{f(x)}{1/g(x)}"></div>
          <div class="math" data-tex="\text{o bien}\qquad f(x)\,g(x)=\frac{g(x)}{1/f(x)}"></div>
          <p>Escoge la forma que produzca un cociente apropiado para aplicar L’Hôpital.</p>
        </div>
        <div class="observation"><strong>Importante.</strong> La regla no se aplica directamente a un producto. Primero debes obtener un cociente y comprobar su indeterminación.</div>`
    },
    {
      id:'ejemplo-producto',groupId:'productos',groupTitle:'Productos indeterminados',navTitle:'Ejemplo',title:'Ejemplo',type:'example',
      body:String.raw`
        <p><strong>Enunciado.</strong> Calcula:</p>
        <div class="math" data-tex="\lim_{x\to0^+}\sin x\,\ln x"></div>
        <p><strong>Estrategia.</strong> Convertir la forma <span data-tex="0\cdot(-\infty)"></span> en un cociente.</p>
        <div class="step-list">
          <div class="step"><strong>Paso 1. Reescribir como cociente.</strong>
            <div class="math" data-tex="\sin x\,\ln x=\frac{\ln x}{\csc x}"></div>
            <p>Cuando <span data-tex="x\to0^+"></span>, el cociente tiene forma <span data-tex="\frac{-\infty}{+\infty}"></span>.</p></div>
          <div class="step"><strong>Paso 2. Aplicar L’Hôpital.</strong>
            <div class="math" data-tex="\lim_{x\to0^+}\frac{1/x}{-\csc x\cot x}"></div>
            <p>Usando las identidades trigonométricas, se obtiene:</p>
            <div class="math" data-tex="-\lim_{x\to0^+}\frac{\sin^2x}{x\cos x}"></div></div>
          <div class="step"><strong>Paso 3. Aplicar nuevamente L’Hôpital.</strong>
            <p>La nueva expresión presenta <span data-tex="\frac00"></span>. Por lo tanto:</p>
            <div class="math" data-tex="-\lim_{x\to0^+}\frac{2\sin x\cos x}{\cos x-x\sin x}=0"></div></div>
        </div>
        <div class="result-box"><strong>Resultado.</strong><div class="math" data-tex="\boxed{\lim_{x\to0^+}\sin x\,\ln x=0}"></div></div>`
    },
    {
      id:'ejercicio-producto',groupId:'productos',groupTitle:'Productos indeterminados',navTitle:'Ejercicio',title:'Ejercicio',type:'check',question:{
        id:'producto-transformar',prompt:String.raw`Sean <span data-tex="\lim_{x\to a}f(x)=0"></span> y <span data-tex="\lim_{x\to a}g(x)=+\infty"></span>. ¿Cuál de las siguientes formas puede utilizarse para estudiar el producto <span data-tex="f(x)g(x)"></span> mediante L’Hôpital?`,
        choices:[
          {id:'sumar',html:String.raw`<span data-tex="f(x)+g(x)"></span>.`},
          {id:'cociente-bien',html:String.raw`<span data-tex="\dfrac{g(x)}{1/f(x)}"></span>.`},
          {id:'derivar-prod',html:String.raw`<span data-tex="f'(x)g(x)+f(x)g'(x)"></span> sin verificar límites.`},
          {id:'invertir-ambos',html:String.raw`<span data-tex="\dfrac1{f(x)g(x)}"></span> como resultado final.`}
        ],correctId:'cociente-bien',hint:'Reescribe el producto como un cociente sin cambiar su valor.',explanation:String.raw`Como <span data-tex="\frac{g(x)}{1/f(x)}=f(x)g(x)"></span> donde tiene sentido la expresión, se obtiene un cociente candidato para L’Hôpital. Antes de aplicarla, se revisan sus límites y demás condiciones.`}
    },
    {
      id:'potencias',groupId:'potencias',groupTitle:'Potencias indeterminadas',navTitle:'Transformación',title:'Potencias indeterminadas',type:'theory',
      body:String.raw`
        <p>Cuando la base y el exponente dependen de <span data-tex="x"></span>, pueden aparecer las formas indeterminadas:</p>
        <div class="definition"><div class="math" data-tex="0^0\qquad 1^\infty\qquad \infty^0"></div>
          <p>Estas expresiones no son cocientes, por lo que <strong>no se puede aplicar directamente L’Hôpital</strong>.</p></div>
        <p>Si <span data-tex="f(x)>0"></span> cerca del punto estudiado, considera:</p>
        <div class="math" data-tex="y=[f(x)]^{g(x)}"></div>
        <div class="math" data-tex="\ln y=g(x)\ln f(x)"></div>
        <p>Luego se estudia el límite de <span data-tex="\ln y"></span>. Si la expresión es un producto indeterminado, se transforma en cociente.</p>
        <div class="definition"><strong>Recuperación del límite</strong>
          <div class="math" data-tex="\lim_{x\to a}\ln y=L\quad\Longrightarrow\quad\lim_{x\to a}y=e^L"></div>
          <p>Se utiliza la continuidad de la función exponencial.</p></div>`
    },
    {
      id:'ejemplo-potencia-cero',groupId:'potencias',groupTitle:'Potencias indeterminadas',navTitle:'Ejemplo: potencia cerca de 1',title:'Ejemplo',type:'example',
      body:String.raw`
        <p><strong>Enunciado.</strong> Obtén:</p>
        <div class="math" data-tex="\lim_{x\to0^+}(e^x-x)^{x^{-2}}"></div>
        <p><strong>Estrategia.</strong> Es una forma <span data-tex="1^\infty"></span>. Utiliza logaritmo natural para convertir la potencia en una expresión que pueda abordarse mediante L’Hôpital.</p>
        <div class="step-list">
          <div class="step"><strong>Paso 1. Introducir la función y aplicar logaritmo.</strong>
            <div class="math" data-tex="y=(e^x-x)^{x^{-2}}"></div>
            <div class="math" data-tex="\ln y=\frac{\ln(e^x-x)}{x^2}"></div>
            <p>La nueva expresión presenta la forma <span data-tex="\frac00"></span> cuando <span data-tex="x\to0^+"></span>.</p></div>
          <div class="step"><strong>Paso 2. Aplicar L’Hôpital.</strong>
            <div class="math" data-tex="\lim_{x\to0^+}\frac{e^x-1}{2x(e^x-x)}"></div>
            <p>El cociente todavía tiene forma <span data-tex="\frac00"></span>.</p></div>
          <div class="step"><strong>Paso 3. Aplicar L’Hôpital nuevamente.</strong>
            <div class="math" data-tex="\lim_{x\to0^+}\frac{e^x}{2(e^x-x)+2x(e^x-1)}"></div>
            <div class="math" data-tex="\lim_{x\to0^+}\ln y=\frac{1}{2}"></div></div>
          <div class="step"><strong>Paso 4. Recuperar el límite de la potencia.</strong>
            <div class="math" data-tex="\lim_{x\to0^+}y=e^{1/2}"></div></div>
        </div>
        <div class="result-box"><strong>Resultado.</strong><div class="math" data-tex="\boxed{\lim_{x\to0^+}(e^x-x)^{x^{-2}}=\sqrt e}"></div></div>`
    },
    {
      id:'ejemplo-potencia-infinito',groupId:'potencias',groupTitle:'Potencias indeterminadas',navTitle:'Ejemplo: potencia al infinito',title:'Ejemplo',type:'example',
      body:String.raw`
        <p><strong>Enunciado.</strong> Calcula:</p>
        <div class="math" data-tex="\lim_{x\to+\infty}x^{1/x}"></div>
        <p><strong>Estrategia.</strong> Se presenta la forma <span data-tex="\infty^0"></span>, así que aplicaremos logaritmo natural.</p>
        <div class="step-list">
          <div class="step"><strong>Paso 1. Definir y y tomar logaritmo.</strong>
            <div class="math" data-tex="y=x^{1/x},\qquad \ln y=\frac{\ln x}{x}"></div></div>
          <div class="step"><strong>Paso 2. Aplicar L’Hôpital.</strong>
            <p>El cociente <span data-tex="\frac{\ln x}{x}"></span> tiene forma <span data-tex="\frac\infty\infty"></span>. Derivando numerador y denominador:</p>
            <div class="math" data-tex="\lim_{x\to+\infty}\ln y=\lim_{x\to+\infty}\frac{1/x}{1}=0"></div></div>
          <div class="step"><strong>Paso 3. Volver a la función original.</strong>
            <div class="math" data-tex="\lim_{x\to+\infty}y=e^0=1"></div></div>
        </div>
        <div class="result-box"><strong>Resultado.</strong><div class="math" data-tex="\boxed{\lim_{x\to+\infty}x^{1/x}=1}"></div></div>`
    },
    {
      id:'ejercicios-potencias',groupId:'potencias',groupTitle:'Potencias indeterminadas',navTitle:'Ejercicios',title:'Ejercicios',type:'check',questions:[
        {id:'potencias-log',prompt:String.raw`Para estudiar <span data-tex="\lim_{x\to a}[f(x)]^{g(x)}"></span> de tipo <span data-tex="1^\infty"></span>, con <span data-tex="f(x)>0"></span> cerca de <span data-tex="a"></span>, ¿qué transformación es apropiada?`,choices:[
          {id:'derivar-exponente',html:String.raw`Sustituir la potencia por <span data-tex="g'(x)"></span>.`},
          {id:'derivar-potencia',html:'Aplicar directamente L’Hôpital a la potencia.'},
          {id:'multiplicar',html:String.raw`Escribir <span data-tex="f(x)g(x)"></span> sin modificar nada más.`},
          {id:'log-potencia',html:String.raw`Definir <span data-tex="y=[f(x)]^{g(x)}"></span> y escribir <span data-tex="\ln y=g(x)\ln f(x)"></span>.`}
        ],correctId:'log-potencia',hint:'El logaritmo natural permite convertir un exponente variable en un producto.',explanation:String.raw`Como <span data-tex="f(x)>0"></span>, podemos escribir <span data-tex="\ln y=g(x)\ln f(x)"></span>. Se estudia ese límite y luego se recupera el de <span data-tex="y"></span> usando la función exponencial.`},
        {id:'potencias-volver',prompt:String.raw`Si <span data-tex="y(x)>0"></span> cerca de <span data-tex="a"></span> y <span data-tex="\lim_{x\to a}\ln y(x)=2"></span>, ¿qué límite tiene <span data-tex="y(x)"></span>?`,choices:[
          {id:'exp2',html:String.raw`<span data-tex="e^2"></span>.`},
          {id:'dos',html:String.raw`<span data-tex="2"></span>.`},
          {id:'cero',html:String.raw`<span data-tex="0"></span>.`},
          {id:'log2',html:String.raw`<span data-tex="\ln 2"></span>.`}
        ],correctId:'exp2',hint:'La función exponencial es la inversa del logaritmo natural.',explanation:String.raw`Como <span data-tex="y=e^{\ln y}"></span> para <span data-tex="y>0"></span>, y la exponencial es continua, se obtiene <span data-tex="\lim y=e^2"></span>.`}
      ]
    },
    {
      id:'cierre',groupId:'cierre',groupTitle:'Síntesis y cierre',title:'Síntesis y cierre',type:'closing',
      body:String.raw`
        <p>La regla de L’Hôpital permite calcular límites de cocientes que presentan las formas <span data-tex="\frac00"></span> o <span data-tex="\frac\infty\infty"></span>, bajo sus condiciones de aplicación.</p>
        <div class="definition"><strong>Para recordar:</strong>
          <div class="math" data-tex="\lim_{x\to a}\frac{f(x)}{g(x)}=\lim_{x\to a}\frac{f'(x)}{g'(x)}"></div>
          <p>Esta igualdad se utiliza <strong>solo cuando se verifican las hipótesis</strong> y existe el límite del nuevo cociente.</p>
          <ul>
            <li><strong>Diferencias <span data-tex="\infty-\infty"></span>:</strong> transformar en un cociente.</li>
            <li><strong>Productos <span data-tex="0\cdot\infty"></span>:</strong> transformar en un cociente.</li>
            <li><strong>Potencias <span data-tex="0^0,\ 1^\infty,\ \infty^0"></span>:</strong> utilizar logaritmos y luego recuperar el límite de la potencia.</li>
          </ul>
        </div>
        <p>Para registrar la finalización de este recurso, pulsa <strong>Finalizar</strong>.</p>`
    }
  ]
};
