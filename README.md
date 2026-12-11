# Meteorología histórica de capitales de provincia

Aplicación web desarrollada con React que permite consultar y visualizar datos meteorológicos históricos de las 50 capitales de provincia españolas.

La aplicación consume una API REST propia desarrollada con Node.js y Express, que obtiene los datos meteorológicos del servicio externo Open-Meteo.

## Tecnologías utilizadas

- React
- Vite
- JavaScript
- Bootstrap
- Recharts
- Fetch API

## Funcionalidades

- Selección de capitales de provincia obtenidas desde la API.
- Consulta de datos históricos mediante un intervalo de fechas.
- Agrupación de resultados por hora, día o mes.
- Visualización de temperaturas mínimas, máximas y medias.
- Visualización de precipitaciones mínimas, máximas, medias y acumuladas.
- Presentación de resultados mediante tablas y gráficas.
- Gráfica de líneas para temperatura y gráfica de barras para precipitación.
- Cambio de visualización sin realizar nuevas peticiones HTTP.
- Validación de los filtros de búsqueda.
- Gestión de estados de carga, error y ausencia de datos.
- Diseño adaptable mediante Bootstrap.

## Instalación y ejecución local

### 1. Instalar las dependencias

`npm install`

### 2. Configurar las variables de entorno

Crear un archivo `.env` en la raíz del proyecto tomando como referencia el archivo `.env.example`.

`VITE_API_URL=https://api-meteo-zy2w.onrender.com`

### 3. Iniciar la aplicación

`npm run dev`

La aplicación estará disponible habitualmente en:

http://localhost:5173

### 4. Generar la versión de producción

`npm run build`

## API utilizada

URL base:

https://api-meteo-zy2w.onrender.com

Endpoints disponibles:

- `GET /api/salud`: comprueba la disponibilidad del servicio.
- `GET /api/capitales`: obtiene el catálogo de capitales.
- `GET /api/meteorologia`: consulta los datos meteorológicos históricos.

Repositorio del backend:

https://github.com/agd00007/api-meteo

## Arquitectura

El frontend realiza peticiones HTTP a la API REST desarrollada con Express. El backend consulta Open-Meteo, valida los parámetros, procesa los datos y devuelve los resultados en formato JSON.

React recibe estos resultados y los representa mediante indicadores, tablas y gráficas.

## Decisiones de desarrollo

- Separación entre frontend y backend.
- Uso de variables de entorno para configurar la URL de la API.
- Gestión de los estados mediante useState.
- Carga inicial del catálogo de capitales mediante useEffect.
- Reutilización de los datos recibidos para alternar entre tabla y gráfica.
- Separación de las gráficas de temperatura y precipitación para facilitar su interpretación.

## Autora

Ana María Gutiérrez Díaz.

Proyecto desarrollado como práctica de aprendizaje de desarrollo Full Stack.