window.EXAM_STEPS = [
  {
    "section": "intro",
    "title": "Introducción",
    "question": "",
    "body": "<p>En este recurso pondremos en práctica el <strong>análisis de funciones mediante derivadas</strong> a partir del <strong>problema 2 del examen del primer semestre de 2026</strong>.</p><p>Lo resolveremos <strong>paso a paso</strong>, poniendo atención en cómo usar la primera y la segunda derivada para estudiar crecimiento, decrecimiento, extremos, concavidad y puntos de inflexión.</p>",
    "phase": "introduccion",
    "formulas": [],
    "insight": "",
    "graph": false,
    "result": false
  },
  {
    "section": "exam",
    "title": "Problema 2",
    "question": "",
    "body": "<div class=\"exam-paper\" aria-label=\"Enunciado del problema 2 del examen BAIN075, primer semestre 2026\"><div class=\"exam-paper-line\"><strong>2.</strong><div>Considere la función y sus derivadas</div></div><div class=\"math exam-paper-function\" data-tex=\"\\begin{aligned}f(x)&=\\frac{x^3}{(x-1)^2},\\\\ f'(x)&=\\frac{x^2(x-3)}{(x-1)^3},\\\\ f''(x)&=\\frac{6x}{(x-1)^4}.\\end{aligned}\"></div><div class=\"exam-paper-determine\">Determine:</div><div class=\"exam-paper-questions\"><div><span>(a)</span><p>Intervalos de crecimiento y decrecimiento.</p></div><div><span>(b)</span><p>Puntos máximos y mínimos, si los hay.</p></div><div><span>(c)</span><p>Intervalos de concavidad y puntos de inflexión.</p></div></div></div><p class=\"exam-next\">Antes de comenzar, observa que los tres apartados se apoyan en el mismo análisis: primero debemos considerar el dominio y luego estudiar el signo de las derivadas.</p>",
    "phase": "examen",
    "formulas": [],
    "insight": "",
    "graph": false,
    "result": false
  },
  {
    "section": "a",
    "mode": "plan",
    "title": "(a) Crecimiento y decrecimiento",
    "question": "Intervalos de crecimiento y decrecimiento.",
    "reading": "<p>Debemos determinar en qué intervalos la función aumenta y en cuáles disminuye. Para eso necesitamos estudiar el <strong>signo de la primera derivada</strong>, pero antes debemos considerar dónde está definida la función.</p>",
    "approach": "<p>La estrategia será: determinar el dominio, identificar los valores que separan el análisis de signos y, finalmente, estudiar el signo de <span data-tex=\"f'(x)\"></span> en cada intervalo.</p><p>Un cero de la derivada puede separar intervalos de análisis, pero <strong>no implica por sí solo</strong> que exista un máximo o un mínimo.</p>",
    "approachFormulas": [
      "f'(x)=\\frac{x^2(x-3)}{(x-1)^3}"
    ],
    "approachInsight": "Además de los ceros de la derivada, debemos considerar los valores que no pertenecen al dominio, porque también separan los intervalos donde podemos estudiar el signo."
  },
  {
    "section": "a",
    "mode": "solve",
    "title": "(a) Crecimiento y decrecimiento",
    "steps": [
      {
        "kind": "step",
        "heading": "Paso 1",
        "subtitle": "Determinar el dominio",
        "question": "¿Hay algún valor que debamos excluir antes de estudiar la derivada?",
        "body": "<p>La función tiene denominador <span data-tex=\"(x-1)^2\"></span>, por lo que no está definida cuando <span data-tex=\"x=1\"></span>. Este valor debe quedar fuera del dominio y también separará nuestro análisis.</p>",
        "formulas": [
          "(x-1)^2\\ne0\\Longrightarrow x\\ne1",
          "\\operatorname{Dom}(f)=\\mathbb{R}\\setminus\\{1\\}"
        ],
        "insight": "Un valor que no pertenece al dominio nunca puede ser un máximo, un mínimo ni un punto de inflexión de la función.",
        "graph": false
      },
      {
        "kind": "step",
        "heading": "Paso 2",
        "subtitle": "Encontrar los valores que separan el análisis",
        "question": "¿Dónde se anula la primera derivada?",
        "body": "<p>Los puntos críticos se obtienen de <span data-tex=\"f'(x)=0\"></span>. Como el denominador no se anula en el dominio, resolvemos <span data-tex=\"x^2(x-3)=0\"></span>, de donde se obtiene <span data-tex=\"x=0\"></span> y <span data-tex=\"x=3\"></span>. Además, <span data-tex=\"f'(x)\"></span> no existe en <span data-tex=\"x=1\"></span>, valor que no pertenece al dominio.</p>",
        "formulas": [
          "x^2(x-3)=0",
          "x=0\\quad\\text{o}\\quad x=3"
        ],
        "insight": "Los valores <span data-tex=\"x=0\"></span> y <span data-tex=\"x=3\"></span> provienen de <span data-tex=\"f'(x)=0\"></span>; <span data-tex=\"x=1\"></span> se incorpora al análisis porque allí la derivada no existe y la función tampoco está definida. Los tres valores separan los intervalos de la tabla de signos.",
        "graph": false
      },
      {
        "kind": "step",
        "heading": "Paso 3",
        "subtitle": "Estudiar el signo de la primera derivada",
        "question": "¿Qué signo tiene <span data-tex=\"f'(x)\"></span> en cada intervalo?",
        "body": "<p>Analizamos los signos de los factores de la derivada. El factor <span data-tex=\"x^2\"></span> es positivo salvo en <span data-tex=\"x=0\"></span>. El signo de <span data-tex=\"x-3\"></span> cambia en <span data-tex=\"x=3\"></span> y el de <span data-tex=\"(x-1)^3\"></span> cambia en <span data-tex=\"x=1\"></span>.</p>",
        "formulas": [
          "\\begin{array}{c|cccc}&x\\lt0&0\\lt x\\lt1&1\\lt x\\lt3&x\\gt3\\\\\\hline x^2&+&+&+&+\\\\ x-3&-&-&-&+\\\\ (x-1)^3&-&-&+&+\\\\ f'(x)&+&+&-&+\\\\ f&\\nearrow&\\nearrow&\\searrow&\\nearrow\\end{array}"
        ],
        "insight": "En <span data-tex=\"x=0\"></span> la derivada vale cero, pero el signo de <span data-tex=\"f'(x)\"></span> es positivo a ambos lados. Por eso la función sigue creciendo al atravesar ese punto.",
        "graph": false
      },
      {
        "kind": "conclusion",
        "heading": "Conclusión",
        "subtitle": "Intervalos de crecimiento y decrecimiento",
        "question": "Traducimos el signo de <span data-tex=\"f'\"></span> al comportamiento de <span data-tex=\"f\"></span>.",
        "body": "<p>La tabla muestra que <span data-tex=\"f'(x)\\gt0\"></span> en los dos intervalos anteriores a <span data-tex=\"x=1\"></span>, por lo que la función es creciente allí. Como <span data-tex=\"x=0\"></span> pertenece al dominio y no hay cambio de signo, esos intervalos pueden expresarse conjuntamente como <span data-tex=\"]-\\infty,1[\"></span>. En <span data-tex=\"]1,3[\"></span> la derivada es negativa y en <span data-tex=\"]3,+\\infty[\"></span> vuelve a ser positiva.</p>",
        "formulas": [
          "\\boxed{f\\text{ es creciente en }]-\\infty,1[\\;\\text{ y en }\\;]3,+\\infty[}",
          "\\boxed{f\\text{ es decreciente en } ]1,3[}"
        ],
        "insight": "La discontinuidad en <span data-tex=\"x=1\"></span> impide unir los intervalos situados a ambos lados de ese valor.",
        "graph": false
      }
    ]
  },
  {
    "section": "b",
    "mode": "plan",
    "title": "(b) Máximos y mínimos",
    "question": "Puntos máximos y mínimos, si los hay.",
    "reading": "<p>Ahora debemos decidir si alguno de los valores identificados en el apartado anterior corresponde a un máximo o a un mínimo. La clave será observar <strong>cómo cambia el signo de la primera derivada</strong>.</p>",
    "approach": "<p>Usaremos el criterio de la primera derivada. Si <span data-tex=\"f'\"></span> cambia de positivo a negativo, aparece un máximo relativo; si cambia de negativo a positivo, aparece un mínimo relativo.</p><p>Debemos revisar por separado <span data-tex=\"x=0\"></span>, <span data-tex=\"x=1\"></span> y <span data-tex=\"x=3\"></span>.</p>",
    "approachFormulas": [
      "+\\to-\\;\\Rightarrow\\;\\text{máximo}",
      "-\\to+\\;\\Rightarrow\\;\\text{mínimo}"
    ],
    "approachInsight": "No basta con que <span data-tex=\"f'(x)=0\"></span>. Para clasificar un extremo necesitamos observar el cambio de signo de la derivada y verificar que el punto pertenezca al dominio."
  },
  {
    "section": "b",
    "mode": "solve",
    "title": "(b) Máximos y mínimos",
    "steps": [
      {
        "kind": "step",
        "heading": "Paso 1",
        "subtitle": "Revisar <span data-tex=\"x=0\"></span>",
        "question": "¿El cero de la derivada genera un extremo?",
        "body": "<p>En los intervalos situados a ambos lados de <span data-tex=\"x=0\"></span>, la primera derivada es positiva. Por tanto, la función es creciente antes y después de ese valor.</p>",
        "formulas": [
          "f'(x):\\quad +\\;\\longrightarrow\\;+\\quad\\text{al pasar por }x=0"
        ],
        "insight": "Como no hay cambio de signo, <span data-tex=\"x=0\"></span> no corresponde a un máximo ni a un mínimo relativo.",
        "graph": false
      },
      {
        "kind": "step",
        "heading": "Paso 2",
        "subtitle": "Revisar <span data-tex=\"x=1\"></span>",
        "question": "¿Puede haber un extremo en <span data-tex=\"x=1\"></span>?",
        "body": "<p>No. Aunque el comportamiento de la derivada cambia al pasar de un lado a otro, <span data-tex=\"x=1\"></span> no pertenece al dominio de la función.</p>",
        "formulas": [
          "1\\notin\\operatorname{Dom}(f)"
        ],
        "insight": "Para que exista un punto máximo o mínimo, la función debe estar definida en ese punto.",
        "graph": false
      },
      {
        "kind": "step",
        "heading": "Paso 3",
        "subtitle": "Revisar <span data-tex=\"x=3\"></span>",
        "question": "¿Qué ocurre con el signo de <span data-tex=\"f'\"></span> al pasar por <span data-tex=\"x=3\"></span>?",
        "body": "<p>A la izquierda de <span data-tex=\"x=3\"></span> la derivada es negativa y a la derecha de <span data-tex=\"x=3\"></span> es positiva. La función pasa de decrecer a crecer, por lo que en <span data-tex=\"x=3\"></span> hay un mínimo relativo.</p>",
        "formulas": [
          "f'(x):\\quad -\\;\\longrightarrow\\;+",
          "f(3)=\\frac{3^3}{(3-1)^2}=\\frac{27}{4}"
        ],
        "insight": "El cambio de <span data-tex=\"-\"></span> a <span data-tex=\"+\"></span> es precisamente el patrón del criterio de la primera derivada para un mínimo.",
        "graph": false
      },
      {
        "kind": "conclusion",
        "heading": "Conclusión",
        "subtitle": "Extremos de la función",
        "question": "Solo uno de los valores analizados produce un extremo.",
        "body": "<p>La función tiene un mínimo relativo en <span data-tex=\"x=3\"></span>. No existe un máximo relativo.</p>",
        "formulas": [
          "\\boxed{\\text{Mínimo relativo en }\\left(3,\\frac{27}{4}\\right)}",
          "\\boxed{\\text{No hay máximos relativos}}"
        ],
        "insight": "Un cero de <span data-tex=\"f'(x)\"></span> puede no ser un extremo, como ocurre en <span data-tex=\"x=0\"></span>. La clasificación depende del cambio de signo, no solo de resolver <span data-tex=\"f'(x)=0\"></span>.",
        "graph": false
      }
    ]
  },
  {
    "section": "c",
    "mode": "plan",
    "title": "(c) Concavidad e inflexión",
    "question": "Intervalos de concavidad y puntos de inflexión.",
    "reading": "<p>Debemos estudiar hacia dónde se curva la gráfica y detectar si existen puntos donde cambie la concavidad. Para eso utilizaremos el <strong>signo de la segunda derivada</strong>.</p>",
    "approach": "<p>Primero observaremos la expresión de <span data-tex=\"f''(x)\"></span>. Después determinaremos su signo en los intervalos separados por <span data-tex=\"x=0\"></span> y por la discontinuidad <span data-tex=\"x=1\"></span>.</p><p>Finalmente, revisaremos cuáles cambios de concavidad corresponden realmente a un punto de inflexión.</p>",
    "approachFormulas": [
      "f''(x)=\\frac{6x}{(x-1)^4}"
    ],
    "approachInsight": "Un cambio de concavidad en torno a un valor excluido del dominio no produce un punto de inflexión, porque no existe un punto de la gráfica allí."
  },
  {
    "section": "c",
    "mode": "solve",
    "title": "(c) Concavidad e inflexión",
    "steps": [
      {
        "kind": "step",
        "heading": "Paso 1",
        "subtitle": "Simplificar el análisis de signos",
        "question": "¿Qué factor determina el signo de <span data-tex=\"f''(x)\"></span>?",
        "body": "<p>El denominador <span data-tex=\"(x-1)^4\"></span> es positivo para todo <span data-tex=\"x\\ne1\"></span>. Por eso, dentro del dominio, el signo de la segunda derivada depende únicamente del numerador <span data-tex=\"6x\"></span>.</p>",
        "formulas": [
          "(x-1)^4\\gt0\\quad\\text{si }x\\ne1",
          "\\text{El signo de }f''(x)\\text{ coincide con el signo de }x"
        ],
        "insight": "Reconocer factores que son siempre positivos permite simplificar mucho una tabla de signos.",
        "graph": false
      },
      {
        "kind": "step",
        "heading": "Paso 2",
        "subtitle": "Determinar la concavidad",
        "question": "¿Qué signo tiene <span data-tex=\"f''\"></span> en cada parte del dominio?",
        "body": "<p>Para valores negativos de <span data-tex=\"x\"></span>, la segunda derivada es negativa. Para valores positivos de <span data-tex=\"x\"></span> es positiva, salvo que <span data-tex=\"x=1\"></span> está excluido del dominio.</p>",
        "formulas": [
          "\\begin{array}{c|ccc}&x\\lt0&0\\lt x\\lt1&x\\gt1\\\\\\hline f''(x)&-&+&+\\\\ f&\\text{cóncava hacia abajo}&\\text{cóncava hacia arriba}&\\text{cóncava hacia arriba}\\end{array}"
        ],
        "insight": "La separación en <span data-tex=\"x=1\"></span> se debe al dominio, no a un cambio de signo de <span data-tex=\"f''(x)\"></span>.",
        "graph": false
      },
      {
        "kind": "step",
        "heading": "Paso 3",
        "subtitle": "Buscar puntos de inflexión",
        "question": "¿En qué valores cambia realmente la concavidad?",
        "body": "<p>La concavidad cambia al pasar por <span data-tex=\"x=0\"></span>: a la izquierda es hacia abajo y a la derecha es hacia arriba. Además, la función está definida allí y <span data-tex=\"f(0)=0\"></span>.</p><p>En <span data-tex=\"x=1\"></span> la función no está definida, por lo que no puede existir un punto de inflexión.</p>",
        "formulas": [
          "f(0)=0",
          "1\\notin\\operatorname{Dom}(f)"
        ],
        "insight": "Para hablar de un punto de inflexión necesitamos un punto de la gráfica en el que la concavidad cambie.",
        "graph": false
      },
      {
        "kind": "conclusion",
        "heading": "Conclusión",
        "subtitle": "Concavidad y punto de inflexión",
        "question": "Expresamos los intervalos y el punto correspondiente.",
        "body": "<p>De acuerdo con la tabla de signos de la segunda derivada, la función es cóncava hacia abajo en <span data-tex=\"]-\\infty,0[\"></span> y cóncava hacia arriba en <span data-tex=\"]0,1[\"></span> y en <span data-tex=\"]1,+\\infty[\"></span>. En <span data-tex=\"x=0\"></span> la concavidad cambia y la función está definida.</p>",
        "formulas": [
          "\\boxed{f\\text{ es cóncava hacia abajo en }]-\\infty,0[}",
          "\\boxed{f\\text{ es cóncava hacia arriba en }]0,1[\\;\\text{ y en }\\;]1,+\\infty[}",
          "\\boxed{(0,0)\\text{ es un punto de inflexión}}"
        ],
        "insight": "El valor <span data-tex=\"x=1\"></span> separa dos intervalos de concavidad hacia arriba, pero no genera un punto de inflexión porque no pertenece al dominio.",
        "graph": false
      }
    ]
  },
  {
    "section": "summary",
    "title": "Resumen · Método para otro examen",
    "question": "",
    "body": "<p>Este problema muestra un procedimiento que se puede reutilizar cuando un examen pide analizar una función mediante sus derivadas:</p><ol><li><strong>Comienza por el dominio.</strong> Los valores excluidos separan intervalos y no pueden ser extremos ni puntos de inflexión.</li><li><strong>Usa la primera derivada para crecimiento y decrecimiento.</strong> Busca sus ceros y estudia su signo en cada intervalo.</li><li><strong>No confundas un cero de <span data-tex=\"f'\"></span> con un extremo.</strong> Debe existir un cambio de signo para clasificarlo mediante el criterio de la primera derivada.</li><li><strong>Usa la segunda derivada para la concavidad.</strong> Simplifica primero el análisis de signos observando factores que siempre son positivos.</li><li><strong>Para un punto de inflexión, verifica el cambio de concavidad y que la función esté definida en ese valor.</strong></li></ol><p>La idea central es no memorizar respuestas: primero identifica qué información aporta cada derivada y luego tradúcela al comportamiento de la función.</p>",
    "phase": "resumen",
    "formulas": [
      "f'(x)\\gt0\\Rightarrow f\\text{ creciente},\\qquad f'(x)\\lt0\\Rightarrow f\\text{ decreciente}",
      "f''(x)\\gt0\\Rightarrow\\text{concavidad hacia arriba},\\qquad f''(x)\\lt0\\Rightarrow\\text{concavidad hacia abajo}"
    ],
    "insight": "",
    "graph": false,
    "result": false
  }
];
