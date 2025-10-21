# 🧠 AMM Predictive API

**AMM Predictive API** es una plataforma construida con **FastAPI** y **MongoDB** que permite recopilar datos de sensores IoT, ejecutar modelos predictivos y emitir alertas basadas en patrones de riesgo.  
El entorno completo está containerizado con **Docker Compose**, incluyendo la base de datos ya poblada con información histórica de municipios, sensores, lecturas y predicciones simuladas.

---

## 🚀 Características principales

- API REST creada con **FastAPI**
- Base de datos **MongoDB** con inicialización automática (`mongo-init.js`)
- Contenedores gestionados con **Docker Compose**
- Datos de ejemplo pre-cargados para pruebas inmediatas
- Soporte para endpoints:
  - `/api/sensors/` → Registro de lecturas IoT
  - `/api/predictions/run` → Ejecución de predicciones por municipio y enfermedad
  - `/api/alerts` → Consulta y resolución de alertas activas

---

## 🧱 Estructura del proyecto

```
📦 amm-predictive-api
├── app/
│   ├── main.py
│   ├── database.py
│   ├── routes/
│   │   ├── sensors.py
│   │   ├── predictions.py
│   │   └── alerts.py
│   └── services/
│       └── prediction_service.py
├── mongo-init.js
├── Dockerfile
├── docker-compose.yml
├── requirements.txt
└── README.md
```

---

## ⚙️ Instalación y ejecución

### 1️⃣ Clonar el repositorio

```bash
git clone https://github.com/tuusuario/amm-predictive-api.git
cd amm-predictive-api
```

### 2️⃣ Construir e iniciar los contenedores

> ⚠️ Asegúrate de **no tener una carpeta previa** `mongo-data/`, o elimínala antes del primer arranque para permitir la creación del usuario y carga inicial de datos.

```bash
docker compose down -v
docker compose up --build
```

Cuando veas en los logs del contenedor `mongo_amm` mensajes como:
```
✅ Usuario 'amm_user' creado en 'amm_db'
🎯 Inicialización AMM finalizada
```
la base de datos estará lista y poblada.

---

## 🧠 Uso de la API

Una vez levantado el entorno, abre:

👉 [http://localhost:8000/docs](http://localhost:8000/docs)

Ahí encontrarás la interfaz **Swagger UI** con los siguientes endpoints principales:

### **1️⃣ Añadir lectura de sensor**
`POST /api/sensors/`

```json
{
  "sensor_id": 1,
  "valor": 28.4
}
```

---

### **2️⃣ Ejecutar predicción**
`POST /api/predictions/run?municipio=Montería&disease=Tracoma`

Ejemplo de respuesta:

```json
{
  "municipio": "Montería",
  "disease": "Tracoma",
  "probabilidad": 0.83,
  "alerta_generada": true
}
```

---

### **3️⃣ Consultar alertas**
`GET /api/alerts`

Ejemplo de respuesta:

```json
[
  {
    "municipioId": 3,
    "enfermedad": "Dengue",
    "nivel": "Alto",
    "mensaje": "Riesgo elevado de Dengue en municipio 3.",
    "fecha": "2025-10-15T00:00:00.000Z",
    "resuelta": false
  }
]
```

---

## 🧩 Variables de entorno

Estas son las configuraciones principales del entorno:

| Variable | Descripción | Valor por defecto |
|-----------|--------------|------------------|
| `MONGO_URI` | URI de conexión a MongoDB | `mongodb://amm_user:amm_pass@mongo_amm:27017/amm_db?authSource=amm_db` |
| `MONGO_INITDB_ROOT_USERNAME` | Usuario root de Mongo | `root` |
| `MONGO_INITDB_ROOT_PASSWORD` | Contraseña root | `example` |
| `MONGO_INITDB_DATABASE` | Base de datos por defecto | `amm_db` |

---

## 🧪 Datos iniciales

La base se inicializa automáticamente con:
- **10 municipios**
- **10 sensores IoT**
- **600 lecturas históricas**
- **100 predicciones**
- **Alertas automáticas** generadas para probabilidades mayores al 70%

Puedes inspeccionar los datos con:
```bash
docker exec -it mongo_amm mongosh -u root -p example --authenticationDatabase admin
use amm_db
db.predicciones.find().limit(3).pretty()
```

---

## 🧰 Tecnologías usadas

| Tecnología | Propósito |
|-------------|------------|
| [FastAPI](https://fastapi.tiangolo.com/) | Framework web principal |
| [MongoDB](https://www.mongodb.com/) | Base de datos NoSQL |
| [Docker](https://www.docker.com/) | Entorno de contenedores |
| [Pydantic](https://docs.pydantic.dev/) | Validación de modelos |
| [Uvicorn](https://www.uvicorn.org/) | Servidor ASGI |

---

## 🧑‍💻 Autor

**Desarrollado por:** [Tu nombre o empresa]  
💡 Inspirado en sistemas de **alerta temprana epidemiológica e IoT ambiental**.

---

## 📜 Licencia

Este proyecto se distribuye bajo la licencia **MIT**.  
Consulta el archivo [LICENSE](LICENSE) para más detalles.
