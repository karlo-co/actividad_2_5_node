[]
function validarSolicitud(solicitud) {
  if (!solicitud.estudiante || solicitud.estudiante.trim() === "") {
    return { valida: false, mensaje: "Debe ingresar el nombre del estudiante." };
  }

  if (!solicitud.correo || !solicitud.correo.includes("@")) {
    return { valida: false, mensaje: "Debe ingresar un correo válido." };
  }

  if (!solicitud.descripcion || solicitud.descripcion.length < 10) {
    return { valida: false, mensaje: "La descripción debe tener al menos 10 caracteres." };
  }

  return { valida: true, mensaje: "Solicitud válida." };
}

function calcularPrioridad(tipo) {
  if (tipo === "acceso") {
    return "Alta";
  } else if (tipo === "evaluacion") {
    return "Media";
  } else if (tipo === "laboratorio") {
    return "Media";
  } else {
    return "Baja";
  }
}

function formatearSolicitud(solicitud) {
  return `ID: ${solicitud.id} | Estudiante: ${solicitud.estudiante} | Tipo: ${solicitud.tipo} | Prioridad: ${solicitud.prioridad} | Estado: ${solicitud.estado}`;
}

module.exports = {
  validarSolicitud,
  calcularPrioridad,
  formatearSolicitud
};
