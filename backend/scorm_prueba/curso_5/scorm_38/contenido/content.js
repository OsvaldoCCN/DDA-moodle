/* Recurso OEV · Guía 7 · Volumen de un sólido. */
window.OEV_CONTENT = {
  "courseId": "oev-guia7-volumen-solido-20261028",
  "contentVersion": "1",
  "title": "Volumen de un sólido",
  "screens": [
    {
      "id": "inicio",
      "groupId": "inicio",
      "groupTitle": "Introducción",
      "title": "Volumen de un sólido",
      "type": "intro",
      "lead": "Aprende a determinar volúmenes mediante secciones transversales, discos y arandelas.",
      "body": "<p>El volumen de ciertos sólidos puede calcularse sumando el volumen de secciones transversales muy delgadas. Cuando esa suma se convierte en una integral definida, obtenemos el volumen total.</p><div class=\"callout\"><strong>Al finalizar podrás:</strong><ul><li>Interpretar el área de una sección transversal y construir una integral de volumen.</li><li>Reconocer las secciones cuadradas o circulares de los ejemplos.</li><li>Distinguir los métodos de discos y arandelas para sólidos de revolución.</li><li>Comprender los procedimientos de los cuatro ejemplos desarrollados.</li></ul></div>"
    },
    {
      "id": "rebanadas",
      "groupId": "fund",
      "groupTitle": "Secciones transversales",
      "title": "Aproximación mediante secciones",
      "type": "theory",
      "navTitle": "Aproximación",
      "body": "<p>Sea un sólido cuyas secciones perpendiculares al eje horizontal tienen área <span data-tex=\"A(x)\"></span>. Dividimos el intervalo <span data-tex=\"[a,b]\"></span> en subintervalos de ancho <span data-tex=\"\\Delta x_i\"></span>.</p><figure class=\"area-figure\"><img src=\"assets/secciones.png\" alt=\"Sólido dividido en rebanadas de espesor pequeño; una sección se destaca y se marca su área transversal.\"><figcaption>Cada rebanada tiene un área transversal y un espesor.</figcaption></figure><p>El volumen de cada rebanada se aproxima por el área de la sección multiplicada por su ancho:</p><div class=\"math\" data-tex=\"V_i\\approx A(x_i)\\,\\Delta x_i\"></div><p>Sumando todas las rebanadas se obtiene:</p><div class=\"math\" data-tex=\"V\\approx\\sum_{i=0}^{n-1}A(x_i)\\,\\Delta x_i\"></div><p>Al refinar la partición, esta aproximación se convierte en una suma de Riemann de la función de área <span data-tex=\"A(x)\"></span>.</p>"
    },
    {
      "id": "formula",
      "groupId": "fund",
      "groupTitle": "Secciones transversales",
      "title": "Fórmula general de volumen",
      "type": "theory",
      "navTitle": "Fórmula y pasos",
      "body": "<p>Si el área de la sección transversal del sólido está descrita por una función integrable <span data-tex=\"A(x)\"></span> entre <span data-tex=\"x=a\"></span> y <span data-tex=\"x=b\"></span>, el volumen es:</p><div class=\"definition\"><strong>Volumen por secciones transversales.</strong><div class=\"math\" data-tex=\"\\boxed{V=\\int_a^b A(x)\\,dx}\"></div></div><div class=\"step-list\"><div class=\"step\"><strong>Paso 1.</strong><p>Representa el sólido y una sección transversal.</p></div><div class=\"step\"><strong>Paso 2.</strong><p>Determina una expresión para el área <span data-tex=\"A(x)\"></span> de esa sección.</p></div><div class=\"step\"><strong>Paso 3.</strong><p>Identifica los límites de integración <span data-tex=\"a\"></span> y <span data-tex=\"b\"></span>.</p></div><div class=\"step\"><strong>Paso 4.</strong><p>Integra la función de área entre los límites.</p></div></div><div class=\"observation\"><strong>Importante.</strong> El integrando es un <strong>área de sección</strong>, no la altura de la curva por sí sola. El resultado se mide en unidades cúbicas.</div>"
    },
    {
      "id": "preguntas-iniciales",
      "groupId": "fund",
      "groupTitle": "Secciones transversales",
      "title": "Ejercicios",
      "type": "check",
      "navTitle": "Ejercicios",
      "questions": [
        {
          "id": "g7v-area-transversal",
          "prompt": "<p>Para calcular el volumen de un sólido entre <span data-tex=\"x=a\"></span> y <span data-tex=\"x=b\"></span>, se conoce el área transversal <span data-tex=\"A(x)\"></span>. ¿Cuál es el planteamiento correcto?</p>",
          "choices": [
            {
              "id": "largo",
              "html": "<span data-tex=\"\\int_a^b\\sqrt{1+[A\\prime(x)]^2}\\,dx\"></span>"
            },
            {
              "id": "volumen",
              "html": "<span data-tex=\"\\int_a^b A(x)\\,dx\"></span>"
            },
            {
              "id": "solo-altura",
              "html": "<span data-tex=\"A(b)-A(a)\"></span>"
            },
            {
              "id": "cuadrado",
              "html": "<span data-tex=\"\\int_a^b[A(x)]^2\\,dx\"></span>"
            }
          ],
          "correctId": "volumen",
          "explanation": "La suma de los volúmenes de las rebanadas converge a <span data-tex=\"V=\\int_a^b A(x)\\,dx\"></span>.",
          "hint": "Se integra el área de cada sección por su espesor."
        },
        {
          "id": "g7v-unidades",
          "prompt": "<p>Si las longitudes se miden en metros y <span data-tex=\"A(x)\"></span> está expresada en <span data-tex=\"\\text{m}^2\"></span>, ¿en qué unidades debe quedar <span data-tex=\"\\int_a^b A(x)\\,dx\"></span>?</p>",
          "choices": [
            {
              "id": "lineales",
              "html": "<span data-tex=\"\\text{m}\"></span>"
            },
            {
              "id": "cuadradas",
              "html": "<span data-tex=\"\\text{m}^2\"></span>"
            },
            {
              "id": "sin",
              "html": "No tiene unidades."
            },
            {
              "id": "cubicas",
              "html": "<span data-tex=\"\\text{m}^3\"></span>"
            }
          ],
          "correctId": "cubicas",
          "explanation": "El área en <span data-tex=\"\\text{m}^2\"></span> se multiplica por un espesor en metros; por eso el volumen se expresa en <span data-tex=\"\\text{m}^3\"></span>.",
          "hint": "Piensa en área multiplicada por longitud."
        }
      ]
    },
    {
      "id": "piramide",
      "groupId": "piramide",
      "groupTitle": "Volumen de una pirámide",
      "title": "Ejemplo",
      "type": "example",
      "body": "<p><strong>Enunciado.</strong> Una pirámide tiene altura de 3 m y base cuadrada de lado 3 m. A una distancia <span data-tex=\"x\"></span> del vértice, la sección perpendicular a la altura es un cuadrado de lado <span data-tex=\"x\"></span> metros. Determina su volumen.</p><figure class=\"area-figure\"><img src=\"assets/piramide.png\" alt=\"Esquema de una pirámide con vértice en cero y sección transversal cuadrada, de lado proporcional a la distancia x.\"><figcaption>La sección a la altura x tiene lado x.</figcaption></figure><div class=\"step-list\"><div class=\"step\"><strong>Paso 1. Determinar el área transversal.</strong><p>El área de un cuadrado es lado por lado. Como el lado de la sección es <span data-tex=\"x\"></span>,</p><div class=\"math\" data-tex=\"A(x)=x^2.\"></div></div><div class=\"step\"><strong>Paso 2. Establecer el intervalo.</strong><p>Las secciones se extienden desde el vértice <span data-tex=\"x=0\"></span> hasta la base <span data-tex=\"x=3\"></span>.</p><div class=\"math\" data-tex=\"V=\\int_0^3x^2\\,dx.\"></div></div><div class=\"step\"><strong>Paso 3. Integrar y evaluar.</strong><p>Utilizamos una primitiva de <span data-tex=\"x^2\"></span>.</p><div class=\"math\" data-tex=\"V=\\left[\\frac{x^3}{3}\\right]_0^3=\\frac{27}{3}=9.\"></div></div></div><div class=\"result-box\"><strong>Resultado.</strong><div class=\"math\" data-tex=\"\\boxed{V=9\\ \\text{m}^3}\"></div></div>"
    },
    {
      "id": "preguntas-piramide",
      "groupId": "piramide",
      "groupTitle": "Volumen de una pirámide",
      "title": "Ejercicios",
      "type": "check",
      "navTitle": "Ejercicios",
      "questions": [
        {
          "id": "g7v-seccion-cuadrada",
          "prompt": "<p>Una pirámide tiene secciones transversales <strong>cuadradas</strong> de lado <span data-tex=\"x\"></span> metros. ¿Cuál es el área <span data-tex=\"A(x)\"></span> de cada sección?</p>",
          "choices": [
            {
              "id": "dosx",
              "html": "<span data-tex=\"A(x)=2x\"></span>"
            },
            {
              "id": "xcubo",
              "html": "<span data-tex=\"A(x)=x^3\"></span>"
            },
            {
              "id": "xcuad",
              "html": "<span data-tex=\"A(x)=x^2\"></span>"
            },
            {
              "id": "cuatrox",
              "html": "<span data-tex=\"A(x)=4x\"></span>"
            }
          ],
          "correctId": "xcuad",
          "explanation": "El área de un cuadrado de lado <span data-tex=\"x\"></span> es <span data-tex=\"A(x)=x\\cdot x=x^2\"></span>.",
          "hint": "Usa la fórmula del área del cuadrado."
        },
        {
          "id": "g7v-limites-piramide",
          "prompt": "<p>Una pirámide de 3 m de altura se mide sobre el eje <span data-tex=\"x\"></span> desde el vértice <span data-tex=\"x=0\"></span> hasta la base <span data-tex=\"x=3\"></span>. ¿Qué límites corresponden al volumen por secciones?</p>",
          "choices": [
            {
              "id": "cero-tres",
              "html": "<span data-tex=\"\\int_0^3 A(x)\\,dx\"></span>"
            },
            {
              "id": "menos3-tres",
              "html": "<span data-tex=\"\\int_{-3}^{3}A(x)\\,dx\"></span>"
            },
            {
              "id": "cero-infinito",
              "html": "<span data-tex=\"\\int_0^{+\\infty}A(x)\\,dx\"></span>"
            },
            {
              "id": "tres-cero",
              "html": "<span data-tex=\"\\int_3^0A(x)\\,dx\"></span>"
            }
          ],
          "correctId": "cero-tres",
          "explanation": "Como el sólido ocupa el intervalo <span data-tex=\"[0,3]\"></span> sobre el eje horizontal, se integra de 0 a 3.",
          "hint": "Ubica el primer y el último corte de la pirámide."
        }
      ]
    },
    {
      "id": "jarron-inicio",
      "groupId": "jarron",
      "groupTitle": "Volumen de un jarrón",
      "title": "Ejemplo",
      "type": "example",
      "body": "<p><strong>Enunciado.</strong> El contorno de un jarrón con base cuadrada se describe mediante:</p><div class=\"math\" data-tex=\"f(x)=\\begin{cases}\\frac{1}{12}\\sqrt{78x^2-102x+36},&0\\le x\\le3,\\\\[5pt]\\sqrt{4-(x-4)^2},&3\\le x\\le5{,}5.\\end{cases}\"></div><p>Se pide su volumen, suponiendo que sus secciones transversales son cuadrados y las longitudes están en centímetros.</p><figure class=\"area-figure\"><img src=\"assets/jarron.png\" alt=\"Contorno superior e inferior del jarrón de la guía, con cambio de fórmula en x igual a 3 y sección transversal señalada.\"><figcaption>El lado del cuadrado se obtiene del ancho completo del perfil.</figcaption></figure><div class=\"step-list\"><div class=\"step\"><strong>Paso 1. Reconocer el lado de la sección.</strong><p>El perfil va desde <span data-tex=\"-f(x)\"></span> hasta <span data-tex=\"f(x)\"></span>. El lado del cuadrado es <span data-tex=\"2f(x)\"></span>.</p></div><div class=\"step\"><strong>Paso 2. Formular el área.</strong><p>Como la sección es cuadrada, su área es:</p><div class=\"math\" data-tex=\"A(x)=[2f(x)]^2=4[f(x)]^2.\"></div></div><div class=\"step\"><strong>Paso 3. Separar el intervalo.</strong><p>La expresión de <span data-tex=\"f(x)\"></span> cambia en <span data-tex=\"x=3\"></span>. Por eso se suma una integral en <span data-tex=\"[0,3]\"></span> y otra en <span data-tex=\"[3,5{,}5]\"></span>.</p></div></div>"
    },
    {
      "id": "jarron-calculo",
      "groupId": "jarron",
      "groupTitle": "Volumen de un jarrón",
      "title": "Ejemplo",
      "type": "example",
      "body": "<p><strong>Enunciado.</strong> Para el jarrón del ejemplo, el área de la sección transversal es <span data-tex=\"A(x)=4[f(x)]^2\"></span>.</p><div class=\"step-list\"><div class=\"step\"><strong>Paso 4. Sustituir cada expresión del perfil.</strong><p>El volumen se expresa como una suma de dos integrales:</p><div class=\"math\" data-tex=\"A_1(x)=\\frac{78x^2-102x+36}{36}\"></div><div class=\"math\" data-tex=\"A_2(x)=4[4-(x-4)^2]\"></div><div class=\"math\" data-tex=\"V=\\int_0^3 A_1(x)\\,dx+\\int_3^{5{,}5}A_2(x)\\,dx\"></div></div><div class=\"step\"><strong>Paso 5. Evaluar la primera integral.</strong><p>Para el primer tramo:</p><div class=\"math\" data-tex=\"V_1=\\int_0^3 A_1(x)\\,dx\"></div><div class=\"math\" data-tex=\"V_1=\\frac{39}{4}=9{,}75\"></div></div><div class=\"step\"><strong>Paso 6. Evaluar la segunda integral.</strong><p>Para el segundo tramo:</p><div class=\"math\" data-tex=\"V_2=\\int_3^{5{,}5} A_2(x)\\,dx\"></div><div class=\"math\" data-tex=\"V_2=\\frac{205}{6}\\approx34{,}167\"></div></div><div class=\"step\"><strong>Paso 7. Sumar los volúmenes parciales.</strong><p>Se suman los volúmenes correspondientes a los dos tramos:</p><div class=\"math\" data-tex=\"V=V_1+V_2=\\frac{39}{4}+\\frac{205}{6}\"></div><div class=\"math\" data-tex=\"V=\\frac{527}{12}\\approx43{,}917\"></div></div></div><div class=\"result-box\"><strong>Resultado.</strong><div class=\"math\" data-tex=\"\\boxed{V\\approx43{,}917\\ \\text{cm}^3}\"></div></div><div class=\"observation\"><strong>Importante.</strong> El volumen es una magnitud tridimensional: por ello, la unidad correcta es <strong>cm³</strong>, no cm².</div>"
    },
    {
      "id": "preguntas-jarron",
      "groupId": "jarron",
      "groupTitle": "Volumen de un jarrón",
      "title": "Ejercicios",
      "type": "check",
      "navTitle": "Ejercicios",
      "questions": [
        {
          "id": "g7v-lado-jarron",
          "prompt": "<p>El contorno de un jarrón es simétrico respecto del eje horizontal: va de <span data-tex=\"-f(x)\"></span> a <span data-tex=\"f(x)\"></span>. Si sus secciones son cuadradas, ¿cuál es su área transversal?</p>",
          "choices": [
            {
              "id": "area-f",
              "html": "<span data-tex=\"A(x)=f(x)\"></span>"
            },
            {
              "id": "area-f2",
              "html": "<span data-tex=\"A(x)=[f(x)]^2\"></span>"
            },
            {
              "id": "area-2f",
              "html": "<span data-tex=\"A(x)=2f(x)\"></span>"
            },
            {
              "id": "area-4f2",
              "html": "<span data-tex=\"A(x)=[2f(x)]^2\"></span>"
            }
          ],
          "correctId": "area-4f2",
          "explanation": "El lado completo es <span data-tex=\"f(x)-[-f(x)]=2f(x)\"></span>. El área se obtiene elevando ese lado al cuadrado.",
          "hint": "El lado es el doble de la distancia desde el eje al perfil."
        },
        {
          "id": "g7v-tramos-jarron",
          "prompt": "<p>La función que determina el perfil de un jarrón tiene una expresión en <span data-tex=\"[0,3]\"></span> y otra en <span data-tex=\"[3,5{,}5]\"></span>. ¿Cómo se plantea el volumen cuando las secciones tienen área <span data-tex=\"A(x)\"></span>?</p>",
          "choices": [
            {
              "id": "una-desde3",
              "html": "<span data-tex=\"\\int_3^{5{,}5}A(x)\\,dx\"></span>"
            },
            {
              "id": "suma-tramos",
              "html": "<span data-tex=\"\\int_0^3A(x)\\,dx+\\int_3^{5{,}5}A(x)\\,dx\"></span>"
            },
            {
              "id": "resta-tramos",
              "html": "<span data-tex=\"\\int_0^3A(x)\\,dx-\\int_3^{5{,}5}A(x)\\,dx\"></span>"
            },
            {
              "id": "solo3",
              "html": "<span data-tex=\"A(3)\\cdot5{,}5\"></span>"
            }
          ],
          "correctId": "suma-tramos",
          "explanation": "El volumen total es la suma de los volúmenes de ambos tramos, usando en cada uno su expresión correspondiente de <span data-tex=\"A(x)\"></span>.",
          "hint": "La sección cambia de fórmula, pero ambos tramos pertenecen al sólido."
        }
      ]
    },
    {
      "id": "discos",
      "groupId": "revolucion",
      "groupTitle": "Sólidos de revolución",
      "title": "Sólidos de revolución: discos",
      "type": "theory",
      "navTitle": "Método de discos",
      "body": "<p>Al hacer girar la gráfica de una función no negativa <span data-tex=\"y=f(x)\"></span> alrededor del eje <span data-tex=\"x\"></span>, el sólido formado tiene secciones transversales circulares.</p><figure class=\"area-figure\"><img src=\"assets/discos.png\" alt=\"Perfil de una función exponencial con discos transversales perpendiculares al eje x.\"><figcaption>El radio del disco en x es la altura f(x) de la función.</figcaption></figure><p>El radio de cada disco es <span data-tex=\"r(x)=f(x)\"></span>. Por tanto, el área de la sección transversal vale:</p><div class=\"math\" data-tex=\"A(x)=\\pi[r(x)]^2=\\pi[f(x)]^2\"></div><div class=\"definition\"><strong>Volumen de revolución alrededor del eje x.</strong><div class=\"math\" data-tex=\"\\boxed{V=\\pi\\int_a^b[f(x)]^2\\,dx}\"></div></div><div class=\"observation\"><strong>Importante.</strong> La fórmula de discos supone que la región gira alrededor del eje considerado <strong>sin dejar un hueco interior</strong>. Cuando aparece un hueco, se utiliza una diferencia de áreas circulares.</div>"
    },
    {
      "id": "ejemplo-discos",
      "groupId": "revolucion",
      "groupTitle": "Sólidos de revolución",
      "title": "Ejemplo",
      "type": "example",
      "body": "<p><strong>Enunciado.</strong> Encuentra el volumen al girar alrededor del eje <span data-tex=\"x\"></span> la gráfica de <span data-tex=\"f(x)=e^{-x}\"></span> en <span data-tex=\"[1,2]\"></span>.</p><div class=\"step-list\"><div class=\"step\"><strong>Paso 1. Identificar el radio del disco.</strong><p>El radio de una sección transversal es <span data-tex=\"r(x)=e^{-x}\"></span>.</p></div><div class=\"step\"><strong>Paso 2. Obtener el área de la sección.</strong><p>El área circular es:</p><div class=\"math\" data-tex=\"A(x)=\\pi(e^{-x})^2=\\pi e^{-2x}.\"></div></div><div class=\"step\"><strong>Paso 3. Integrar en el intervalo.</strong><p>Los límites corresponden a <span data-tex=\"x=1\"></span> y <span data-tex=\"x=2\"></span>.</p><div class=\"math\" data-tex=\"V=\\pi\\int_1^2 e^{-2x}\\,dx.\"></div></div><div class=\"step\"><strong>Paso 4. Evaluar una primitiva.</strong><p>Una primitiva de <span data-tex=\"e^{-2x}\"></span> es <span data-tex=\"-\\frac12e^{-2x}\"></span>. Se obtiene:</p><div class=\"math\" data-tex=\"V=\\pi\\left[-\\frac12e^{-2x}\\right]_1^2=\\frac{\\pi}{2}(e^{-2}-e^{-4}).\"></div></div></div><div class=\"result-box\"><strong>Resultado.</strong><div class=\"math\" data-tex=\"\\boxed{V=\\frac{\\pi}{2}(e^{-2}-e^{-4})\\ \\text{u}^3}\"></div></div>"
    },
    {
      "id": "preguntas-discos",
      "groupId": "revolucion",
      "groupTitle": "Sólidos de revolución",
      "title": "Ejercicios",
      "type": "check",
      "navTitle": "Ejercicios",
      "questions": [
        {
          "id": "g7v-radio-discos",
          "prompt": "<p>Una región bajo <span data-tex=\"y=f(x)\\ge0\"></span> en <span data-tex=\"[a,b]\"></span> gira alrededor del eje <span data-tex=\"x\"></span> y forma discos sin hueco. ¿Cuál es el área transversal?</p>",
          "choices": [
            {
              "id": "a-f",
              "html": "<span data-tex=\"A(x)=\\pi[f(x)]^2\"></span>"
            },
            {
              "id": "a-df",
              "html": "<span data-tex=\"A(x)=\\pi[f\\prime(x)]^2\"></span>"
            },
            {
              "id": "a2f",
              "html": "<span data-tex=\"A(x)=2\\pi f(x)\"></span>"
            },
            {
              "id": "af",
              "html": "<span data-tex=\"A(x)=f(x)\"></span>"
            }
          ],
          "correctId": "a-f",
          "explanation": "La sección es un círculo de radio <span data-tex=\"f(x)\"></span>; por eso <span data-tex=\"A(x)=\\pi[f(x)]^2\"></span>.",
          "hint": "Recuerda que el área de un círculo de radio r es πr²."
        },
        {
          "id": "g7v-diferencia-discos",
          "prompt": "<p>Al girar <span data-tex=\"f(x)=e^{-x}\"></span> alrededor del eje <span data-tex=\"x\"></span>, el radio de un disco es <span data-tex=\"e^{-x}\"></span>. ¿Cuál es el término que debe integrarse para el volumen?</p>",
          "choices": [
            {
              "id": "deriv",
              "html": "<span data-tex=\"e^{-x}\"></span>"
            },
            {
              "id": "altura",
              "html": "<span data-tex=\"\\pi e^{-x}\"></span>"
            },
            {
              "id": "squared",
              "html": "<span data-tex=\"\\pi e^{-2x}\"></span>"
            },
            {
              "id": "surface",
              "html": "<span data-tex=\"2\\pi e^{-x}\"></span>"
            }
          ],
          "correctId": "squared",
          "explanation": "El área de un disco es <span data-tex=\"A(x)=\\pi(e^{-x})^2=\\pi e^{-2x}\"></span>.",
          "hint": "Eleva el radio al cuadrado antes de multiplicar por π."
        }
      ]
    },
    {
      "id": "arandelas",
      "groupId": "arandelas",
      "groupTitle": "Giro alrededor del eje y",
      "title": "Sólidos con hueco interior",
      "type": "theory",
      "navTitle": "Método de arandelas",
      "body": "<p>Cuando una región entre dos curvas se hace girar alrededor de un eje, las secciones pueden tener un <strong>hueco central</strong>. Entonces se resta el área del círculo interior al área del exterior.</p><figure class=\"area-figure\"><img src=\"assets/arandelas.png\" alt=\"En el primer cuadrante, región entre la curva x igual raíz de y y la recta x igual y sobre dos.\"><figcaption>Radios externo e interno medidos horizontalmente desde el eje y.</figcaption></figure><p>Si el giro es alrededor del eje <span data-tex=\"y\"></span>, las secciones perpendiculares a dicho eje se describen en la variable <span data-tex=\"y\"></span>. Para radios <span data-tex=\"R(y)\"></span> (exterior) y <span data-tex=\"r(y)\"></span> (interior):</p><div class=\"definition\"><strong>Sección en forma de arandela.</strong><div class=\"math\" data-tex=\"A(y)=\\pi[R(y)]^2-\\pi[r(y)]^2\"></div></div><p>El volumen se obtiene integrando esta diferencia en los límites correspondientes a <span data-tex=\"y\"></span>:</p><div class=\"math\" data-tex=\"\\boxed{V=\\pi\\int_c^d\\bigl([R(y)]^2-[r(y)]^2\\bigr)\\,dy}\"></div><div class=\"observation\"><strong>Importante.</strong> El radio externo debe ser el mayor, y el diferencial <span data-tex=\"dy\"></span> corresponde a las secciones perpendiculares al eje de giro <span data-tex=\"y\"></span>.</div>"
    },
    {
      "id": "ejemplo-arandelas-1",
      "groupId": "arandelas",
      "groupTitle": "Giro alrededor del eje y",
      "title": "Ejemplo",
      "type": "example",
      "body": "<p><strong>Enunciado.</strong> Determina el volumen al hacer girar alrededor del eje <span data-tex=\"y\"></span> la región del primer cuadrante comprendida entre la parábola <span data-tex=\"x=\\sqrt{y}\"></span> y la recta <span data-tex=\"y=2x\"></span>.</p><div class=\"step-list\"><div class=\"step\"><strong>Paso 1. Escribir ambas curvas con la misma variable.</strong><p>La recta <span data-tex=\"y=2x\"></span> equivale a <span data-tex=\"x=\\frac y2\"></span>. La parábola se escribe <span data-tex=\"x=\\sqrt y\"></span>.</p></div><div class=\"step\"><strong>Paso 2. Determinar los puntos de intersección.</strong><p>Igualamos las expresiones de <span data-tex=\"x\"></span>:</p><div class=\"math\" data-tex=\"\\sqrt y=\\frac y2\\quad\\Longrightarrow\\quad y=0\\ \\text{o}\\ y=4.\"></div><p>Por tanto, los límites de integración serán <span data-tex=\"0\"></span> y <span data-tex=\"4\"></span>.</p></div><div class=\"step\"><strong>Paso 3. Identificar los radios.</strong><p>En el tramo <span data-tex=\"[0,4]\"></span>, la parábola se encuentra más lejos del eje <span data-tex=\"y\"></span> que la recta.</p><div class=\"math\" data-tex=\"R(y)=\\sqrt y,\\qquad r(y)=\\frac y2.\"></div></div></div><p>Se utiliza el área de arandela, porque la región girada deja un hueco interior.</p>"
    },
    {
      "id": "ejemplo-arandelas-2",
      "groupId": "arandelas",
      "groupTitle": "Giro alrededor del eje y",
      "title": "Ejemplo",
      "type": "example",
      "body": "<p><strong>Enunciado.</strong> Al girar alrededor del eje <span data-tex=\"y\"></span> la región entre <span data-tex=\"x=\\sqrt y\"></span> y <span data-tex=\"x=\\frac y2\"></span> para <span data-tex=\"y\\in[0,4]\"></span>, los radios son <span data-tex=\"R(y)=\\sqrt y\"></span> y <span data-tex=\"r(y)=\\frac y2\"></span>.</p><div class=\"step-list\"><div class=\"step\"><strong>Paso 4. Plantear la integral como diferencia de volúmenes.</strong><p>Se resta el volumen generado por el radio interior al del radio exterior:</p><div class=\"math\" data-tex=\"V=\\pi\\int_0^4(\\sqrt y)^2\\,dy-\\pi\\int_0^4\\left(\\frac y2\\right)^2\\,dy.\"></div></div><div class=\"step\"><strong>Paso 5. Simplificar el integrando.</strong><p>Al elevar ambos radios al cuadrado:</p><div class=\"math\" data-tex=\"V=\\pi\\int_0^4\\left(y-\\frac{y^2}{4}\\right)\\,dy.\"></div></div><div class=\"step\"><strong>Paso 6. Evaluar la integral.</strong><p>Integramos cada término y evaluamos en los extremos:</p><div class=\"math\" data-tex=\"V=\\pi\\left[\\frac{y^2}{2}-\\frac{y^3}{12}\\right]_0^4\"></div><div class=\"math\" data-tex=\"V=\\pi\\left(8-\\frac{64}{12}\\right)=\\frac{8\\pi}{3}.\"></div></div></div><div class=\"result-box\"><strong>Resultado.</strong><div class=\"math\" data-tex=\"\\boxed{V=\\frac{8\\pi}{3}\\ \\text{u}^3}\"></div></div>"
    },
    {
      "id": "preguntas-arandelas",
      "groupId": "arandelas",
      "groupTitle": "Giro alrededor del eje y",
      "title": "Ejercicios",
      "type": "check",
      "navTitle": "Ejercicios",
      "questions": [
        {
          "id": "g7v-arandelas-radio",
          "prompt": "<p>Una región gira alrededor del eje <span data-tex=\"y\"></span> y forma arandelas de radio exterior <span data-tex=\"R(y)\"></span> y radio interior <span data-tex=\"r(y)\"></span>. ¿Cuál es el área de la sección?</p>",
          "choices": [
            {
              "id": "suma",
              "html": "<span data-tex=\"\\pi([R(y)]^2+[r(y)]^2)\"></span>"
            },
            {
              "id": "resta-radio",
              "html": "<span data-tex=\"\\pi(R(y)-r(y))\"></span>"
            },
            {
              "id": "resta-area",
              "html": "<span data-tex=\"\\pi([R(y)]^2-[r(y)]^2)\"></span>"
            },
            {
              "id": "resta-derivada",
              "html": "<span data-tex=\"\\pi(R\\prime(y)-r\\prime(y))\"></span>"
            }
          ],
          "correctId": "resta-area",
          "explanation": "Se resta el área del círculo interior del área del círculo exterior: <span data-tex=\"A(y)=\\pi[R(y)]^2-\\pi[r(y)]^2\"></span>.",
          "hint": "El hueco se elimina restando dos áreas de círculos."
        },
        {
          "id": "g7v-giro-y",
          "prompt": "<p>Las curvas <span data-tex=\"x=\\sqrt{y}\"></span> y <span data-tex=\"x=y/2\"></span> en <span data-tex=\"y\\in[0,4]\"></span> giran alrededor del eje <span data-tex=\"y\"></span>. ¿Qué variable y límites se utilizan en la integral de arandelas?</p>",
          "choices": [
            {
              "id": "x-cero4",
              "html": "Se integra respecto de x entre 0 y 4."
            },
            {
              "id": "y-cero4",
              "html": "Se integra respecto de y entre 0 y 4."
            },
            {
              "id": "y-cero2",
              "html": "Se integra respecto de y entre 0 y 2."
            },
            {
              "id": "x-cero2",
              "html": "Se integra respecto de x entre 0 y 2."
            }
          ],
          "correctId": "y-cero4",
          "explanation": "Las secciones son perpendiculares al eje de giro y los puntos de intersección tienen <span data-tex=\"y=0\"></span> e <span data-tex=\"y=4\"></span>; se integra <span data-tex=\"dy\"></span> entre ambos valores.",
          "hint": "Los radios están escritos como funciones de y."
        }
      ]
    },
    {
      "id": "cierre",
      "groupId": "cierre",
      "groupTitle": "Síntesis y cierre",
      "title": "Síntesis y cierre",
      "type": "closing",
      "navTitle": "Finalizar",
      "body": "<p>El cálculo de volumen se basa en conocer el <strong>área de las secciones transversales</strong> del sólido e integrarla a lo largo del eje correspondiente.</p><div class=\"definition\"><strong>Para recordar:</strong><p><strong>Secciones transversales:</strong></p><div class=\"math\" data-tex=\"V=\\int_a^b A(x)\\,dx\"></div><p><strong>Discos alrededor del eje x:</strong></p><div class=\"math\" data-tex=\"V=\\pi\\int_a^b[f(x)]^2\\,dx\"></div><p><strong>Arandelas alrededor del eje y:</strong></p><div class=\"math\" data-tex=\"V=\\pi\\int_c^d\\left([R(y)]^2-[r(y)]^2\\right)\\,dy\"></div></div><p>En cada procedimiento, determina primero la geometría de la sección y los límites de integración. Expresa siempre el resultado en <strong>unidades cúbicas</strong>.</p><p>Para registrar la finalización de este recurso, pulsa <strong>Finalizar</strong>.</p>"
    }
  ]
};
