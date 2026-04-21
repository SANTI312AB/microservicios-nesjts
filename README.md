# 🚀 Proyecto Microservicios con API Gateway y PostgreSQL

Este proyecto implementa una arquitectura de **microservicios** con un **API Gateway** que conecta múltiples aplicaciones cliente con distintos servicios como:

* 💳 Pagos
* 📊 Consultas de información
* 🔗 Integraciones externas

Incluye además un contenedor Docker con **PostgreSQL** como base de datos principal.

---

## 📁 Estructura del proyecto

```
.
├── client-app        # Aplicación cliente (Frontend)
├── microservicio     # Microservicio + API Gateway
├── postgreSql        # Configuración de Docker para PostgreSQL
└── README.md
```

---

## ⚙️ Tecnologías utilizadas

* Node.js
* Nestjs (API Gateway / Microservicio)
* PostgreSQL
* Docker & Docker Compose

---

## 🌐 Puertos

| Servicio      | Puerto |
| ------------- | ------ |
| Client App    | 3000   |
| Microservicio | 3001   |
| PostgreSQL    | 5432   |

---

## 🧩 Descripción de componentes

### 🖥️ client-app

Aplicación cliente que consume el API Gateway.

* Corre en: `http://localhost:3000`
* Se comunica con el microservicio vía HTTP

---

### 🔌 microservicio (API Gateway)

Actúa como intermediario entre el cliente y los servicios internos.

Funciones:

* Enrutamiento de solicitudes

* Manejo de servicios de pagos

* Consultas de información

* Integración con base de datos

* Corre en: `http://localhost:3001`

---

### 🐘 postgreSql

Contiene la configuración para levantar la base de datos con Docker.

---

## 🐳 Levantar PostgreSQL con Docker

### 1. Ir al directorio:

```bash
cd postgreSql
```


### 2. Levantar el contenedor

```bash
docker-compose up -d
```

### 3. Verificar

```bash
docker ps
```

---

## ▶️ Ejecutar el proyecto

### 1. Levantar PostgreSQL (Docker)

```bash
cd postgreSql
docker-compose up -d
```

---

### 2. Ejecutar microservicio

```bash
cd microservicio
npm install
npm run dev
```

Servidor disponible en:

```
http://localhost:3001
```

---

### 3. Ejecutar client-app

```bash
cd client-app
npm install
npm start
```

Aplicación disponible en:

```
http://localhost:3000
```

---

## 🔄 Flujo de comunicación

```
Client App (3000)
        ↓
API Gateway / Microservicio (3001)
        ↓
Servicios internos (Pagos, Consultas)
        ↓
PostgreSQL (Docker)
```

---

## 📌 Notas

* Asegúrate de que Docker esté corriendo antes de iniciar PostgreSQL
* Configura correctamente las variables de entorno en el microservicio para conectar con la base de datos
* Puedes extender fácilmente agregando nuevos microservicios

---