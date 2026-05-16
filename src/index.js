const fs = require("fs");
const path = require("path");

const {
  validarSolicitud,
  calcularPrioridad,
  formatearSolicitud
} = require("./modulos/solicitudes");

// Caso de estudio: Mesa de Ayuda Académica
// Estas solicitudes simulan datos que más adelante podrían venir desde un formulario web.
const solicitudes = [
  {
    id: 1,
    estudiante: "Camila Torres",
    correo: "camila.torres@alumnos.cl",
    tipo: "acceso",
    descripcion: "No puede ingresar al aula virtual.",
    estado: "pendiente"
  },
  {
    id: 2,
    estudiante: "Luis Rojas",
    correo: "luis.rojas@alumnos.cl",
    tipo: "laboratorio",
    descripcion: "Solicita computador para evaluación práctica.",
    estado: "pendiente"
  },
  {
    id: 3,
    estudiante: "Ana Pérez",
    correo: "ana.perez@alumnos.cl",
    tipo: "evaluacion",
    descripcion: "Consulta por fecha de recuperación de prueba.",
    estado: "pendiente"
  }
];

const solicitudesProcesadas = [];

for (const solicitud of solicitudes) {
  const validacion = validarSolicitud(solicitud);

  if (validacion.valida) {
    const solicitudProcesada = {
      ...solicitud,
      prioridad: calcularPrioridad(solicitud.tipo),
      fechaRegistro: new Date().toISOString()
    };

    solicitudesProcesadas.push(solicitudProcesada);
    console.log(`Solicitud ${solicitud.id} procesada correctamente.`);
  } else {
    console.log(`Solicitud ${solicitud.id} rechazada: ${validacion.mensaje}`);
  }
}

const carpetaDatos = path.join(__dirname, "datos");
const carpetaSalida = path.join(__dirname, "salida");

fs.mkdirSync(carpetaDatos, { recursive: true });
fs.mkdirSync(carpetaSalida, { recursive: true });

const rutaJson = path.join(carpetaDatos, "solicitudes.json");
fs.writeFileSync(rutaJson, JSON.stringify(solicitudesProcesadas, null, 2), "utf8");

let reporte = "REPORTE DE SOLICITUDES - MESA DE AYUDA ACADÉMICA\n";
reporte += "=================================================\n\n";

for (const solicitud of solicitudesProcesadas) {
  reporte += formatearSolicitud(solicitud) + "\n";
}

const rutaReporte = path.join(carpetaSalida, "reporte_solicitudes.txt");
fs.writeFileSync(rutaReporte, reporte, "utf8");

console.log("\nResumen final");
console.log(`Total de solicitudes procesadas: ${solicitudesProcesadas.length}`);
console.log(`Archivo JSON generado en: ${rutaJson}`);
console.log(`Reporte TXT generado en: ${rutaReporte}`);
