// ==========================================================================
// LÓGICA DE AUTOEVALUACIÓN INTERACTIVA (JAVASCRIPT ES6+)
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  const formulario = document.getElementById('formulario-quiz');
  const botonReiniciar = document.getElementById('boton-reiniciar');
  const panelResultado = document.getElementById('panel-resultado');
  const resultadoTitulo = document.getElementById('resultado-titulo');
  const resultadoPuntaje = document.getElementById('resultado-puntaje');
  const resultadoMensaje = document.getElementById('resultado-mensaje');

  // Definición de las respuestas correctas y explicaciones técnicas
  const respuestasCorrectas = {
    p1: {
      correcta: 'b',
      explicacion: 'Correcto: Singapur se sitúa estratégicamente en el Sudeste Asiático, en el extremo sur de la península de Malaca.'
    },
    p2: {
      correcta: 'b',
      explicacion: 'Correcto: La moneda oficial es el Dólar de Singapur (código ISO: SGD, símbolo S$).'
    },
    p3: {
      correcta: 'c',
      explicacion: 'Correcto: El dominio de nivel superior de código de país (.ccTLD) asignado es .sg.'
    },
    p4: {
      correcta: 'b',
      explicacion: 'Correcto: Singapur opera bajo el huso horario estándar UTC+8 (Singapore Standard Time - SGT).'
    },
    p5: {
      correcta: 'c',
      explicacion: 'Correcto: El Merlion, con cabeza de león y cuerpo de pez, representa el origen de la aldea pesquera y la fuerza de la ciudad.'
    }
  };

  // Manejo del evento de envío del formulario
  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();

    let puntaje = 0;
    const totalPreguntas = Object.keys(respuestasCorrectas).length;
    let todasRespondidas = true;

    // Procesar cada pregunta
    Object.keys(respuestasCorrectas).forEach((clave, indice) => {
      const numeroPregunta = indice + 1;
      const contenedorPregunta = document.getElementById(`pregunta-contenedor-${numeroPregunta}`);
      const cajaRetro = document.getElementById(`retro-${numeroPregunta}`);
      const seleccion = formulario.elements[clave].value;

      // Limpiar clases previas
      contenedorPregunta.classList.remove('acierto', 'fallo');
      cajaRetro.className = 'mensaje-retroalimentacion';

      if (!seleccion) {
        todasRespondidas = false;
        cajaRetro.textContent = 'Por favor, seleccione una respuesta para este reactivo.';
        cajaRetro.classList.add('visible', 'retro-incorrecta');
        contenedorPregunta.classList.add('fallo');
        return;
      }

      if (seleccion === respuestasCorrectas[clave].correcta) {
        puntaje++;
        contenedorPregunta.classList.add('acierto');
        cajaRetro.textContent = respuestasCorrectas[clave].explicacion;
        cajaRetro.classList.add('visible', 'retro-correcta');
      } else {
        contenedorPregunta.classList.add('fallo');
        cajaRetro.textContent = `Incorrecto. ${respuestasCorrectas[clave].explicacion}`;
        cajaRetro.classList.add('visible', 'retro-incorrecta');
      }
    });

    if (!todasRespondidas) {
      panelResultado.className = 'panel-resultado visible reprobado';
      resultadoTitulo.textContent = 'Formulario Incompleto';
      resultadoPuntaje.textContent = `${puntaje} / ${totalPreguntas}`;
      resultadoMensaje.textContent = 'Debes contestar las 5 preguntas antes de obtener tu calificación final.';
      panelResultado.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    // Cálculo y presentación de resultados
    const porcentaje = Math.round((puntaje / totalPreguntas) * 100);
    const aprobado = porcentaje >= 60;

    panelResultado.className = `panel-resultado visible ${aprobado ? 'aprobado' : 'reprobado'}`;
    resultadoTitulo.textContent = aprobado ? '¡Felicitaciones! Has aprobado' : 'Necesitas repasar el contenido';
    resultadoPuntaje.textContent = `${puntaje} / ${totalPreguntas} (${porcentaje}%)`;

    if (porcentaje === 100) {
      resultadoMensaje.textContent = '¡Excelente! Demostraste un dominio total sobre los aspectos geopolíticos y culturales de Singapur.';
    } else if (porcentaje >= 60) {
      resultadoMensaje.textContent = 'Buen trabajo. Has superado la evaluación satisfactoriamente, revisa las observaciones en rojo para completar tu conocimiento.';
    } else {
      resultadoMensaje.textContent = 'Te recomendamos consultar nuevamente la Ficha Técnica en la página de Inicio y la Galería Multimedia para reforzar tus conocimientos.';
    }

    panelResultado.scrollIntoView({ behavior: 'smooth' });
  });

  // Manejo del evento de reinicio
  botonReiniciar.addEventListener('click', () => {
    formulario.reset();

    Object.keys(respuestasCorrectas).forEach((_, indice) => {
      const numeroPregunta = indice + 1;
      const contenedorPregunta = document.getElementById(`pregunta-contenedor-${numeroPregunta}`);
      const cajaRetro = document.getElementById(`retro-${numeroPregunta}`);

      if (contenedorPregunta) {
        contenedorPregunta.classList.remove('acierto', 'fallo');
      }
      if (cajaRetro) {
        cajaRetro.textContent = '';
        cajaRetro.className = 'mensaje-retroalimentacion';
      }
    });

    panelResultado.className = 'panel-resultado';
    panelResultado.removeAttribute('style');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

