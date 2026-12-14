window.EXAM_STEPS = [
  {
    "section": "intro",
    "title": "Introducción",
    "question": "",
    "body": "<p>En este recurso pondremos en práctica <strong>técnicas de integración</strong> a partir del <strong>problema 3 del examen del primer semestre de 2026</strong>.</p><p>Lo resolveremos <strong>paso a paso</strong>, poniendo atención en cómo reconocer el método de integración adecuado, ejecutar cada transformación y justificar por qué ese procedimiento permite avanzar.</p>",
    "phase": "introduccion",
    "formulas": [],
    "insight": "",
    "graph": false,
    "result": false
  },
  {
    "section": "exam",
    "title": "Problema 3",
    "question": "",
    "body": "<div class=\"exam-paper\" aria-label=\"Enunciado del problema 3 del examen BAIN075, primer semestre 2026\"><div class=\"exam-paper-line\"><strong>3.</strong><div>Determine la primitiva de</div></div><div class=\"exam-paper-questions exam-integrals\"><div><span>(a)</span><div class=\"math exam-paper-function\" data-tex=\"\\displaystyle\\int \\frac{x}{\\sqrt{x^2-9}}\\,dx\"></div></div><div><span>(b)</span><div class=\"math exam-paper-function\" data-tex=\"\\displaystyle\\int e^{-5x}\\sin(4x)\\,dx\"></div></div></div></div><p class=\"exam-next\">Los dos apartados requieren reconocer estructuras distintas: en el primero aparece una composición que sugiere un cambio de variable; en el segundo, un producto entre una función exponencial y una trigonométrica.</p>",
    "phase": "examen",
    "formulas": [],
    "insight": "",
    "graph": false,
    "result": false
  },
  {
    "section": "a",
    "mode": "plan",
    "title": "(a) Sustitución",
    "question": "Determine la primitiva.",
    "reading": "<p>Debemos calcular una primitiva de una expresión que contiene <span data-tex=\"x\"></span> y la raíz <span data-tex=\"\\sqrt{x^2-9}\"></span>. La clave es observar que la derivada de la expresión ubicada dentro de la raíz contiene precisamente el factor <span data-tex=\"x\"></span> que aparece en el numerador.</p>",
    "approach": "<p>Usaremos un <strong>cambio de variable</strong> con <span data-tex=\"u=x^2-9\"></span>. De esta forma, el factor <span data-tex=\"x\\,dx\"></span> puede expresarse en términos de <span data-tex=\"du\"></span> y la integral se transforma en una potencia de <span data-tex=\"u\"></span>.</p>",
    "approachFormulas": [
      "u=x^2-9,\\qquad du=2x\\,dx",
      "x\\,dx=\\frac{du}{2}"
    ],
    "approachInsight": "El cambio de variable se elige porque relaciona directamente la expresión dentro de la raíz con el factor diferencial que ya aparece en la integral."
  },
  {
    "section": "a",
    "mode": "solve",
    "title": "(a) Sustitución",
    "steps": [
      {
        "kind": "step",
        "heading": "Paso 1",
        "subtitle": "Realizar el cambio de variable",
        "question": "¿Qué expresión conviene tomar como nueva variable?",
        "body": "<p>Tomamos como nueva variable la expresión que está dentro de la raíz:</p>",
        "formulas": [
          "u=x^2-9",
          "du=2x\\,dx,\\qquad x\\,dx=\\frac{du}{2}"
        ],
        "insight": "Al derivar <span data-tex=\"u=x^2-9\"></span> aparece el factor <span data-tex=\"x\\,dx\"></span> que necesitamos reemplazar.",
        "graph": false
      },
      {
        "kind": "step",
        "heading": "Paso 2",
        "subtitle": "Reescribir la integral",
        "question": "¿Cómo queda la integral en términos de <span data-tex=\"u\"></span>?",
        "body": "<p>Sustituimos <span data-tex=\"x^2-9=u\"></span> y <span data-tex=\"x\\,dx=du/2\"></span>. La raíz se escribe como una potencia.</p>",
        "formulas": [
          "\\int \\frac{x}{\\sqrt{x^2-9}}\\,dx=\\frac12\\int \\frac{1}{\\sqrt{u}}\\,du",
          "=\\frac12\\int u^{-1/2}\\,du"
        ],
        "insight": "La sustitución elimina la composición y deja una integral de potencia, que puede resolverse directamente.",
        "graph": false
      },
      {
        "kind": "step",
        "heading": "Paso 3",
        "subtitle": "Integrar la potencia",
        "question": "¿Qué obtenemos al aplicar la regla de potencias?",
        "body": "<p>Aplicamos la regla de integración de potencias a <span data-tex=\"u^{-1/2}\"></span>.</p>",
        "formulas": [
          "\\frac12\\int u^{-1/2}\\,du=\\frac12\\left(\\frac{u^{1/2}}{1/2}\\right)+C",
          "=\\sqrt{u}+C"
        ],
        "insight": "El exponente <span data-tex=\"-\\tfrac12\"></span> aumenta en una unidad y luego se divide por el nuevo exponente <span data-tex=\"\\tfrac12\"></span>.",
        "graph": false
      },
      {
        "kind": "conclusion",
        "heading": "Conclusión",
        "subtitle": "Volver a la variable original",
        "question": "Sustituimos nuevamente <span data-tex=\"u=x^2-9\"></span>.",
        "body": "<p>Reemplazamos <span data-tex=\"u\"></span> por la expresión original.</p>",
        "formulas": [
          "\\boxed{\\displaystyle\\int \\frac{x}{\\sqrt{x^2-9}}\\,dx=\\sqrt{x^2-9}+C}"
        ],
        "insight": "El cambio de variable es solo una herramienta intermedia; la respuesta final debe expresarse nuevamente en términos de la variable original.",
        "graph": false
      }
    ]
  },
  {
    "section": "b",
    "mode": "plan",
    "title": "(b) Integración por partes",
    "question": "Determine la primitiva.",
    "reading": "<p>Ahora debemos integrar un producto entre <span data-tex=\"e^{-5x}\"></span> y <span data-tex=\"\\sin(4x)\"></span>. Una sustitución simple no elimina este producto, por lo que utilizaremos <strong>integración por partes</strong>.</p>",
    "approach": "<p>Denotaremos la integral por <span data-tex=\"I\"></span> y aplicaremos integración por partes dos veces. Primero tomaremos <span data-tex=\"u=\\sin(4x)\"></span> y <span data-tex=\"dv=e^{-5x}\\,dx\"></span>. Después aplicaremos nuevamente el mismo método a la integral que contiene <span data-tex=\"e^{-5x}\\cos(4x)\"></span>.</p><p>Al hacerlo, volverá a aparecer la integral original <span data-tex=\"I\"></span>; entonces podremos agruparla y despejarla algebraicamente.</p>",
    "approachFormulas": [
      "\\int u\\,dv=uv-\\int v\\,du",
      "u=\\sin(4x),\\qquad dv=e^{-5x}\\,dx"
    ],
    "approachInsight": "En productos de una exponencial con una función seno o coseno, aplicar integración por partes dos veces puede hacer reaparecer la integral original, lo que permite resolverla mediante una ecuación."
  },
  {
    "section": "b",
    "mode": "solve",
    "title": "(b) Integración por partes",
    "steps": [
      {
        "kind": "step",
        "heading": "Paso 1",
        "subtitle": "Definir la integral",
        "question": "¿Cómo organizamos el cálculo antes de integrar por partes?",
        "body": "<p>Para simplificar la escritura, llamamos <span data-tex=\"I\"></span> a la integral que queremos calcular.</p>",
        "formulas": [
          "I=\\int e^{-5x}\\sin(4x)\\,dx"
        ],
        "insight": "Asignar un nombre a la integral será útil porque esa misma integral volverá a aparecer después de aplicar integración por partes dos veces.",
        "graph": false
      },
      {
        "kind": "step",
        "heading": "Paso 2",
        "subtitle": "Primera integración por partes",
        "question": "¿Qué elegimos como <span data-tex=\"u\"></span> y <span data-tex=\"dv\"></span>?",
        "body": "<p>Tomamos la función trigonométrica como <span data-tex=\"u\"></span> y la exponencial como <span data-tex=\"dv\"></span>. Calculamos sus diferenciales correspondientes.</p>",
        "formulas": [
          "u=\\sin(4x),\\qquad du=4\\cos(4x)\\,dx",
          "dv=e^{-5x}\\,dx,\\qquad v=-\\frac15e^{-5x}",
          "I=-\\frac15e^{-5x}\\sin(4x)+\\frac45\\int e^{-5x}\\cos(4x)\\,dx"
        ],
        "insight": "Derivar el seno produce coseno, mientras que integrar la exponencial mantiene la misma forma. Esto deja una nueva integral del mismo tipo.",
        "graph": false
      },
      {
        "kind": "step",
        "heading": "Paso 3",
        "subtitle": "Segunda integración por partes",
        "question": "¿Cómo resolvemos la integral con <span data-tex=\"\\cos(4x)\"></span>?",
        "body": "<p>Aplicamos integración por partes nuevamente, ahora tomando <span data-tex=\"u=\\cos(4x)\"></span> y manteniendo <span data-tex=\"dv=e^{-5x}\\,dx\"></span>.</p>",
        "formulas": [
          "u=\\cos(4x),\\qquad du=-4\\sin(4x)\\,dx",
          "dv=e^{-5x}\\,dx,\\qquad v=-\\frac15e^{-5x}",
          "\\int e^{-5x}\\cos(4x)\\,dx=-\\frac15e^{-5x}\\cos(4x)-\\frac45 I"
        ],
        "insight": "Al derivar el coseno reaparece el seno, por eso la integral original <span data-tex=\"I\"></span> vuelve a aparecer en el resultado.",
        "graph": false
      },
      {
        "kind": "step",
        "heading": "Paso 4",
        "subtitle": "Sustituir y agrupar la integral original",
        "question": "¿Qué hacemos cuando <span data-tex=\"I\"></span> aparece en ambos lados?",
        "body": "<p>Sustituimos el resultado de la segunda integración por partes en la expresión obtenida anteriormente y agrupamos los términos que contienen <span data-tex=\"I\"></span>.</p>",
        "formulas": [
          "I=-\\frac15e^{-5x}\\sin(4x)-\\frac4{25}e^{-5x}\\cos(4x)-\\frac{16}{25}I",
          "I+\\frac{16}{25}I=\\frac{41}{25}I=-\\frac15e^{-5x}\\sin(4x)-\\frac4{25}e^{-5x}\\cos(4x)"
        ],
        "insight": "La integral original reaparece como una incógnita algebraica. Por eso podemos reunir todos los términos con <span data-tex=\"I\"></span> en un mismo lado y despejar.",
        "graph": false
      },
      {
        "kind": "conclusion",
        "heading": "Conclusión",
        "subtitle": "Despejar la primitiva",
        "question": "Despejamos <span data-tex=\"I\"></span> y escribimos la constante de integración.",
        "body": "<p>Multiplicamos por <span data-tex=\"25/41\"></span>, factorizamos <span data-tex=\"e^{-5x}\"></span> y obtenemos la primitiva.</p>",
        "formulas": [
          "\\boxed{\\displaystyle\\int e^{-5x}\\sin(4x)\\,dx=-\\frac{e^{-5x}}{41}\\bigl(5\\sin(4x)+4\\cos(4x)\\bigr)+C}"
        ],
        "insight": "El resultado conserva la combinación de exponencial y funciones trigonométricas que apareció durante las dos aplicaciones de integración por partes.",
        "graph": false
      }
    ]
  },
  {
    "section": "summary",
    "title": "Resumen · Método para otro examen",
    "question": "",
    "body": "<div class=\"summary-grid\"><div class=\"summary-card\"><h3>1. Observa la estructura antes de integrar</h3><p>No empieces aplicando una fórmula de manera automática. Identifica si una parte del integrando es la derivada de otra expresión o si tienes un producto que sugiere integración por partes.</p></div><div class=\"summary-card\"><h3>2. Usa sustitución cuando aparece la derivada de una expresión interna</h3><p>Si una composición contiene una expresión como <span data-tex=\"g(x)\"></span> y también aparece un factor proporcional a <span data-tex=\"g'(x)\\,dx\"></span>, un cambio de variable puede simplificar la integral.</p></div><div class=\"summary-card\"><h3>3. En productos exponencial–trigonométricos, prueba integración por partes</h3><p>Al derivar seno y coseno y al integrar una exponencial, las funciones mantienen una estructura que permite repetir el método.</p></div><div class=\"summary-card\"><h3>4. Si reaparece la integral original, despéjala</h3><p>Cuando después de varias transformaciones vuelve a aparecer <span data-tex=\"I\"></span>, trátala como una incógnita algebraica: agrupa los términos con <span data-tex=\"I\"></span> y despeja.</p></div></div><p class=\"summary-closing\">En ambos apartados, la decisión importante ocurre antes del cálculo: <strong>reconocer qué estructura tiene el integrando y elegir el método que la simplifica</strong>.</p>",
    "phase": "resumen",
    "formulas": [
      "u=x^2-9,\\qquad du=2x\\,dx",
      "\\int u\\,dv=uv-\\int v\\,du"
    ],
    "insight": "",
    "graph": false,
    "result": false
  }
];
