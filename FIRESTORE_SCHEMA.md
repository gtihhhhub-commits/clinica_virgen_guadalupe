<!-- Ruta: FIRESTORE_SCHEMA.md -->
# Esquema de Firestore - Clínica Virgen Guadalupe

Documento que especifica la estructura de collections y documentos esperados en Firestore para el sistema de gestión de citas dental.

---

## Collections

### 1. **pacientes**
Almacena información de los pacientes registrados en el sistema.

**Path:** `/pacientes/{pacienteId}`

| Campo | Tipo | Requerido | Descripción |
|-------|------|-----------|-------------|
| `id` | `string` | ✅ | ID único (mismo que documento) - UID de Firebase Auth |
| `nombres` | `string` | ✅ | Nombre(s) del paciente |
| `apellidos` | `string` | ✅ | Apellido(s) del paciente |
| `dni` | `string` | ✅ | Documento de identidad (único en BD) |
| `telefono` | `string` | ✅ | Número de teléfono de contacto |
| `correo` | `string` | ✅ | Email (único en BD, sincronizado con Firebase Auth) |
| `fechaNacimiento` | `Date` | ❌ | Fecha de nacimiento (para calcular edad) |
| `direccion` | `string` | ❌ | Dirección de domicilio |
| `ciudad` | `string` | ❌ | Ciudad de residencia |

**Ejemplo:**
```json
{
  "id": "userid123abc",
  "nombres": "Juan",
  "apellidos": "Pérez García",
  "dni": "12345678",
  "telefono": "987654321",
  "correo": "juan@example.com",
  "fechaNacimiento": "1990-05-15",
  "direccion": "Calle Principal 123",
  "ciudad": "Lima"
}
```

**Índices recomendados:**
- `dni` (único)
- `correo` (único)

---

### 2. **doctoras**
Almacena información de las profesionales (doctoras) del sistema.

**Path:** `/doctoras/{doctoraId}`

| Campo | Tipo | Requerido | Descripción |
|-------|------|-----------|-------------|
| `id` | `string` | ✅ | ID único (mismo que documento) - UID de Firebase Auth |
| `nombre` | `string` | ✅ | Nombre de la doctora |
| `apellido` | `string` | ✅ | Apellido de la doctora |
| `email` | `string` | ✅ | Email (único en BD, sincronizado con Firebase Auth) |
| `especialidad` | `string` | ✅ | Especialidad (Ej: "Ortodoncia", "Endodoncia", "Limpieza") |
| `colegiado` | `string` | ✅ | Número de colegiado (único en BD) |
| `bio` | `string` | ❌ | Biografía profesional/descripción |
| `activa` | `boolean` | ✅ | Indica si la doctora está activa (default: `true`) |

**Ejemplo:**
```json
{
  "id": "doctoraid456xyz",
  "nombre": "María",
  "apellido": "González López",
  "email": "maria@clinica.com",
  "especialidad": "Ortodoncia",
  "colegiado": "COP-2023-001",
  "bio": "Especialista en ortodoncia con 10 años de experiencia",
  "activa": true
}
```

**Índices recomendados:**
- `email` (único)
- `colegiado` (único)
- `activa`

---

### 3. **citas**
Almacena todas las citas registradas en el sistema.

**Path:** `/citas/{citaId}`

| Campo | Tipo | Requerido | Descripción |
|-------|------|-----------|-------------|
| `id` | `string` | ✅ | ID único (mismo que documento) |
| `pacienteId` | `string` | ✅ | Referencia a documento en `pacientes` |
| `doctoraId` | `string` | ✅ | Referencia a documento en `doctoras` |
| `servicio` | `string` | ✅ | Nombre del servicio (Ej: "Limpieza", "Extracción") |
| `fecha` | `Date` | ✅ | Fecha y hora de la cita |
| `bloqueInicio` | `number` | ✅ | Bloque horario inicial (0-27, cada bloque = 20 min, horario 9:00-19:00) |
| `bloques` | `number` | ✅ | Cantidad de bloques que ocupa la cita (duración) |
| `estado` | `string` | ✅ | Estado de la cita (valores: `pendiente`, `confirmada`, `rechazada`, `completada`, `cancelada`) |
| `motivoRechazo` | `string` | ❌ | Si fue rechazada/cancelada, motivo de rechazo |
| `fechaCreacion` | `Date` | ✅ | Timestamp de creación de la cita |
| `fechaActualizacion` | `Date` | ✅ | Timestamp de última actualización |

**Ejemplo:**
```json
{
  "id": "cita789def",
  "pacienteId": "userid123abc",
  "doctoraId": "doctoraid456xyz",
  "servicio": "Limpieza y Profilaxis",
  "fecha": "2025-12-20T14:00:00Z",
  "bloqueInicio": 9,
  "bloques": 3,
  "estado": "confirmada",
  "motivoRechazo": "",
  "fechaCreacion": "2025-12-05T10:30:00Z",
  "fechaActualizacion": "2025-12-05T11:00:00Z"
}
```

**Estados válidos:**
- `pendiente` - Cita creada, esperando confirmación de doctora
- `confirmada` - Doctora confirmó la cita
- `rechazada` - Doctora rechazó la cita
- `completada` - Cita realizada exitosamente
- `cancelada` - Cita cancelada por el sistema o usuario

**Índices recomendados:**
- `pacienteId` + `fecha` (para filtrar citas del paciente por fecha)
- `doctoraId` + `estado` (para filtrar citas pendientes de una doctora)
- `doctoraId` + `fecha` (para ver agenda de la doctora)
- `estado` + `fecha` (para reportes generales)

---

## Sistema de Bloques Horarios

El sistema utiliza bloques de tiempo para gestionar la disponibilidad:

- **Rango horario:** 9:00 AM - 7:00 PM (12 horas)
- **Duración de bloque:** 20 minutos
- **Total de bloques:** 27 bloques por día

### Mapeo de bloques a horas:

| Bloque | Hora Inicio | Hora Fin |
|--------|------------|----------|
| 0 | 09:00 | 09:20 |
| 1 | 09:20 | 09:40 |
| 2 | 09:40 | 10:00 |
| 3 | 10:00 | 10:20 |
| ... | ... | ... |
| 26 | 18:40 | 19:00 |

**Servicios estándar y su duración:**
- Consulta General: 2 bloques (40 min)
- Limpieza y Profilaxis: 3 bloques (60 min)
- Extracción Dental: 4 bloques (80 min)
- Endodoncia (Tratamiento de Canal): 6 bloques (120 min)
- Consulta de Ortodoncia: 3 bloques (60 min)
- Blanqueamiento Dental: 4 bloques (80 min)

---

## Reglas de Negocio

### Citas

1. **No se pueden reservar citas en fin de semana** (sábado y domingo)
2. **Validación de disponibilidad:**
   - No puede haber solapamiento entre citas confirmadas
   - La cita debe ajustarse dentro del horario de atención (bloques 0-26)
   - Existe un tiempo de descanso en el horario (típicamente entre bloques 9-12, 12:00-13:00)
3. **Estados y transiciones:**
   - `pendiente` → `confirmada` o `rechazada` (doctora decide)
   - `confirmada` → `completada` o `cancelada`
   - `rechazada`, `completada`, `cancelada` → (terminales, sin cambios)

### Pacientes

1. **DNI único** en el sistema
2. **Correo único** en el sistema (sincronizado con Firebase Auth)
3. **Validación de datos:**
   - Nombres, apellidos, DNI, teléfono y correo son requeridos
   - La contraseña debe tener al menos 6 caracteres

### Doctoras

1. **Email único** en el sistema (sincronizado con Firebase Auth)
2. **Número de colegiado único** en el sistema
3. **Especialidad requerida**
4. **Validación de datos:**
   - Nombre, apellido, email, especialidad y colegiado son requeridos
   - La contraseña debe tener al menos 6 caracteres

---

## Autenticación

- **Firebase Auth** gestiona credenciales de acceso (email + contraseña)
- El `id` de cada documento corresponde al `uid` de Firebase Auth
- La autenticación sincroniza automáticamente con Firestore al crear/actualizar usuarios

---

## Relaciones entre Collections

```
pacientes (1) ──────── (∞) citas
                           │
                           │ doctoraId
                           ├──► (1) doctoras

doctoras (1) ──────── (∞) citas
```

---

## Considerar para Futuro

- **Historial de cambios:** Agregar campo `cambios` (array) en `citas` para auditar modificaciones
- **Disponibilidad horaria:** Collection separada para horarios personalizados por doctora
- **Pacientes recurrentes:** Campo en `pacientes` para marcar favoritos o frecuentes
- **Pagos:** Collection `pagos` para registrar transacciones de citas
- **Notificaciones:** Collection `notificaciones` para trackear alertas enviadas
- **Estadísticas:** Subcollections para datos agregados por doctora, mes, etc.
