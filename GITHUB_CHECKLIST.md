# ✅ Checklist para Subir el Proyecto a GitHub

Sigue estos pasos para preparar y subir el proyecto correctamente.

## 1️⃣ Pre-requisitos

- [ ] Tienes una cuenta en GitHub
- [ ] Tienes Git instalado en tu computadora
- [ ] Has configurado tu usuario de Git:
  ```bash
  git config --global user.name "Tu Nombre"
  git config --global user.email "tu@email.com"
  ```

## 2️⃣ Verificar que el Proyecto Esté Listo

En la carpeta del proyecto, ejecuta:

```bash
# Verificar que no hay errores de código
npm run check

# Verificar linting
npm run lint

# Formatear código automáticamente
npm run format
```

Asegúrate de que no hay errores antes de continuar.

## 3️⃣ Configurar Git en el Proyecto (Primera Vez)

Si aún no tienes Git en el proyecto:

```bash
# Ir a la carpeta del proyecto
cd clinica-virgen-guadalupe

# Inicializar Git
git init

# Ver que los archivos están listos
git status
```

Deberías ver algo como:
- ✅ Archivos que aparecen: `src/`, `package.json`, `README.md`, etc.
- ✅ Archivos que NO aparecen: `node_modules/`, `.env.local`, `.svelte-kit/`, etc.

Si todo está bien, continúa:

```bash
# Agregar todos los archivos
git add .

# Crear el primer commit
git commit -m "Initial commit: Setup del proyecto Clínica Virgen Guadalupe"
```

## 4️⃣ Crear Repositorio en GitHub

1. Ve a [github.com](https://github.com)
2. Inicia sesión con tu cuenta
3. Haz clic en el ícono `+` en la esquina superior derecha
4. Selecciona **New repository**
5. Completa los campos:
   - **Repository name**: `clinica-virgen-guadalupe`
   - **Description**: "Sistema de gestión de citas médicas"
   - **Public** o **Private** (recomendado: Private para datos sensibles)
   - ❌ NO marques "Initialize this repository with a README" (ya lo tienes)
   - ❌ NO marques "Add .gitignore" (ya lo tienes)
6. Haz clic en **Create repository**

## 5️⃣ Conectar tu Repositorio Local con GitHub

GitHub te mostrará los comandos exactos. Ejecuta algo como esto:

```bash
# Agregar el repositorio remoto
git remote add origin https://github.com/TU_USUARIO/clinica-virgen-guadalupe.git

# Cambiar a rama main si es necesario
git branch -M main

# Enviar los cambios a GitHub
git push -u origin main
```

**Reemplaza `TU_USUARIO` con tu usuario de GitHub**

## 6️⃣ Verificar que Todo Está en GitHub

1. Ve a tu repositorio en GitHub: `https://github.com/TU_USUARIO/clinica-virgen-guadalupe`
2. Verifica que ves:
   - ✅ Carpeta `src/` con tu código
   - ✅ Archivo `README.md` actualizado
   - ✅ Archivo `SETUP_GUIDE.md`
   - ✅ Archivo `.env.example`
   - ✅ Archivo `package.json`
   - ❌ NO ver `node_modules/`
   - ❌ NO ver `.env.local`

## 7️⃣ Dar Acceso a tu Compañero

En GitHub:

1. Ve a tu repositorio
2. Haz clic en **Settings** (Configuración)
3. Ve a **Collaborators** (Colaboradores)
4. Haz clic en **Add people**
5. Busca el usuario de GitHub de tu compañero
6. Selecciona el permiso (**Write** si puede hacer cambios)
7. Envía la invitación

Tu compañero recibirá un email con la invitación.

## 8️⃣ Tu Compañero Clona el Proyecto

Cuando tu compañero reciba acceso, puede clonar así:

```bash
# Clonar el repositorio
git clone https://github.com/TU_USUARIO/clinica-virgen-guadalupe.git
cd clinica-virgen-guadalupe

# Instalar dependencias
npm install

# Solicitar el archivo .env.local a quien tiene las credenciales
# (Tú o un administrador le envía el archivo)

# Iniciar desarrollo
npm run dev -- --open
```

## 9️⃣ Trabajar en Equipo

### Para tu compañero (usuario que clonó):

Cada día, trae los cambios más recientes:
```bash
git pull origin main
```

Antes de hacer cambios importantes, crea una rama:
```bash
git checkout -b feature/nombre-de-mi-feature
# ... hacer cambios ...
git add .
git commit -m "Add: descripción del cambio"
git push origin feature/nombre-de-mi-feature
```

Luego abre un **Pull Request** en GitHub.

### Para ti (propietario del repo):

Revisa y acepta los cambios:
1. Ve a la sección **Pull Requests**
2. Haz clic en el PR de tu compañero
3. Revisa los cambios
4. Haz clic en **Merge pull request** si todo está bien

## 🔟 Cosas Importantes

⚠️ **NO subas a GitHub:**
- ❌ `.env.local` (credenciales sensibles) - ✅ Ya está en `.gitignore`
- ❌ `node_modules/` (demasiado grande) - ✅ Ya está en `.gitignore`
- ❌ `.svelte-kit/` (archivos generados) - ✅ Ya está en `.gitignore`

⚠️ **Asegúrate de:**
- ✅ Ejecutar `npm run lint` antes de hacer push
- ✅ Tener un README.md claro (ya lo tienes)
- ✅ Documentar cambios importantes en commits claros

## 🆘 Si Algo Sale Mal

### "fatal: not a git repository"
```bash
cd clinica-virgen-guadalupe
git status
```

### "fatal: The current branch main has no upstream branch"
```bash
git push -u origin main
```

### "error: failed to push some refs to 'origin'"
```bash
# Traer cambios remotos primero
git pull origin main
# Luego intentar push de nuevo
git push origin main
```

### Accidentalmente subiste `.env.local`
1. Nunca commitees las credenciales de nuevo
2. Rota las credenciales en Firebase por seguridad
3. Ejecuta:
   ```bash
   git rm --cached .env.local
   echo ".env.local" >> .gitignore
   git add .gitignore
   git commit -m "Fix: remove .env.local from tracking"
   git push
   ```

## ✨ ¡Listo!

Tu proyecto está en GitHub y listo para colaborar. 

**Próximos pasos:**
1. Comparte el enlace del repositorio con tu compañero
2. Invítalo como colaborador
3. Pídele que clone y configure su entorno siguiendo `SETUP_GUIDE.md`

¡Bienvenido a GitHub! 🚀
