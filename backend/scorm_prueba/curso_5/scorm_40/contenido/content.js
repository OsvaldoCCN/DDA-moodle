/* OEV — Integrales impropias de segunda especie. Solo definición y ejemplos de la guía. */
window.OEV_CONTENT = {
  "courseId": "oev-guia8-integrales-impropias-segunda-especie-def-20261028",
  "contentVersion": "1",
  "title": "Integrales impropias de segunda especie",
  "screens": [
    {
      "id": "inicio",
      "groupId": "inicio",
      "groupTitle": "Introducción",
      "title": "Integrales impropias de segunda especie",
      "type": "intro",
      "body": "<p>Una integral impropia de segunda especie aparece cuando una función <strong>no está acotada</strong> en un extremo o en un punto interior del intervalo de integración.</p><div class=\"callout\"><strong>Al finalizar podrás:</strong><ul><li>Reconocer integrales impropias de segunda especie.</li><li>Expresarlas como límites de integrales definidas.</li><li>Distinguir integrales convergentes y divergentes.</li><li>Comprender cómo se estudian los extremos y las singularidades interiores.</li></ul></div>",
      "lead": "Estudia la convergencia cuando el integrando no está acotado en un intervalo finito."
    },
    {
      "id": "def-extremo-derecho",
      "groupId": "definicion",
      "groupTitle": "Definición",
      "title": "Singularidad en el extremo derecho",
      "type": "theory",
      "body": "<p>Sea <span data-tex=\"f:[a,b[\\,\\to\\mathbb{R}\"></span> una función integrable en cada intervalo <span data-tex=\"[a,t]\"></span>, para <span data-tex=\"a&lt;t&lt;b\"></span>, y no acotada al acercarse a <span data-tex=\"b\"></span> por la izquierda.</p><div class=\"definition\"><strong>Integral impropia de segunda especie.</strong><p>La integral se define mediante el límite:</p><div class=\"math\" data-tex=\"\\boxed{\\int_a^b f(x)\\,dx=\\lim_{t\\to b^-}\\int_a^t f(x)\\,dx}\"></div><p>La integral es <strong>convergente</strong> si este límite existe y es un número real finito. De lo contrario, es <strong>divergente</strong>.</p></div><div class=\"observation\"><strong>Observación.</strong> En la integral definida se utiliza <span data-tex=\"t&lt;b\"></span>. No se evalúa una primitiva directamente en el punto donde la función deja de estar acotada.</div>",
      "navTitle": "Extremo derecho"
    },
    {
      "id": "def-extremo-izquierdo",
      "groupId": "definicion",
      "groupTitle": "Definición",
      "title": "Singularidad en el extremo izquierdo",
      "type": "theory",
      "body": "<p>Si la función está definida e integrable en cada intervalo <span data-tex=\"[t,b]\"></span> con <span data-tex=\"a&lt;t&lt;b\"></span>, pero no está acotada al aproximarse a <span data-tex=\"a\"></span> por la derecha, el límite se toma desde la derecha.</p><div class=\"definition\"><strong>Extremo izquierdo.</strong><div class=\"math\" data-tex=\"\\boxed{\\int_a^b f(x)\\,dx=\\lim_{t\\to a^+}\\int_t^b f(x)\\,dx}\"></div><p>La convergencia exige un límite real finito.</p></div><p>En ambos casos se obtiene primero una <strong>integral propia</strong> con límite variable y, después, se calcula el límite.</p>",
      "navTitle": "Extremo izquierdo"
    },
    {
      "id": "def-interior",
      "groupId": "definicion",
      "groupTitle": "Definición",
      "title": "Singularidad en el interior",
      "type": "theory",
      "body": "<p>Cuando el integrando no está acotado en un punto <span data-tex=\"c\\in]a,b[\"></span>, la integral se divide en dos integrales impropias:</p><div class=\"definition\"><div class=\"math\" data-tex=\"\\int_a^b f(x)\\,dx=\\int_a^c f(x)\\,dx+\\int_c^b f(x)\\,dx\"></div><div class=\"math\" data-tex=\"\\int_a^c f(x)\\,dx=\\lim_{t\\to c^-}\\int_a^t f(x)\\,dx\"></div><div class=\"math\" data-tex=\"\\int_c^b f(x)\\,dx=\\lim_{t\\to c^+}\\int_t^b f(x)\\,dx\"></div><p><strong>La integral original converge solamente si ambos límites son finitos.</strong></p></div><div class=\"observation\"><strong>Observación.</strong> No basta con que las divergencias a izquierda y derecha se compensen formalmente: las dos integrales deben converger por separado.</div>",
      "navTitle": "Punto interior"
    },
    {
      "id": "ejercicios-def",
      "groupId": "definicion",
      "groupTitle": "Definición",
      "title": "Ejercicios",
      "type": "check",
      "questions": [
        {
          "id": "g8i2-tipo",
          "prompt": "¿Qué caracteriza a una integral impropia de segunda especie?",
          "choices": [
            {
              "id": "a",
              "html": "El intervalo de integración tiene necesariamente un extremo infinito."
            },
            {
              "id": "b",
              "html": "Toda función continua genera una integral impropia."
            },
            {
              "id": "c",
              "html": "El integrando no está acotado en algún punto del intervalo finito de integración."
            },
            {
              "id": "d",
              "html": "El valor de la integral necesariamente es infinito."
            }
          ],
          "correctId": "c",
          "hint": "Identifica si la dificultad proviene del intervalo o del comportamiento de la función.",
          "explanation": "Es de segunda especie cuando el intervalo de integración es finito, pero el integrando presenta una singularidad no acotada."
        },
        {
          "id": "g8i2-derecha",
          "prompt": "Para analizar <span data-tex=\"\\int_0^3 f(x)\\,dx\"></span> cuando <span data-tex=\"f\"></span> no está acotada al acercarse a <span data-tex=\"x=3\"></span> por la izquierda, ¿qué límite corresponde?",
          "choices": [
            {
              "id": "a",
              "html": "<span data-tex=\"\\lim_{t\\to3^-}\\int_0^t f(x)\\,dx\"></span>"
            },
            {
              "id": "b",
              "html": "<span data-tex=\"\\lim_{t\\to0^+}\\int_t^3 f(x)\\,dx\"></span>"
            },
            {
              "id": "c",
              "html": "<span data-tex=\"\\lim_{t\\to3^+}\\int_0^t f(x)\\,dx\"></span>"
            },
            {
              "id": "d",
              "html": "<span data-tex=\"\\lim_{t\\to+\\infty}\\int_0^t f(x)\\,dx\"></span>"
            }
          ],
          "correctId": "a",
          "hint": "El extremo singular es el superior y debe aproximarse desde dentro del intervalo.",
          "explanation": "Se sustituye el extremo 3 por un valor <span data-tex=\"t&lt;3\"></span> y luego se toma el límite cuando <span data-tex=\"t\\to3^-\"></span>."
        }
      ]
    },
    {
      "id": "procedimiento",
      "groupId": "metodo",
      "groupTitle": "Aplicación de la definición",
      "title": "Cómo estudiar la convergencia",
      "type": "theory",
      "body": "<p>Se sigue directamente la definición de integral impropia de segunda especie:</p><div class=\"step-list\"><div class=\"step\"><strong>1. Reconocer la singularidad</strong><p>Identifica dónde la función no está acotada: en un extremo o en un punto interior del intervalo.</p></div><div class=\"step\"><strong>2. Sustituir el extremo problemático</strong><p>Introduce un extremo variable <span data-tex=\"t\"></span> y, si la singularidad es interior, separa la integral en dos.</p></div><div class=\"step\"><strong>3. Calcular la integral definida</strong><p>Encuentra una primitiva <span data-tex=\"F\"></span> y evalúa los extremos de la integral con límites finitos.</p></div><div class=\"step\"><strong>4. Estudiar el límite</strong><p>Si el límite es un número real finito, converge. Si no existe o es infinito, diverge.</p></div></div><div class=\"observation\"><strong>Observación.</strong> Para un punto interior se requieren <strong>dos límites independientes</strong>. La divergencia de cualquiera de ellos basta para concluir que la integral total diverge.</div>",
      "navTitle": "Procedimiento"
    },
    {
      "id": "ejemplo-reciproco",
      "groupId": "ejemplos",
      "groupTitle": "Ejemplos resueltos",
      "title": "Ejemplo",
      "type": "example",
      "body": "<p>Estudia la convergencia de la integral:</p><div class=\"math\" data-tex=\"\\int_{-1}^{1}\\frac{1}{x}\\,dx\"></div><p>La función <span data-tex=\"f(x)=\\frac1x\"></span> no está acotada en <span data-tex=\"x=0\"></span>, un punto interior del intervalo.</p><figure class=\"area-figure\"><img src=\"assets/singularidad_interior.png\" alt=\"La función presenta un comportamiento no acotado a ambos lados de x = 0.\"><figcaption>La función presenta un comportamiento no acotado a ambos lados de x = 0.</figcaption></figure><div class=\"step-list\"><div class=\"step\"><strong>1. Separar en el punto singular</strong><p><div class=\"math\" data-tex=\"\\int_{-1}^{0}\\frac{dx}{x}+\\int_{0}^{1}\\frac{dx}{x}\"></div></p></div><div class=\"step\"><strong>2. Estudiar el límite por la izquierda</strong><p><div class=\"math\" data-tex=\"\\lim_{t\\to0^-}\\int_{-1}^{t}\\frac{dx}{x}\"></div><div class=\"math\" data-tex=\"=\\lim_{t\\to0^-}\\ln|t|=-\\infty\"></div></p></div><div class=\"step\"><strong>3. Concluir</strong><p>Como la primera integral diverge, la integral original <strong>diverge</strong>. No es necesario sumar los dos lados.</p></div></div><div class=\"definition\"><strong>Resultado.</strong> <span data-tex=\"\\displaystyle\\int_{-1}^{1}\\frac{dx}{x}\"></span> es <strong>divergente</strong>.</div>",
      "navTitle": "Singularidad interior"
    },
    {
      "id": "ejemplo-logaritmo",
      "groupId": "ejemplos",
      "groupTitle": "Ejemplos resueltos",
      "title": "Ejemplo",
      "type": "example",
      "body": "<p>Estudia la convergencia de:</p><div class=\"math\" data-tex=\"\\int_0^1\\ln\\!\\left(\\frac{1}{1-x}\\right)\\,dx\"></div><p>La función crece sin cota cuando <span data-tex=\"x\\to1^-\"></span>. Por eso, el extremo superior se reemplaza por <span data-tex=\"t&lt;1\"></span>.</p><div class=\"step-list\"><div class=\"step\"><strong>1. Aplicar la definición</strong><p><div class=\"math\" data-tex=\"\\int_0^1\\ln\\!\\left(\\frac1{1-x}\\right)dx\"></div><div class=\"math\" data-tex=\"=\\lim_{t\\to1^-}\\int_0^t-\\ln(1-x)\\,dx\"></div></p></div><div class=\"step\"><strong>2. Calcular la integral con extremo variable</strong><p><div class=\"math\" data-tex=\"\\int_0^t-\\ln(1-x)\\,dx\"></div><div class=\"math\" data-tex=\"=t+(1-t)\\ln(1-t)\"></div></p></div><div class=\"step\"><strong>3. Estudiar el límite</strong><p><div class=\"math\" data-tex=\"\\lim_{t\\to1^-}\\big[t+(1-t)\\ln(1-t)\\big]\"></div><p>Se utiliza el límite:</p><div class=\"math\" data-tex=\"\\lim_{u\\to0^+}u\\ln u=0\"></div><p>Por tanto, el límite vale <span data-tex=\"1\"></span>.</p></p></div></div><div class=\"definition\"><strong>Resultado.</strong> La integral <strong>converge a <span data-tex=\"1\"></span></strong>.</div>",
      "navTitle": "Extremo derecho"
    },
    {
      "id": "ejercicios-primeros",
      "groupId": "ejemplos",
      "groupTitle": "Ejemplos resueltos",
      "title": "Ejercicios",
      "type": "check",
      "questions": [
        {
          "id": "g8i2-interior",
          "prompt": "Para analizar <span data-tex=\"\\int_{-2}^{3}f(x)\\,dx\"></span> si <span data-tex=\"f\"></span> no está acotada en <span data-tex=\"x=1\"></span>, ¿qué debe hacerse?",
          "choices": [
            {
              "id": "a",
              "html": "Derivar el integrando en <span data-tex=\"x=1\"></span>."
            },
            {
              "id": "b",
              "html": "Evaluar directamente una primitiva en <span data-tex=\"x=1\"></span>."
            },
            {
              "id": "c",
              "html": "Tomar un solo límite desde la derecha."
            },
            {
              "id": "d",
              "html": "Estudiar por separado las integrales en <span data-tex=\"[-2,1[\"></span> y <span data-tex=\"]1,3]\"></span>."
            }
          ],
          "correctId": "d",
          "hint": "El punto problemático está dentro del intervalo, por lo que hay que abordarlo desde ambos lados.",
          "explanation": "La convergencia exige que existan como números reales finitos <span data-tex=\"\\int_{-2}^1f(x)dx\"></span> y <span data-tex=\"\\int_1^3 f(x)dx\"></span> en el sentido impropio."
        },
        {
          "id": "g8i2-log_lim",
          "prompt": "Si una integral impropia conduce a <span data-tex=\"\\lim_{t\\to1^-}\\int_0^t f(x)\\,dx=2\"></span>, ¿cómo se clasifica?",
          "choices": [
            {
              "id": "a",
              "html": "Divergente porque el integrando no está acotado."
            },
            {
              "id": "b",
              "html": "Convergente con valor <span data-tex=\"2\"></span>."
            },
            {
              "id": "c",
              "html": "Divergente porque el límite de integración es variable."
            },
            {
              "id": "d",
              "html": "No se puede clasificar aunque el límite sea finito."
            }
          ],
          "correctId": "b",
          "hint": "La convergencia depende del límite de las integrales definidas.",
          "explanation": "La integral converge porque el límite existe y tiene un valor real finito, <span data-tex=\"2\"></span>."
        }
      ]
    },
    {
      "id": "ejemplo-log-raiz",
      "groupId": "convergencia",
      "groupTitle": "Análisis de convergencia",
      "title": "Ejemplo",
      "type": "example",
      "body": "<p>Estudia la integral:</p><div class=\"math\" data-tex=\"\\int_0^1\\frac{\\ln x}{\\sqrt{x}}\\,dx\"></div><p>El integrando no está acotado al acercarse a <span data-tex=\"x=0\"></span> por la derecha. Usamos el límite inferior variable <span data-tex=\"t&gt;0\"></span>.</p><div class=\"step-list\"><div class=\"step\"><strong>1. Sustituir el extremo</strong><p><div class=\"math\" data-tex=\"\\int_0^1\\frac{\\ln x}{\\sqrt{x}}\\,dx\"></div><div class=\"math\" data-tex=\"=\\lim_{t\\to0^+}\\int_t^1\\frac{\\ln x}{\\sqrt{x}}\\,dx\"></div></p></div><div class=\"step\"><strong>2. Calcular la integral definida</strong><p><p>Una primitiva es <span data-tex=\"F(x)=2\\sqrt{x}(\\ln x-2)\"></span>. Entonces:</p><div class=\"math\" data-tex=\"\\int_t^1\\frac{\\ln x}{\\sqrt{x}}\\,dx\"></div><div class=\"math\" data-tex=\"=-4+2\\sqrt{t}(2-\\ln t)\"></div></p></div><div class=\"step\"><strong>3. Estudiar el límite</strong><p><p>Como <span data-tex=\"\\sqrt t\\to0\"></span> y <span data-tex=\"\\sqrt t\\,\\ln t\\to0\"></span> cuando <span data-tex=\"t\\to0^+\"></span>, se obtiene:</p><div class=\"math\" data-tex=\"\\lim_{t\\to0^+}\\big[-4+2\\sqrt{t}(2-\\ln t)\\big]=-4\"></div></p></div></div><div class=\"definition\"><strong>Resultado.</strong> La integral <strong>converge a <span data-tex=\"-4\"></span></strong>.</div>",
      "navTitle": "Extremo izquierdo"
    },
    {
      "id": "ejemplo-polo",
      "groupId": "convergencia",
      "groupTitle": "Análisis de convergencia",
      "title": "Ejemplo",
      "type": "example",
      "body": "<p>Estudia la convergencia de:</p><div class=\"math\" data-tex=\"\\int_0^4\\frac{dx}{(x-1)^2}\"></div><p>El integrando es no acotado en <span data-tex=\"x=1\"></span>. Se separa el intervalo en ese punto.</p><figure class=\"area-figure\"><img src=\"assets/singularidad_cuadrado.png\" alt=\"La función crece sin cota a ambos lados de x = 1.\"><figcaption>La función crece sin cota a ambos lados de x = 1.</figcaption></figure><div class=\"step-list\"><div class=\"step\"><strong>1. Considerar las integrales laterales</strong><p><div class=\"math\" data-tex=\"\\int_0^1\\frac{dx}{(x-1)^2}+\\int_1^4\\frac{dx}{(x-1)^2}\"></div></p></div><div class=\"step\"><strong>2. Calcular el lado derecho</strong><p><div class=\"math\" data-tex=\"\\lim_{t\\to1^+}\\int_t^4\\frac{dx}{(x-1)^2}\"></div><div class=\"math\" data-tex=\"=\\lim_{t\\to1^+}\\left(\\frac1{t-1}-\\frac13\\right)=+\\infty\"></div></p></div><div class=\"step\"><strong>3. Concluir</strong><p>La integral del lado derecho diverge; por lo tanto, la integral original también <strong>diverge</strong>.</p></div></div><div class=\"definition\"><strong>Resultado.</strong> <span data-tex=\"\\displaystyle\\int_0^4\\frac{dx}{(x-1)^2}\"></span> es <strong>divergente</strong>.</div>",
      "navTitle": "Singularidad interior"
    },
    {
      "id": "ejercicios-limites",
      "groupId": "convergencia",
      "groupTitle": "Análisis de convergencia",
      "title": "Ejercicios",
      "type": "check",
      "questions": [
        {
          "id": "g8i2-izquierda",
          "prompt": "Si <span data-tex=\"f\"></span> no está acotada al aproximarse a <span data-tex=\"x=0\"></span> por la derecha, ¿cómo se estudia <span data-tex=\"\\int_0^2f(x)\\,dx\"></span>?",
          "choices": [
            {
              "id": "a",
              "html": "<span data-tex=\"\\lim_{t\\to0^+}\\int_t^2 f(x)\\,dx\"></span>"
            },
            {
              "id": "b",
              "html": "<span data-tex=\"\\lim_{t\\to0^-}\\int_t^2 f(x)\\,dx\"></span>"
            },
            {
              "id": "c",
              "html": "<span data-tex=\"\\lim_{t\\to2^-}\\int_0^t f(x)\\,dx\"></span>"
            },
            {
              "id": "d",
              "html": "<span data-tex=\"\\lim_{t\\to+\\infty}\\int_0^t f(x)\\,dx\"></span>"
            }
          ],
          "correctId": "a",
          "hint": "El extremo singular es el inferior y se aproxima desde los valores admitidos por el intervalo.",
          "explanation": "Se integra desde <span data-tex=\"t&gt;0\"></span> hasta 2 y después se toma el límite <span data-tex=\"t\\to0^+\"></span>."
        },
        {
          "id": "g8i2-diverge",
          "prompt": "Si <span data-tex=\"\\lim_{t\\to1^+}\\int_t^4f(x)\\,dx=+\\infty\"></span>, ¿qué ocurre con la integral impropia correspondiente?",
          "choices": [
            {
              "id": "a",
              "html": "Converge por estar en un intervalo finito."
            },
            {
              "id": "b",
              "html": "Converge a <span data-tex=\"+\\infty\"></span>."
            },
            {
              "id": "c",
              "html": "Diverge, ya que el límite no es un número real finito."
            },
            {
              "id": "d",
              "html": "Converge si el integrando es positivo."
            }
          ],
          "correctId": "c",
          "hint": "La definición exige un límite finito para convergencia.",
          "explanation": "Un límite igual a <span data-tex=\"+\\infty\"></span> implica divergencia, aunque todos los intervalos de integración parciales sean finitos."
        }
      ]
    },
    {
      "id": "ejemplo-regiones-uno",
      "groupId": "regiones",
      "groupTitle": "Áreas e integrales impropias",
      "title": "Ejemplo",
      "type": "example",
      "body": "<p>Sean <span data-tex=\"f(x)=\\frac1{x^2-1}\"></span> y <span data-tex=\"g(x)=\\frac1{x^2+1}\"></span>. Se busca, si existe, el área de la región</p><div class=\"math\" data-tex=\"R_1=\\{(x,y)\\in\\mathbb R^2:x\\ge2,\\;g(x)\\le y\\le f(x)\\}.\"></div><figure class=\"area-figure\"><img src=\"assets/region_entre_racionales.png\" alt=\"Entre las curvas, f(x) queda por encima de g(x) para x ≥ 2.\"><figcaption>Entre las curvas, f(x) queda por encima de g(x) para x ≥ 2.</figcaption></figure><p>La integral es impropia de <strong>primera especie</strong> por el extremo infinito. Aquí se utiliza como contraste con la singularidad de segunda especie del otro apartado del mismo ejemplo.</p><div class=\"step-list\"><div class=\"step\"><strong>1. Plantear el área positiva</strong><p><div class=\"math\" data-tex=\"A_1=\\int_2^{+\\infty}\\left(\\frac1{x^2-1}-\\frac1{x^2+1}\\right)dx\"></div></p></div><div class=\"step\"><strong>2. Evaluar en un extremo variable</strong><p><div class=\"math\" data-tex=\"A_1=\\lim_{t\\to+\\infty}\\left[\\frac12\\ln\\left(\\frac{x-1}{x+1}\\right)-\\arctan x\\right]_2^t\"></div></p></div><div class=\"step\"><strong>3. Calcular el límite</strong><p><div class=\"math\" data-tex=\"A_1=\\arctan(2)-\\frac\\pi2+\\frac12\\ln3\"></div></p></div></div><div class=\"definition\"><strong>Resultado.</strong> <div class=\"math\" data-tex=\"\\boxed{A_1=\\arctan(2)-\\frac\\pi2+\\frac12\\ln3&gt;0}\"></div><p>La región tiene área finita y positiva.</p></div>",
      "navTitle": "Región con x ≥ 2"
    },
    {
      "id": "ejemplo-regiones-dos",
      "groupId": "regiones",
      "groupTitle": "Áreas e integrales impropias",
      "title": "Ejemplo",
      "type": "example",
      "body": "<p>Con las mismas funciones <span data-tex=\"f(x)=\\frac1{x^2-1}\"></span> y <span data-tex=\"g(x)=\\frac1{x^2+1}\"></span>, se considera ahora:</p><div class=\"math\" data-tex=\"R_2=\\{(x,y)\\in\\mathbb R^2:x\\ge1,\\;2g(x)\\le y\\le f(x)\\}.\"></div><p>La condición <span data-tex=\"f(x)\\ge2g(x)\"></span> se cumple para <span data-tex=\"1&lt;x\\le\\sqrt3\"></span>. Cerca de <span data-tex=\"x=1\"></span>, la función <span data-tex=\"f\"></span> no está acotada: aparece una integral impropia de <strong>segunda especie</strong>.</p><div class=\"step-list\"><div class=\"step\"><strong>1. Plantear el área en el intervalo válido</strong><p><div class=\"math\" data-tex=\"A_2=\\int_1^{\\sqrt3}\\left(\\frac1{x^2-1}-\\frac2{x^2+1}\\right)dx\"></div></p></div><div class=\"step\"><strong>2. Usar un extremo inferior variable</strong><p><div class=\"math\" data-tex=\"A_2=\\lim_{t\\to1^+}\\int_t^{\\sqrt3}\\left(\\frac1{x^2-1}-\\frac2{x^2+1}\\right)dx\"></div></p></div><div class=\"step\"><strong>3. Analizar el comportamiento</strong><p><p>Una primitiva del integrando es:</p><div class=\"math\" data-tex=\"F(x)=\\frac12\\ln\\left(\\frac{x-1}{x+1}\\right)-2\\arctan x\"></div><div class=\"math\" data-tex=\"\\lim_{t\\to1^+}F(t)=-\\infty\"></div><p>Al evaluar <span data-tex=\"F(\\sqrt3)-F(t)\"></span>, la diferencia tiende a <span data-tex=\"+\\infty\"></span>.</p></p></div></div><div class=\"math\" data-tex=\"A_2=+\\infty\"></div><div class=\"definition\"><strong>Resultado.</strong> El área de <span data-tex=\"R_2\"></span> no es finita: la integral <strong>diverge</strong>.</div>",
      "navTitle": "Región con singularidad"
    },
    {
      "id": "ejercicios-regiones",
      "groupId": "regiones",
      "groupTitle": "Áreas e integrales impropias",
      "title": "Ejercicios",
      "type": "check",
      "questions": [
        {
          "id": "g8i2-area",
          "prompt": "Si <span data-tex=\"f(x)\\ge g(x)\"></span> para <span data-tex=\"x\\in]1,3]\"></span> y <span data-tex=\"f\"></span> no está acotada en <span data-tex=\"x=1\"></span>, ¿cómo se plantea el área entre las curvas en ese intervalo?",
          "choices": [
            {
              "id": "a",
              "html": "<span data-tex=\"\\int_1^3[g(x)-f(x)]\\,dx\"></span> evaluada sin límite."
            },
            {
              "id": "b",
              "html": "<span data-tex=\"\\lim_{t\\to1^+}\\int_t^3[f(x)-g(x)]\\,dx\"></span>"
            },
            {
              "id": "c",
              "html": "<span data-tex=\"\\lim_{t\\to+\\infty}\\int_1^t[f(x)-g(x)]\\,dx\"></span>"
            },
            {
              "id": "d",
              "html": "<span data-tex=\"\\int_1^3[f(x)+g(x)]\\,dx\"></span>"
            }
          ],
          "correctId": "b",
          "hint": "Para un área se integra la función superior menos la inferior, respetando el extremo singular.",
          "explanation": "Se calcula <span data-tex=\"f-g\"></span> y se introduce un límite <span data-tex=\"t\\to1^+\"></span> porque la singularidad está en el extremo izquierdo."
        },
        {
          "id": "g8i2-ambas",
          "prompt": "Si una función no está acotada en un punto interior de <span data-tex=\"[a,b]\"></span>, ¿qué condición garantiza la convergencia de su integral impropia?",
          "choices": [
            {
              "id": "a",
              "html": "Que los dos límites laterales sean infinitos de signos opuestos."
            },
            {
              "id": "b",
              "html": "Que exista una primitiva en los puntos donde la función sí está definida."
            },
            {
              "id": "c",
              "html": "Que al sumar formalmente los límites se obtenga cero."
            },
            {
              "id": "d",
              "html": "Que las dos integrales impropias laterales converjan por separado."
            }
          ],
          "correctId": "d",
          "hint": "Una singularidad interior obliga a verificar cada lado de manera independiente.",
          "explanation": "La definición exige que ambas integrales laterales tengan límites reales finitos; no se admiten cancelaciones formales de divergencias."
        }
      ]
    },
    {
      "id": "cierre",
      "groupId": "cierre",
      "groupTitle": "Síntesis y cierre",
      "title": "Síntesis y cierre",
      "type": "closing",
      "body": "<p>Estudiaste la definición de integral impropia de segunda especie y su aplicación en distintos tipos de singularidad.</p><div class=\"definition\"><strong>Recuerda:</strong><ul><li>Si el integrando no está acotado en un extremo, se reemplaza ese extremo por una variable y se toma un límite lateral.</li><li>Si la singularidad es interior, la integral se divide en dos y <strong>ambas deben converger</strong>.</li><li>La integral <strong>converge</strong> solo si los límites correspondientes son números reales finitos.</li><li>Si alguno no existe o es infinito, la integral <strong>diverge</strong>.</li></ul></div></div><div class=\"math\" data-tex=\"\\int_a^b f(x)\\,dx=\\lim_{t\\to b^-}\\int_a^t f(x)\\,dx\"></div><p>Para registrar la finalización, pulsa <strong>Finalizar</strong>.</p>"
    }
  ]
};
