const montoInput = document.getElementById("monto");
const monedaSelect = document.getElementById("moneda");
const resultado = document.getElementById("resultado");
const error = document.getElementById("error");
const btnBuscar = document.getElementById("btnBuscar");

let chart;

btnBuscar.addEventListener("click", convertirMoneda);

async function convertirMoneda() {
  const monto = Number(montoInput.value);
  const moneda = monedaSelect.value;

  error.innerHTML = "";

  if (!monto || monto <= 0) {
    error.innerHTML = "Debes ingresar un monto válido";
    return;
  }

  try {
    const res = await fetch(`https://mindicador.cl/api/${moneda}`);

    if (!res.ok) {
      throw new Error("No fue posible obtener los datos de la API");
    }

    const data = await res.json();

    const valorMoneda = data.serie[0].valor;
    const conversion = monto / valorMoneda;

    resultado.innerHTML = `Resultado: ${conversion.toFixed(2)}`;

    generarGrafico(data.serie.slice(0, 10));
  } catch (err) {
    resultado.innerHTML = "Resultado: -";
    error.innerHTML = "Error al consultar la API";
    console.error(err);
  }
}

function generarGrafico(datos) {
  const fechas = datos
    .map((item) => item.fecha.slice(0, 10))
    .reverse();

  const valores = datos
    .map((item) => item.valor)
    .reverse();

  const config = {
    type: "line",
    data: {
      labels: fechas,
      datasets: [
        {
          label: "Historial últimos 10 días",
          data: valores,
          borderColor: "#ff6384",
          backgroundColor: "rgba(255, 99, 132, 0.2)",
          borderWidth: 2,
          tension: 0.3,
        },
      ],
    },
  };

  const ctx = document.getElementById("grafico");

  if (chart) {
    chart.destroy();
  }

  chart = new Chart(ctx, config);
}