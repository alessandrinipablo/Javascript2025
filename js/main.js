// declaracion de variables
const descuento_gran_productor = 0.08;
const minimo_hectareas_descuento = 100;
const precio_combustible_por_hectarea = 15000;
let planificacion_cultivos = [];
let total_hectareas = 0;
let costo_total_produccion = 0;
let ingreso_total_estimado = 0;

// arreglo de cultivos disponibles
const cultivos = [
  {
    id: 1,
    nombre: "soja",
    precioTonelada: 420000,
    costoHectarea: 180000,
    rendimientoHa: 3200,
    ciclo: "verano",
  },
  {
    id: 2,
    nombre: "maíz",
    precioTonelada: 210000,
    costoHectarea: 220000,
    rendimientoHa: 9500,
    ciclo: "verano",
  },
  {
    id: 3,
    nombre: "trigo",
    precioTonelada: 280000,
    costoHectarea: 165000,
    rendimientoHa: 4200,
    ciclo: "invierno",
  },
  {
    id: 4,
    nombre: "girasol",
    precioTonelada: 550000,
    costoHectarea: 170000,
    rendimientoHa: 2800,
    ciclo: "verano",
  },
  {
    id: 5,
    nombre: "sorgo",
    precioTonelada: 190000,
    costoHectarea: 145000,
    rendimientoHa: 6200,
    ciclo: "verano",
  },
];

//FUNCIONES

// mostrar catálogo de cultivos
function mostrar_catalogo_cultivos() {
  console.log("=== catálogo de cultivos disponibles ===");
  let catalogo = "Cultivos disponibles:\n\n";
  for (let i = 0; i < cultivos.length; i++) {
    const cultivo = cultivos[i];
    const margen = calcular_margen_por_hectarea(cultivo);
    catalogo += `${cultivo.id}. ${cultivo.nombre} (${cultivo.ciclo})\n`;
    catalogo += `precio: $${cultivo.precioTonelada.toLocaleString()}/tn\n`;
    catalogo += `rendimiento: ${cultivo.rendimientoHa} kg/ha\n`;
    catalogo += `costo: $${cultivo.costoHectarea.toLocaleString()}/ha\n`;
    catalogo += `margen: $${margen.toLocaleString()}/ha\n\n`;
    console.log(
      `${cultivo.id}. ${
        cultivo.nombre
      } - margen: $${margen.toLocaleString()}/ha`
    );
  }
  return catalogo;
}

// calcular margen por hectárea
function calcular_margen_por_hectarea(cultivo) {
  const ingreso_ha = (cultivo.rendimientoHa / 1000) * cultivo.precioTonelada;
  const costo_total_ha =
    cultivo.costoHectarea + precio_combustible_por_hectarea;
  return ingreso_ha - costo_total_ha;
}

// agregar cultivo a planificación para decidir si sembrar o no
function agregar_cultivo_a_planificacion(id_cultivo, hectareas) {
  let cultivo_sel = null;
  for (let i = 0; i < cultivos.length; i++) {
    if (cultivos[i].id === id_cultivo) {
      cultivo_sel = cultivos[i];
      break;
    }
  }
  if (!cultivo_sel) {
    alert("cultivo no encontrado");
    return false;
  }
  if (hectareas <= 0 || hectareas > 10000) {
    alert("hectáreas inválidas");
    return false;
  }
  const costo_total =
    (cultivo_sel.costoHectarea + precio_combustible_por_hectarea) * hectareas;
  const produccion_estimada = (cultivo_sel.rendimientoHa * hectareas) / 1000;
  const ingreso_estimado = produccion_estimada * cultivo_sel.precioTonelada;
  const margen = ingreso_estimado - costo_total;
  planificacion_cultivos.push({
    cultivo: cultivo_sel.nombre,
    hectareas: hectareas,
    costoProduccion: costo_total,
    produccionToneladas: produccion_estimada,
    ingresoEstimado: ingreso_estimado,
    margenBruto: margen,
    rentabilidad: (margen / costo_total) * 100,
  });
  console.log(`agregado: ${hectareas} ha de ${cultivo_sel.nombre}`);
  return true;
}

// calcular totales
function calcular_totales_produccion() {
  let costo_total = 0;
  let ingreso_total = 0;
  let hectareas_total = 0;
  let produccion_total = 0;
  for (let i = 0; i < planificacion_cultivos.length; i++) {
    const item = planificacion_cultivos[i];
    costo_total += item.costoProduccion;
    ingreso_total += item.ingresoEstimado;
    hectareas_total += item.hectareas;
    produccion_total += item.produccionToneladas;
  }
  let descuento = 0;
  if (hectareas_total >= minimo_hectareas_descuento) {
    descuento = costo_total * descuento_gran_productor;
  }
  const costo_final = costo_total - descuento;
  const margen_neto = ingreso_total - costo_final;
  const rentabilidad = (margen_neto / costo_final) * 100;
  total_hectareas = hectareas_total;
  costo_total_produccion = costo_final;
  ingreso_total_estimado = ingreso_total;
  return {
    hectareas_total,
    costo_total,
    descuento,
    costo_final,
    ingreso_total,
    margen_neto,
    rentabilidad,
    produccion_total,
  };
}

// mostrar resumen
function mostrar_resumen_planificacion() {
  if (planificacion_cultivos.length === 0) {
    alert("no hay cultivos planificados");
    return;
  }
  const totales = calcular_totales_produccion();
  let resumen = `resumen campaña\n\n`;
  resumen += `hectáreas: ${totales.hectareas_total} ha\n`;
  resumen += `producción: ${totales.produccion_total.toFixed(1)} tn\n`;
  resumen += `costo final: $${totales.costo_final.toLocaleString()}\n`;
  resumen += `ingreso: $${totales.ingreso_total.toLocaleString()}\n`;
  resumen += `ganancia neta: $${totales.margen_neto.toLocaleString()}\n`;
  resumen += `rentabilidad: ${totales.rentabilidad.toFixed(1)}%`;
  alert(resumen);
}

// Iniciar simulador de Gestion
function iniciar_simulador() {
  let continuar = true;
  while (continuar) {
    const catalogo = mostrar_catalogo_cultivos();
    const sel = prompt(catalogo + "\nSelecciona el cultivo (1-5):");
    if (sel === null) break;
    const id = parseInt(sel);
    if (isNaN(id) || id < 1 || id > cultivos.length) {
      alert("selección inválida");
      continue;
    }
    const hectareas_str = prompt("¿Cuántas hectáreas?");
    if (hectareas_str === null) break;
    const hectareas = parseFloat(hectareas_str);
    if (isNaN(hectareas) || hectareas <= 0) {
      alert("hectáreas inválidas");
      continue;
    }
    const agregado = agregar_cultivo_a_planificacion(id, hectareas);
    if (agregado) continuar = confirm("¿Agregar otro cultivo?");
  }
  if (planificacion_cultivos.length > 0) mostrar_resumen_planificacion();
}

// carga inicial cuando abre la ventana
window.onload = function () {
  setTimeout(() => {
    const iniciar_auto = confirm("¿Iniciar planificación? ");
    if (iniciar_auto) iniciar_simulador();
  }, 1500);
};
