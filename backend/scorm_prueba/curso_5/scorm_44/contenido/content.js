window.EXAM_STEPS = [
  {
    "section": "intro",
    "title": "Introducción",
    "question": "",
    "body": "<p>En este recurso pondremos en práctica la <strong>descomposición en fracciones parciales</strong> y el análisis de una <strong>integral impropia</strong> a partir del <strong>problema 5 del examen del primer semestre de 2026</strong>.</p><p>Lo resolveremos <strong>paso a paso</strong>, poniendo atención en cómo elegir la forma de la descomposición, determinar sus coeficientes y usarla para estudiar la convergencia de una integral con límite superior infinito.</p>",
    "phase": "introduccion",
    "formulas": [],
    "insight": "",
    "graph": false,
    "result": false
  },
  {
    "section": "exam",
    "title": "Problema 5",
    "question": "",
    "body": "<div class=\"exam-paper\" aria-label=\"Enunciado del problema 5 del examen BAIN075, primer semestre 2026\"><div class=\"exam-paper-line\"><strong>5.</strong><div>Considere la función</div></div><div class=\"math exam-paper-function\" data-tex=\"f(x)=\\dfrac{4x+7}{x(x+1)}\"></div><div class=\"exam-paper-questions\"><div><span>(a)</span><p>Realice la descomposición en suma de fracciones parciales de <span data-tex=\"f(x)\"></span>.</p></div><div><span>(b)</span><p>Analice la convergencia de <span data-tex=\"\\displaystyle\\int_1^{+\\infty} f(x)\\,dx\"></span>.</p></div></div></div><p class=\"exam-next\">El segundo apartado utiliza directamente el resultado del primero: la descomposición en fracciones parciales permite integrar la función mediante expresiones logarítmicas y luego estudiar el límite correspondiente.</p>",
    "phase": "examen",
    "formulas": [],
    "insight": "",
    "graph": false,
    "result": false
  },
  {
    "section": "a",
    "mode": "plan",
    "title": "(a) Descomposición en fracciones parciales",
    "question": "Realice la descomposición en suma de fracciones parciales.",
    "reading": "<p>El denominador está formado por dos factores lineales distintos, <span data-tex=\"x\"></span> y <span data-tex=\"x+1\"></span>. Debemos expresar la fracción original como una suma de dos fracciones más simples, una asociada a cada factor.</p>",
    "approach": "<p>Plantearemos una fracción con coeficiente constante sobre cada factor lineal. Luego multiplicaremos por el denominador común para eliminar las fracciones. Finalmente, evaluaremos la identidad resultante en los valores que anulan cada factor para determinar los coeficientes.</p>",
    "approachFormulas": [
      "\\frac{4x+7}{x(x+1)}=\\frac{A}{x}+\\frac{B}{x+1}",
      "4x+7=A(x+1)+Bx"
    ],
    "approachInsight": "Elegir los valores que anulan los factores permite hacer desaparecer uno de los términos y determinar cada coeficiente de forma directa."
  },
  {
    "section": "a",
    "mode": "solve",
    "title": "(a) Descomposición en fracciones parciales",
    "steps": [
      {
        "kind": "step",
        "heading": "Paso 1",
        "subtitle": "Plantear la descomposición",
        "question": "¿Qué forma debe tener la suma de fracciones parciales?",
        "body": "<p>Como el denominador tiene factores lineales distintos, asignamos una constante a cada uno de ellos.</p>",
        "formulas": [
          "\\frac{4x+7}{x(x+1)}=\\frac{A}{x}+\\frac{B}{x+1}"
        ],
        "insight": "Cada factor lineal distinto del denominador aporta una fracción parcial con numerador constante.",
        "graph": false
      },
      {
        "kind": "step",
        "heading": "Paso 2",
        "subtitle": "Eliminar los denominadores",
        "question": "¿Cómo obtenemos una identidad que permita calcular los coeficientes?",
        "body": "<p>Multiplicamos ambos lados por <span data-tex=\"x(x+1)\"></span>.</p>",
        "formulas": [
          "4x+7=A(x+1)+Bx"
        ],
        "insight": "Al eliminar los denominadores, la igualdad queda expresada como una identidad algebraica en la que podemos escoger valores convenientes de <span data-tex=\"x\"></span>.",
        "graph": false
      },
      {
        "kind": "step",
        "heading": "Paso 3",
        "subtitle": "Evaluar en <span data-tex=\"x=0\"></span>",
        "question": "¿Qué coeficiente se obtiene al anular el factor <span data-tex=\"x\"></span>?",
        "body": "<p>Sustituimos <span data-tex=\"x=0\"></span> en la identidad.</p>",
        "formulas": [
          "7=A",
          "A=7"
        ],
        "insight": "Con <span data-tex=\"x=0\"></span>, el término que contiene <span data-tex=\"B\"></span> se anula y queda determinado directamente <span data-tex=\"A\"></span>.",
        "graph": false
      },
      {
        "kind": "step",
        "heading": "Paso 4",
        "subtitle": "Evaluar en <span data-tex=\"x=-1\"></span>",
        "question": "¿Qué coeficiente se obtiene al anular el factor <span data-tex=\"x+1\"></span>?",
        "body": "<p>Ahora sustituimos <span data-tex=\"x=-1\"></span>.</p>",
        "formulas": [
          "-4+7=-B",
          "3=-B",
          "B=-3"
        ],
        "insight": "Con <span data-tex=\"x=-1\"></span>, el término que contiene <span data-tex=\"A\"></span> se anula y podemos despejar <span data-tex=\"B\"></span>.",
        "graph": false
      },
      {
        "kind": "conclusion",
        "heading": "Conclusión",
        "subtitle": "Escribir la descomposición obtenida",
        "question": "Sustituimos los dos coeficientes en la forma planteada.",
        "body": "<p>La función queda expresada como una suma de fracciones simples:</p>",
        "formulas": [
          "\\boxed{f(x)=\\frac{7}{x}-\\frac{3}{x+1}}"
        ],
        "insight": "Esta forma será la que utilizaremos en el apartado siguiente para integrar término a término.",
        "graph": false
      }
    ]
  },
  {
    "section": "b",
    "mode": "plan",
    "title": "(b) Integral impropia",
    "question": "Analice la convergencia de la integral impropia.",
    "reading": "<p>La integral es impropia porque su límite superior es <span data-tex=\"+\\infty\"></span>. Para decidir si converge, debemos reemplazar ese extremo por un valor finito <span data-tex=\"b\"></span>, integrar entre <span data-tex=\"1\"></span> y <span data-tex=\"b\"></span> y estudiar el límite cuando <span data-tex=\"b\\to+\\infty\"></span>.</p>",
    "approach": "<p>Usaremos la descomposición obtenida en el apartado anterior. Integraremos las dos fracciones, agruparemos los logaritmos y analizaremos el límite de la expresión resultante. Si el límite final es finito, la integral converge; si no lo es, diverge.</p>",
    "approachFormulas": [
      "\\int_1^{+\\infty}f(x)\\,dx=\\lim_{b\\to+\\infty}\\int_1^b\\left(\\frac7x-\\frac3{x+1}\\right)\\,dx"
    ],
    "approachInsight": "La convergencia de una integral impropia se decide a partir del límite de integrales definidas sobre intervalos finitos."
  },
  {
    "section": "b",
    "mode": "solve",
    "title": "(b) Integral impropia",
    "steps": [
      {
        "kind": "step",
        "heading": "Paso 1",
        "subtitle": "Escribir la integral como un límite",
        "question": "¿Cómo se interpreta el extremo <span data-tex=\"+\\infty\"></span>?",
        "body": "<p>Aplicamos la definición de integral impropia y utilizamos la descomposición del apartado anterior.</p>",
        "formulas": [
          "\\int_1^{+\\infty}f(x)\\,dx=\\lim_{b\\to+\\infty}\\int_1^b\\left(\\frac7x-\\frac3{x+1}\\right)\\,dx"
        ],
        "insight": "No se integra directamente hasta <span data-tex=\"+\\infty\"></span>; primero se trabaja con un extremo finito <span data-tex=\"b\"></span> y después se toma el límite.",
        "graph": false
      },
      {
        "kind": "step",
        "heading": "Paso 2",
        "subtitle": "Integrar las fracciones parciales",
        "question": "¿Qué obtenemos al integrar término a término?",
        "body": "<p>Las dos integrales producen logaritmos. Evaluamos la primitiva entre <span data-tex=\"1\"></span> y <span data-tex=\"b\"></span>.</p>",
        "formulas": [
          "\\int_1^b\\left(\\frac7x-\\frac3{x+1}\\right)\\,dx=\\left[7\\ln|x|-3\\ln|x+1|\\right]_1^b",
          "=7\\ln(b)-3\\ln(b+1)+3\\ln(2)"
        ],
        "insight": "En el intervalo de integración los argumentos de los logaritmos son positivos, por eso al evaluar podemos escribir <span data-tex=\"\\ln(b)\"></span> y <span data-tex=\"\\ln(b+1)\"></span> sin valores absolutos.",
        "graph": false
      },
      {
        "kind": "step",
        "heading": "Paso 3",
        "subtitle": "Agrupar los logaritmos",
        "question": "¿Cómo podemos preparar la expresión para estudiar el límite?",
        "body": "<p>Usamos las propiedades de los logaritmos para escribir los términos en una sola expresión.</p>",
        "formulas": [
          "7\\ln(b)-3\\ln(b+1)+3\\ln(2)=\\ln\\left(\\frac{b^7}{(b+1)^3}\\right)+\\ln(8)"
        ],
        "insight": "Agrupar los logaritmos permite concentrar el análisis en el comportamiento de <span data-tex=\"\\dfrac{b^7}{(b+1)^3}\"></span> cuando <span data-tex=\"b\\to+\\infty\"></span>.",
        "graph": false
      },
      {
        "kind": "step",
        "heading": "Paso 4",
        "subtitle": "Calcular el límite del argumento",
        "question": "¿Qué ocurre con <span data-tex=\"\\dfrac{b^7}{(b+1)^3}\"></span> cuando <span data-tex=\"b\\to+\\infty\"></span>?",
        "body": "<p>Dividimos numerador y denominador por <span data-tex=\"b^3\"></span>, como en el desarrollo del ejercicio.</p>",
        "formulas": [
          "\\lim_{b\\to+\\infty}\\frac{b^7}{(b+1)^3}=\\lim_{b\\to+\\infty}\\frac{b^4}{\\left(1+\\frac1b\\right)^3}=+\\infty"
        ],
        "insight": "El numerador <span data-tex=\"b^4\"></span> crece sin cota, mientras que <span data-tex=\"\\left(1+\\frac1b\\right)^3\\to1\"></span>.",
        "graph": false
      },
      {
        "kind": "step",
        "heading": "Paso 5",
        "subtitle": "Evaluar el límite de la integral",
        "question": "¿Qué implica ese comportamiento para la integral impropia?",
        "body": "<p>Sustituimos el resultado del límite en la expresión logarítmica.</p>",
        "formulas": [
          "\\lim_{b\\to+\\infty}\\int_1^b f(x)\\,dx=\\lim_{b\\to+\\infty}\\left[\\ln\\left(\\frac{b^7}{(b+1)^3}\\right)+\\ln(8)\\right]=+\\infty"
        ],
        "insight": "Como el valor de las integrales parciales no se aproxima a un número real finito, la integral impropia no converge.",
        "graph": false
      },
      {
        "kind": "conclusion",
        "heading": "Conclusión",
        "subtitle": "Determinar la convergencia",
        "question": "El límite obtenido es infinito.",
        "body": "<p>Por lo tanto:</p>",
        "formulas": [
          "\\boxed{\\displaystyle\\int_1^{+\\infty}f(x)\\,dx\\text{ diverge}}"
        ],
        "insight": "La divergencia se concluye a partir del límite que define la integral impropia, no solo del comportamiento visual del integrando.",
        "graph": false
      }
    ]
  },
  {
    "section": "summary",
    "title": "Resumen · Método para otro examen",
    "question": "",
    "body": "<p>Este problema combina dos procedimientos que se conectan entre sí. Para resolver ejercicios semejantes, conviene conservar la siguiente secuencia:</p><div class=\"summary-grid\"><div class=\"summary-card\"><strong>1. Factoriza el denominador.</strong><p>Identifica el tipo de factores para decidir la forma de la descomposición en fracciones parciales.</p></div><div class=\"summary-card\"><strong>2. Determina los coeficientes.</strong><p>Después de eliminar los denominadores, utiliza valores que anulen los factores cuando esto permita aislar las constantes.</p></div><div class=\"summary-card\"><strong>3. Reescribe la integral impropia.</strong><p>Sustituye el extremo infinito por un parámetro y expresa la integral mediante un límite.</p></div><div class=\"summary-card\"><strong>4. Integra antes de tomar el límite.</strong><p>Calcula la integral definida para un extremo finito y simplifica la expresión obtenida.</p></div><div class=\"summary-card\"><strong>5. Analiza el límite final.</strong><p>La integral converge solamente si el límite que la define existe y es un número real finito.</p></div><div class=\"summary-card\"><strong>Idea central</strong><p>La descomposición en fracciones parciales transforma una función racional en términos más simples que pueden integrarse y analizarse con mayor facilidad.</p></div></div>",
    "phase": "resumen",
    "formulas": [
      "\\frac{4x+7}{x(x+1)}=\\frac7x-\\frac3{x+1}",
      "\\int_1^{+\\infty}f(x)\\,dx=\\lim_{b\\to+\\infty}\\int_1^b f(x)\\,dx"
    ],
    "insight": "",
    "graph": false,
    "result": false
  }
];
