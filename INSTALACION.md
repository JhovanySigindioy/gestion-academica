# 🎯 GUÍA RÁPIDA DE INSTALACIÓN - Sistema de Gestión Académica

## ✅ PASO 1: Instalar MySQL (si no lo tienes)

### Opción A: XAMPP (Recomendado para Windows)
1. Descarga XAMPP: https://www.apachefriends.org/
2. Instala XAMPP
3. Abre el Panel de Control de XAMPP
4. Inicia **Apache** y **MySQL**

### Opción B: MySQL Standalone
1. Descarga MySQL: https://dev.mysql.com/downloads/mysql/
2. Instala MySQL
3. Recuerda la contraseña que configures para el usuario `root`

---

## ✅ PASO 2: Crear la Base de Datos

### Usando phpMyAdmin (XAMPP):
1. Abre tu navegador y ve a: **http://localhost/phpmyadmin**
2. Haz clic en la pestaña **"SQL"**
3. Abre el archivo: `backend/database.sql`
4. Copia TODO el contenido del archivo
5. Pégalo en el área de texto de phpMyAdmin
6. Haz clic en **"Ejecutar"** o **"Go"**
7. ✅ Deberías ver el mensaje: "La consulta se ha ejecutado correctamente"

### Usando Terminal MySQL:
```bash
# Navega a la carpeta del backend
cd backend

# Ejecuta el script
mysql -u root -p < database.sql

# Ingresa tu contraseña de MySQL cuando te la pida
```

---

## ✅ PASO 3: Configurar el Backend

1. **Abre el archivo**: `backend/.env`

2. **Ajusta las credenciales** según tu configuración:

   **Si usas XAMPP (sin contraseña):**
   ```env
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=
   DB_NAME=gestion_academica
   DB_PORT=3306
   ```

   **Si configuraste una contraseña en MySQL:**
   ```env
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=tu_contraseña_aqui
   DB_NAME=gestion_academica
   DB_PORT=3306
   ```

---

## ✅ PASO 4: Iniciar el Backend

1. **Abre una terminal** en la carpeta del proyecto

2. **Navega al backend**:
   ```bash
   cd backend
   ```

3. **Inicia el servidor**:
   ```bash
   npm run dev
   ```

4. **Verifica que funciona**:
   - Deberías ver este mensaje:
   ```
   ✅ Conexión exitosa a la base de datos MySQL
   ═══════════════════════════════════════════════
   🚀 Servidor iniciado correctamente
   ═══════════════════════════════════════════════
   📍 URL: http://localhost:3000
   ```

5. **Prueba en el navegador**:
   - Abre: http://localhost:3000
   - Deberías ver un JSON con información de la API

---

## ✅ PASO 5: Iniciar el Frontend

1. **Abre OTRA terminal** (deja el backend corriendo)

2. **Navega a la raíz del proyecto**:
   ```bash
   cd ..
   ```
   (Si estás en la carpeta backend)

3. **Inicia el frontend**:
   ```bash
   npm run dev
   ```

4. **Abre el navegador**:
   - Ve a: http://localhost:5173
   - ¡Tu aplicación debería estar funcionando con la base de datos real! 🎉

---

## 🔍 Verificar que Todo Funciona

1. ✅ **MySQL corriendo** (XAMPP panel de control)
2. ✅ **Backend corriendo** en http://localhost:3000
3. ✅ **Frontend corriendo** en http://localhost:5173
4. ✅ **Base de datos creada** (verifica en phpMyAdmin)

---

## 🚨 Solución de Problemas Comunes

### ❌ Error: "Cannot connect to MySQL"
**Solución**:
- Verifica que MySQL esté corriendo en XAMPP
- Revisa las credenciales en `backend/.env`
- Asegúrate de que el puerto 3306 no esté bloqueado

### ❌ Error: "Port 3000 already in use"
**Solución**:
- Cambia el puerto en `backend/.env`:
  ```env
  PORT=3001
  ```
- También actualiza `VITE_API_URL` en el `.env` del frontend:
  ```env
  VITE_API_URL=http://localhost:3001
  ```

### ❌ Error: "Database 'gestion_academica' doesn't exist"
**Solución**:
- Ejecuta nuevamente el script `database.sql` en phpMyAdmin

### ❌ El frontend no muestra datos
**Solución**:
- Verifica que el backend esté corriendo
- Abre la consola del navegador (F12) y busca errores
- Verifica que la URL en `.env` sea correcta: `VITE_API_URL=http://localhost:3000`

---

## 📊 Datos de Prueba Incluidos

La base de datos viene con datos de ejemplo:
- ✅ 20 estudiantes
- ✅ 10 docentes
- ✅ 10 cursos
- ✅ 12 asignaturas
- ✅ 20 calificaciones

Puedes empezar a probar la aplicación inmediatamente.

---

## 🎯 Próximos Pasos

Una vez que todo funcione:

1. **Prueba las funcionalidades**:
   - Crear estudiantes
   - Asignar estudiantes a cursos
   - Crear calificaciones
   - Ver el dashboard

2. **Personaliza los datos**:
   - Elimina los datos de prueba si quieres
   - Agrega tus propios datos

3. **Desarrolla nuevas funcionalidades**:
   - El backend está listo para extenderse
   - Puedes agregar nuevos endpoints fácilmente

---

## 📞 ¿Necesitas Ayuda?

Si algo no funciona:
1. Revisa los logs en la terminal del backend
2. Revisa la consola del navegador (F12)
3. Verifica que MySQL esté corriendo
4. Asegúrate de que ambos servidores (backend y frontend) estén corriendo

---

## 🎉 ¡Listo!

Tu aplicación ahora está conectada a una base de datos real de MySQL.
Todos los cambios que hagas se guardarán permanentemente en la base de datos.

**¡Disfruta desarrollando!** 🚀
