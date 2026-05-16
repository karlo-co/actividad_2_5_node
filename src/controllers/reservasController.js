const db = require('../config/db');

// Validar campos obligatorios
const validarReserva = (datos) => {
  const campos = ['docente', 'correo', 'asignatura', 'laboratorio', 'fecha', 'hora'];
  for (const campo of campos) {
    if (!datos[campo] || datos[campo].trim() === '') {
      return { valido: false, mensaje: `Campo obligatorio: ${campo}` };
    }
  }
  
  // Validar formato de email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(datos.correo)) {
    return { valido: false, mensaje: 'Correo inválido' };
  }
  
  return { valido: true };
};

// Crear reserva
const crearReserva = async (req, res) => {
  try {
    const { docente, correo, asignatura, laboratorio, fecha, hora, observacion } = req.body;

    // Validar datos
    const validacion = validarReserva(req.body);
    if (!validacion.valido) {
      return res.status(400).json({ 
        success: false, 
        mensaje: validacion.mensaje 
      });
    }

    const connection = await db.getConnection();

    // Obtener o crear docente
    const [docenteExistente] = await connection.query(
      'SELECT id_docente FROM docentes WHERE correo = ?',
      [correo]
    );

    let id_docente;
    if (docenteExistente.length > 0) {
      id_docente = docenteExistente[0].id_docente;
    } else {
      const [resultado] = await connection.query(
        'INSERT INTO docentes (nombre, correo) VALUES (?, ?)',
        [docente, correo]
      );
      id_docente = resultado.insertId;
    }

    // Obtener o crear laboratorio
    const [laboratorioExistente] = await connection.query(
      'SELECT id_laboratorio FROM laboratorios WHERE nombre = ?',
      [laboratorio]
    );

    let id_laboratorio;
    if (laboratorioExistente.length > 0) {
      id_laboratorio = laboratorioExistente[0].id_laboratorio;
    } else {
      const [resultadoLaboratorio] = await connection.query(
        'INSERT INTO laboratorios (nombre, capacidad) VALUES (?, ?)',
        [laboratorio, 20]
      );
      id_laboratorio = resultadoLaboratorio.insertId;
    }

    // Obtener o crear asignatura
    const [asignaturaExistente] = await connection.query(
      'SELECT id_asignatura FROM asignaturas WHERE nombre = ?',
      [asignatura]
    );

    let id_asignatura;
    if (asignaturaExistente.length > 0) {
      id_asignatura = asignaturaExistente[0].id_asignatura;
    } else {
      const codigoAsignatura = asignatura
        .normalize('NFD')
        .replace(/[^A-Za-z0-9]/g, '')
        .toUpperCase()
        .slice(0, 10) + Date.now();

      const [resultadoAsignatura] = await connection.query(
        'INSERT INTO asignaturas (nombre, codigo) VALUES (?, ?)',
        [asignatura, codigoAsignatura]
      );
      id_asignatura = resultadoAsignatura.insertId;
    }

    // Verificar que no exista conflicto (mismo laboratorio, fecha y hora)
    const [conflicto] = await connection.query(
      'SELECT id_reserva FROM reservas WHERE id_laboratorio = ? AND fecha = ? AND hora = ?',
      [id_laboratorio, fecha, hora]
    );

    if (conflicto.length > 0) {
      connection.release();
      return res.status(400).json({ 
        success: false, 
        mensaje: 'El laboratorio ya está reservado en esa fecha y hora' 
      });
    }

    // Insertar reserva
    const [resultado] = await connection.query(
      'INSERT INTO reservas (fecha, hora, observacion, id_docente, id_laboratorio, id_asignatura) VALUES (?, ?, ?, ?, ?, ?)',
      [fecha, hora, observacion || '', id_docente, id_laboratorio, id_asignatura]
    );

    connection.release();

    res.status(201).json({ 
      success: true, 
      mensaje: 'Reserva creada exitosamente',
      id_reserva: resultado.insertId
    });

  } catch (error) {
    console.error('Error al crear reserva:', error);
    res.status(500).json({ 
      success: false, 
      mensaje: 'Error interno del servidor',
      error: error.message 
    });
  }
};

// Obtener todas las reservas
const obtenerReservas = async (req, res) => {
  try {
    const connection = await db.getConnection();

    const [reservas] = await connection.query(`
      SELECT 
        r.id_reserva,
        r.fecha,
        r.hora,
        r.observacion,
        d.nombre as docente,
        d.correo,
        l.nombre as laboratorio,
        a.nombre as asignatura
      FROM reservas r
      JOIN docentes d ON r.id_docente = d.id_docente
      JOIN laboratorios l ON r.id_laboratorio = l.id_laboratorio
      JOIN asignaturas a ON r.id_asignatura = a.id_asignatura
      ORDER BY r.fecha DESC, r.hora DESC
    `);

    connection.release();

    res.status(200).json({ 
      success: true, 
      datos: reservas,
      total: reservas.length
    });

  } catch (error) {
    console.error('Error al obtener reservas:', error);
    res.status(500).json({ 
      success: false, 
      mensaje: 'Error interno del servidor',
      error: error.message 
    });
  }
};

// Obtener reservas por laboratorio
const obtenerReservasPorLaboratorio = async (req, res) => {
  try {
    const { id_laboratorio } = req.params;
    const connection = await db.getConnection();

    const [reservas] = await connection.query(`
      SELECT 
        r.id_reserva,
        r.fecha,
        r.hora,
        r.observacion,
        d.nombre as docente,
        l.nombre as laboratorio,
        a.nombre as asignatura
      FROM reservas r
      JOIN docentes d ON r.id_docente = d.id_docente
      JOIN laboratorios l ON r.id_laboratorio = l.id_laboratorio
      JOIN asignaturas a ON r.id_asignatura = a.id_asignatura
      WHERE l.id_laboratorio = ?
      ORDER BY r.fecha DESC, r.hora DESC
    `, [id_laboratorio]);

    connection.release();

    res.status(200).json({ 
      success: true, 
      datos: reservas,
      total: reservas.length
    });

  } catch (error) {
    console.error('Error al obtener reservas:', error);
    res.status(500).json({ 
      success: false, 
      mensaje: 'Error interno del servidor' 
    });
  }
};

// Obtener reservas por fecha
const obtenerReservasPorFecha = async (req, res) => {
  try {
    const { fecha } = req.params;
    const connection = await db.getConnection();

    const [reservas] = await connection.query(`
      SELECT 
        r.id_reserva,
        r.fecha,
        r.hora,
        r.observacion,
        d.nombre as docente,
        l.nombre as laboratorio,
        a.nombre as asignatura
      FROM reservas r
      JOIN docentes d ON r.id_docente = d.id_docente
      JOIN laboratorios l ON r.id_laboratorio = l.id_laboratorio
      JOIN asignaturas a ON r.id_asignatura = a.id_asignatura
      WHERE DATE(r.fecha) = ?
      ORDER BY r.hora ASC
    `, [fecha]);

    connection.release();

    res.status(200).json({ 
      success: true, 
      datos: reservas,
      total: reservas.length
    });

  } catch (error) {
    console.error('Error al obtener reservas:', error);
    res.status(500).json({ 
      success: false, 
      mensaje: 'Error interno del servidor' 
    });
  }
};

module.exports = {
  crearReserva,
  obtenerReservas,
  obtenerReservasPorLaboratorio,
  obtenerReservasPorFecha
};
