<!-- Ruta: ARQUITECTURA.md -->
---
title: Arquitectura - Clínica Virgen de Guadalupe
date: 2025-12-05
---

# 🏗️ Documentación de Arquitectura

## Visión General

Este proyecto implementa un **gestor de citas médicas** usando una arquitectura limpia con **SOLID, DRY, KISS, YAGNI**.

### Stack Tecnológico
- **Frontend**: SvelteKit (v5, ES Modules)
- **Backend**: Firebase (Auth + Firestore)
- **Styling**: CSS Nativo
- **Pattern**: Repository + Service Layer

---

## Capas de la Aplicación

### 1️⃣ **Capa de Presentación** (Routes + Svelte Components)
```
src/routes/
├── Páginas Svelte (.svelte)
└── Llamadas SOLO a Services
```

**Responsabilidad**:
- Renderizar UI
- Capturar interacciones del usuario
- Llamar a Services
- Mostrar resultados/errores

**PROHIBIDO**:
- Acceder directo a Firestore
- Lógica de negocio
- Cálculos complejos

---

### 2️⃣ **Capa de Servicios** (Business Logic)
```
src/lib/services/
├── AuthService.js
├── HorarioService.js
└── CitaService.js
```

**Responsabilidad**:
- TODA la lógica de negocio
- Orquestación de operaciones
- Validaciones complejas
- Decisiones empresariales

**Particularidades**:
- ✅ Desacoplados de Firebase
- ✅ Usan repositorios y utilidades
- ✅ Lanzan excepciones descriptivas
- ✅ Son testables

**Ejemplo**:
```javascript
// ✅ CORRECTO
export async function reservarCita(datos) {
  // Validar
  // Verificar disponibilidad (llama a HorarioService)
  // Crear Cita (llama a CitaRepository)
  // Retornar resultado
}

// ❌ INCORRECTO (no hacer en Service)
// const cita = await db.collection('citas').add(...);
```

---

### 3️⃣ **Capa de Repositorios** (Data Access)
```
src/lib/repositories/
├── PacienteRepository.js
├── DoctoraRepository.js
└── CitaRepository.js
```

**Responsabilidad**:
- CRUD puro (Create, Read, Update, Delete)
- Abstraer Firestore
- Mapear documentos a modelos

**PROHIBIDO**:
- Lógica de negocio
- Validaciones complejas
- Orquestación

**Ejemplo**:
```javascript
// ✅ CORRECTO (solo CRUD)
export async function createCita(cita) {
  const db = getFirestoreDb();
  const docRef = await addDoc(collection(db, 'citas'), cita.toJSON());
  return docRef.id;
}

// ❌ INCORRECTO (no hacer en Repository)
// if (cita.duracion > 120) { ... } // ← Lógica de negocio
```

---

### 4️⃣ **Capa de Modelos** (POO)
```
src/lib/models/
├── Paciente.js
├── Doctora.js
└── Cita.js
```

**Responsabilidad**:
- Representar entidades del negocio
- Getters para propiedades calculadas
- Métodos de validación simples

**Características**:
- ✅ Constructores limpios
- ✅ Getters para propiedades derivadas
- ✅ Método `toJSON()` para persistencia
- ✅ Métodos de estado (`esConfirmada()`, etc.)

**Ejemplo**:
```javascript
// ✅ Modelo bien diseñado
export class Cita {
  constructor({ id, bloqueInicio, bloques, ... }) { ... }
  get horaInicio() { ... }  // Propiedad calculada
  esConfirmada() { ... }    // Método de consulta
  toJSON() { ... }          // Para persistencia
}
```

---

### 5️⃣ **Capa de Utilidades** (Helpers)
```
src/lib/utils/
├── validators.js          [DNI, email, teléfono, etc.]
└── formatters.js          [Fechas, moneda, nombres, etc.]

src/lib/constants/
├── servicios.js           [Catálogo de servicios]
└── horarios.js            [Bloques de tiempo, validaciones]
```

**Responsabilidad**:
- Funciones puras sin estado
- Reutilizables en toda la app
- Validaciones simples
- Transformación de datos

---

### 6️⃣ **Capa de Configuración**
```
src/lib/firebase/
├── config.js              [Singleton de Firebase]
└── auth.js                [Helpers de Auth]
```

**Particularidades**:
- Firebase se inicializa UNA SOLA VEZ (Singleton)
- Auth utils son funciones simples sin lógica
- Nunca se acceden desde páginas (solo desde Services)

---

## Flujo de Datos (Ejemplo: Reservar Cita)

```
Usuario en /paciente/citas/nueva
         ↓
  [Svelte Component]
    llama a CitaService.reservarCita(datos)
         ↓
  [CitaService.js]
    1. Valida con validadores
    2. Llama a HorarioService.validarBloquesSinConflictos()
    3. Llama a CitaRepository.createCita()
    4. Retorna Cita instancia
         ↓
  [Repositories]
    CitaRepository.createCita()
      → Llama a CitaModel.toJSON()
      → Accede a Firestore via firebase/config.js
      → Retorna ID
         ↓
  [Firestore]
    Documento guardado en colección "citas"
         ↓
  [Página Svelte]
    Muestra confirmación
    Redirige a /paciente/citas
```

---

## Principios SOLID Aplicados

### S - Single Responsibility
```javascript
// ✅ CORRECTO: Cada clase/función hace UNA cosa
class Cita { }            // Modelo
class CitaRepository { }  // Persistencia
class CitaService { }     // Lógica
```

### O - Open/Closed
```javascript
// ✅ Extensible sin modificar existente
// Si necesito otro tipo de cita, creo CitaEspecial
// Sin tocar Cita original
```

### L - Liskov Substitution
```javascript
// ✅ Las doctoras pueden usarse donde se espera "Usuario"
// (aunque aquí son simples objetos)
```

### I - Interface Segregation
```javascript
// ✅ Interfaces pequeñas y específicas
// PacienteRepository: CRUD de pacientes
// DoctoraRepository: CRUD de doctoras
// (Separadas, no una GenericRepository)
```

### D - Dependency Inversion
```javascript
// ✅ Páginas Svelte dependen de Services (abstracción)
// No dependen de Firebase directamente
// Si cambio DB, no toco las páginas
```

---

## Patrones Usados

### 1. Repository Pattern
**Problema**: Acceso a Firestore esparcido por toda la app
**Solución**: Centralizar en repositorios

```javascript
// Antes (❌ acoplado):
// app.svelte → Firestore directo

// Después (✅ desacoplado):
// app.svelte → Service → Repository → Firestore
```

### 2. Service Layer
**Problema**: Lógica de negocio en componentes
**Solución**: Centralizar en servicios

### 3. Singleton (Firebase)
**Problema**: Múltiples instancias de Firebase
**Solución**: Inicializar UNA VEZ en `config.js`

### 4. Factory (implícito)
**Uso**: Creación de citas con bloques calculados

---

## Validaciones - Capas

```
1. Cliente (Svelte):       Feedback inmediato (UX)
   ├─ Campo vacío?
   ├─ Formato básico correcto?
   └─ Habilitar/deshabilitar botón

2. Service:                Lógica empresarial
   ├─ DNI único?
   ├─ Email único?
   ├─ Horario disponible?
   └─ Lanzar excepciones si falla

3. Firestore Rules:        Seguridad
   ├─ Usuario autenticado?
   ├─ Permisos correctos?
   └─ Bloquear escritura no autorizada
```

---

## Manejo de Errores

```javascript
// En Services: Lanzar excepciones descriptivas
export async function loginPaciente(correo, password) {
  if (!correo || !password) {
    throw new Error('Correo y contraseña son requeridos');
  }
  
  try {
    await authUtils.loginWithEmail(correo, password);
  } catch (error) {
    if (error.code === 'auth/invalid-credential') {
      throw new Error('Correo o contraseña incorrectos');
    }
    throw error;
  }
}

// En Páginas Svelte: Capturar y mostrar
try {
  const paciente = await AuthService.loginPaciente(email, pass);
  // Éxito
} catch (error) {
  // Mostrar toast/alert con error.message
}
```

---

## Escalabilidad

### Añadir una Nueva Función
Ej: "Enviar SMS de confirmación de cita"

```
1. Crear CitaSMSService.js
   - Lógica de SMS (o integración con Twilio)
   
2. Llamar desde CitaService.confirmarCita()
   - await CitaSMSService.enviarConfirmacion(paciente, cita)
   
3. Actualizar páginas Svelte
   - (Sin cambios si usamos try/catch)
```

### Cambiar BD (Firestore → PostgreSQL)
```
1. Crear PgPacienteRepository.js
2. Usar en Services (mismo interface)
3. Páginas Svelte: Sin cambios
```

---

## Testing (Futuro)

Services son testables porque:
- ✅ Desacoplados de Firebase
- ✅ Aceptan inyección de dependencias (implícita)
- ✅ Retornan valores predecibles

```javascript
// Ejemplo (pseudocódigo):
describe('CitaService', () => {
  test('reservarCita valida horario', async () => {
    const cita = await CitaService.reservarCita({...});
    expect(cita.estado).toBe('pendiente');
  });
});
```

---

## Colecciones Firestore

### pacientes
```javascript
{
  id: "uid_paciente",
  nombres: "Juan",
  apellidos: "Pérez",
  dni: "12345678",
  telefono: "987654321",
  correo: "juan@email.com",
  fechaNacimiento: Date,
  direccion: "Calle X 123",
  ciudad: "Lima"
}
```

### doctoras
```javascript
{
  id: "uid_doctora",
  nombre: "María",
  apellido: "García",
  email: "maria@clinica.com",
  especialidad: "Ortodoncia",
  colegiado: "COP-12345",
  bio: "Especialista en...",
  activa: true
}
```

### citas
```javascript
{
  id: "cita_id",
  pacienteId: "uid_paciente",
  doctoraId: "uid_doctora",
  servicio: "Limpieza y Profilaxis",
  fecha: Date,
  bloqueInicio: 3,        // Índice en bloques del día
  bloques: 3,             // Duración (3 bloques = 60 min)
  estado: "pendiente|confirmada|rechazada|completada|cancelada",
  motivoRechazo: "Paciente no llegó",
  fechaCreacion: Date,
  fechaActualizacion: Date
}
```

---

## Checklist de Implementación

- [ ] Todas las carpetas creadas
- [ ] Models con getters
- [ ] Repositories con CRUD puro
- [ ] Services con lógica desacoplada
- [ ] Validators y Formatters
- [ ] Constants (servicios, horarios)
- [ ] Firebase config (Singleton)
- [ ] Rutas Svelte básicas
- [ ] Estilos globales CSS
- [ ] Guard de rutas (auth)
- [ ] Manejo de errores
- [ ] Integración con Firestore

---

**Arquitectura lista para desarrollar. 🚀**
