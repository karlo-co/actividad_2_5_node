# 🏫 Sistema de Reservas de Laboratorios

Un sistema web completo para registrar y gestionar reservas de laboratorios informáticos, desarrollado con **HTML, JavaScript (fetch), Node.js/Express** y **MySQL**.

## 📋 Objetivo

Permitir que los docentes registren y consulten reservas de laboratorios de forma rápida y eficiente, evitando conflictos de horarios y facilitando la consulta centralizada de disponibilidad.

## 🏗️ Estructura del Proyecto

```
actividad_2_5_node/
├── server.js                 # Servidor principal Express
├── script.sql               # Script para crear BD y datos
├── package.json             # Dependencias del proyecto
├── src/
│   ├── config/
│   │   └── db.js           # Conexión a MySQL
│   ├── controllers/
│   │   └── reservasController.js  # Lógica de negocio
│   └── routes/
│       └── reservas.js     # Rutas de la API REST
└── public/
    ├── index.html          # Interfaz web
    └── js/
        └── app.js          # Lógica del cliente (fetch)
```

## 🚀 Instalación

### 1. Clonar o descargar el proyecto
```bash
cd actividad_2_5_node
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Configurar la base de datos

#### Opción A: Importar el script SQL
1. Abrir **phpMyAdmin** o **MySQL Workbench**
2. Crear una nueva conexión o usar la existente
3. Copiar el contenido de `script.sql`
4. Ejecutar el script completo

#### Opción B: Ejecutar desde línea de comandos
```bash
mysql -u root -p < script.sql
```

### 4. Configurar credenciales de BD (si es necesario)
Editar `src/config/db.js`:
```javascript
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '', // Cambiar según tu configuración
  database: 'web_reservas'
});
```

## ⚙️ Ejecución

### Iniciar el servidor
```bash
npm start
```

O para modo desarrollo con auto-reload (requiere nodemon):
```bash
npm run dev
```

El servidor estará disponible en: **http://localhost:3000**

## 📡 API Endpoints

### 1. **POST /api/reservas** - Crear nueva reserva
**Request:**
```json
{
  "docente": "Carlos González",
  "correo": "carlos@institución.com",
  "asignatura": "Programación I",
  "laboratorio": "Lab A - Piso 1",
  "fecha": "2026-05-25",
  "hora": "10:00",
  "observacion": "Clase práctica"
}
```

**Response (201):**
```json
{
  "success": true,
  "mensaje": "Reserva creada exitosamente",
  "id_reserva": 4
}
```

### 2. **GET /api/reservas** - Obtener todas las reservas
**Response:**
```json
{
  "success": true,
  "datos": [
    {
      "id_reserva": 1,
      "fecha": "2026-05-20",
      "hora": "08:00",
      "docente": "Carlos González",
      "correo": "carlos@institución.com",
      "laboratorio": "Lab A - Piso 1",
      "asignatura": "Programación I",
      "observacion": "Clase práctica de arrays"
    }
  ],
  "total": 3
}
```

### 3. **GET /api/reservas/fecha/:fecha** - Filtrar por fecha
**Ejemplo:** `/api/reservas/fecha/2026-05-20`

### 4. **GET /api/reservas/laboratorio/:id_laboratorio** - Filtrar por laboratorio
**Ejemplo:** `/api/reservas/laboratorio/1`

## 🔍 Validaciones

### Frontend
- ✅ Campos obligatorios no vacíos
- ✅ Validación de formato de email
- ✅ Alerta visual de errores

### Backend
- ✅ Validación de campos obligatorios
- ✅ Validación de formato de email
- ✅ Verificación de existencia de laboratorio y asignatura
- ✅ Prevención de conflictos (mismo lab, fecha y hora)
- ✅ Códigos HTTP apropiados (201, 400, 500)

## 📊 Arquitectura de Capas

### 🎨 Capa de Presentación (Frontend)
- **index.html**: Formulario responsivo con estilos modernos
- **app.js**: Lógica con fetch(), validaciones y actualización dinámica
- Mensajes de éxito/error visuales
- Filtros por fecha y laboratorio

### 💼 Capa de Negocio (Backend)
- **server.js**: Configuración y rutas de Express
- **reservasController.js**: Validaciones y lógica de negocio
- Manejo de errores con try/catch
- Respuestas HTTP normalizadas

### 🗄️ Capa de Datos (BD)
- **db.js**: Pool de conexiones MySQL con mysql2/promise
- **script.sql**: Tablas con relaciones (docentes, laboratorios, asignaturas, reservas)
- Consultas parametrizadas para prevenir SQL injection

## 🎯 Funcionalidades Implementadas

### Básicas (Requeridas)
- [x] Formulario HTML con campos: docente, correo, asignatura, laboratorio, fecha, hora, observación
- [x] Integración con fetch() para POST
- [x] Validación en frontend y backend
- [x] Servidor Express con rutas GET y POST
- [x] Conexión a MySQL y almacenamiento de datos
- [x] Listado de reservas con JOINs
- [x] Códigos HTTP apropiados

### Complementarias (Opcionales)
- [x] Filtros por fecha y laboratorio
- [x] Prevención de reservas duplicadas (mismo lab, fecha, hora)
- [x] Tabla visual actualizable en HTML
- [x] Diseño responsivo y moderno

## 📸 Evidencias de Funcionamiento

### 1. Formulario en navegador
Acceder a **http://localhost:3000** y completar el formulario.

### 2. Consola del servidor
Se mostrará: `✅ Servidor corriendo en http://localhost:3000`
y `✅ Conexión a MySQL exitosa`

### 3. Respuesta al enviar reserva
En la consola del navegador (F12 > Network) ver la respuesta 201 o 400.

### 4. phpMyAdmin - Consulta SELECT
```sql
SELECT r.*, d.nombre as docente, l.nombre as laboratorio, a.nombre as asignatura
FROM reservas r
JOIN docentes d ON r.id_docente = d.id_docente
JOIN laboratorios l ON r.id_laboratorio = l.id_laboratorio
JOIN asignaturas a ON r.id_asignatura = a.id_asignatura;
```

### 5. Endpoint GET /api/reservas
Acceder a **http://localhost:3000/api/reservas** (devuelve JSON)

## 🔧 Troubleshooting

### Error: "Error conectando a MySQL"
- Verificar que MySQL esté ejecutándose
- Revisar credenciales en `src/config/db.js`
- Confirmar que la BD `web_reservas` existe

### Error: "Laboratorio no encontrado"
- Verificar que el script.sql se ejecutó correctamente
- Confirmar que el select en el formulario coincida con los nombres en BD

### CORS errors
- Las solicitudes fetch se hacen a `http://localhost:3000` desde la misma dirección
- Si accedes desde otro origen, añadir middleware de CORS en server.js

## 📝 Scripts útiles

```bash
# Instalar dependencias
npm install

# Ejecutar servidor
npm start

# Modo desarrollo con nodemon
npm run dev

# Limpiar node_modules (si es necesario)
npm cache clean --force
```

## 👥 Autor
Desarrollado como actividad de integración frontend-backend-BD.

## 📄 Licencia
ISC

---

**Última actualización:** Mayo 2026
