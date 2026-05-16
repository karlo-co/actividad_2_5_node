// API base URL
const API_URL = 'http://localhost:3000/api';

// Elementos del DOM
const formularioReserva = document.getElementById('formularioReserva');
const mensajeDiv = document.getElementById('mensaje');
const listaReservasDiv = document.getElementById('listaReservas');
const filtroFecha = document.getElementById('filtroFecha');
const filtroLaboratorio = document.getElementById('filtroLaboratorio');

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
  cargarReservas();
  formularioReserva.addEventListener('submit', manejarSubmitFormulario);
});

// Manejar envío del formulario
async function manejarSubmitFormulario(e) {
  e.preventDefault();

  const datos = {
    docente: document.getElementById('docente').value.trim(),
    correo: document.getElementById('correo').value.trim(),
    asignatura: document.getElementById('asignatura').value.trim(),
    laboratorio: document.getElementById('laboratorio').value.trim(),
    fecha: document.getElementById('fecha').value.trim(),
    hora: document.getElementById('hora').value.trim(),
    observacion: document.getElementById('observacion').value.trim()
  };

  // Validación en frontend
  if (!validarFormulario(datos)) {
    return;
  }

  try {
    const response = await fetch(`${API_URL}/reservas`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(datos)
    });

    const resultado = await response.json();

    if (resultado.success) {
      mostrarMensaje('✅ ' + resultado.mensaje, 'exito');
      formularioReserva.reset();
      setTimeout(() => {
        cargarReservas();
      }, 500);
    } else {
      mostrarMensaje('❌ ' + resultado.mensaje, 'error');
    }
  } catch (error) {
    console.error('Error:', error);
    mostrarMensaje('❌ Error al enviar la solicitud', 'error');
  }
}

// Validar formulario en frontend
function validarFormulario(datos) {
  const camposObligatorios = ['docente', 'correo', 'asignatura', 'laboratorio', 'fecha', 'hora'];

  for (const campo of camposObligatorios) {
    if (!datos[campo]) {
      mostrarMensaje(`❌ El campo "${campo}" es obligatorio`, 'error');
      return false;
    }
  }

  // Validar email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(datos.correo)) {
    mostrarMensaje('❌ El correo no es válido', 'error');
    return false;
  }

  return true;
}

// Cargar y mostrar reservas
async function cargarReservas() {
  try {
    listaReservasDiv.innerHTML = '<div class="cargando">Cargando reservas...</div>';

    const response = await fetch(`${API_URL}/reservas`);
    const resultado = await response.json();

    if (resultado.success && resultado.datos.length > 0) {
      mostrarReservas(resultado.datos);
    } else {
      listaReservasDiv.innerHTML = '<div style="text-align: center; color: #999; padding: 20px;">No hay reservas registradas</div>';
    }
  } catch (error) {
    console.error('Error al cargar reservas:', error);
    listaReservasDiv.innerHTML = '<div style="color: red; padding: 10px;">Error al cargar reservas</div>';
  }
}

// Mostrar reservas en la interfaz
function mostrarReservas(reservas) {
  if (reservas.length === 0) {
    listaReservasDiv.innerHTML = '<div style="text-align: center; color: #999; padding: 20px;">No hay reservas con los filtros seleccionados</div>';
    return;
  }

  listaReservasDiv.innerHTML = reservas.map(reserva => `
    <div class="reserva-item">
      <strong>📚 ${reserva.asignatura}</strong>
      <p><strong>Docente:</strong> ${reserva.docente}</p>
      <p><strong>📧 Correo:</strong> ${reserva.correo}</p>
      <p><strong>🏫 Laboratorio:</strong> ${reserva.laboratorio}</p>
      <p><strong>📅 Fecha:</strong> ${formatearFecha(reserva.fecha)}</p>
      <p><strong>🕐 Hora:</strong> ${reserva.hora}</p>
      ${reserva.observacion ? `<p><strong>📝 Observación:</strong> ${reserva.observacion}</p>` : ''}
    </div>
  `).join('');
}

// Aplicar filtros
async function aplicarFiltros() {
  const fecha = filtroFecha.value;
  const laboratorio = filtroLaboratorio.value;

  try {
    listaReservasDiv.innerHTML = '<div class="cargando">Filtrando reservas...</div>';

    let url = `${API_URL}/reservas`;

    // Construir URL con parámetros
    if (fecha && laboratorio) {
      // Filtrar por fecha Y laboratorio en el frontend
      const responseFecha = await fetch(`${API_URL}/reservas/fecha/${fecha}`);
      const resultadoFecha = await responseFecha.json();
      
      if (resultadoFecha.success) {
        const filtrados = resultadoFecha.datos.filter(r => r.laboratorio === laboratorio);
        mostrarReservas(filtrados);
      }
    } else if (fecha) {
      const response = await fetch(`${API_URL}/reservas/fecha/${fecha}`);
      const resultado = await response.json();
      if (resultado.success) {
        mostrarReservas(resultado.datos);
      }
    } else if (laboratorio) {
      // Obtener todas las reservas y filtrar por laboratorio
      const response = await fetch(`${API_URL}/reservas`);
      const resultado = await response.json();
      if (resultado.success) {
        const filtrados = resultado.datos.filter(r => r.laboratorio === laboratorio);
        mostrarReservas(filtrados);
      }
    } else {
      cargarReservas();
    }
  } catch (error) {
    console.error('Error al filtrar:', error);
    listaReservasDiv.innerHTML = '<div style="color: red; padding: 10px;">Error al filtrar reservas</div>';
  }
}

// Limpiar filtros
function limpiarFiltros() {
  filtroFecha.value = '';
  filtroLaboratorio.value = '';
  cargarReservas();
}

// Mostrar mensaje
function mostrarMensaje(texto, tipo) {
  mensajeDiv.textContent = texto;
  mensajeDiv.className = `mensaje ${tipo}`;

  // Auto-ocultar después de 5 segundos
  setTimeout(() => {
    mensajeDiv.className = 'mensaje';
    mensajeDiv.textContent = '';
  }, 5000);
}

// Formatear fecha (YYYY-MM-DD a formato legible)
function formatearFecha(fecha) {
  const opciones = { year: 'numeric', month: 'long', day: 'numeric', locale: 'es-ES' };
  return new Date(fecha + 'T00:00:00').toLocaleDateString('es-ES', opciones);
}
