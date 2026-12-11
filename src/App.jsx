import { useState, useEffect } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  ResponsiveContainer,
  BarChart,
  Bar
} from "recharts";

const API_URL = import.meta.env.VITE_API_URL;

function App() {
  const [capitales, setCapitales] = useState([]);
  const [capital, setCapital] = useState("");
  const [fechaInicial, setFechaInicial] = useState("");
  const [fechaFinal, setFechaFinal] = useState("");
  const [agrupacion, setAgrupacion] = useState("dia");
  const [meteorologia, setMeteorologia] = useState(null);
  const [visualizacion, setVisualizacion] = useState("tabla");
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");

  async function obtenerCapitales() {
    const peticion = await fetch(`${API_URL}/api/capitales`);

    const respuesta = await peticion.json();

    setCapitales(respuesta.datos);
  }

  useEffect(() => {
    obtenerCapitales();
  }, []);

  // Pedir la meteorología

  async function consultarMeteorologia() {
    setCargando(true);
    setError("");
    if (!capital) {
    setError("Debes seleccionar una capital")
    return
}

if (!fechaInicial || !fechaFinal) {
    setError("Debes introducir ambas fechas")
    return
}

if (fechaInicial > fechaFinal) {
    setError("La fecha inicial no puede ser posterior a la fecha final")
    return
}

    try {
      const params = new URLSearchParams({
        capital: capital,
        fechaInicio: fechaInicial,
        fechaFin: fechaFinal,
        agrupacion: agrupacion,
      });

      const peticion = await fetch(
        `${API_URL}/api/meteorologia?${params}`
      );

      const respuesta = await peticion.json();

      if (!peticion.ok) {
        throw new Error(
          respuesta.error || "No se pudo completar la consulta"
        );
      }

      setMeteorologia(respuesta);

    } catch (error) {

      setError(error.message);
      setMeteorologia(null);

    } finally {

      setCargando(false);

    }
  }

  return (
    <div className="container py-4">

      {/* CABECERA */}

      <div className="bg-primary text-white rounded p-4 mb-4">
        <h1>Meteorología histórica de capitales de provincia</h1>

        <p className="mb-0">
          Consulta los registros históricos de temperatura y precipitación.
        </p>
      </div>

      {/* FILTROS DE BÚSQUEDA */}

      <div className="card shadow-sm mb-4">
        <div className="card-body">

          <h4 className="mb-4">Filtros de búsqueda</h4>

          <div className="row g-3">

            <div className="col-md-3">

              <label className="form-label">Capital</label>

              <select
                className="form-select"
                value={capital}
                onChange={(event) => setCapital(event.target.value)}
              >
                <option value="">Selecciona una capital</option>

                {capitales.map((capital) => {
                  return (
                    <option key={capital.id} value={capital.id}>
                      {capital.nombre}
                    </option>
                  );
                })}

              </select>

            </div>

            <div className="col-md-3">

              <label className="form-label">Fecha inicial</label>

              <input
                className="form-control"
                value={fechaInicial}
                onChange={(event) => setFechaInicial(event.target.value)}
                type="date"
                required
              />

            </div>

            <div className="col-md-3">

              <label className="form-label">Fecha final</label>

              <input
                className="form-control"
                value={fechaFinal}
                onChange={(event) => setFechaFinal(event.target.value)}
                type="date"
                required
              />

            </div>

            <div className="col-md-3">

              <label className="form-label">Agrupación</label>

              <select
                className="form-select"
                value={agrupacion}
                onChange={(event) => setAgrupacion(event.target.value)}
              >
                <option value="dia">Día</option>
                <option value="hora">Hora</option>
                <option value="mes">Mes</option>
              </select>

            </div>

          </div>

          {/* BOTÓN CONSULTAR */}

          <button
            className="btn btn-primary w-100 mt-4"
            type="button"
            onClick={() => consultarMeteorologia()}
            disabled={cargando}
          >
            {cargando ? "Consultando..." : "Consultar"}
          </button>

          {/* MENSAJE DE ERROR */}

          {error && (
            <div className="alert alert-danger mt-3">
              {error}
            </div>
          )}

        </div>
      </div>
      {
        !meteorologia&&!cargando&& !error &&(
            <div className="alert alert-info">

                 Selecciona una capital y un periodo de fechas
        para consultar los datos meteorológicos.
            </div>


        )
      }
      {meteorologia && meteorologia.datos.length === 0 && (
    <div className="alert alert-warning">
        No existen datos meteorológicos para el periodo seleccionado.
    </div>
)}

      {/* RESULTADOS */}

      {meteorologia && (
        <div>

          <h2 className="mb-2">Resultados</h2>

          <p className="text-secondary">
            {meteorologia.consulta.capital}
            {" - "}
            {meteorologia.consulta.fechaInicio}
            {" - "}
            {meteorologia.consulta.fechaFin}
          </p>

          {/* RESUMEN DE TEMPERATURA */}

          <h4 className="mt-4 mb-3">Resumen de temperatura</h4>

          <div className="row g-3 mb-4">

            <div className="col-md-4">
              <div className="card shadow-sm h-100">
                <div className="card-body text-center">

                  <p className="text-secondary">
                    Temperatura mínima
                  </p>

                  <h3 className="text-primary">
                    {meteorologia.resumen.temperaturaMinima} °C
                  </h3>

                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card shadow-sm h-100">
                <div className="card-body text-center">

                  <p className="text-secondary">
                    Temperatura máxima
                  </p>

                  <h3 className="text-danger">
                    {meteorologia.resumen.temperaturaMaxima} °C
                  </h3>

                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card shadow-sm h-100">
                <div className="card-body text-center">

                  <p className="text-secondary">
                    Temperatura media
                  </p>

                  <h3 className="text-success">
                    {meteorologia.resumen.temperaturaMedia} °C
                  </h3>

                </div>
              </div>
            </div>

          </div>

          {/* RESUMEN DE PRECIPITACIÓN */}

          <h4 className="mb-3">Resumen de precipitación</h4>

          <div className="row g-3 mb-4">

            <div className="col-md-3">
              <div className="card shadow-sm h-100">
                <div className="card-body text-center">

                  <p className="text-secondary">Mínima</p>

                  <h3 className="text-primary">
                    {meteorologia.resumen.precipitacionMinima} mm
                  </h3>

                </div>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card shadow-sm h-100">
                <div className="card-body text-center">

                  <p className="text-secondary">Máxima</p>

                  <h3 className="text-primary">
                    {meteorologia.resumen.precipitacionMaxima} mm
                  </h3>

                </div>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card shadow-sm h-100">
                <div className="card-body text-center">

                  <p className="text-secondary">Media</p>

                  <h3 className="text-primary">
                    {meteorologia.resumen.precipitacionMedia} mm
                  </h3>

                </div>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card shadow-sm h-100">
                <div className="card-body text-center">

                  <p className="text-secondary">Acumulada</p>

                  <h3 className="text-primary">
                    {meteorologia.resumen.precipitacionAcumulada} mm
                  </h3>

                </div>
              </div>
            </div>

          </div>

          {/* SELECTOR DE VISUALIZACIÓN */}

          <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-3">

            <h4 className="mb-0">Datos meteorológicos</h4>

            <div className="btn-group">

              <button
                type="button"
                className={
                  visualizacion === "tabla"
                    ? "btn btn-primary"
                    : "btn btn-outline-primary"
                }
                onClick={() => setVisualizacion("tabla")}
              >
                Tabla
              </button>

              <button
                type="button"
                className={
                  visualizacion === "grafica"
                    ? "btn btn-primary"
                    : "btn btn-outline-primary"
                }
                onClick={() => setVisualizacion("grafica")}
              >
                Gráfica
              </button>

            </div>

          </div>

          {/* TABLA DE RESULTADOS */}

          {visualizacion === "tabla" && (

            <div className="card shadow-sm mb-4">
              <div className="card-body">
                <div className="table-responsive">

                  <table className="table table-striped table-bordered table-hover text-center align-middle mb-0">

                    <thead className="table-primary">

                      <tr>
                        <th>Periodo</th>
                        <th>Temperatura mínima (°C)</th>
                        <th>Temperatura máxima (°C)</th>
                        <th>Temperatura media (°C)</th>
                        <th>Precipitación mínima (mm)</th>
                        <th>Precipitación máxima (mm)</th>
                        <th>Precipitación media (mm)</th>
                        <th>Precipitación acumulada (mm)</th>
                      </tr>

                    </thead>

                    <tbody>

                      {meteorologia.datos.map((dato) => {
                        return (
                          <tr key={dato.periodo}>

                            <td>{dato.periodo}</td>
                            <td>{dato.temperaturaMinima}</td>
                            <td>{dato.temperaturaMaxima}</td>
                            <td>{dato.temperaturaMedia}</td>
                            <td>{dato.precipitacionMinima}</td>
                            <td>{dato.precipitacionMaxima}</td>
                            <td>{dato.precipitacionMedia}</td>
                            <td>{dato.precipitacionAcumulada}</td>

                          </tr>
                        );
                      })}

                    </tbody>

                  </table>

                </div>
              </div>
            </div>

          )}

          {/* GRÁFICAS */}

          {visualizacion === "grafica" && (

            <>

              {/* GRÁFICA DE TEMPERATURA */}

              <div className="card shadow-sm mb-4">
                <div className="card-body">

                  <h4 className="mb-4">
                    Gráfica de temperatura (°C)
                  </h4>

                  <ResponsiveContainer width="100%" height={350}>

                    <LineChart data={meteorologia.datos}>

                      <CartesianGrid strokeDasharray="3 3" />

                      <XAxis dataKey="periodo" />

                      <YAxis unit=" °C" />

                      <Tooltip />

                      <Legend />

                      <Line
                        dataKey="temperaturaMinima"
                        name="Temperatura mínima"
                        stroke="#0d6efd"
                        unit=" °C"
                      />

                      <Line
                        dataKey="temperaturaMaxima"
                        name="Temperatura máxima"
                        stroke="#dc3545"
                        unit=" °C"
                      />

                      <Line
                        dataKey="temperaturaMedia"
                        name="Temperatura media"
                        stroke="#198754"
                        unit=" °C"
                      />

                    </LineChart>

                  </ResponsiveContainer>

                </div>
              </div>

              {/* GRÁFICA DE PRECIPITACIÓN */}

              <div className="card shadow-sm mb-4">
                <div className="card-body">

                  <h4 className="mb-4">
                    Gráfica de precipitación (mm)
                  </h4>

                  <ResponsiveContainer width="100%" height={350}>

                <BarChart data={meteorologia.datos}>

                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis dataKey="periodo" />

                    <YAxis unit=" mm" />

                    <Tooltip />

                    <Legend />

                    <Bar
                        dataKey="precipitacionMinima"
                        name="Precipitación mínima"
                        fill="#0d6efd"
                        unit=" mm"
                    />

                    <Bar
                        dataKey="precipitacionMaxima"
                        name="Precipitación máxima"
                        fill="#dc3545"
                        unit=" mm"
                    />

                    <Bar
                        dataKey="precipitacionMedia"
                        name="Precipitación media"
                        fill="#198754"
                        unit=" mm"
                    />

                    <Bar
                        dataKey="precipitacionAcumulada"
                        name="Precipitación acumulada"
                        fill="#fd7e14"
                        unit=" mm"
                    />

                </BarChart>
                  </ResponsiveContainer>

                </div>
              </div>

            </>

          )}

        </div>
      )}

    </div>
  );
}

export default App;