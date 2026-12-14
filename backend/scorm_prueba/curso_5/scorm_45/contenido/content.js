window.EXAM_STEPS = [
  {
    "section": "intro",
    "title": "Introducción",
    "question": "",
    "body": "<p>En este recurso pondremos en práctica el cálculo de la <strong>longitud de arco</strong> a partir del <strong>problema 3 del examen del segundo semestre de 2025</strong>.</p><p>Lo resolveremos <strong>paso a paso</strong>, comenzando por la derivada de la función y utilizando ese resultado para construir la integral de longitud. Pondremos especial atención en cómo simplificar el integrando y realizar el cambio de variable.</p>",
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
    "body": "<div class=\"exam-paper\" aria-label=\"Enunciado del problema 3 del examen BAIN075, segundo semestre 2025\"><div class=\"exam-paper-line\"><strong>3.</strong><div>Dada la función</div></div><div class=\"math exam-paper-function\" data-tex=\"f(x)=(1-x)^{3/2}\"></div><div class=\"exam-paper-questions\"><div><span>(a)</span><p>Obtenga <span data-tex=\"f'(x)\"></span>.</p></div><div><span>(b)</span><p>Calcule la longitud de la curva <span data-tex=\"y=f(x)\"></span> entre <span data-tex=\"x=0\"></span> y <span data-tex=\"x=1\"></span>.</p></div></div></div><p class=\"exam-next\">El segundo apartado utiliza directamente la derivada obtenida en el primero para construir la expresión de la longitud de arco.</p>",
    "phase": "examen",
    "formulas": [],
    "insight": "",
    "graph": false,
    "result": false
  },
  {
    "section": "a",
    "mode": "plan",
    "title": "(a) Derivada de la función",
    "question": "Obtenga la derivada de la función.",
    "reading": "<p>La función es una potencia de una expresión lineal. Para derivarla debemos considerar tanto la potencia exterior como la derivada de la expresión interior <span data-tex=\"1-x\"></span>.</p>",
    "approach": "<p>Aplicaremos la regla de la cadena: derivamos la potencia <span data-tex=\"(1-x)^{3/2}\"></span> y multiplicamos por la derivada de <span data-tex=\"1-x\"></span>.</p>",
    "approachFormulas": [
      "f'(x)=\\frac32(1-x)^{1/2}\\cdot(-1)"
    ],
    "approachInsight": "La derivada de la expresión interior <span data-tex=\"1-x\"></span> es <span data-tex=\"-1\"></span>; por eso aparece ese factor al aplicar la regla de la cadena."
  },
  {
    "section": "a",
    "mode": "solve",
    "title": "(a) Derivada de la función",
    "steps": [
      {
        "kind": "step",
        "heading": "Paso 1",
        "subtitle": "Aplicar la regla de la cadena",
        "question": "¿Cómo se deriva <span data-tex=\"f(x)=(1-x)^{3/2}\"></span>?",
        "body": "<p>Derivamos la potencia exterior y multiplicamos por la derivada de la expresión interior.</p>",
        "formulas": [
          "f'(x)=\\frac32(1-x)^{1/2}\\cdot(-1)"
        ],
        "insight": "El exponente <span data-tex=\"\\frac32\"></span> pasa como factor y disminuye en una unidad, mientras que la derivada de <span data-tex=\"1-x\"></span> aporta el factor <span data-tex=\"-1\"></span>.",
        "graph": false
      },
      {
        "kind": "step",
        "heading": "Paso 2",
        "subtitle": "Simplificar la derivada",
        "question": "¿Cómo podemos escribir <span data-tex=\"(1-x)^{1/2}\"></span>?",
        "body": "<p>Escribimos la potencia de exponente <span data-tex=\"\\frac12\"></span> como una raíz cuadrada.</p>",
        "formulas": [
          "f'(x)=-\\frac32(1-x)^{1/2}=-\\frac32\\sqrt{1-x}"
        ],
        "insight": "Las expresiones <span data-tex=\"(1-x)^{1/2}\"></span> y <span data-tex=\"\\sqrt{1-x}\"></span> son equivalentes.",
        "graph": false
      },
      {
        "kind": "conclusion",
        "heading": "Conclusión",
        "subtitle": "Derivada obtenida",
        "question": "Usaremos este resultado en el cálculo de la longitud de arco.",
        "body": "<p>Por lo tanto:</p>",
        "formulas": [
          "\\boxed{f'(x)=-\\frac32\\sqrt{1-x}}"
        ],
        "insight": "La derivada queda preparada para sustituirla directamente en la fórmula de longitud de arco.",
        "graph": false
      }
    ]
  },
  {
    "section": "b",
    "mode": "plan",
    "title": "(b) Longitud de arco",
    "question": "Calcule la longitud de la curva entre los extremos indicados.",
    "reading": "<p>Para una curva <span data-tex=\"y=f(x)\"></span>, la longitud entre dos valores de <span data-tex=\"x\"></span> se obtiene integrando <span data-tex=\"\\sqrt{1+[f'(x)]^2}\"></span>. En este caso utilizaremos la derivada obtenida en el apartado anterior y los extremos <span data-tex=\"x=0\"></span> y <span data-tex=\"x=1\"></span>.</p>",
    "approach": "<p>Primero sustituiremos <span data-tex=\"f'(x)=-\\frac32\\sqrt{1-x}\"></span> en la expresión de longitud y simplificaremos el integrando. Luego utilizaremos el cambio de variable <span data-tex=\"u=13-9x\"></span>, transformando también los límites de integración.</p>",
    "approachFormulas": [
      "L=\\int_0^1\\sqrt{1+\\left(-\\frac32\\sqrt{1-x}\\right)^2}\\,dx",
      "L=\\frac12\\int_0^1\\sqrt{13-9x}\\,dx"
    ],
    "approachInsight": "Simplificar antes de realizar el cambio de variable permite reconocer directamente una integral de una potencia de una expresión lineal."
  },
  {
    "section": "b",
    "mode": "solve",
    "title": "(b) Longitud de arco",
    "steps": [
      {
        "kind": "step",
        "heading": "Paso 1",
        "subtitle": "Plantear la longitud de arco",
        "question": "¿Cómo se incorpora <span data-tex=\"f'(x)\"></span> en la expresión de longitud?",
        "body": "<p>Sustituimos la derivada obtenida en el apartado anterior y usamos los límites dados.</p>",
        "formulas": [
          "L=\\int_0^1\\sqrt{1+\\left(-\\frac32\\sqrt{1-x}\\right)^2}\\,dx"
        ],
        "insight": "La fórmula de longitud depende del cuadrado de la derivada, por lo que el signo negativo de <span data-tex=\"f'(x)\"></span> no afecta el valor de <span data-tex=\"[f'(x)]^2\"></span>.",
        "graph": false
      },
      {
        "kind": "step",
        "heading": "Paso 2",
        "subtitle": "Simplificar el integrando",
        "question": "¿Qué expresión queda dentro de la raíz?",
        "body": "<p>Elevamos al cuadrado la derivada y reunimos los términos dentro de la raíz.</p>",
        "formulas": [
          "1+\\left(-\\frac32\\sqrt{1-x}\\right)^2=1+\\frac94(1-x)=\\frac{13-9x}{4}",
          "L=\\frac12\\int_0^1\\sqrt{13-9x}\\,dx"
        ],
        "insight": "El factor <span data-tex=\"\\frac12\"></span> aparece porque <span data-tex=\"\\sqrt{\\frac{13-9x}{4}}=\\frac12\\sqrt{13-9x}\"></span>.",
        "graph": false
      },
      {
        "kind": "step",
        "heading": "Paso 3",
        "subtitle": "Realizar el cambio de variable",
        "question": "¿Qué ocurre con el diferencial y con los límites?",
        "body": "<p>Consideramos el cambio de variable indicado por la expresión lineal dentro de la raíz.</p>",
        "formulas": [
          "u=13-9x,\\qquad du=-9\\,dx",
          "x=0\\Rightarrow u=13,\\qquad x=1\\Rightarrow u=4"
        ],
        "insight": "Al tratarse de una integral definida, los límites también deben expresarse en la nueva variable <span data-tex=\"u\"></span>.",
        "graph": false
      },
      {
        "kind": "step",
        "heading": "Paso 4",
        "subtitle": "Transformar la integral",
        "question": "¿Cómo queda la longitud en términos de <span data-tex=\"u\"></span>?",
        "body": "<p>Sustituimos <span data-tex=\"dx=-\\frac19\\,du\"></span>. El signo negativo puede eliminarse invirtiendo los límites de integración.</p>",
        "formulas": [
          "L=-\\frac12\\cdot\\frac19\\int_{13}^{4}\\sqrt{u}\\,du",
          "L=\\frac12\\cdot\\frac19\\int_{4}^{13}u^{1/2}\\,du"
        ],
        "insight": "Cambiar el orden de los límites multiplica la integral por <span data-tex=\"-1\"></span>, compensando el signo negativo que proviene de <span data-tex=\"du=-9\\,dx\"></span>.",
        "graph": false
      },
      {
        "kind": "step",
        "heading": "Paso 5",
        "subtitle": "Integrar y evaluar",
        "question": "¿Cuál es una primitiva de <span data-tex=\"u^{1/2}\"></span>?",
        "body": "<p>Aplicamos la regla de integración de potencias y evaluamos entre los nuevos límites.</p>",
        "formulas": [
          "L=\\frac12\\cdot\\frac19\\left[\\frac{u^{3/2}}{3/2}\\right]_{4}^{13}",
          "L=\\frac12\\cdot\\frac{2}{27}\\left[u^{3/2}\\right]_{4}^{13}",
          "L=\\frac1{27}\\left(13^{3/2}-8\\right)"
        ],
        "insight": "En el límite inferior, <span data-tex=\"4^{3/2}=(\\sqrt4)^3=8\"></span>.",
        "graph": false
      },
      {
        "kind": "conclusion",
        "heading": "Conclusión",
        "subtitle": "Longitud de la curva",
        "question": "La longitud queda expresada exactamente como:",
        "body": "<p>Por lo tanto:</p>",
        "formulas": [
          "\\boxed{L=\\frac{13^{3/2}-8}{27}}"
        ],
        "insight": "El valor obtenido es positivo, como corresponde a una longitud.",
        "graph": false
      }
    ]
  },
  {
    "section": "summary",
    "title": "Resumen · Método para otro examen",
    "question": "",
    "body": "<p>Este problema conecta derivación, longitud de arco y cambio de variable. Para resolver ejercicios semejantes, conviene conservar la siguiente secuencia:</p><div class=\"summary-grid\"><div class=\"summary-card\"><strong>1. Calcula la derivada.</strong><p>Obtén <span data-tex=\"f'(x)\"></span> con cuidado, aplicando la regla de la cadena cuando corresponda.</p></div><div class=\"summary-card\"><strong>2. Plantea la longitud.</strong><p>Sustituye la derivada en <span data-tex=\"L=\\int_a^b\\sqrt{1+[f'(x)]^2}\\,dx\"></span>.</p></div><div class=\"summary-card\"><strong>3. Simplifica el integrando.</strong><p>Antes de integrar, reduce la expresión dentro de la raíz tanto como sea posible.</p></div><div class=\"summary-card\"><strong>4. Elige el cambio de variable.</strong><p>Si aparece una expresión lineal dentro de una potencia o raíz, úsala como nueva variable y transforma también los límites.</p></div><div class=\"summary-card\"><strong>5. Integra y evalúa.</strong><p>Calcula la primitiva en la nueva variable y evalúa en los límites transformados.</p></div><div class=\"summary-card\"><strong>Idea central</strong><p>La derivada no es un resultado aislado: en este tipo de problema se convierte en el dato que permite construir la integral de longitud.</p></div></div>",
    "phase": "resumen",
    "formulas": [
      "f'(x)=-\\frac32\\sqrt{1-x}",
      "L=\\int_0^1\\sqrt{1+[f'(x)]^2}\\,dx",
      "L=\\frac{13^{3/2}-8}{27}"
    ],
    "insight": "",
    "graph": false,
    "result": false
  }
];
