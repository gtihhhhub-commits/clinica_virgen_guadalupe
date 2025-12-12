<!-- Ruta: COPILOT_PROMPT.md -->
---
id: copilot-prompt-clinica
title: PROMPT MAESTRO - Clínica Virgen de Guadalupe
date: 2025-12-05
---

# 🎯 PROMPT MAESTRO PARA COPILOT
## Gestor de Citas - Clínica Virgen de Guadalupe

Copia y pega este prompt completo en Copilot para generar todo el código sin confusiones.

---

## 📋 CONTEXTO

Actúa como un **desarrollador experto en SvelteKit + Firebase Firestore** con profundo conocimiento en:
- **Clean Architecture**
- **SOLID principles**
- **Programación Orientada a Objetos (POO)**
- **DRY, KISS, YAGNI**
- **Repository Pattern**
- **Service Layer Pattern**

Voy a trabajar en un **gestor de citas para una clínica dental** llamada *Clínica Virgen de Guadalupe*.

---

## 🏗️ ARQUITECTURA REQUERIDA

### Estructura de Carpetas (EXACTA)

```
src/
 ├ lib/
 │   ├ firebase/
 │   │     ├ config.js              [Singleton Firebase + Firestore + Auth]
 │   │     └ auth.js                [Funciones auxiliares de autenticación]
 │   ├ models/
 │   │     ├ Paciente.js            [Clase POO con getters]
 │   │     ├ Doctora.js             [Clase POO con getters]
 │   │     └ Cita.js                [Clase POO con estados y getters]
 │   ├ repositories/
 │   │     ├ PacienteRepository.js   [CRUD - sin lógica de negocio]
 │   │     ├ DoctoraRepository.js    [CRUD - sin lógica de negocio]
 │   │     └ CitaRepository.js       [CRUD - sin lógica de negocio]
 │   ├ services/
 │   │     ├ AuthService.js         [Login, registro, sesión]
 │   │     ├ HorarioService.js      [Bloques, disponibilidad]
 │   │     └ CitaService.js         [Toda la inteligencia de citas]
 │   ├ utils/
 │   │     ├ validators.js          [Validaciones (DNI, email, etc)]
 │   │     └ formatters.js          [Formateo de datos para UI]
 │   ├ constants/
 │   │     ├ servicios.js           [Catálogo de servicios + precios]
 │   │     └ horarios.js            [Bloques de 20 min, validaciones]
 │   └ styles/
 │         └ global.css             [Estilos corporativos]
 │
 ├ routes/
 │   ├ +layout.svelte
 │   ├ +page.svelte
 │   ├ login/ → +page.svelte         [Login Paciente]
 │   ├ registro/ → +page.svelte      [Registro Paciente]
 │   ├ paciente/
 │   │     ├ +layout.svelte
 │   │     ├ +page.svelte            [Dashboard Paciente]
 │   │     ├ citas/ → +page.svelte
 │   │     ├ citas/nueva → +page.svelte
 │   │     ├ citas/[id] → +page.svelte
 │   │     └ perfil/ → +page.svelte
 │   ├ doctora/
 │   │     ├ login/ → +page.svelte   [Login Doctora]
 │   │     ├ +layout.svelte
 │   │     ├ +page.svelte            [Dashboard Doctora]
 │   │     ├ citas/ → +page.svelte
 │   │     ├ citas/pendientes/ → +page.svelte
 │   │     ├ citas/historial/ → +page.svelte
 │   │     ├ pacientes/ → +page.svelte
 │   │     └ pacientes/[id] → +page.svelte
```

### Patrones Obligatorios

1. **Repository Pattern**: 
   - Todos los accesos a Firestore SOLO a través de repositorios
   - Repositorios: SOLO CRUD, CERO lógica de negocio

2. **Service Layer**:
   - TODA la lógica de negocio en Services
   - Services completamente desacoplados de Firebase
   - Services usan repositorios y utilidades

3. **Models (POO)**:
   - Clases con constructores limpios
   - Getters para propiedades calculadas
   - Métodos `toJSON()` para persistencia

4. **Inversión de Control (Dependency Injection implícita)**:
   - Las páginas Svelte SOLO llaman a Services
   - Services NUNCA tocan Firestore directamente
   - Todo pasa por repositorios

---

## 📦 MODELOS (POO)

### Paciente.js
```javascript
- Constructor: { id, nombres, apellidos, dni, telefono, correo, fechaNacimiento?, direccion?, ciudad? }
- Getter: nombreCompleto → String
- Getter: edad → number | null
- Método: toJSON() → Object
```

### Doctora.js
```javascript
- Constructor: { id, nombre, apellido, email, especialidad, colegiado, bio?, activa? }
- Getter: nombreCompleto → String
- Getter: identificador → String (nombre + especialidad)
- Método: toJSON() → Object
```

### Cita.js
```javascript
- Constructor: { id, pacienteId, doctoraId, servicio, fecha, bloqueInicio, bloques, estado?, motivoRechazo?, fechaCreacion?, fechaActualizacion? }
- Estados: PENDIENTE, CONFIRMADA, RECHAZADA, COMPLETADA, CANCELADA
- Getter: horaInicio → "HH:MM"
- Getter: horaFin → "HH:MM"
- Getter: duracionMinutos → number
- Getter: fechaFormato → "DD/MM/YYYY"
- Métodos: esConfirmada(), esPendiente(), esCompletada()
- Método: toJSON() → Object
```

---

## 🗄️ REPOSITORIOS (SOLID)

### PacienteRepository.js
```
- createPaciente(paciente) → Promise<string> (ID)
- getPacienteById(id) → Promise<Paciente|null>
- getPacienteByDNI(dni) → Promise<Paciente|null>
- getPacienteByEmail(correo) → Promise<Paciente|null>
- getAllPacientes() → Promise<Paciente[]>
- updatePaciente(id, data) → Promise<void>
- deletePaciente(id) → Promise<void>
```

### DoctoraRepository.js
```
- createDoctora(doctora) → Promise<string>
- getDoctoraById(id) → Promise<Doctora|null>
- getDoctoraByCode(colegiado) → Promise<Doctora|null>
- getDoctoraByEmail(email) → Promise<Doctora|null>
- getDoctoriasActivas() → Promise<Doctora[]>
- getAllDoctoras() → Promise<Doctora[]>
- updateDoctora(id, data) → Promise<void>
- deleteDoctora(id) → Promise<void>
```

### CitaRepository.js
```
- createCita(cita) → Promise<string>
- getCitaById(id) → Promise<Cita|null>
- getCitasByPaciente(pacienteId) → Promise<Cita[]>
- getCitasByDoctora(doctoraId) → Promise<Cita[]>
- getCitasPendientesByDoctora(doctoraId) → Promise<Cita[]>
- getCitasByDoctoraAndFecha(doctoraId, fecha) → Promise<Cita[]>
- getCitasConfirmadasByFecha(fecha, doctoraId?) → Promise<Cita[]>
- updateCita(id, data) → Promise<void>
- deleteCita(id) → Promise<void>
```

---

## 🧠 SERVICES (LÓGICA DE NEGOCIO)

### AuthService.js
```
- registrarPaciente({ nombres, apellidos, dni, telefono, correo, password, ... }) → Promise<Paciente>
- registrarDoctora({ nombre, apellido, email, especialidad, colegiado, password, ... }) → Promise<Doctora>
- loginPaciente(correo, password) → Promise<Paciente>
- loginDoctora(codigo, password) → Promise<Doctora>
- getCurrentUser() → { uid, email } | null
- logout() → Promise<void>
- onAuthChange(callback) → Function (unsubscribe)
- obtenerTipoUsuario(userId) → Promise<'paciente'|'doctora'|null>
```

### HorarioService.js
```
- generarBloquesDisponibles(fecha, servicioId, doctoraId) → Promise<Array<{bloque, hora, duracion}>>
- validarBloquesSinConflictos(bloqueInicio, bloques, fecha, doctoraId, citaIdExcluida?) → Promise<boolean>
- proximoSlotDisponible(fechaInicio, servicioId, doctoraId, maxDias?) → Promise<{fecha, bloque, hora}|null>
- bloquesPorProximos(fechaInicio, servicioId, doctoraId, numDias?) → Promise<Array<{fecha, bloques}>>
- bloqueAHora(bloque) → "HH:MM"
- calcularDuracionMinutos(bloqueInicio, cantidadBloques) → number
```

### CitaService.js
```
- reservarCita({ pacienteId, doctoraId, servicioId, fecha, bloqueInicio }) → Promise<Cita>
- obtenerCitasPaciente(pacienteId) → Promise<Cita[]>
- obtenerCitasDoctora(doctoraId) → Promise<Cita[]>
- obtenerCitasPendientes(doctoraId) → Promise<Cita[]>
- obtenerCitasDelDia(doctoraId, fecha?) → Promise<Cita[]>
- confirmarCita(citaId) → Promise<Cita>
- rechazarCita(citaId, motivo) → Promise<Cita>
- cancelarCita(citaId, motivo?) → Promise<Cita>
- reprogramarCita(citaId, { fecha, bloqueInicio }) → Promise<Cita>
- marcarCompletada(citaId) → Promise<Cita>
- obtenerHistorialPaciente(pacienteId) → Promise<Cita[]>
- proximasCitasPaciente(pacienteId) → Promise<Cita[]>
- obtenerHistorialPacientePorDoctora(pacienteId, doctoraId) → Promise<Cita[]>
```

---

## ⏰ HORARIOS & BLOQUES

- **Bloques de 20 minutos**
- **Mañana**: 9:00 - 13:00 (12 bloques = 0-11)
- **Descanso**: 13:00 - 14:00 (bloque 12, prohibido)
- **Tarde**: 14:00 - 19:00 (15 bloques = 12-26)
- **Total**: 27 bloques por día
- **Cierre**: Sábados y domingos

### Servicios Disponibles
- Limpieza y Profilaxis: 60 min (3 bloques), S/. 80
- Consulta General: 40 min (2 bloques), S/. 50
- Extracción Dental: 80 min (4 bloques), S/. 150
- Endodoncia: 120 min (6 bloques), S/. 300
- Consulta de Ortodoncia: 60 min (3 bloques), S/. 100
- Blanqueamiento Dental: 80 min (4 bloques), S/. 200

---

## 🎨 DISEÑO & COLORES

- **Primario**: #47C0A7 (verde turquesa)
- **Secundario**: #065893 (azul oscuro)
- **Peligro/Rechazo**: #C04760 (rojo)
- **Fondo**: #F5F5F5
- **Texto**: #333333
- **Estilos**: CSS nativo (NO Tailwind, NO Bootstrap)
- **Tema**: Corporativo, clínico, profesional

---

## 🔄 FLUJOS IMPLEMENTADOS

### FLUJO 1: Paciente - Registro e Inicio de Sesión
1. Accede a página presentación (`/`)
2. Elige "Registrarse Paciente" o "Login"
3. **Registro** (`/registro`):
   - Form: Nombres, Apellidos, DNI, Teléfono, Email, Contraseña
   - Validaciones: DNI único, Email único, Password ≥6 chars
   - Crea usuario en Firebase Auth + documento en Firestore
   - Redirige a dashboard
4. **Login** (`/login`):
   - Form: Email, Contraseña
   - Autentica con Firebase
   - Redirige a dashboard si es exitoso

### FLUJO 2: Paciente - Dashboard y Mis Citas
1. **Dashboard** (`/paciente`):
   - Muestra próximas citas (confirmadas, en futuro)
   - Contadores: Próximas, Historial
   - Botón "Reservar Nueva Cita"
2. **Mis Citas** (`/paciente/citas`):
   - Tabla con todas las citas (ordenadas por fecha DESC)
   - Columnas: Servicio, Fecha, Hora, Doctora, Estado, Acciones
   - Estados en colores: Pendiente (naranja), Confirmada (verde), Rechazada (rojo), Completada (azul), Cancelada (gris)
   - Click en fila → Detalles

### FLUJO 3: Paciente - Reservar Cita (3 Pasos)
1. **Paso 1: Seleccionar Servicio** (`/paciente/citas/nueva`):
   - Radio buttons o dropdown: Limpieza, Consulta, Extracción, etc.
   - Muestra: Nombre, Duración, Precio
   - Next cuando selecciona

2. **Paso 2: Seleccionar Fecha**:
   - Calendario: Solo días laborales (no sábado/domingo)
   - No permite fechas pasadas
   - Next cuando selecciona

3. **Paso 3: Seleccionar Horario**:
   - Dropdown o grid con bloques disponibles
   - Muestra: Hora inicio-fin, duración
   - Muestra próximas doctoras disponibles (con foto/especialidad si es posible)
   - Button "Confirmar Reserva"
   - Cita se crea con estado PENDIENTE

### FLUJO 4: Paciente - Reprogramar/Cancelar Cita
1. Click en cita desde "Mis Citas" → Detalles (`/paciente/citas/[id]`):
   - Muestra: Servicio, Fecha, Hora, Doctora, Estado, Motivo si rechazada
2. Si estado = PENDIENTE:
   - Botón "Cancelar" → Requiere confirmación
3. Si estado = CONFIRMADA:
   - Botón "Reprogramar" → Abre modal/página con Paso 2 y 3
   - Botón "Cancelar" → Requiere confirmación
4. Si estado = RECHAZADA:
   - Muestra motivo
   - Botón "Reservar Nueva" → Vuelve a /paciente/citas/nueva

### FLUJO 5: Paciente - Perfil
1. **Perfil** (`/paciente/perfil`):
   - Muestra datos: Nombre completo, DNI, Teléfono, Email, Edad, etc.
   - Botón "Editar" → Form pre-llenado → Actualiza en Firestore

### FLUJO 6: Doctora - Login
1. **Login Doctora** (`/doctora/login`):
   - Form: Código Colegiado, Contraseña
   - Valida colegiado en base de datos
   - Si existe, intenta auth con su email
   - Redirige a dashboard si es exitoso

### FLUJO 7: Doctora - Dashboard
1. **Dashboard** (`/doctora`):
   - Contadores en tarjetas: Pendientes, Hoy, Completadas (últimos 30 días)
   - Botones de acceso rápido:
     - "Ver Citas Pendientes"
     - "Ver Citas del Día"
     - "Mis Pacientes"

### FLUJO 8: Doctora - Citas Pendientes
1. **Citas Pendientes** (`/doctora/citas/pendientes`):
   - Tabla: Paciente, Servicio, Fecha Solicitada, Hora, Acciones
   - Botón "Confirmar" → Cita pasa a CONFIRMADA
   - Botón "Rechazar" → Abre modal con textarea "Motivo" → Cita pasa a RECHAZADA

### FLUJO 9: Doctora - Citas del Día
1. **Citas Hoy** (por defecto hoy, con selector de fecha):
   - Tabla: Hora, Paciente, Servicio, Estado, Acciones
   - Filtro por fecha (datepicker)
   - Si confirmada:
     - Botón "Completar" → Pasa a COMPLETADA
     - Botón "No Mostró" → Cancela con motivo automático

### FLUJO 10: Doctora - Historial
1. **Historial** (`/doctora/citas/historial`):
   - Todas las citas completadas
   - Tabla: Paciente, Servicio, Fecha, Duración, Motivo si rechazada
   - Con filtro por rango de fechas

### FLUJO 11: Doctora - Mis Pacientes
1. **Pacientes** (`/doctora/pacientes`):
   - Lista de pacientes que han tenido citas con ella
   - Tabla: Nombre, DNI, Teléfono, Email, Última cita, Citas totales
   - Click en paciente → Detalles

2. **Detalles Paciente** (`/doctora/pacientes/[id]`):
   - Datos completos del paciente
   - Historial de citas con esta doctora (tabla)
   - Botón "Enviar mensaje" (opcional, para futuro)

---

## ✅ REGLAS OBLIGATORIAS

1. **Acceso a Firestore**:
   - SOLO a través de repositorios ✓
   - Servicios NUNCA tocan Firestore directamente ✓
   - Páginas Svelte NUNCA tocan Firestore ✓

2. **Estructura de Código**:
   - Funciones limpias, pequeñas (KISS)
   - Sin código repetido (DRY)
   - Solo lo necesario (YAGNI)
   - Nada complejo innecesariamente

3. **Validaciones**:
   - DNI: Formato peruano (8 dígitos + opcional letra)
   - Email: Formato estándar
   - Teléfono: Mínimo 9 dígitos
   - Password: Mínimo 6 caracteres
   - Códigos colegiados: Formato "CÓDIGO-12345"
   - Fechas: No pasadas, no fines de semana

4. **Errores y Mensajes**:
   - Excepciones descriptivas en Services
   - Manejo de errores en páginas Svelte con toasts/alerts
   - Mensajes en español

5. **Persistencia de Sesión**:
   - Usar `onAuthStateChanged` de Firebase
   - Guard de rutas para proteger `/paciente/*` y `/doctora/*`
   - Logout limpia sesión y redirige a `/`

6. **Styling**:
   - CSS nativo, archivo `global.css`
   - Variables CSS para colores
   - Sin frameworks CSS
   - Responsive: Mobile-first

7. **SvelteKit Specifics**:
   - Solo JavaScript (no TypeScript)
   - Server-side forms actions (si es necesario)
   - SvelteKit stores para autenticación y estado global
   - Lazy loading de componentes

---

## 🎯 CUANDO PIDAS COMPONENTES

Di: "*Crea el componente CitaCard*" o "*Genera la página de login con validaciones*"

Yo generaré:
- ✅ Código limpio y comentado
- ✅ Siguiendo esta arquitectura
- ✅ Con todas las validaciones y manejo de errores
- ✅ Con estilos corporativos
- ✅ Integrado con Services y repositorios

---

## 📞 EJEMPLOS DE USO

### Reservar una cita (en una página Svelte):
```javascript
import * as CitaService from '$lib/services/CitaService.js';

async function reservar() {
  try {
    const cita = await CitaService.reservarCita({
      pacienteId: user.uid,
      doctoraId: selectedDoctora.id,
      servicioId: 'limpieza',
      fecha: selectedFecha,
      bloqueInicio: selectedBloque
    });
    console.log('Cita reservada:', cita);
    // Mostrar éxito y redirigir
  } catch (error) {
    console.error(error.message);
    // Mostrar error
  }
}
```

### Obtener bloques disponibles (en una página Svelte):
```javascript
import * as HorarioService from '$lib/services/HorarioService.js';

async function cargarBloques() {
  try {
    const bloques = await HorarioService.generarBloquesDisponibles(
      selectedFecha,
      selectedServicoId,
      selectedDoctoraId
    );
    console.log('Bloques:', bloques);
  } catch (error) {
    console.error(error);
  }
}
```

---

## 🔐 FIREBASE SETUP

Tu `config.js` debe tener:
```javascript
const firebaseConfig = {
  apiKey: 'YOUR_API_KEY',
  authDomain: 'YOUR_AUTH_DOMAIN',
  projectId: 'YOUR_PROJECT_ID',
  storageBucket: 'YOUR_STORAGE_BUCKET',
  messagingSenderId: 'YOUR_MESSAGING_SENDER_ID',
  appId: 'YOUR_APP_ID'
};
```

Colecciones necesarias en Firestore:
- `pacientes` (colección)
- `doctoras` (colección)
- `citas` (colección)

---

## 🎓 CONCLUSIÓN

Esta arquitectura es:
- ✅ **Escalable**: Fácil añadir nuevas funciones sin romper lo existente
- ✅ **Mantenible**: Código separado por responsabilidad
- ✅ **Testeable**: Servicios desacoplados de Firebase
- ✅ **Clean**: Sin "godclasses" ni spaghetti code
- ✅ **Profesional**: Patrón usado en empresas reales

---

**¡Listo para generar componentes y páginas completas! 🚀**
