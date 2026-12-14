window.EXAM_STEPS = [
  {
    "section": "intro",
    "title": "Introducción",
    "question": "",
    "body": "<p>En este recurso pondremos en práctica el cálculo de <strong>área entre curvas</strong> a partir del <strong>problema 4 del examen del primer semestre de 2026</strong>.</p><p>Lo resolveremos <strong>paso a paso</strong>, poniendo atención en cómo determinar los puntos de intersección, decidir qué función queda por encima en cada intervalo y construir correctamente la integral que representa el área.</p>",
    "phase": "introduccion",
    "formulas": [],
    "insight": "",
    "graph": false,
    "result": false
  },
  {
    "section": "exam",
    "title": "Problema 4",
    "question": "",
    "body": "<div class=\"exam-paper\" aria-label=\"Enunciado del problema 4 del examen BAIN075, primer semestre 2026\"><div class=\"exam-paper-line\"><strong>4.</strong><div>Considere las funciones:</div></div><div class=\"math exam-paper-function\" data-tex=\"f(x)=x^3-6x^2+9x,\\qquad g(x)=x\"></div><div class=\"exam-paper-questions\"><div><span>(a)</span><p>Encuentre los puntos de intersección entre <span data-tex=\"f(x)\"></span> y <span data-tex=\"g(x)\"></span>.</p></div><div><span>(b)</span><p>Determine el área encerrada de las curvas de <span data-tex=\"f(x)\"></span> y <span data-tex=\"g(x)\"></span>, entre <span data-tex=\"x=0\"></span> y <span data-tex=\"x=4\"></span>.</p></div></div></div><p class=\"exam-next\">El segundo apartado depende del primero: los puntos de intersección permiten dividir la región en los intervalos donde cambia cuál de las dos funciones queda por encima.</p>",
    "phase": "examen",
    "formulas": [],
    "insight": "",
    "graph": false,
    "result": false
  },
  {
    "section": "a",
    "mode": "plan",
    "title": "(a) Puntos de intersección",
    "question": "Encuentre los puntos de intersección entre las funciones.",
    "reading": "<p>Los puntos de intersección son aquellos en los que ambas funciones tienen el mismo valor de <span data-tex=\"y\"></span>. Por eso debemos encontrar los valores de <span data-tex=\"x\"></span> que satisfacen <span data-tex=\"f(x)=g(x)\"></span> y, después, calcular la coordenada correspondiente.</p>",
    "approach": "<p>Igualaremos las funciones y llevaremos todos los términos a un mismo lado. La expresión resultante se factoriza para obtener los valores de <span data-tex=\"x\"></span>. Finalmente, evaluaremos esos valores en <span data-tex=\"g(x)=x\"></span> para escribir los puntos de intersección completos.</p>",
    "approachFormulas": [
      "f(x)=g(x)",
      "x^3-6x^2+9x=x"
    ],
    "approachInsight": "Igualar las funciones permite encontrar exactamente los valores de <span data-tex=\"x\"></span> para los cuales ambas curvas pasan por el mismo punto."
  },
  {
    "section": "a",
    "mode": "solve",
    "title": "(a) Puntos de intersección",
    "steps": [
      {
        "kind": "step",
        "heading": "Paso 1",
        "subtitle": "Igualar las funciones",
        "question": "¿Qué ecuación deben satisfacer los puntos de intersección?",
        "body": "<p>En un punto de intersección las dos funciones tienen la misma imagen, por lo que planteamos:</p>",
        "formulas": [
          "x^3-6x^2+9x=x",
          "x^3-6x^2+8x=0"
        ],
        "insight": "La condición <span data-tex=\"f(x)=g(x)\"></span> permite transformar el problema geométrico de encontrar intersecciones en una ecuación algebraica.",
        "graph": false
      },
      {
        "kind": "step",
        "heading": "Paso 2",
        "subtitle": "Factorizar la ecuación",
        "question": "¿Cómo encontramos los valores de <span data-tex=\"x\"></span>?",
        "body": "<p>Factorizamos la expresión obtenida hasta escribirla como un producto de factores simples.</p>",
        "formulas": [
          "x^3-6x^2+8x=0",
          "x(x^2-6x+8)=0",
          "x(x-2)(x-4)=0"
        ],
        "insight": "Un producto es cero cuando al menos uno de sus factores es cero; por eso la forma factorizada permite leer directamente las soluciones.",
        "graph": false
      },
      {
        "kind": "step",
        "heading": "Paso 3",
        "subtitle": "Obtener las coordenadas",
        "question": "¿Qué puntos corresponden a esos valores de <span data-tex=\"x\"></span>?",
        "body": "<p>De la factorización obtenemos los tres valores de <span data-tex=\"x\"></span>. Como <span data-tex=\"g(x)=x\"></span>, la coordenada <span data-tex=\"y\"></span> coincide con cada uno de ellos.</p>",
        "formulas": [
          "x=0,\\qquad x=2,\\qquad x=4",
          "g(0)=0,\\qquad g(2)=2,\\qquad g(4)=4"
        ],
        "insight": "Para escribir un punto de intersección no basta con conocer su coordenada <span data-tex=\"x\"></span>; también debemos determinar la coordenada <span data-tex=\"y\"></span>.",
        "graph": false
      },
      {
        "kind": "conclusion",
        "heading": "Conclusión",
        "subtitle": "Puntos de intersección",
        "question": "Escribimos los tres puntos obtenidos.",
        "body": "<p>Las dos curvas se intersectan en:</p>",
        "formulas": [
          "\\boxed{(0,0),\\qquad (2,2),\\qquad (4,4)}"
        ],
        "insight": "Estos puntos también determinan los subintervalos que necesitaremos analizar al calcular el área entre las curvas.",
        "graph": false
      }
    ]
  },
  {
    "section": "b",
    "mode": "plan",
    "title": "(b) Área entre curvas",
    "question": "Determine el área encerrada entre las curvas, desde <span data-tex=\"x=0\"></span> hasta <span data-tex=\"x=4\"></span>.",
    "reading": "<p>Para calcular un área entre curvas debemos integrar la diferencia <strong>función superior menos función inferior</strong>. Como las curvas se intersectan en <span data-tex=\"x=2\"></span> dentro del intervalo de interés, necesitamos determinar cuál función queda arriba en <span data-tex=\"]0,2[\"></span> y cuál queda arriba en <span data-tex=\"]2,4[\"></span>.</p>",
    "approach": "<p>Estudiaremos el signo de <span data-tex=\"f(x)-g(x)\"></span>. Usaremos un valor de prueba en cada subintervalo: <span data-tex=\"x=1\"></span> para <span data-tex=\"]0,2[\"></span> y <span data-tex=\"x=3\"></span> para <span data-tex=\"]2,4[\"></span>. Con esa información construiremos dos integrales y luego evaluaremos una primitiva de la diferencia.</p>",
    "approachFormulas": [
      "f(x)-g(x)=x^3-6x^2+8x=x(x-2)(x-4)",
      "A=\\int_0^2[f(x)-g(x)]\\,dx+\\int_2^4[g(x)-f(x)]\\,dx"
    ],
    "approachInsight": "La diferencia <span data-tex=\"f(x)-g(x)\"></span> cambia de signo en <span data-tex=\"x=2\"></span>, por lo que una sola resta no representa el área positiva en todo el intervalo."
  },
  {
    "section": "b",
    "mode": "solve",
    "title": "(b) Área entre curvas",
    "steps": [
      {
        "kind": "step",
        "heading": "Paso 1",
        "subtitle": "Estudiar la diferencia entre las funciones",
        "question": "¿Qué expresión nos permite decidir cuál curva está arriba?",
        "body": "<p>Restamos las funciones y usamos la factorización obtenida anteriormente.</p>",
        "formulas": [
          "f(x)-g(x)=x^3-6x^2+9x-x",
          "=x^3-6x^2+8x=x(x-2)(x-4)"
        ],
        "insight": "El signo de <span data-tex=\"f(x)-g(x)\"></span> indica la posición relativa: si es positivo, <span data-tex=\"f(x)>g(x)\"></span>; si es negativo, <span data-tex=\"g(x)>f(x)\"></span>.",
        "graph": false
      },
      {
        "kind": "step",
        "heading": "Paso 2",
        "subtitle": "Analizar el intervalo entre 0 y 2",
        "question": "¿Cuál función queda por encima en <span data-tex=\"]0,2[\"></span>?",
        "body": "<p>Probamos con <span data-tex=\"x=1\"></span>, un valor perteneciente al intervalo.</p>",
        "formulas": [
          "f(1)-g(1)=1\\cdot(-1)\\cdot(-3)=3>0",
          "\\therefore\\quad f(x)>g(x)\\quad\\text{en } ]0,2["
        ],
        "insight": "Un valor positivo de <span data-tex=\"f(x)-g(x)\"></span> significa que la gráfica de <span data-tex=\"f\"></span> está por encima de la gráfica de <span data-tex=\"g\"></span> en ese subintervalo.",
        "graph": false
      },
      {
        "kind": "step",
        "heading": "Paso 3",
        "subtitle": "Analizar el intervalo entre 2 y 4",
        "question": "¿Cuál función queda por encima en <span data-tex=\"]2,4[\"></span>?",
        "body": "<p>Ahora probamos con <span data-tex=\"x=3\"></span>, que pertenece al segundo subintervalo.</p>",
        "formulas": [
          "f(3)-g(3)=3\\cdot1\\cdot(-1)=-3<0",
          "\\therefore\\quad g(x)>f(x)\\quad\\text{en } ]2,4["
        ],
        "insight": "Al resultar negativa la diferencia, el orden se invierte: en este subintervalo la gráfica de <span data-tex=\"g\"></span> está por encima de la de <span data-tex=\"f\"></span>.",
        "graph": false
      },
      {
        "kind": "step",
        "heading": "Paso 4",
        "subtitle": "Plantear el área con dos integrales",
        "question": "¿Cómo escribimos el área manteniendo siempre función superior menos función inferior?",
        "body": "<p>Separamos la región en <span data-tex=\"x=2\"></span>, donde las curvas se cruzan, y usamos el orden correspondiente en cada intervalo.</p>",
        "formulas": [
          "A=\\int_0^2[f(x)-g(x)]\\,dx+\\int_2^4[g(x)-f(x)]\\,dx",
          "A=\\int_0^2(x^3-6x^2+8x)\\,dx-\\int_2^4(x^3-6x^2+8x)\\,dx"
        ],
        "insight": "El área geométrica debe ser no negativa. Por eso, cuando cambia cuál función está arriba, también cambia el orden de la resta.",
        "graph": false
      },
      {
        "kind": "step",
        "heading": "Paso 5",
        "subtitle": "Encontrar una primitiva",
        "question": "¿Qué primitiva utilizamos para evaluar ambas integrales?",
        "body": "<p>Integramos término a término la expresión <span data-tex=\"x^3-6x^2+8x\"></span>.</p>",
        "formulas": [
          "H(x)=\\frac{x^4}{4}-2x^3+4x^2"
        ],
        "insight": "Como las dos integrales contienen la misma expresión, una sola primitiva <span data-tex=\"H(x)\"></span> permite evaluar ambos tramos.",
        "graph": false
      },
      {
        "kind": "step",
        "heading": "Paso 6",
        "subtitle": "Evaluar en los extremos",
        "question": "¿Qué valores toma la primitiva en <span data-tex=\"0\"></span>, <span data-tex=\"2\"></span> y <span data-tex=\"4\"></span>?",
        "body": "<p>Evaluamos la primitiva en los límites de los dos intervalos.</p>",
        "formulas": [
          "H(0)=0",
          "H(2)=\\frac{16}{4}-16+16=4",
          "H(4)=\\frac{256}{4}-128+64=0"
        ],
        "insight": "Estos tres valores son suficientes porque los dos intervalos comparten el punto <span data-tex=\"x=2\"></span>.",
        "graph": false
      },
      {
        "kind": "conclusion",
        "heading": "Conclusión",
        "subtitle": "Calcular el área total",
        "question": "Sustituimos los valores obtenidos en la expresión del área.",
        "body": "<p>Sumamos el área de cada región, respetando el orden de las funciones en cada intervalo.</p>",
        "formulas": [
          "A=[H(2)-H(0)]-[H(4)-H(2)]",
          "A=(4-0)-(0-4)=4+4",
          "\\boxed{A=8\\ \\text{unidades cuadradas}}"
        ],
        "insight": "El resultado es positivo porque se ha integrado en cada tramo la distancia vertical entre la curva superior y la inferior.",
        "graph": false
      }
    ]
  },
  {
    "section": "summary",
    "title": "Resumen · Método para otro examen",
    "question": "",
    "body": "<p>En este problema usamos una secuencia que es útil para otros ejercicios de <strong>área entre curvas</strong>:</p><ol class=\"summary-list\"><li><strong>Encontrar las intersecciones:</strong> resolver <span data-tex=\"f(x)=g(x)\"></span> para identificar los puntos donde las curvas se cruzan.</li><li><strong>Dividir el intervalo:</strong> usar las abscisas de intersección para separar los tramos donde puede cambiar la función superior.</li><li><strong>Comparar las funciones:</strong> estudiar el signo de <span data-tex=\"f(x)-g(x)\"></span> o usar valores de prueba para decidir cuál queda arriba.</li><li><strong>Plantear el área:</strong> integrar siempre <span data-tex=\"\\text{función superior}-\\text{función inferior}\"></span> en cada subintervalo.</li><li><strong>Evaluar y sumar:</strong> calcular las integrales de cada región y sumar sus áreas.</li></ol><p>La idea central es no integrar automáticamente una única diferencia: primero hay que revisar si las curvas cambian de orden dentro del intervalo.</p>",
    "phase": "resumen",
    "formulas": [
      "A=\\int_a^b \\bigl(\\text{superior}-\\text{inferior}\\bigr)\\,dx"
    ],
    "insight": "",
    "graph": false,
    "result": true
  }
];
