/* OEV - Integrales impropias de primera especie: definición y ejemplos de la guía. */
window.OEV_CONTENT = {
  "courseId": "oev-guia8-integrales-impropias-primera-especie-def-20261028",
  "contentVersion": "1",
  "title": "Integrales impropias de primera especie",
  "screens": [
    {
      "id": "inicio",
      "groupId": "inicio",
      "groupTitle": "Introducción",
      "title": "Integrales impropias de primera especie",
      "type": "intro",
      "body": "<p>En una integral definida usual los límites de integración son números reales. Aquí estudiaremos qué significa integrar cuando uno o ambos extremos son infinitos.</p><div class=\"callout\"><strong>Al finalizar podrás:</strong><ul><li>Reconocer una integral impropia de primera especie.</li><li>Expresar su valor mediante el límite de una integral definida.</li><li>Distinguir convergencia y divergencia.</li><li>Seguir los ejemplos resueltos con extremos infinitos.</li></ul></div>",
      "lead": "Comprende cómo se calculan y analizan integrales con intervalos de integración no acotados."
    },
    {
      "id": "def-derecha",
      "groupId": "conceptos",
      "groupTitle": "Definición",
      "title": "Intervalo no acotado a la derecha",
      "type": "theory",
      "body": "<p>Una integral impropia de primera especie aparece cuando el <strong>intervalo de integración no está acotado</strong>. Primero consideraremos el caso en que el extremo superior es infinito.</p><div class=\"definition\"><strong>Integral impropia de primera especie.</strong><p>Sea <span data-tex=\"f:[a,+\\infty[\\,\\to\\mathbb{R}\"></span>. Para cada <span data-tex=\"t&gt;a\"></span>, la función debe ser integrable en <span data-tex=\"[a,t]\"></span>. Además, se analiza el siguiente límite:</p><div class=\"math\" data-tex=\"\\lim_{t\\to+\\infty}\\int_a^t f(x)\\,dx\"></div><p>Si existe y es un <strong>número real finito</strong>, la integral es <strong>convergente</strong> y se define:</p><div class=\"math\" data-tex=\"\\boxed{\\int_a^{+\\infty}f(x)\\,dx=\\lim_{t\\to+\\infty}\\int_a^t f(x)\\,dx}\"></div><p>Si este límite no existe como número real finito, la integral <strong>diverge</strong>.</p></div><div class=\"observation\"><strong>Importante.</strong> El símbolo <span data-tex=\"+\\infty\"></span> no se sustituye en una primitiva como si fuera un número. Se calcula primero una integral en <span data-tex=\"[a,t]\"></span> y después se estudia el límite.</div>",
      "navTitle": "Hacia +∞"
    },
    {
      "id": "def-izquierda",
      "groupId": "conceptos",
      "groupTitle": "Definición",
      "title": "Intervalo no acotado a la izquierda",
      "type": "theory",
      "body": "<p>Si el extremo inferior es infinito negativo, se procede de forma análoga: se reemplaza por un número real <span data-tex=\"t&lt;b\"></span> y luego se hace tender <span data-tex=\"t\"></span> a <span data-tex=\"-\\infty\"></span>.</p><div class=\"definition\"><strong>Límite por la izquierda.</strong><div class=\"math\" data-tex=\"\\boxed{\\int_{-\\infty}^{b}f(x)\\,dx=\\lim_{t\\to-\\infty}\\int_t^{b}f(x)\\,dx}\"></div><p>La integral converge solo si el límite de la derecha existe y es finito.</p></div><p>Si ambos extremos son infinitos, se escoge un número real <span data-tex=\"c\"></span> y se estudian <strong>por separado</strong> las dos integrales:</p><div class=\"math\" data-tex=\"\\int_{-\\infty}^{+\\infty}f(x)\\,dx=\\int_{-\\infty}^{c}f(x)\\,dx+\\int_c^{+\\infty}f(x)\\,dx\"></div><p>La integral sobre toda la recta real converge únicamente cuando <strong>ambas</strong> integrales son convergentes. En ese caso se suman sus valores.</p><div class=\"observation\"><strong>Importante.</strong> Para integrar sobre toda <span data-tex=\"\\mathbb{R}\"></span> no basta estudiar directamente un límite con extremos simétricos. Es necesario que existan los dos límites por separado.</div>",
      "navTitle": "Hacia −∞ y ambos extremos"
    },
    {
      "id": "ejercicios-def",
      "groupId": "conceptos",
      "groupTitle": "Definición",
      "title": "Ejercicios",
      "type": "check",
      "navTitle": "Ejercicios",
      "questions": [
        {
          "id": "g8i1-concepto",
          "prompt": "¿Qué caracteriza a una integral impropia de primera especie?",
          "choices": [
            {
              "id": "a",
              "html": "El integrando debe tener una discontinuidad infinita dentro del intervalo."
            },
            {
              "id": "b",
              "html": "Al menos un límite de integración es infinito."
            },
            {
              "id": "c",
              "html": "La función integrada debe ser un polinomio."
            },
            {
              "id": "d",
              "html": "El valor de la integral siempre es infinito."
            }
          ],
          "correctId": "b",
          "hint": "Piensa en qué ocurre con el intervalo de integración, no necesariamente con la altura de la función.",
          "explanation": "Se llama de primera especie cuando su intervalo de integración no está acotado en al menos uno de sus extremos."
        },
        {
          "id": "g8i1-derecha",
          "prompt": "¿Cuál es la expresión correcta para analizar la integral <span data-tex=\"\\int_{2}^{+\\infty}f(x)\\,dx\"></span>?",
          "choices": [
            {
              "id": "a",
              "html": "<span data-tex=\"\\int_2^0 f(x)\\,dx\"></span>"
            },
            {
              "id": "b",
              "html": "<span data-tex=\"\\lim_{t\\to2}\\int_t^{+\\infty}f(x)\\,dx\"></span>"
            },
            {
              "id": "c",
              "html": "<span data-tex=\"\\lim_{t\\to-\\infty}\\int_2^t f(x)\\,dx\"></span>"
            },
            {
              "id": "d",
              "html": "<span data-tex=\"\\lim_{t\\to+\\infty}\\int_2^t f(x)\\,dx\"></span>"
            }
          ],
          "correctId": "d",
          "hint": "Se reemplaza el extremo infinito por <span data-tex=\"t\"></span> y después se hace <span data-tex=\"t\\to+\\infty\"></span>.",
          "explanation": "La definición toma primero la integral en el intervalo finito <span data-tex=\"[2,t]\"></span> y luego calcula el límite cuando <span data-tex=\"t\\to+\\infty\"></span>."
        }
      ]
    },
    {
      "id": "procedimiento",
      "groupId": "metodo",
      "groupTitle": "Aplicación de la definición",
      "title": "Cómo estudiar la convergencia",
      "type": "theory",
      "body": "<p>Para decidir si una integral impropia de primera especie converge, se aplica directamente la definición.</p><div class=\"step-list\"><div class=\"step\"><strong>Paso 1. Reemplazar el extremo infinito.</strong><p>Escribe la integral como una integral definida con extremo variable <span data-tex=\"t\"></span>, respetando el sentido del intervalo.</p></div><div class=\"step\"><strong>Paso 2. Calcular la integral definida.</strong><p>Encuentra una primitiva <span data-tex=\"F\"></span> de <span data-tex=\"f\"></span> y evalúa los límites finitos mediante <span data-tex=\"F(t)-F(a)\"></span> o <span data-tex=\"F(b)-F(t)\"></span>.</p></div><div class=\"step\"><strong>Paso 3. Calcular el límite.</strong><p>Haz tender <span data-tex=\"t\"></span> a <span data-tex=\"+\\infty\"></span> o <span data-tex=\"-\\infty\"></span> según corresponda.</p></div><div class=\"step\"><strong>Paso 4. Concluir.</strong><p>Si se obtiene un número real finito, la integral converge a ese valor. Si no, diverge.</p></div></div><div class=\"observation\"><strong>Importante.</strong> Este procedimiento se basa en calcular una integral con límites finitos y luego estudiar el límite correspondiente.</div>"
    },
    {
      "id": "ejemplo-exp",
      "groupId": "ejemplos",
      "groupTitle": "Ejemplos resueltos",
      "title": "Ejemplo",
      "type": "example",
      "body": "<p>Determine si converge o diverge la integral:</p><div class=\"math\" data-tex=\"\\int_{-1}^{+\\infty}e^{-x}\\,dx\"></div><figure class=\"area-figure\"><img src=\"assets/exponencial_area.png\" alt=\"Gráfica de e elevado a menos x y región bajo la curva desde menos uno hasta un extremo t finito.\"><figcaption>La región se prolonga hacia la derecha; el extremo superior se reemplaza provisionalmente por t.</figcaption></figure><div class=\"step-list\"><div class=\"step\"><strong>Paso 1. Integral con extremo finito.</strong><p>Para <span data-tex=\"t&gt;-1\"></span>:</p><div class=\"math\" data-tex=\"\\int_{-1}^{t}e^{-x}\\,dx=\\left[-e^{-x}\\right]_{-1}^{t}\"></div><div class=\"math\" data-tex=\"=-e^{-t}+e\"></div></div><div class=\"step\"><strong>Paso 2. Límite cuando t crece.</strong><p>Como <span data-tex=\"e^{-t}\\to0\"></span> cuando <span data-tex=\"t\\to+\\infty\"></span>:</p><div class=\"math\" data-tex=\"\\lim_{t\\to+\\infty}(e-e^{-t})=e.\"></div></div></div><div class=\"result-box\"><strong>Resultado.</strong><div class=\"math\" data-tex=\"\\boxed{\\int_{-1}^{+\\infty}e^{-x}\\,dx=e}\"></div><p>La integral es <strong>convergente</strong>.</p></div>",
      "navTitle": "Exponencial decreciente"
    },
    {
      "id": "ejemplo-xexp",
      "groupId": "ejemplos",
      "groupTitle": "Ejemplos resueltos",
      "title": "Ejemplo",
      "type": "example",
      "body": "<p>Determine si converge o diverge la integral:</p><div class=\"math\" data-tex=\"\\int_{-\\infty}^{0}xe^x\\,dx\"></div><div class=\"step-list\"><div class=\"step\"><strong>Paso 1. Integral definida.</strong><p>Para <span data-tex=\"t&lt;0\"></span>, la primitiva obtenida por integración por partes es <span data-tex=\"F(x)=e^x(x-1)\"></span>. Entonces:</p><div class=\"math\" data-tex=\"\\int_t^0xe^x\\,dx=\\left[e^x(x-1)\\right]_t^0\"></div><div class=\"math\" data-tex=\"=-1-e^t(t-1)=-1-te^t+e^t.\"></div></div><div class=\"step\"><strong>Paso 2. Analizar los términos.</strong><p>Al tender <span data-tex=\"t\\to-\\infty\"></span>, se tiene <span data-tex=\"e^t\\to0\"></span> y <span data-tex=\"te^t\\to0\"></span>. Este último límite puede justificarse reescribiendo <span data-tex=\"te^t=\\frac{t}{e^{-t}}\"></span>.</p></div><div class=\"step\"><strong>Paso 3. Evaluar el límite.</strong><div class=\"math\" data-tex=\"\\lim_{t\\to-\\infty}(-1-te^t+e^t)=-1.\"></div></div></div><div class=\"result-box\"><strong>Resultado.</strong><div class=\"math\" data-tex=\"\\boxed{\\int_{-\\infty}^{0}xe^x\\,dx=-1}\"></div><p>La integral es <strong>convergente</strong>; su valor es negativo porque <span data-tex=\"xe^x\\le0\"></span> para <span data-tex=\"x\\le0\"></span>.</p></div>",
      "navTitle": "Extremo −∞"
    },
    {
      "id": "ejercicios-limites",
      "groupId": "ejemplos",
      "groupTitle": "Ejemplos resueltos",
      "title": "Ejercicios",
      "type": "check",
      "navTitle": "Ejercicios",
      "questions": [
        {
          "id": "g8i1-izquierda",
          "prompt": "Para la integral <span data-tex=\"\\int_{-\\infty}^{0} f(x)\\,dx\"></span>, ¿qué límite define su valor cuando existe?",
          "choices": [
            {
              "id": "a",
              "html": "<span data-tex=\"\\lim_{t\\to-\\infty}\\int_t^0f(x)\\,dx\"></span>"
            },
            {
              "id": "b",
              "html": "<span data-tex=\"\\lim_{t\\to+\\infty}\\int_t^0f(x)\\,dx\"></span>"
            },
            {
              "id": "c",
              "html": "<span data-tex=\"\\lim_{t\\to0}\\int_{-\\infty}^tf(x)\\,dx\"></span>"
            },
            {
              "id": "d",
              "html": "<span data-tex=\"\\int_{0}^{-\\infty}f(x)\\,dx\"></span>"
            }
          ],
          "correctId": "a",
          "hint": "El extremo que se reemplaza es el inferior y <span data-tex=\"t\"></span> debe tender a infinito negativo.",
          "explanation": "Para el intervalo no acotado a la izquierda se usa <span data-tex=\"\\lim_{t\\to-\\infty}\\int_t^0 f(x)\\,dx\"></span>."
        },
        {
          "id": "g8i1-convergencia",
          "prompt": "Supón que <span data-tex=\"\\lim_{t\\to+\\infty}\\int_1^t f(x)\\,dx=5\"></span>. ¿Qué se concluye?",
          "choices": [
            {
              "id": "a",
              "html": "La integral diverge porque el intervalo es infinito."
            },
            {
              "id": "b",
              "html": "La integral es convergente solo si <span data-tex=\"f(1)=5\"></span>."
            },
            {
              "id": "c",
              "html": "La integral impropia converge y su valor es <span data-tex=\"5\"></span>."
            },
            {
              "id": "d",
              "html": "No es posible concluir nada porque falta derivar <span data-tex=\"f\"></span>."
            }
          ],
          "correctId": "c",
          "hint": "Distingue entre un intervalo infinito y el valor finito del límite.",
          "explanation": "Al existir el límite como número real finito, la integral impropia es convergente y su valor es <span data-tex=\"5\"></span>."
        }
      ]
    },
    {
      "id": "ejemplo-real-1",
      "groupId": "recta",
      "groupTitle": "Ambos extremos infinitos",
      "title": "Ejemplo",
      "type": "example",
      "body": "<p>Estudie la convergencia de:</p><div class=\"math\" data-tex=\"\\int_{-\\infty}^{+\\infty}\\frac{1}{1+x^2}\\,dx\"></div><p>La integral se divide en dos, tomando <span data-tex=\"c=0\"></span>. La primitiva es <span data-tex=\"F(x)=\\arctan(x)\"></span>.</p><div class=\"math\" data-tex=\"\\int_{-\\infty}^{+\\infty}\\frac{dx}{1+x^2}=I_1+I_2\"></div><div class=\"math\" data-tex=\"I_1=\\int_{-\\infty}^{0}\\frac{dx}{1+x^2}\"></div><div class=\"math\" data-tex=\"I_2=\\int_0^{+\\infty}\\frac{dx}{1+x^2}\"></div><div class=\"step-list\"><div class=\"step\"><strong>Paso 1. Estudiar el extremo izquierdo.</strong><p>Para <span data-tex=\"t&lt;0\"></span>:</p><div class=\"math\" data-tex=\"\\int_t^0\\frac{dx}{1+x^2}=\\arctan(0)-\\arctan(t)\"></div><div class=\"math\" data-tex=\"=-\\arctan(t)\"></div><div class=\"math\" data-tex=\"\\lim_{t\\to-\\infty}[-\\arctan(t)]=\\frac{\\pi}{2}.\"></div></div></div><p>La integral correspondiente al extremo izquierdo <strong>converge</strong>.</p>",
      "navTitle": "Separación de la integral"
    },
    {
      "id": "ejemplo-real-2",
      "groupId": "recta",
      "groupTitle": "Ambos extremos infinitos",
      "title": "Ejemplo",
      "type": "example",
      "body": "<p>Continuamos con la misma integral:</p><div class=\"math\" data-tex=\"\\int_{-\\infty}^{+\\infty}\\frac{dx}{1+x^2}\"></div><div class=\"step-list\"><div class=\"step\"><strong>Paso 2. Estudiar el extremo derecho.</strong><p>Para <span data-tex=\"t&gt;0\"></span>:</p><div class=\"math\" data-tex=\"\\int_0^t\\frac{dx}{1+x^2}=\\arctan(t)-\\arctan(0)=\\arctan(t)\"></div><div class=\"math\" data-tex=\"\\lim_{t\\to+\\infty}\\arctan(t)=\\frac{\\pi}{2}.\"></div></div><div class=\"step\"><strong>Paso 3. Sumar los resultados.</strong><p>Como ambos límites existen y son finitos, la integral sobre toda la recta es convergente:</p><div class=\"math\" data-tex=\"\\frac{\\pi}{2}+\\frac{\\pi}{2}=\\pi.\"></div></div></div><div class=\"result-box\"><strong>Resultado.</strong><div class=\"math\" data-tex=\"\\boxed{\\int_{-\\infty}^{+\\infty}\\frac{dx}{1+x^2}=\\pi}\"></div><p>La integral es <strong>convergente</strong>.</p></div>",
      "navTitle": "Conclusión del ejemplo"
    },
    {
      "id": "ejercicios-recta",
      "groupId": "recta",
      "groupTitle": "Ambos extremos infinitos",
      "title": "Ejercicios",
      "type": "check",
      "navTitle": "Ejercicios",
      "questions": [
        {
          "id": "g8i1-doslimites",
          "prompt": "¿Qué debe ocurrir para que la integral <span data-tex=\"\\int_{-\\infty}^{+\\infty}f(x)\\,dx\"></span> sea convergente?",
          "choices": [
            {
              "id": "a",
              "html": "Basta con que la función sea par."
            },
            {
              "id": "b",
              "html": "Basta con que converja la parte desde <span data-tex=\"0\"></span> hasta <span data-tex=\"+\\infty\"></span>."
            },
            {
              "id": "c",
              "html": "Basta con que los términos de la suma tengan signos opuestos."
            },
            {
              "id": "d",
              "html": "Deben converger por separado <span data-tex=\"\\int_{-\\infty}^{0}f(x)\\,dx\"></span> y <span data-tex=\"\\int_0^{+\\infty}f(x)\\,dx\"></span>."
            }
          ],
          "correctId": "d",
          "hint": "El análisis se realiza por separado a cada lado del punto elegido.",
          "explanation": "Ambas integrales deben tener límites finitos para poder sumarse y definir el valor sobre toda la recta."
        },
        {
          "id": "g8i1-separacion",
          "prompt": "¿Cuál es una separación válida de <span data-tex=\"\\int_{-\\infty}^{+\\infty}f(x)\\,dx\"></span> para analizar su convergencia?",
          "choices": [
            {
              "id": "a",
              "html": "<span data-tex=\"\\int_{-\\infty}^{0}f(x)\\,dx-\\int_0^{+\\infty}f(x)\\,dx\"></span>"
            },
            {
              "id": "b",
              "html": "<span data-tex=\"\\int_{-\\infty}^{0}f(x)\\,dx+\\int_0^{+\\infty}f(x)\\,dx\"></span>"
            },
            {
              "id": "c",
              "html": "<span data-tex=\"2\\int_{0}^{+\\infty}f(x)\\,dx\\quad\\text{para cualquier }f\"></span>"
            },
            {
              "id": "d",
              "html": "<span data-tex=\"\\lim_{t\\to+\\infty}\\int_{-t}^t f(x)\\,dx\"></span>"
            }
          ],
          "correctId": "b",
          "hint": "La división en dos intervalos debe cubrir la recta y conservar el sentido de integración.",
          "explanation": "Se estudian las dos mitades por separado y, cuando ambas convergen, sus valores se suman."
        }
      ]
    },
    {
      "id": "ejemplo-seno",
      "groupId": "diverge",
      "groupTitle": "Convergencia y divergencia",
      "title": "Ejemplo",
      "type": "example",
      "body": "<p>Estudie la convergencia de la integral:</p><div class=\"math\" data-tex=\"\\int_0^{+\\infty}\\operatorname{sen}(x)\\,dx\"></div><figure class=\"area-figure\"><img src=\"assets/seno_oscilacion.png\" alt=\"Gráfica de seno x desde cero hasta cuatro pi, oscilando entre menos uno y uno.\"><figcaption>La función seno oscila continuamente: las áreas con signo positivo y negativo se alternan.</figcaption></figure><div class=\"step-list\"><div class=\"step\"><strong>Paso 1. Integral con extremo finito.</strong><p>Para <span data-tex=\"t&gt;0\"></span>:</p><div class=\"math\" data-tex=\"\\int_0^t\\operatorname{sen}(x)\\,dx=\\left[-\\cos(x)\\right]_0^t\"></div><div class=\"math\" data-tex=\"=1-\\cos(t).\"></div></div><div class=\"step\"><strong>Paso 2. Analizar el límite.</strong><p>Al tender <span data-tex=\"t\\to+\\infty\"></span>, la función <span data-tex=\"\\cos(t)\"></span> sigue oscilando entre <span data-tex=\"-1\"></span> y <span data-tex=\"1\"></span>. Por tanto, <span data-tex=\"1-\\cos(t)\"></span> no se aproxima a un único número real.</p><div class=\"math\" data-tex=\"\\lim_{t\\to+\\infty}[1-\\cos(t)]\\ \\text{no existe}.\"></div></div></div><div class=\"result-box\"><strong>Resultado.</strong><p>La integral <span data-tex=\"\\int_0^{+\\infty}\\operatorname{sen}(x)\\,dx\"></span> es <strong>divergente</strong>.</p></div>",
      "navTitle": "Integral divergente"
    },
    {
      "id": "ejercicios-finales",
      "groupId": "diverge",
      "groupTitle": "Convergencia y divergencia",
      "title": "Ejercicios",
      "type": "check",
      "navTitle": "Ejercicios",
      "questions": [
        {
          "id": "g8i1-seno",
          "prompt": "Para estudiar <span data-tex=\"\\int_0^{+\\infty}\\operatorname{sen}(x)\\,dx\"></span>, se obtiene <span data-tex=\"\\int_0^t\\operatorname{sen}(x)\\,dx=1-\\cos(t)\"></span>. ¿Por qué la integral diverge?",
          "choices": [
            {
              "id": "a",
              "html": "Porque <span data-tex=\"1-\\cos(t)\"></span> no tiene límite cuando <span data-tex=\"t\\to+\\infty\"></span>."
            },
            {
              "id": "b",
              "html": "Porque la primitiva de <span data-tex=\"\\operatorname{sen}(x)\"></span> no existe."
            },
            {
              "id": "c",
              "html": "Porque la función seno es siempre positiva."
            },
            {
              "id": "d",
              "html": "Porque el intervalo comienza en <span data-tex=\"0\"></span>."
            }
          ],
          "correctId": "a",
          "hint": "Observa lo que ocurre con <span data-tex=\"\\cos(t)\"></span> cuando <span data-tex=\"t\"></span> crece sin límite.",
          "explanation": "Como <span data-tex=\"\\cos(t)\"></span> oscila, <span data-tex=\"1-\\cos(t)\"></span> no se aproxima a un número fijo. Por eso la integral diverge."
        },
        {
          "id": "g8i1-infinito",
          "prompt": "Si al aplicar la definición de una integral impropia se obtiene <span data-tex=\"\\lim_{t\\to+\\infty}\\int_a^t f(x)\\,dx=+\\infty\"></span>, ¿cómo se clasifica la integral?",
          "choices": [
            {
              "id": "a",
              "html": "Convergente a <span data-tex=\"+\\infty\"></span>."
            },
            {
              "id": "b",
              "html": "Convergente a <span data-tex=\"0\"></span>."
            },
            {
              "id": "c",
              "html": "Divergente, porque no tiene un valor real finito."
            },
            {
              "id": "d",
              "html": "La clasificación depende únicamente del signo de <span data-tex=\"f\"></span>."
            }
          ],
          "correctId": "c",
          "hint": "Para hablar de convergencia se exige un valor real finito.",
          "explanation": "Un límite infinito no es un valor de convergencia; en la definición de integral impropia, la integral diverge."
        }
      ]
    },
    {
      "id": "cierre",
      "groupId": "cierre",
      "groupTitle": "Síntesis y cierre",
      "title": "Síntesis y cierre",
      "type": "closing",
      "body": "<p>En este recurso estudiaste la definición de integral impropia de primera especie y su aplicación en intervalos no acotados.</p><div class=\"definition\"><strong>Recuerda:</strong><ul><li>Se reemplaza cada extremo infinito por una variable real y se toma un límite.</li><li>La integral <strong>converge</strong> si el límite existe como número real finito.</li><li>La integral <strong>diverge</strong> si ese límite no existe o no es finito.</li><li>Si ambos extremos son infinitos, se estudian <strong>dos integrales</strong> por separado.</li></ul></div><div class=\"math\" data-tex=\"\\int_a^{+\\infty}f(x)\\,dx=\\lim_{t\\to+\\infty}\\int_a^t f(x)\\,dx\"></div><p>Para registrar la finalización del recurso, pulsa <strong>Finalizar</strong>.</p>"
    }
  ]
};
