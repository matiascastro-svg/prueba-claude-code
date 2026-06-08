/**
 * Calcula la tasa de rotación mensual de personal.
 *
 * Fórmula estándar de RRHH:
 *   Tasa (%) = (salidas / ((headcountInicial + headcountFinal) / 2)) × 100
 *
 * El denominador es el headcount promedio del mes, lo que neutraliza
 * el efecto de contrataciones o salidas masivas en un extremo del período.
 *
 * @param {number} salidas          - Cantidad de empleados que dejaron la empresa en el mes.
 * @param {number} headcountInicial - Número de empleados al inicio del mes.
 * @param {number} headcountFinal   - Número de empleados al cierre del mes.
 * @returns {number} Tasa de rotación en porcentaje, redondeada a 2 decimales.
 *
 * @example
 * // Empresa con 5 salidas, 100 empleados al inicio y 97 al cierre
 * calcularTasaRotacionMensual(5, 100, 97); // → 5.13
 */
function calcularTasaRotacionMensual(salidas, headcountInicial, headcountFinal) {
  // Validar que los argumentos sean números
  if (typeof salidas !== "number" || typeof headcountInicial !== "number" || typeof headcountFinal !== "number") {
    throw new Error("Todos los parámetros deben ser números");
  }

  // No se permiten valores negativos en ninguno de los tres parámetros
  if (salidas < 0 || headcountInicial < 0 || headcountFinal < 0) {
    throw new Error("salidas, headcountInicial y headcountFinal no pueden ser negativos");
  }

  // Las salidas no pueden superar el headcount inicial (no puede irse más gente de la que había)
  if (salidas > headcountInicial) {
    throw new Error("El número de salidas no puede superar el headcount inicial");
  }

  const headcountPromedio = (headcountInicial + headcountFinal) / 2;

  // Evitar división por cero si ambos headcounts son 0
  if (headcountPromedio === 0) {
    throw new Error("El headcount promedio del mes es 0; no es posible calcular la tasa de rotación");
  }

  const tasa = (salidas / headcountPromedio) * 100;

  return Math.round(tasa * 100) / 100;
}
