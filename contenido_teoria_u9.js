// Tópicos Avanzados en Finanzas - Unidad 9: Valuación de negocios
// Contenido teórico: multiple choice + flashcards
// Fuentes: Guía N° 9, Resolución Guía 9 (Excel), Apuntes 2° Parcial, CLASES TAF, Bibliografía (Ribeiro)
// multipleChoice: "correcta" es el índice (0 a 3) de la opción correcta dentro de "opciones"

const multipleChoice = [
  {
    "pregunta": "¿Qué principio de valuación sustenta el enfoque de mercado (múltiplos)?",
    "opciones": [
      "Principio de reemplazo",
      "Principio de sustitución",
      "Principio de beneficios futuros",
      "Principio de alternativas"
    ],
    "correcta": 1,
    "explicacion": "El enfoque de mercado se basa en el principio de sustitución: el valor de un activo tiende a ser determinado por el costo que se incurriría para adquirir un activo sustituto igualmente deseable o de características similares."
  },
  {
    "pregunta": "¿Qué principio de valuación sustenta el enfoque de ingresos (flujo de fondos descontados)?",
    "opciones": [
      "Principio de alternativas",
      "Principio de sustitución",
      "Principio de reemplazo",
      "Principio de beneficios futuros"
    ],
    "correcta": 3,
    "explicacion": "El enfoque de ingresos se rige por el principio de beneficios futuros: el valor de un activo refleja los ingresos futuros esperados que se deriven de su propiedad."
  },
  {
    "pregunta": "¿Qué principio de valuación sustenta el enfoque de activos netos (o de costos)?",
    "opciones": [
      "Principio de reemplazo",
      "Principio de beneficios futuros",
      "Principio de sustitución",
      "Principio de alternativas"
    ],
    "correcta": 0,
    "explicacion": "El enfoque de activos usa el principio de reemplazo: un comprador no pagará por un activo más que el costo necesario para reproducirlo o reemplazarlo por otro que le genere igual utilidad."
  },
  {
    "pregunta": "¿Cuál de las siguientes características corresponde al PRECIO (y no al valor)?",
    "opciones": [
      "Es una representación actual de beneficios económicos futuros",
      "Es no observable y subjetivo",
      "Surge de una transacción consumada, es observable y objetivo",
      "Cambia en el tiempo según las expectativas"
    ],
    "correcta": 2,
    "explicacion": "El precio surge de una transacción consumada, acordada en circunstancias específicas; es observable y objetivo. El valor es una representación actual de beneficios económicos futuros, cambia en el tiempo, no es observable y es subjetivo."
  },
  {
    "pregunta": "El valor de una empresa para un inversor particular, considerando sus características y el destino que dará a los activos, se denomina:",
    "opciones": [
      "Valor de mercado razonable",
      "Valor de liquidación",
      "Valor contable",
      "Valor de inversión"
    ],
    "correcta": 3,
    "explicacion": "El valor de inversión corresponde a un inversor específico. El valor de mercado razonable corresponde al inversor típico o marginal del mercado."
  },
  {
    "pregunta": "¿Por qué el valor de mercado de las acciones puede diferir del precio que pagaría un comprador?",
    "opciones": [
      "Porque el valor de mercado siempre incluye un premio por control",
      "Porque el precio depende de circunstancias particulares de cada comprador, como la complementariedad con sus operaciones o las oportunidades que genera la adquisición",
      "Porque el precio se calcula siempre con el valor contable",
      "Porque el valor de mercado no considera los flujos futuros"
    ],
    "correcta": 1,
    "explicacion": "Cada comprador aprovecha en distinto grado los beneficios de la adquisición (sinergias, complementariedad), por lo que el precio que cada uno puede ofrecer también puede ser diferente."
  },
  {
    "pregunta": "Según los mitos de las valoraciones, ¿cuál de estas afirmaciones es correcta?",
    "opciones": [
      "Como la metodología es cuantitativa, el valor es objetivo",
      "Una valuación provee una estimación precisa de valor",
      "La metodología es objetiva, pero está basada en el juicio profesional y en expectativas futuras",
      "Cuanto más cuantitativo sea el modelo, mejor"
    ],
    "correcta": 2,
    "explicacion": "Los tres mitos son falsos: el valor no es objetivo por ser cuantitativo (depende del juicio profesional), no hay valuaciones precisas y un modelo simple funciona mejor que uno complejo."
  },
  {
    "pregunta": "¿Cuál de los siguientes NO es un método del enfoque de ingresos?",
    "opciones": [
      "Valor de liquidación",
      "Equity Cash Flow",
      "APV",
      "Free Cash Flow"
    ],
    "correcta": 0,
    "explicacion": "El enfoque de ingresos incluye Free Cash Flow, Capital Cash Flow, Equity Cash Flow, APV y Dividendos. El valor de liquidación (junto con el valor contable) pertenece al enfoque de activos netos."
  },
  {
    "pregunta": "En el Free Cash Flow, el impuesto a las ganancias se calcula:",
    "opciones": [
      "Sobre el resultado antes de impuestos (EBIT menos intereses)",
      "Sobre el EBIT, como si la empresa no tuviera deuda (impuesto operativo)",
      "Sobre la utilidad neta",
      "Sobre el EBITDA"
    ],
    "correcta": 1,
    "explicacion": "En el FCF se aplica el impuesto operativo: la alícuota se aplica al resultado operativo (EBIT). Son impuestos hipotéticos, como si no existiera deuda; el ahorro impositivo de los intereses se refleja en el WACC."
  },
  {
    "pregunta": "¿Con qué tasa se descuenta el Free Cash Flow y qué valor se obtiene?",
    "opciones": [
      "Con el Ke, y se obtiene el valor del equity",
      "Con el WACC antes de impuestos, y se obtiene el valor de la deuda",
      "Con el Kd, y se obtiene el valor de la empresa",
      "Con el WACC después de impuestos, y se obtiene el valor de la empresa (activo operativo)"
    ],
    "correcta": 3,
    "explicacion": "El FCF es el flujo operativo, independiente de la forma de financiación. Se descuenta al WACC después de impuestos y su valor presente es el activo operativo (valor de la empresa)."
  },
  {
    "pregunta": "¿Qué diferencia principal tiene el Capital Cash Flow respecto del Free Cash Flow?",
    "opciones": [
      "Incluye el ahorro impositivo de los intereses, porque considera los impuestos efectivamente pagados",
      "Resta las cancelaciones de deuda",
      "No considera la inversión en Capex",
      "Se descuenta al Ke"
    ],
    "correcta": 0,
    "explicacion": "El CCF incluye el escudo fiscal de los intereses (impuestos reales), por eso suele ser mayor que el FCF. Se descuenta al WACC antes de impuestos, porque el ahorro ya está en el flujo."
  },
  {
    "pregunta": "¿Con qué tasa se descuenta el Equity Cash Flow y qué valor se obtiene?",
    "opciones": [
      "WACC después de impuestos; valor de la empresa",
      "Kd; valor de la deuda",
      "Ke (costo del capital propio); valor del equity",
      "WACC antes de impuestos; valor de deuda + equity"
    ],
    "correcta": 2,
    "explicacion": "El ECF es el flujo para el accionista: descuenta intereses y cancelaciones de deuda y suma nueva deuda. Se descuenta al Ke y su valor presente es directamente el valor del equity."
  },
  {
    "pregunta": "¿Cuál de estos elementos NO forma parte de los cinco elementos del método de Free Cash Flow según la guía?",
    "opciones": [
      "Período de planeamiento",
      "Valor terminal",
      "Activos y pasivos no operativos",
      "Múltiplo de transacciones comparables"
    ],
    "correcta": 3,
    "explicacion": "Los cinco elementos son: flujo de fondos proyectado, período de planeamiento, valor terminal, tasa de descuento y activos y pasivos no operativos."
  },
  {
    "pregunta": "¿Cómo se define el período de planeamiento en una valuación por DCF?",
    "opciones": [
      "Siempre es de 5 años",
      "En función del lapso necesario para que el flujo de fondos se normalice",
      "Es el plazo de la deuda financiera",
      "Es el plazo de recupero de la inversión"
    ],
    "correcta": 1,
    "explicacion": "El período de planeamiento se define en función del lapso necesario para que el flujo de fondos se normalice; a partir de ahí se calcula el valor terminal."
  },
  {
    "pregunta": "¿Cuál es la principal desventaja del modelo de Gordon para calcular el valor terminal?",
    "opciones": [
      "Es difícil de usar y técnicamente incorrecto",
      "Combina el enfoque de mercado con el de ingresos",
      "La sensibilidad a la estimación de una tasa de crecimiento sostenible a perpetuidad",
      "Solo puede usarse para empresas que no tienen deuda"
    ],
    "correcta": 2,
    "explicacion": "Gordon es de fácil uso y técnicamente correcto, pero es muy sensible a la tasa de crecimiento a perpetuidad: pequeños cambios generan grandes variaciones de valor, sobre todo cuando g se acerca a la tasa de descuento."
  },
  {
    "pregunta": "¿Cuál es la principal desventaja de calcular el valor terminal con un múltiplo terminal?",
    "opciones": [
      "Que la combinación entre el Market Approach y el Income Approach no es necesariamente aceptada",
      "Que los múltiplos son difíciles de obtener",
      "Que no es usado por los bancos de inversión",
      "Que no permite calcular el valor del equity"
    ],
    "correcta": 0,
    "explicacion": "El múltiplo terminal es un híbrido entre enfoque de ingresos y de mercado, y esa combinación no es necesariamente aceptada. Además, hay que estimar el múltiplo apropiado para el final del período proyectado."
  },
  {
    "pregunta": "¿Qué se toma como referencia para la tasa de crecimiento a perpetuidad?",
    "opciones": [
      "El crecimiento de las ventas del último año",
      "La tasa de crecimiento de la economía en la que opera la compañía",
      "La tasa libre de riesgo",
      "El WACC"
    ],
    "correcta": 1,
    "explicacion": "Ninguna firma puede crecer más rápido que la economía a perpetuidad. En la práctica se usa como referencia la tasa de crecimiento de la economía en la que opera, analizando también la industria y el ciclo de vida."
  },
  {
    "pregunta": "Para llegar al valor del equity a partir del valor de las operaciones obtenido por DCF:",
    "opciones": [
      "Se multiplica por el beta",
      "Se resta el patrimonio neto contable",
      "Se suman los intereses de la deuda",
      "Se suman los activos no operativos y se resta la deuda financiera"
    ],
    "correcta": 3,
    "explicacion": "La suma de los flujos descontados y el valor terminal da el valor de las operaciones. Los activos no operativos se valúan por separado y se suman; para llegar al equity se resta la deuda financiera."
  },
  {
    "pregunta": "Según la guía, ¿de dónde se deriva habitualmente la tasa libre de riesgo (Rf)?",
    "opciones": [
      "Del rendimiento de las Notas del Tesoro de EE.UU., siendo el plazo de 10 años el caso más usual",
      "De la tasa de plazo fijo de los bancos locales",
      "De la tasa de inflación esperada",
      "Del rendimiento del índice S&P 500"
    ],
    "correcta": 0,
    "explicacion": "La Rf se deriva del rendimiento de las Notas del Tesoro de EE.UU. a 10, 20 o 30 años, siendo 10 años el caso más usual."
  },
  {
    "pregunta": "¿Cómo se mide la tasa de riesgo país (Rc) en el costo del capital propio?",
    "opciones": [
      "Con el beta de la empresa",
      "Con la prima de riesgo de mercado",
      "Con la sobretasa de interés observada en los títulos de deuda del gobierno de la jurisdicción donde opera el negocio",
      "Con la inflación local"
    ],
    "correcta": 2,
    "explicacion": "Para considerar los riesgos de la jurisdicción donde opera el negocio, se toma la sobretasa observada en el mercado para los títulos de deuda de ese gobierno."
  },
  {
    "pregunta": "¿Por qué se desapalancan y reapalancan las betas observadas en el mercado?",
    "opciones": [
      "Porque las betas de mercado no miden el riesgo sistemático",
      "Porque el beta debe ser siempre igual a 1",
      "Porque así se elimina el riesgo país",
      "Porque están apalancadas según la estructura de capital de cada comparable, y hay que llevarlas a la estructura objetivo de la empresa valuada"
    ],
    "correcta": 3,
    "explicacion": "El beta mide el riesgo sistemático y está apalancado según la estructura de financiamiento de cada empresa. Se desapalanca para quitar ese efecto y se reapalanca con la estructura objetivo de la empresa a valuar."
  },
  {
    "pregunta": "¿Qué representa el costo del capital ajeno (Kd) en la valuación?",
    "opciones": [
      "La tasa histórica de la deuda que ya tiene la empresa",
      "El costo al cual la compañía podría obtener nuevo financiamiento de largo plazo",
      "La tasa libre de riesgo más la prima de mercado",
      "El rendimiento que piden los accionistas"
    ],
    "correcta": 1,
    "explicacion": "El Kd representa el costo al cual la compañía podría obtener nuevo financiamiento de largo plazo."
  },
  {
    "pregunta": "Si se aplica un múltiplo EV/EBITDA al EBITDA de la empresa, se obtiene:",
    "opciones": [
      "El valor del equity directamente",
      "El valor de la deuda",
      "El valor de la empresa (EV), al que hay que restarle la deuda para llegar al equity",
      "La utilidad neta"
    ],
    "correcta": 2,
    "explicacion": "EV/EBITDA es un múltiplo de valor compañía: el EBITDA es un resultado antes de intereses, así que el resultado es el EV. Para llegar al equity se resta la deuda."
  },
  {
    "pregunta": "Si se aplica un múltiplo PER a la utilidad neta de la empresa, se obtiene:",
    "opciones": [
      "El valor del equity directamente",
      "El valor de la empresa, al que hay que restarle la deuda",
      "El EBITDA",
      "El valor de liquidación"
    ],
    "correcta": 0,
    "explicacion": "El PER se construye a partir de la ganancia para el accionista, por eso su numerador es la capitalización de mercado. Aplicarlo da directamente el valor del equity, sin restar deuda."
  },
  {
    "pregunta": "¿Por qué en el múltiplo EV/EBIT el numerador es el valor de la empresa y no la capitalización de mercado?",
    "opciones": [
      "Porque el EBIT ya tiene restados los intereses",
      "Porque el EBIT es un resultado antes de intereses, que corresponde a accionistas y acreedores",
      "Porque el EBIT es del accionista",
      "Porque la capitalización de mercado incluye la deuda"
    ],
    "correcta": 1,
    "explicacion": "Si el múltiplo se estima a partir de un resultado antes de intereses (EBIT, EBITDA), el numerador es el valor compañía. Si se construye con la ganancia del accionista (PER), el numerador es la capitalización de mercado."
  },
  {
    "pregunta": "Un múltiplo trailing es aquel que:",
    "opciones": [
      "Se construye con datos proyectados del año próximo",
      "Se calcula con el promedio de las comparables",
      "Solo se usa para transacciones de M&A",
      "Se construye con datos históricos, y es el más utilizado por estar basado en información existente"
    ],
    "correcta": 3,
    "explicacion": "El múltiplo trailing se basa en los datos históricos (los últimos conocidos). Es el más utilizado porque se apoya en información existente."
  },
  {
    "pregunta": "¿Para qué le sirve al analista calcular el valor a través de diferentes métodos?",
    "opciones": [
      "Para confirmar su trabajo y llegar a un rango razonable de valor, ya que los enfoques son complementarios y no existen valuaciones precisas",
      "Porque la normativa obliga a usar tres métodos",
      "Para elegir siempre el valor más alto",
      "Para reemplazar el DCF, que no es aceptado"
    ],
    "correcta": 0,
    "explicacion": "Los enfoques son complementarios: el profesional se para en uno y usa el resto para desafiarse. El DCF depende de las proyecciones y del valor terminal; los múltiplos dependen de que las comparables sean similares. Combinarlos permite confirmar el trabajo y definir un rango."
  },
  {
    "pregunta": "El premio por control se relaciona con:",
    "opciones": [
      "La falta de liquidez de las acciones",
      "El riesgo país",
      "La posibilidad de operar sobre las principales políticas de la compañía; su recíproco es el descuento por participación minoritaria",
      "El costo de salir a cotizar en bolsa"
    ],
    "correcta": 2,
    "explicacion": "El premio por control refleja el poder de decidir sobre las principales políticas de la compañía. Su recíproco es el descuento por participación minoritaria. No se refiere a liquidez sino a control."
  },
  {
    "pregunta": "¿Qué determina, según Ribeiro, la mayor o menor aplicabilidad de una metodología de valuación?",
    "opciones": [
      "El tamaño de la deuda",
      "La tasa impositiva",
      "La cantidad de acciones en circulación",
      "El grado de desarrollo de la empresa en su ciclo de vida"
    ],
    "correcta": 3,
    "explicacion": "El grado de desarrollo de la empresa en su ciclo de vida determina qué metodología es más aplicable. No es lo mismo una industria que nace, que una madura o en declinación."
  }
];

const flashcards = [
  {
    "frente": "Enfoque de mercado (múltiplos): definición y principio",
    "dorso": "El valor se obtiene analizando precios de mercado de transacciones y/o cotizaciones bursátiles de compañías comparables, expresados como múltiplos de Ventas, EBITDA, etc. Se sustenta en el principio de sustitución."
  },
  {
    "frente": "Principio de sustitución",
    "dorso": "El valor de un activo tiende a ser determinado por el costo que se incurriría para adquirir un activo sustituto igualmente deseable. Empresas de similar tamaño, riesgo, ganancia y crecimiento deberían tener un valor muy próximo."
  },
  {
    "frente": "Principio de reemplazo",
    "dorso": "Un comprador prudente no pagará por un activo más que el costo necesario para reproducirlo o reemplazarlo por otro que le proporcione igual utilidad. Sustenta el enfoque de activos o costos."
  },
  {
    "frente": "Principio de beneficios futuros",
    "dorso": "El valor de un activo refleja los beneficios económicos futuros esperados derivados de su propiedad. Los logros pasados no son relevantes. Sustenta el enfoque de ingresos."
  },
  {
    "frente": "Principio de alternativas",
    "dorso": "En toda compraventa de una empresa, comprador y vendedor tienen alternativas: ninguno está forzado a realizar la transacción. Sin alternativas no opera el mecanismo de mercado y no se puede determinar un valor razonable."
  },
  {
    "frente": "Los tres enfoques de valuación y sus métodos",
    "dorso": "Ingresos (beneficios futuros): Free Cash Flow, Capital Cash Flow, Equity Cash Flow, APV, Dividendos. Mercado (sustitución): múltiplos de mercado y de transacciones. Activos o costos (reemplazo): valor contable, valor contable ajustado, valor de liquidación."
  },
  {
    "frente": "Precio vs. valor",
    "dorso": "Precio: transacción consumada, acordado en circunstancias específicas, observable, objetivo. Valor: representación actual de beneficios económicos futuros, cambia en el tiempo, no observable, subjetivo. Caro y barato son términos que relacionan precio y valor."
  },
  {
    "frente": "Valor de inversión vs. valor de mercado razonable",
    "dorso": "Valor de inversión: valor para un inversor particular, considerando sus características y el destino que dará a los activos. Valor de mercado razonable: valor para el inversor típico o marginal, es decir, el precio esperado en la próxima transacción."
  },
  {
    "frente": "Los tres mitos de las valoraciones",
    "dorso": "1) Como es cuantitativa, el valor es objetivo: falso, se basa en juicio profesional y expectativas. 2) Provee una estimación precisa: no hay valuaciones precisas. 3) Cuanto más cuantitativo el modelo, mejor: un modelo simple funciona mejor que uno complejo."
  },
  {
    "frente": "Los 5 elementos del método Free Cash Flow",
    "dorso": "1) Flujo de fondos proyectado. 2) Período de planeamiento. 3) Valor terminal. 4) Tasa de descuento. 5) Activos y pasivos no operativos."
  },
  {
    "frente": "Período de planeamiento",
    "dorso": "Se define en función del lapso necesario para que el flujo de fondos se normalice."
  },
  {
    "frente": "Free Cash Flow: fórmula, tasa y resultado",
    "dorso": "EBIT − Impuesto a las ganancias (operativo, EBIT × t) = Subtotal; + Depreciaciones y Amortizaciones − Inversión Capex − Necesidad de capital de trabajo. Es independiente de la financiación. Se descuenta al WACC después de impuestos y da el valor de la empresa (activo operativo)."
  },
  {
    "frente": "Capital Cash Flow: qué es, tasa y resultado",
    "dorso": "Flujo para acreedores y accionistas que considera los impuestos efectivamente pagados, por lo que incluye el ahorro impositivo de los intereses (CCF = FCF + Intereses × t). Se descuenta al WACC antes de impuestos y da el valor de deuda + equity."
  },
  {
    "frente": "Equity Cash Flow: qué es, tasa y resultado",
    "dorso": "Flujo para el accionista: incorpora intereses, ahorro impositivo, cancelaciones de deuda y nueva deuda (ECF = FCF − Intereses × (1 − t) + Variación de deuda). Se descuenta al Ke y da directamente el valor del equity."
  },
  {
    "frente": "WACC (CPPC) después y antes de impuestos",
    "dorso": "Después de impuestos (para FCF): WACC = Wd × Kd × (1 − t) + Wc × Ke. Antes de impuestos (para CCF): Wd × Kd + Wc × Ke. Wd y Wc son las proporciones financiadas con capital ajeno y propio."
  },
  {
    "frente": "Costo del capital propio (CAPM de la guía)",
    "dorso": "Kc = Rf + Rc + (Rm − Rf) × Beta. Rf: Notas del Tesoro de EE.UU. (10 años, lo más usual). Rc: sobretasa de los títulos del gobierno de la jurisdicción. (Rm − Rf): prima de riesgo de mercado. Beta: riesgo sistemático."
  },
  {
    "frente": "Desapalancar y reapalancar el beta (fórmula de la resolución de la cátedra)",
    "dorso": "Desapalancar: βu = βL / [1 + (1 − t) × D/E]. Reapalancar con la estructura objetivo: βL = βu × [1 + (1 − t) × D/E]. Si te dan D/A, pasarlo a D/E = (D/A) / (1 − D/A)."
  },
  {
    "frente": "Costo del capital ajeno (Kd)",
    "dorso": "Representa el costo al cual la compañía podría obtener nuevo financiamiento de largo plazo."
  },
  {
    "frente": "Valor terminal: qué es y cómo puede calcularse",
    "dorso": "Refleja el valor del negocio luego de finalizado el período proyectado. Puede calcularse por capitalización de ganancias, capitalización del flujo de fondos (Gordon), valor neto de los activos, valor de liquidación o múltiplo terminal. Suele representar una gran parte del valor total."
  },
  {
    "frente": "Modelo de Gordon (valor terminal): fórmula, ventajas y desventajas",
    "dorso": "VT = FCF × (1 + g) / (WACC − g); sin crecimiento: VT = FCF / WACC. Ventajas: fácil de usar y técnicamente correcto. Desventaja: sensibilidad a la tasa de crecimiento a perpetuidad. Supuestos: consistencia entre depreciación e inversiones, y capital de trabajo acorde al crecimiento."
  },
  {
    "frente": "Múltiplo terminal: ventajas y desventajas",
    "dorso": "Múltiplo de mercado aplicado sobre Ventas, EBITDA, etc. al final del período proyectado (híbrido entre Income y Market Approach). Ventajas: usado por bancos de inversión, múltiplos fácilmente obtenibles, equivalentes a 1/(k − g). Desventajas: la combinación de enfoques no es necesariamente aceptada y hay que estimar el múltiplo apropiado para el final del período."
  },
  {
    "frente": "Sensibilidad del DCF",
    "dorso": "El DCF es muy sensible a los inputs del valor terminal. Pequeños cambios en el crecimiento a perpetuidad generan grandes variaciones de valor, y la sensibilidad crece cuando la tasa de crecimiento se acerca a la tasa de descuento."
  },
  {
    "frente": "Tasa de crecimiento a perpetuidad: referencia",
    "dorso": "Ninguna firma puede crecer más rápido que la economía a perpetuidad. Se usa como referencia la tasa de crecimiento de la economía en la que opera la compañía, analizando también la industria (líder vs. seguidor) y el ciclo de vida del negocio."
  },
  {
    "frente": "Arribando al valor (income approach)",
    "dorso": "Flujos descontados + valor terminal = valor de las operaciones. Los activos no operativos se valúan por separado y se suman. Para estimar el valor del patrimonio neto se resta la deuda financiera."
  },
  {
    "frente": "Múltiplos de valor compañía vs. múltiplos de equity",
    "dorso": "Valor compañía (EV = capitalización + deuda): EV/Ventas, EV/EBITDA, EV/EBIT, porque son resultados antes de intereses; al aplicarlos se obtiene el EV y se resta la deuda. Equity (capitalización): PER (precio/utilidad) y P/BV (precio/patrimonio neto); al aplicarlos se obtiene el equity directo."
  },
  {
    "frente": "Múltiplo trailing y uso de la mediana",
    "dorso": "Trailing: construido con datos históricos; es el más utilizado por basarse en información existente. Con varias comparables, la guía usa la mediana, que no se ve afectada por valores extremos."
  },
  {
    "frente": "¿Por qué combinar DCF y múltiplos?",
    "dorso": "Los enfoques son complementarios y no hay valuaciones precisas. El DCF depende de proyecciones y del valor terminal; los múltiplos reflejan lo que paga el mercado pero dependen de que las comparables sean similares. Combinarlos permite confirmar el trabajo y llegar a un rango razonable de valor."
  },
  {
    "frente": "Descuento por falta de liquidez y premio por control",
    "dorso": "Descuento por falta de liquidez: reduce el valor cuando las acciones no pueden venderse fácilmente. Premio por control: refleja el poder de decidir sobre las principales políticas de la compañía; su recíproco es el descuento por participación minoritaria. Cuando se aplican ambos, el efecto es multiplicativo."
  },
  {
    "frente": "Propósitos de una valuación",
    "dorso": "M&A y transacciones, cumplimiento de normas US GAAP / IFRS, respaldo ante organismos de control, business plan, estrategias de expansión, reestructuraciones, resolución de disputas y obtención de financiamiento."
  },
  {
    "frente": "Métodos y ciclo de vida",
    "dorso": "El grado de desarrollo de la empresa en su ciclo de vida determina qué metodología es más aplicable. Para una transacción no se usa un solo enfoque: según el ciclo de vida, unos enfoques toman más relevancia que otros."
  }
];
