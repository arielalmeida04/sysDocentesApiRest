# sysDocentesApiRest - Sistema de Gestión de Docentes

Un proyecto full-stack para la gestión de información de docentes en instituciones educativas. Combina una aplicación React en el frontend con un servidor Node.js/Express en el backend, utilizando MySQL como base de datos.

## 📋 Descripción del Proyecto

Sistema de gestión de docentes que permite:
- **Registrar** nuevos docentes con información completa (nombre, dirección, teléfono, título, área académica, dedicación, años de experiencia)
- **Consultar** el listado completo de docentes o buscar información específica
- **Editar** datos existentes de docentes
- **Eliminar** registros de docentes de la base de datos

Ideal para instituciones educativas que necesitan mantener un control centralizado de su personal académico.

## 🛠️ Tecnologías Utilizadas

### Frontend (Cliente)
- **React 19.2.5** - Framework de UI moderna
- **React DOM 19.2.5** - Renderizado en el navegador
- **React Scripts 5.0.1** - Herramientas de compilación
- **Testing Library** - Pruebas unitarias y de integración
- **CSS3** - Estilos personalizados

### Backend (Servidor)
- **Node.js** - Entorno de ejecución JavaScript
- **Express 5.2.1** - Framework web ligero y flexible
- **MySQL2 3.20.0** - Driver de base de datos MySQL
- **CORS 2.8.6** - Control de acceso entre dominios
- **Dotenv 17.4.0** - Gestión de variables de entorno
- **Nodemon 3.1.14** - Recarga automática en desarrollo

### Base de Datos
- **MySQL** - Sistema de gestión de bases de datos relacional

## 📁 Estructura del Proyecto

```
sysDocentesApiRest/
├── client/                 # Aplicación React
│   ├── public/            # Archivos estáticos
│   │   └── index.html
│   ├── src/
│   │   ├── App.js         # Componente principal
│   │   ├── App.css        # Estilos de la aplicación
│   │   ├── index.js       # Punto de entrada
│   │   └── setupTests.js
│   └── package.json
│
├── server/                 # Servidor Node.js
│   ├── index.js           # Configuración y rutas API
│   ├── db.js              # Conexión a MySQL
│   └── package.json
│
└── docs/                   # Documentación adicional
```

## 🚀 Instalación y Configuración

### Requisitos Previos
- Node.js (v14 o superior)
- npm o yarn
- MySQL Server
- Git

### Paso 1: Clonar el Repositorio
```bash
git clone <tu-repo-url>
cd UniversidadDevSenior
```

### Paso 2: Configurar el Backend

#### 2.1 Instalar dependencias del servidor
```bash
cd server
npm install
```

#### 2.2 Configurar variables de entorno
Crea un archivo `.env` en la carpeta `server`:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=tu_contraseña
DB_NAME=docentes_db
```

#### 2.3 Crear la base de datos
En MySQL, ejecuta:
```sql
CREATE DATABASE docentes_db;
USE docentes_db;

CREATE TABLE docentes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    adress VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    titule VARCHAR(255) NOT NULL,
    area_academy VARCHAR(255) NOT NULL,
    dedicacion VARCHAR(100) NOT NULL,
    year_experience INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Paso 3: Configurar el Frontend

#### 3.1 Instalar dependencias del cliente
```bash
cd ../client
npm install
```

#### 3.2 Verificar la URL del servidor
En `client/src/App.js`, asegúrate que la URL base sea correcta:
```javascript
const response = await fetch("http://localhost:3001/docentes");
```

## 📌 Cómo Usar

### Iniciar el Backend
```bash
cd server

# Modo producción
npm start

# Modo desarrollo (con recarga automática)
npm run dev
```
El servidor estará disponible en `http://localhost:3001`

### Iniciar el Frontend
En otra terminal:
```bash
cd client
npm start
```
La aplicación se abrirá en `http://localhost:3000`

### Ejecutar Tests
```bash
# En la carpeta client
npm test

# En la carpeta server
npm test
```

## 🔌 API REST - Endpoints Disponibles

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/docentes` | Obtener todos los docentes |
| GET | `/docentes/:id` | Obtener un docente específico por ID |
| POST | `/docentes` | Crear un nuevo docente |
| PUT | `/docentes/:id` | Actualizar información de un docente |
| DELETE | `/docentes/:id` | Eliminar un docente |

### Ejemplo de Solicitud POST
```bash
curl -X POST http://localhost:3001/docentes \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Dr. Juan Pérez",
    "adress": "Calle Principal 123",
    "phone": "555-1234",
    "titule": "Doctorado en Matemáticas",
    "area_academy": "Matemáticas",
    "dedicacion": "Tiempo Completo",
    "year_experience": 15
  }'
```

### Respuesta
```json
{
  "id": 1,
  "name": "Dr. Juan Pérez",
  "adress": "Calle Principal 123",
  "phone": "555-1234",
  "titule": "Doctorado en Matemáticas",
  "area_academy": "Matemáticas",
  "dedicacion": "Tiempo Completo",
  "year_experience": 15,
  "created_at": "2024-01-15T10:30:00.000Z"
}
```

## ✨ Funcionalidades Principales

### 1. **Gestión de Docentes**
   - Visualizar lista completa de docentes registrados
   - Ver detalles específicos de cada docente

### 2. **Registro de Docentes**
   - Formulario completo con validación de campos
   - Campos requeridos: nombre, dirección, teléfono, título, área académica, dedicación, años de experiencia
   - Validación en el servidor para garantizar integridad de datos

### 3. **Edición de Registros**
   - Modificar datos existentes de docentes
   - Cambios se guardan en tiempo real en la base de datos

### 4. **Eliminación de Registros**
   - Remover docentes del sistema
   - Eliminación segura desde la base de datos

### 5. **Interfaz Responsiva**
   - Diseño CSS moderno
   - Compatible con dispositivos de diferentes tamaños

## 🔒 Seguridad

- **CORS habilitado** para controlar acceso entre dominios
- **Validación de entrada** en el servidor para prevenir inyecciones SQL
- **Variables de entorno** para credenciales sensibles
- **Manejo de errores** robusto en ambos lados

## 🐛 Solución de Problemas

### Error de conexión a la base de datos
- Verifica que MySQL está corriendo
- Confirma las credenciales en el archivo `.env`
- Asegúrate que la base de datos `docentes_db` existe

### Error CORS en el cliente
- Verifica que el servidor está corriendo en `http://localhost:3001`
- Comprueba que CORS está habilitado en `server/index.js`

### Puerto 3000 o 3001 ya en uso
```bash
# En Windows, encontrar proceso en el puerto
netstat -ano | findstr :3001

# En Linux/Mac
lsof -i :3001
```

## 📚 Próximas Mejoras

- [ ] Autenticación de usuarios
- [ ] Panel de administración avanzado
- [ ] Reportes y estadísticas
- [ ] Exportación de datos (PDF/Excel)
- [ ] Historial de cambios
- [ ] Búsqueda y filtros avanzados
- [ ] Paginación de resultados

## 📝 Licencia

Este proyecto está bajo la licencia ISC. Consulta el archivo LICENSE para más detalles.

## 👨‍💻 Autor

Desarrollado como parte del programa Universidad Dev Senior

## 📞 Contacto y Soporte

Para reportar problemas o sugerencias, abre un issue en el repositorio.

---

**Última actualización:** Abril 2026
