const UMBRALES = {
  TEMPERATURA: { fn: (v) => v > 35, msg: "TEMPERATURA alta" },
  HUMEDAD: { fn: (v) => v < 20, msg: "HUMEDAD baja" },
  CO2: { fn: (v) => v > 1000, msg: "CO2 alta" },
};

function calcularAlerta(tipo, valor) {
  const regla = UMBRALES[tipo];
  if (!regla) return null;
  return regla.fn(valor) ? regla.msg : null;
}

module.exports = { calcularAlerta };
