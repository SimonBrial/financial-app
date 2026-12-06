export interface VenezuelanBankColors {
  primary: string;
  secondary: string;
  accent?: string;
  gradient: [string, string, ...string[]];
  text: string;
}

export interface VenezuelanBank {
  code: string;
  name: string;
  shortName: string;
  colors: VenezuelanBankColors;
}

/**
 * Catálogo oficial de bancos de Venezuela (códigos SUDEBAN)
 * con su nombre comercial, sigla y paleta de colores corporativos.
 */
export const VENEZUELAN_BANKS: VenezuelanBank[] = [
  {
    code: "0001",
    name: "Banco Central de Venezuela",
    shortName: "BCV",
    colors: {
      primary: "#003366",
      secondary: "#C5A059",
      gradient: ["#003366", "#C5A059"],
      text: "#FFFFFF",
    },
  },
  {
    code: "0102",
    name: "Banco de Venezuela",
    shortName: "BDV",
    colors: {
      primary: "#E30613",
      secondary: "#003DA5",
      gradient: ["#E30613", "#003DA5"],
      text: "#FFFFFF",
    },
  },
  {
    code: "0104",
    name: "Banco Venezolano de Crédito",
    shortName: "BVC",
    colors: {
      primary: "#003865",
      secondary: "#8C734B",
      gradient: ["#003865", "#8C734B"],
      text: "#FFFFFF",
    },
  },
  {
    code: "0105",
    name: "Mercantil Banco",
    shortName: "Mercantil",
    colors: {
      primary: "#004A99",
      secondary: "#FF6600",
      accent: "#FFCC00",
      gradient: ["#004A99", "#FF6600"],
      text: "#FFFFFF",
    },
  },
  {
    code: "0108",
    name: "BBVA Provincial",
    shortName: "Provincial",
    colors: {
      primary: "#004481",
      secondary: "#072146",
      accent: "#2DCCCD",
      gradient: ["#004481", "#072146"],
      text: "#FFFFFF",
    },
  },
  {
    code: "0114",
    name: "Bancaribe",
    shortName: "Bancaribe",
    colors: {
      primary: "#00A19A",
      secondary: "#005A70",
      accent: "#78BE20",
      gradient: ["#00A19A", "#005A70"],
      text: "#FFFFFF",
    },
  },
  {
    code: "0115",
    name: "Banco Exterior",
    shortName: "Exterior",
    colors: {
      primary: "#003A70",
      secondary: "#00A3E0",
      gradient: ["#003A70", "#00A3E0"],
      text: "#FFFFFF",
    },
  },
  {
    code: "0128",
    name: "Banco Caroní",
    shortName: "Caroní",
    colors: {
      primary: "#005596",
      secondary: "#00AEEF",
      accent: "#F7941D",
      gradient: ["#005596", "#00AEEF"],
      text: "#FFFFFF",
    },
  },
  {
    code: "0134",
    name: "Banesco",
    shortName: "Banesco",
    colors: {
      primary: "#007A33",
      secondary: "#003B71",
      gradient: ["#007A33", "#003B71"],
      text: "#FFFFFF",
    },
  },
  {
    code: "0137",
    name: "Banco Sofitasa",
    shortName: "Sofitasa",
    colors: {
      primary: "#006837",
      secondary: "#003D29",
      accent: "#FDB913",
      gradient: ["#006837", "#003D29"],
      text: "#FFFFFF",
    },
  },
  {
    code: "0138",
    name: "Banco Plaza",
    shortName: "Plaza",
    colors: {
      primary: "#006633",
      secondary: "#004225",
      accent: "#F58220",
      gradient: ["#006633", "#004225"],
      text: "#FFFFFF",
    },
  },
  {
    code: "0146",
    name: "Banco de la Gente Emprendedora",
    shortName: "Bangente",
    colors: {
      primary: "#F37021",
      secondary: "#004B87",
      gradient: ["#F37021", "#004B87"],
      text: "#FFFFFF",
    },
  },
  {
    code: "0151",
    name: "Banco Fondo Común",
    shortName: "BFC",
    colors: {
      primary: "#0033A0",
      secondary: "#E4002B",
      gradient: ["#0033A0", "#E4002B"],
      text: "#FFFFFF",
    },
  },
  {
    code: "0156",
    name: "100% Banco",
    shortName: "100% Banco",
    colors: {
      primary: "#E30613",
      secondary: "#1D1D1B",
      gradient: ["#E30613", "#1D1D1B"],
      text: "#FFFFFF",
    },
  },
  {
    code: "0157",
    name: "DelSur Banco Universal",
    shortName: "DelSur",
    colors: {
      primary: "#004B8D",
      secondary: "#F58220",
      gradient: ["#004B8D", "#F58220"],
      text: "#FFFFFF",
    },
  },
  {
    code: "0163",
    name: "Banco del Tesoro",
    shortName: "Tesoro",
    colors: {
      primary: "#005DAA",
      secondary: "#E30613",
      accent: "#FFD100",
      gradient: ["#005DAA", "#E30613"],
      text: "#FFFFFF",
    },
  },
  {
    code: "0166",
    name: "Banco Agrícola de Venezuela",
    shortName: "BAV",
    colors: {
      primary: "#2E7D32",
      secondary: "#F9A825",
      gradient: ["#2E7D32", "#F9A825"],
      text: "#FFFFFF",
    },
  },
  {
    code: "0168",
    name: "Bancrecer",
    shortName: "Bancrecer",
    colors: {
      primary: "#004A99",
      secondary: "#7AC143",
      gradient: ["#004A99", "#7AC143"],
      text: "#FFFFFF",
    },
  },
  {
    code: "0169",
    name: "R4 Banco Microfinanciero (Mi Banco)",
    shortName: "R4 / Mi Banco",
    colors: {
      primary: "#0072CE",
      secondary: "#003B73",
      accent: "#00C389",
      gradient: ["#0072CE", "#003B73"],
      text: "#FFFFFF",
    },
  },
  {
    code: "0171",
    name: "Banco Activo",
    shortName: "Activo",
    colors: {
      primary: "#0055A5",
      secondary: "#F37021",
      gradient: ["#0055A5", "#F37021"],
      text: "#FFFFFF",
    },
  },
  {
    code: "0172",
    name: "Bancamiga",
    shortName: "Bancamiga",
    colors: {
      primary: "#00A651",
      secondary: "#004B87",
      accent: "#7AC143",
      gradient: ["#00A651", "#004B87"],
      text: "#FFFFFF",
    },
  },
  {
    code: "0173",
    name: "Banco Internacional de Desarrollo",
    shortName: "B.I.D",
    colors: {
      primary: "#004B87",
      secondary: "#1B365D",
      accent: "#009ADE",
      gradient: ["#004B87", "#1B365D"],
      text: "#FFFFFF",
    },
  },
  {
    code: "0174",
    name: "Banplus",
    shortName: "Banplus",
    colors: {
      primary: "#003399",
      secondary: "#00A9E0",
      accent: "#8DC63F",
      gradient: ["#003399", "#00A9E0"],
      text: "#FFFFFF",
    },
  },
  {
    code: "0175",
    name: "Banco Digital de los Trabajadores",
    shortName: "BDT",
    colors: {
      primary: "#005EB8",
      secondary: "#002B5C",
      accent: "#E30613",
      gradient: ["#005EB8", "#002B5C"],
      text: "#FFFFFF",
    },
  },
  {
    code: "0177",
    name: "Banco de la Fuerza Armada Nacional Bolivariana",
    shortName: "BANFANB",
    colors: {
      primary: "#1B4D3E",
      secondary: "#C8102E",
      accent: "#D4AF37",
      gradient: ["#1B4D3E", "#C8102E"],
      text: "#FFFFFF",
    },
  },
  {
    code: "0178",
    name: "N58 Banco Digital",
    shortName: "N58",
    colors: {
      primary: "#0F172A",
      secondary: "#00C2FF",
      accent: "#2563EB",
      gradient: ["#0F172A", "#00C2FF"],
      text: "#FFFFFF",
    },
  },
  {
    code: "0191",
    name: "Banco Nacional de Crédito",
    shortName: "BNC",
    colors: {
      primary: "#003A70",
      secondary: "#F58220",
      gradient: ["#003A70", "#F58220"],
      text: "#FFFFFF",
    },
  },
];

/** Acceso rápido por código bancario de 4 dígitos (ej: "0134" -> Banesco) */
export const VENEZUELAN_BANKS_BY_CODE: Record<string, VenezuelanBank> =
  VENEZUELAN_BANKS.reduce(
    (acc, bank) => {
      acc[bank.code] = bank;
      return acc;
    },
    {} as Record<string, VenezuelanBank>,
  );

/** Busca un banco por código SUDEBAN, nombre o sigla (insensible a mayúsculas) */
export function getVenezuelanBank(query: string): VenezuelanBank | undefined {
  const normalized = query.trim().toLowerCase();
  return VENEZUELAN_BANKS.find(
    (bank) =>
      bank.code === normalized ||
      bank.shortName.toLowerCase() === normalized ||
      bank.name.toLowerCase() === normalized,
  );
}
