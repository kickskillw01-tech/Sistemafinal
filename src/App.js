import React, { useState, useMemo } from "react";
import {
  ChevronRight,
  ChevronDown,
  FileText,
  Info,
  Book,
  ArrowRight,
  ListTree,
  X,
  Layers,
  History,
  ArrowLeftRight,
  Download,
  FileCode,
  ExternalLink,
  FilePieChart,
  CheckCircle2,
  Search,
} from "lucide-react";

// --- DICCIONARIO DE TRADUCCIONES (UI) ---
const tDict = {
  es: {
    sysTitle: "Sistema de Clasificaciones",
    sysDesc: "Modelo GSIM v2.0",
    navHome: "Inicio",
    navHist: "Línea de Tiempo",
    navCorr: "Correspondencias",
    navModel: "Modelo GSIM",
    hTitle1: "Sistema de",
    hTitle2: "Clasificaciones Estadísticas",
    sysDescLong:
      "Plataforma centralizada e interactivo de Clasificaciones oficiales, diseñada para organizar y facilitar el acceso a las nomenclaturas adoptadas y adaptadas por el Sistema Estadístico Nacional.",
    m1: "Dominios",
    m2: "Familias Activas",
    m3: "Series Maestras",
    m4: "Estándar OCDE",
    defTitle: "Clasificaciones Estadísticas",
    defText:
      "Son herramientas que permiten organizar, de forma sistemática, elementos en categorías exhaustivas y mutuamente excluyentes, según el objeto de la clasificación y el nivel de detalle deseado.",
    objTitle: "Objetivos de las Clasificaciones:",
    obj1: "Garantizar la homogeneidad y comparabilidad de las estadísticas a nivel local, nacional e internacional.",
    obj2: "Servir como lenguaje común permitiendo que analistas, gobiernos y organismos internacionales entiendan la información de la misma manera.",
    obj3: "Facilitar el análisis de datos en ámbitos de interés público (como economía, mercado laboral, salud y educación).",
    contText:
      "El Sistema Estadístico Nacional (SEN) se fundamenta en el uso de clasificaciones normalizadas y adaptadas que garantizan la coherencia de la producción de datos en todo el país. Estas herramientas permiten que las diversas entidades que integran el sistema operen bajo estándares comunes, asegurando la comparabilidad de la información y el fortalecimiento de las estadísticas oficiales.",
    classTitle: "Catálogo de Clasificadores Estadísticos",
    histTitle: "Evolución y Versiones",
    histDesc:
      "Seleccione una versión de la línea de tiempo para explorar su estructura jerárquica.",
    vigente: "Vigente",
    historica: "Histórica",
    noHist: "No hay versiones registradas.",
    selSer: "Clasificador Estadístico",
    selVer: "Versión de la Serie",
    selLang: "Idioma de los Documentos",
    jerTitle: "Explorador del Clasificador",
    tabStruct: "Estructura Jerárquica",
    tabDocs: "Descargas y Recursos",
    tabCorr: "Tabla de Correspondencia",
    noVer: "Seleccione una versión para visualizar su contenido.",
    noData: "Aún no hay elementos jerárquicos cargados para esta versión.",
    docsFor: "Recursos Documentales de",
    noDocs: "No hay documentos disponibles en este idioma para esta versión.",
    corTitle: "Correspondencias asociadas",
    noCorr: "No se registran tablas de correspondencia para esta versión.",
    corDesc: "Mapeo entre revisiones con codificación visual de cardinalidad.",
    detTitle: "Detalles del Objeto",
    detLevelId: "Nivel",
    detDesc: "Notas Explicativas",
    detInc: "Comprende",
    detExc: "Esta clase excluye:",
    close: "Cerrar",
    back: "Volver al catálogo",
    btnDown: "Descargar",
    expExcel: "Exportar Excel",
    expCsv: "Exportar CSV",
  },
};

// --- BASE DE DATOS ESTRUCTURADA ---
const mockData = {
  series: [
    {
      id: "s_ciiu",
      name: "CIIU",
      fullName: "Clasificación Industrial Internacional Uniforme",
      description:
        "Clasificación Industrial Internacional Uniforme de todas las actividades económicas. Es un conjunto de categorías de actividades económicas. Constituye una herramienta básica, utilizada en una amplia gama de estadísticas, promoviendo el desarrollo de sistemas adecuados de estadísticas nacionales.",
      agency: "UNSD",
    },
    {
      id: "s_coicop",
      name: "CCIF / COICOP",
      fullName: "Clasificación del Consumo Individual por Finalidad",
      description:
        "Clasificación utilizada para categorizar los gastos de consumo individual de los hogares.",
      agency: "UNSD",
    },
    {
      id: "s_copni",
      name: "COPNI",
      fullName:
        "Clasificación de los Fines de las Instituciones sin Fines de Lucro al Servicio de los Hogares",
      description:
        "Clasificación de los fines de las instituciones sin fines de lucro al servicio de los hogares.",
      agency: "UNSD",
    },
    {
      id: "s_cpc",
      name: "CPC",
      fullName: "Clasificación Central de Productos",
      description: "Clasificación que agrupa todos los bienes y servicios.",
      agency: "UNSD",
    },
    {
      id: "s_sa",
      name: "SA",
      fullName: "Sistema Armonizado",
      description:
        "Nomenclatura internacional para la clasificación de productos de exportación e importación.",
      agency: "OMA",
    },
    {
      id: "s_ciuo",
      name: "CIUO",
      fullName: "Clasificación Internacional Uniforme de Ocupaciones",
      description: "Clasificación que organiza los empleos y ocupaciones.",
      agency: "OIT",
    },
    {
      id: "s_cine",
      name: "CINE",
      fullName: "Clasificación Internacional Normalizada de la Educación",
      description:
        "Marco para clasificar programas educativos y cualificaciones.",
      agency: "UNESCO",
    },
    {
      id: "s_cie",
      name: "CIE",
      fullName:
        "Clasificación Estadística Internacional de Enfermedades y Problemas Relacionados con la Salud",
      description:
        "Clasificación y codificación de enfermedades y una amplia variedad de signos, síntomas, hallazgos anormales.",
      agency: "OMS",
    },
    {
      id: "s_csi",
      name: "CSI",
      fullName: "Clasificación de Sectores Institucionales",
      description:
        "Agrupación de unidades institucionales con comportamiento económico similar.",
      agency: "SNA / UNSD",
    },
    {
      id: "s_cofog",
      name: "COFOG",
      fullName: "Clasificación de las Funciones del Gobierno",
      description:
        "Clasificación que desglosa el gasto público según su finalidad.",
      agency: "UNSD",
    },
    {
      id: "s_cuci",
      name: "CUCI",
      fullName: "Clasificación Uniforme de Comercio Internacional",
      description:
        "Clasificación para el análisis estadístico del comercio exterior.",
      agency: "UNSD",
    },
    {
      id: "s_ebops",
      name: "EBOPS",
      fullName: "Clasificación Ampliada de Servicios de Balanza de Pagos",
      description:
        "Desglose detallado de los servicios en las estadísticas de balanza de pagos.",
      agency: "FMI",
    },
    {
      id: "s_migs",
      name: "MIGs",
      fullName: "Principales Agrupaciones Industriales",
      description:
        "Agrupaciones de actividades industriales basadas en el uso final de sus productos.",
      agency: "Eurostat",
    },
    {
      id: "s_icse",
      name: "ICSE",
      fullName: "Clasificación Internacional por Situación en el Empleo",
      description:
        "Clasificación que categoriza a las personas según el tipo de contrato o empleo.",
      agency: "OIT",
    },
  ],
  versions: [
    {
      id: "v_ciiu2",
      seriesId: "s_ciiu",
      name: "CIIU Rev. 2",
      validFrom: "1968",
      status: "Histórica",
      docs: [
        {
          title: "CIIU Rev 2 Estructura y Notas",
          format: "PDF",
          size: "2.1 MB",
          lang: "es",
        },
      ],
    },
    {
      id: "v_ciiu3",
      seriesId: "s_ciiu",
      name: "CIIU Rev. 3",
      validFrom: "1989",
      status: "Histórica",
      docs: [
        {
          title: "Estructura CIIU Rev 3",
          format: "Excel",
          size: "1.5 MB",
          lang: "es",
        },
      ],
    },
    {
      id: "v_ciiu31",
      seriesId: "s_ciiu",
      name: "CIIU Rev. 3.1",
      validFrom: "2002",
      status: "Histórica",
      docs: [
        {
          title: "CIIU Rev 3.1 - Manual Completo",
          format: "PDF",
          size: "3.8 MB",
          lang: "es",
        },
      ],
    },
    {
      id: "v_ciiu4",
      seriesId: "s_ciiu",
      name: "CIIU Rev. 4",
      validFrom: "2008",
      status: "Vigente",
      docs: [
        {
          title: "Clasificador CIIU REV 4",
          format: "PDF",
          size: "5.0 MB",
          lang: "es",
          url: "https://cdn.www.gob.pe/uploads/document/file/4092744/Clasificaci%C3%B3n%20Industrial%20Internacional%20Uniforme%20de%20todas%20las%20actividades%20econ%C3%B3micas%20%28CIIU%20Revisi%C3%B3n%204%29.pdf.pdf?v=1675699241",
        },
        {
          title: "Estructura detallada CIIU Rev 4",
          format: "Excel",
          size: "2.5 MB",
          lang: "es",
        },
        {
          title: "Resolución Jefatural N.° 256-2009",
          format: "PDF",
          size: "1.2 MB",
          lang: "es",
        },
        {
          title: "Tabla de correspondencia CIIU Rev. 3.1 a Rev. 4",
          format: "Excel",
          size: "1.8 MB",
          lang: "es",
        },
        {
          title: "ISIC Rev 4 Detailed Structure",
          format: "Excel",
          size: "2.4 MB",
          lang: "en",
        },
        {
          title: "Explanatory Notes Manual",
          format: "PDF",
          size: "4.8 MB",
          lang: "en",
        },
        {
          title: "Correspondence table ISIC Rev. 3.1 to Rev. 4",
          format: "Excel",
          size: "1.7 MB",
          lang: "en",
        },
      ],
    },

    // CPC Versions
    {
      id: "v_cpc30",
      seriesId: "s_cpc",
      name: "CPC Ver. 3.0",
      validFrom: "2024",
      status: "Vigente",
      docs: [
        { title: "Introduction", format: "PDF", size: "1.2 MB", lang: "en" },
        {
          title: "Explanatory Notes",
          format: "PDF",
          size: "4.5 MB",
          lang: "en",
        },
        { title: "Structure only", format: "CSV", size: "800 KB", lang: "en" },
        {
          title: "Structure and Explanatory Notes",
          format: "Excel",
          size: "2.1 MB",
          lang: "en",
        },
        { title: "Introducción", format: "PDF", size: "1.2 MB", lang: "es" },
        {
          title: "Notas Explicativas",
          format: "PDF",
          size: "4.5 MB",
          lang: "es",
        },
        { title: "Estructura", format: "CSV", size: "800 KB", lang: "es" },
        {
          title: "Estructura y Notas",
          format: "Excel",
          size: "2.1 MB",
          lang: "es",
        },
      ],
    },
    {
      id: "v_cpc21",
      seriesId: "s_cpc",
      name: "CPC Ver. 2.1",
      validFrom: "2015",
      status: "Histórica",
      docs: [
        { title: "Readme", format: "PDF", size: "200 KB", lang: "en" },
        { title: "Manual", format: "PDF", size: "3.8 MB", lang: "en" },
        { title: "Structure", format: "Excel", size: "1.5 MB", lang: "en" },
        { title: "Léame", format: "PDF", size: "200 KB", lang: "es" },
        { title: "Manual", format: "PDF", size: "3.8 MB", lang: "es" },
        { title: "Estructura", format: "Excel", size: "1.5 MB", lang: "es" },
      ],
    },
    {
      id: "v_cpc20",
      seriesId: "s_cpc",
      name: "CPC Ver. 2",
      validFrom: "2008",
      status: "Histórica",
      docs: [
        { title: "Structure", format: "CSV", size: "700 KB", lang: "en" },
        { title: "Manual", format: "PDF", size: "3.5 MB", lang: "en" },
        { title: "Database", format: "Access", size: "5.0 MB", lang: "en" },
        { title: "Estructura", format: "CSV", size: "700 KB", lang: "es" },
        {
          title: "Base de datos",
          format: "Access",
          size: "5.0 MB",
          lang: "es",
        },
      ],
    },
    {
      id: "v_cpc11",
      seriesId: "s_cpc",
      name: "CPC Ver. 1.1",
      validFrom: "2002",
      status: "Histórica",
      docs: [
        { title: "Structure", format: "CSV", size: "600 KB", lang: "en" },
        { title: "Manual", format: "PDF", size: "3.2 MB", lang: "en" },
        { title: "Database", format: "Access", size: "4.5 MB", lang: "en" },
        { title: "Estructura", format: "CSV", size: "600 KB", lang: "es" },
        { title: "Manual", format: "PDF", size: "3.2 MB", lang: "es" },
        {
          title: "Base de datos",
          format: "Access",
          size: "4.5 MB",
          lang: "es",
        },
      ],
    },
    {
      id: "v_cpc10",
      seriesId: "s_cpc",
      name: "CPC Ver. 1.0",
      validFrom: "1998",
      status: "Histórica",
      docs: [
        { title: "Structure", format: "CSV", size: "500 KB", lang: "en" },
        { title: "Manual", format: "PDF", size: "3.0 MB", lang: "en" },
        { title: "Estructura", format: "CSV", size: "500 KB", lang: "es" },
        { title: "Manual", format: "PDF", size: "3.0 MB", lang: "es" },
      ],
    },

    // Other Default Versions
    {
      id: "v_coicop18",
      seriesId: "s_coicop",
      name: "COICOP 2018",
      validFrom: "2018",
      status: "Vigente",
      docs: [],
    },
    {
      id: "v_copni",
      seriesId: "s_copni",
      name: "COPNI",
      validFrom: "1999",
      status: "Vigente",
      docs: [],
    },
    {
      id: "v_sa22",
      seriesId: "s_sa",
      name: "SA 2022",
      validFrom: "2022",
      status: "Vigente",
      docs: [],
    },
    {
      id: "v_ciuo08",
      seriesId: "s_ciuo",
      name: "CIUO-08",
      validFrom: "2008",
      status: "Vigente",
      docs: [],
    },
    {
      id: "v_cine11",
      seriesId: "s_cine",
      name: "CINE 2011",
      validFrom: "2011",
      status: "Vigente",
      docs: [],
    },
    {
      id: "v_cie11",
      seriesId: "s_cie",
      name: "CIE-11",
      validFrom: "2022",
      status: "Vigente",
      docs: [],
    },
    {
      id: "v_csi",
      seriesId: "s_csi",
      name: "CSI (SCN 2008)",
      validFrom: "2008",
      status: "Vigente",
      docs: [],
    },
    {
      id: "v_cofog",
      seriesId: "s_cofog",
      name: "COFOG",
      validFrom: "1999",
      status: "Vigente",
      docs: [],
    },
    {
      id: "v_cuci4",
      seriesId: "s_cuci",
      name: "CUCI Rev. 4",
      validFrom: "2006",
      status: "Vigente",
      docs: [],
    },
    {
      id: "v_ebops10",
      seriesId: "s_ebops",
      name: "EBOPS 2010",
      validFrom: "2010",
      status: "Vigente",
      docs: [],
    },
    {
      id: "v_migs",
      seriesId: "s_migs",
      name: "MIGs",
      validFrom: "2001",
      status: "Vigente",
      docs: [],
    },
    {
      id: "v_icse18",
      seriesId: "s_icse",
      name: "ICSE-18",
      validFrom: "2018",
      status: "Vigente",
      docs: [],
    },
  ],
  levels: [
    { id: "l_sec", name: "Sección" },
    { id: "l_div", name: "División" },
    { id: "l_gru", name: "Grupo" },
    { id: "l_cla", name: "Clase" },
  ],
  elements: [
    // --- CIIU Rev 2 ---
    {
      id: "e_r2_1",
      versionId: "v_ciiu2",
      levelId: "l_sec",
      code: "1",
      title: "Agricultura, caza, silvicultura y pesca",
      desc: "Sección de agricultura y pesca.",
      children: ["e_r2_11"],
    },
    {
      id: "e_r2_11",
      versionId: "v_ciiu2",
      levelId: "l_div",
      code: "11",
      title: "Agricultura y caza",
      parentId: "e_r2_1",
      children: ["e_r2_111"],
    },
    {
      id: "e_r2_111",
      versionId: "v_ciiu2",
      levelId: "l_gru",
      code: "111",
      title: "Agricultura y producción ganadera",
      parentId: "e_r2_11",
      children: ["e_r2_1110"],
    },
    {
      id: "e_r2_1110",
      versionId: "v_ciiu2",
      levelId: "l_cla",
      code: "1110",
      title: "Agricultura y producción ganadera",
      parentId: "e_r2_111",
      desc: "Comprende la explotación de la tierra, la producción de cultivos y la cría de ganado.",
      includes: [
        "Cultivos de campo",
        "Plantaciones de árboles frutales",
        "Cría de ganado vacuno, ovino y porcino",
      ],
    },

    // --- CIIU Rev 3 ---
    {
      id: "e_r3_A",
      versionId: "v_ciiu3",
      levelId: "l_sec",
      code: "A",
      title: "Agricultura, caza y silvicultura",
      children: ["e_r3_01"],
    },
    {
      id: "e_r3_01",
      versionId: "v_ciiu3",
      levelId: "l_div",
      code: "01",
      title: "Agricultura, caza y actividades de servicios conexas",
      parentId: "e_r3_A",
      children: ["e_r3_011"],
    },
    {
      id: "e_r3_011",
      versionId: "v_ciiu3",
      levelId: "l_gru",
      code: "011",
      title:
        "Cultivo de cosechas; horticultura comercial; cultivo de hortalizas",
      parentId: "e_r3_01",
      children: ["e_r3_0111"],
    },
    {
      id: "e_r3_0111",
      versionId: "v_ciiu3",
      levelId: "l_cla",
      code: "0111",
      title: "Cultivo de cereales y otros cultivos no cultivados",
      parentId: "e_r3_011",
      desc: "Cultivo de cereales regulares y otros no clasificados.",
      includes: ["Trigo", "Maíz", "Cebada", "Papas"],
    },

    // --- CIIU Rev 3.1 ---
    {
      id: "e_r31_A",
      versionId: "v_ciiu31",
      levelId: "l_sec",
      code: "A",
      title: "Agricultura, caza y silvicultura",
      children: ["e_r31_01"],
    },
    {
      id: "e_r31_01",
      versionId: "v_ciiu31",
      levelId: "l_div",
      code: "01",
      title: "Agricultura, caza y actividades de servicios conexas",
      parentId: "e_r31_A",
      children: ["e_r31_011"],
    },
    {
      id: "e_r31_011",
      versionId: "v_ciiu31",
      levelId: "l_gru",
      code: "011",
      title:
        "Cultivo de cosechas; horticultura comercial; cultivo de hortalizas",
      parentId: "e_r31_01",
      children: ["e_r31_0111"],
    },
    {
      id: "e_r31_0111",
      versionId: "v_ciiu31",
      levelId: "l_cla",
      code: "0111",
      title: "Cultivo de cereales y otros cultivos no cultivados",
      parentId: "e_r31_011",
      desc: "Revisión menor de la clase 0111 con mayor especificación en leguminosas.",
      includes: ["Trigo", "Maíz", "Legumbres secas"],
    },

    // --- CIIU Rev 4 ---
    {
      id: "e_r4_A",
      versionId: "v_ciiu4",
      levelId: "l_sec",
      code: "A",
      title: "Agricultura, silvicultura y pesca",
      children: ["e_r4_01"],
    },
    {
      id: "e_r4_01",
      versionId: "v_ciiu4",
      levelId: "l_div",
      code: "01",
      title:
        "Producción agrícola y ganadera, caza y actividades de servicios conexas",
      parentId: "e_r4_A",
      children: ["e_r4_011"],
    },
    {
      id: "e_r4_011",
      versionId: "v_ciiu4",
      levelId: "l_gru",
      code: "011",
      title: "Cultivo de plantas no perennes",
      parentId: "e_r4_01",
      children: ["e_r4_0111"],
    },
    {
      id: "e_r4_0111",
      versionId: "v_ciiu4",
      levelId: "l_cla",
      code: "0111",
      title:
        "Cultivo de cereales (excepto arroz), leguminosas y semillas oleaginosas.",
      parentId: "e_r4_011",
      desc: "Esta clase incluye todas las formas de cultivo de cereales, leguminosas y semillas oleaginosas en campo abierto, incluyendo la agricultura ecológica y el cultivo de cultivos transgénicos. El cultivo de estos productos se suele combinar dentro de unidades agrícolas.",
      includes: [
        "Cultivo de cereales como: trigo, maíz para grano, sorgo, cebada, centeno, avena, mijo, otros cereales no clasificados en otra parte.",
        "Cultivo de leguminosas como: frijoles, habas, garbanzos, caupí, lentejas, altramuces, guisantes, guandú, otras leguminosas.",
        "Cultivo de semillas oleaginosas como: soja, cacahuetes, ricino, lino, mostaza, níger, colza, cártamo, sésamo, girasol, otras semillas oleaginosas.",
      ],
      excludes: ["El cultivo de maíz para forraje, ver 0119."],
    },

    // --- CPC 3.0 (Example) ---
    {
      id: "e_cpc3_0",
      versionId: "v_cpc30",
      levelId: "l_sec",
      code: "0",
      title: "Agricultura, silvicultura y productos de la pesca",
      children: ["e_cpc3_01"],
    },
    {
      id: "e_cpc3_01",
      versionId: "v_cpc30",
      levelId: "l_div",
      code: "01",
      title: "Productos de la agricultura",
      parentId: "e_cpc3_0",
    },
  ],
  correspondences: [
    {
      versionId: "v_ciiu4",
      revAnt: "0111",
      tituloAnt: "Cultivo de cereales y otros",
      revAct: "0111",
      tituloAct: "Cultivo de cereales (excepto arroz), leguminosas...",
      relacion: "1 a 1",
    },
    {
      versionId: "v_ciiu4",
      revAnt: "0112",
      tituloAnt: "Cultivo de hortalizas y legumbres",
      revAct: "0111",
      tituloAct: "Cultivo de cereales (excepto arroz), leguminosas...",
      relacion: "N a 1",
    },
    {
      versionId: "v_ciiu4",
      revAnt: "0113",
      tituloAnt: "Cultivo de frutas, nueces, plantas para bebidas...",
      revAct: "0121",
      tituloAct: "Cultivo de uvas",
      relacion: "1 a N",
    },
    {
      versionId: "v_ciiu4",
      revAnt: "0113",
      tituloAnt: "Cultivo de frutas, nueces, plantas para bebidas...",
      revAct: "0122",
      tituloAct: "Cultivo de frutas tropicales y subtropicales",
      relacion: "1 a N",
    },
    {
      versionId: "v_ciiu4",
      revAnt: "1511",
      tituloAnt: "Producción, procesamiento y conservación de carne",
      revAct: "1010",
      tituloAct: "Elaboración y conservación de carne",
      relacion: "1 a 1",
    },
    {
      versionId: "v_ciiu4",
      revAnt: "5010",
      tituloAnt: "Venta de vehículos automotores",
      revAct: "4510",
      tituloAct: "Venta de vehículos automotores",
      relacion: "1 a 1",
    },

    // CPC Correspondence
    {
      versionId: "v_cpc30",
      revAnt: "01111",
      tituloAnt: "Trigo (CPC 2.1)",
      revAct: "01111",
      tituloAct: "Trigo (CPC 3.0)",
      relacion: "1 a 1",
    },
  ],
};

export default function App() {
  const [lang, setLang] = useState("es");
  const [activeView, setActiveView] = useState("home");
  const [selectedSeries, setSelectedSeries] = useState(null);
  const [selectedVersion, setSelectedVersion] = useState(null);
  const [contentLang, setContentLang] = useState("es");

  const [explorerTab, setExplorerTab] = useState("estructura");
  const [selectedElement, setSelectedElement] = useState(null);

  const [expandedNodes, setExpandedNodes] = useState(
    new Set([
      "e_r2_1",
      "e_r2_11",
      "e_r2_111",
      "e_r3_A",
      "e_r3_01",
      "e_r3_011",
      "e_r31_A",
      "e_r31_01",
      "e_r31_011",
      "e_r4_A",
      "e_r4_01",
      "e_r4_011",
      "e_cpc3_0",
    ])
  );

  const t = tDict[lang];

  // Dashboard Stats
  const stats = useMemo(() => {
    return {
      total: mockData.series.length,
      vigentes: mockData.versions.filter((v) => v.status === "Vigente").length,
      historicas: mockData.versions.filter((v) => v.status === "Histórica")
        .length,
      correspondencias: mockData.correspondences.length,
    };
  }, []);

  const handleFilterSeries = (seriesId) => {
    setSelectedSeries(seriesId);
    const v = mockData.versions.find((ver) => ver.seriesId === seriesId);
    if (v) setSelectedVersion(v.id);
  };

  const handleSelectSeriesFromHome = (id) => {
    setSelectedSeries(id);
    setActiveView("serie-detalle");
    window.scrollTo(0, 0);
  };

  const handleSelectVersionFromTimeline = (vId) => {
    setSelectedVersion(vId);
    setActiveView("jerarquia");
    setExplorerTab("estructura");
    window.scrollTo(0, 0);
  };

  const toggleNode = (id) => {
    setExpandedNodes((prev) => {
      const n = new Set(prev);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });
  };

  const activeSeriesData = mockData.series.find((s) => s.id === selectedSeries);
  const activeVersionData = mockData.versions.find(
    (v) => v.id === selectedVersion
  );

  const currentDocs =
    activeVersionData?.docs?.filter((d) => d.lang === contentLang) || [];
  const currentCorrs =
    mockData.correspondences.filter((c) => c.versionId === selectedVersion) ||
    [];

  const openSearchSystem = () => {
    window.open(
      "https://proyectos.inei.gob.pe/ciiu/",
      "BuscadorCIIU",
      "width=1000,height=700,scrollbars=yes,resizable=yes"
    );
  };

  const TreeNode = ({ elementId }) => {
    const el = mockData.elements.find((e) => e.id === elementId);
    if (!el) return null;
    const hasChildren = el.children && el.children.length > 0;
    const isExpanded = expandedNodes.has(el.id);
    return (
      <div className="border-b border-slate-100 last:border-0 hover:bg-blue-50/30 transition-colors">
        <div
          className="flex items-center py-4 px-6 cursor-pointer group"
          onClick={() =>
            hasChildren ? toggleNode(el.id) : setSelectedElement(el)
          }
        >
          <div className="w-6 h-6 mr-2 flex items-center justify-center text-slate-400 group-hover:text-blue-600 transition-colors">
            {hasChildren ? (
              isExpanded ? (
                <ChevronDown size={18} />
              ) : (
                <ChevronRight size={18} />
              )
            ) : (
              <span className="w-4"></span>
            )}
          </div>
          <span className="font-mono text-blue-700 font-bold mr-4 bg-blue-50 px-2 py-0.5 rounded border border-blue-100 shrink-0">
            {el.code}
          </span>
          <span className="text-slate-700 font-medium flex-1">{el.title}</span>
          {!hasChildren && (
            <button className="px-3 py-1 bg-white border border-slate-200 text-slate-600 text-[11px] uppercase tracking-wider font-bold rounded-md opacity-0 group-hover:opacity-100 transition-opacity shadow-sm hover:bg-slate-50 hover:text-blue-700">
              Ver Notas
            </button>
          )}
        </div>
        {hasChildren && isExpanded && (
          <div className="flex flex-col bg-slate-50/30 pl-6 border-l-2 border-blue-100 ml-9 my-1">
            {el.children.map((childId) => (
              <TreeNode key={childId} elementId={childId} />
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
      {/* HEADER: SIN BOTON DE IDIOMAS */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div
            onClick={() => setActiveView("home")}
            className="flex items-center gap-4 cursor-pointer hover:opacity-80 transition-opacity"
          >
            <div className="bg-[#00427a] text-white px-4 py-1.5 rounded-lg font-black text-xl tracking-wider flex items-center gap-2 shadow-sm">
              <div className="w-2.5 h-2.5 bg-white rounded-full"></div> INEI
            </div>
            <div className="hidden lg:block border-l border-slate-200 pl-4">
              <h1 className="text-sm font-black text-slate-800 uppercase tracking-tight">
                {t.sysTitle}
              </h1>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest leading-none">
                {t.sysDesc}
              </p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-6 text-xs font-bold uppercase tracking-widest text-slate-500">
            <button
              onClick={() => setActiveView("home")}
              className={`hover:text-blue-600 ${
                activeView === "home"
                  ? "text-blue-600 border-b-2 border-blue-600 pb-1"
                  : ""
              }`}
            >
              {t.navHome}
            </button>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 lg:p-8">
        {/* VISTA 1: HOME (CARÁTULA) */}
        {activeView === "home" && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Banner con Dashboard dinámico */}
            <div className="bg-[#1a2b4c] text-white rounded-[2.5rem] p-10 lg:p-14 mb-8 shadow-2xl relative overflow-hidden flex flex-col md:flex-row gap-8 items-center">
              <div className="relative z-10 flex-1">
                <h2 className="text-4xl lg:text-5xl font-black mb-6 leading-tight tracking-tight">
                  {t.hTitle1} <br />
                  <span className="text-blue-400 italic">{t.hTitle2}</span>
                </h2>
                <p className="text-blue-100/80 text-lg mb-8 max-w-2xl leading-relaxed">
                  {t.sysDescLong}
                </p>

                <button
                  onClick={openSearchSystem}
                  className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-3 transition-colors shadow-lg"
                >
                  <Search size={20} /> Acceda al Sistema de Consulta CIIU
                </button>
              </div>

              <div className="relative z-10 w-full md:w-auto grid grid-cols-2 gap-4">
                <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl text-center">
                  <span className="block text-4xl font-black text-white mb-1">
                    {stats.total}
                  </span>
                  <span className="text-[10px] text-blue-200 font-bold uppercase tracking-widest">
                    Clasificadores
                    <br />
                    Totales
                  </span>
                </div>
                <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl text-center">
                  <span className="block text-4xl font-black text-emerald-400 mb-1">
                    {stats.vigentes}
                  </span>
                  <span className="text-[10px] text-blue-200 font-bold uppercase tracking-widest">
                    Versiones
                    <br />
                    Vigentes
                  </span>
                </div>
                <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl text-center">
                  <span className="block text-4xl font-black text-amber-400 mb-1">
                    {stats.historicas}
                  </span>
                  <span className="text-[10px] text-blue-200 font-bold uppercase tracking-widest">
                    Versiones
                    <br />
                    Históricas
                  </span>
                </div>
                <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl text-center">
                  <span className="block text-4xl font-black text-white mb-1">
                    {stats.correspondencias}
                  </span>
                  <span className="text-[10px] text-blue-200 font-bold uppercase tracking-widest">
                    Tablas de
                    <br />
                    Correspondencia
                  </span>
                </div>
              </div>

              <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-600/20 to-transparent pointer-events-none"></div>
            </div>

            <div className="bg-white rounded-3xl p-8 lg:p-12 mb-10 shadow-sm border border-slate-200">
              <div className="text-slate-600 text-[1.1rem] leading-relaxed space-y-5">
                <p>
                  <strong className="text-slate-800 block mb-2 text-xl">
                    {t.defTitle}
                  </strong>{" "}
                  {t.defText}
                </p>
                <div className="pt-2">
                  <p className="font-bold text-slate-800 mb-4">{t.objTitle}</p>
                  <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[t.obj1, t.obj2, t.obj3].map((obj, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 bg-slate-50 p-4 rounded-xl border border-slate-100"
                      >
                        <CheckCircle2
                          className="text-emerald-500 shrink-0 mt-1"
                          size={20}
                        />{" "}
                        <span className="text-sm font-medium">{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <h3 className="text-2xl font-black text-slate-800 mb-6 flex items-center gap-3">
              <ListTree className="text-blue-600" size={28} /> {t.classTitle}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {mockData.series.map((s) => (
                <div
                  key={s.id}
                  onClick={() => handleSelectSeriesFromHome(s.id)}
                  className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-blue-400 hover:shadow-lg transition-all cursor-pointer group flex flex-col h-full"
                >
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-2xl font-black text-[#1a2b4c] group-hover:text-blue-600">
                      {s.name}
                    </span>
                    <span className="text-[10px] font-black uppercase tracking-widest bg-slate-100 text-slate-500 px-3 py-1 rounded-md">
                      {s.agency}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-slate-600 leading-snug flex-1">
                    {s.fullName}
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-xs font-bold text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">
                    Explorar <ArrowRight size={14} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VISTA 2: DETALLE DEL CLASIFICADOR E HISTORIAL */}
        {activeView === "serie-detalle" && activeSeriesData && (
          <div className="animate-in fade-in duration-500">
            <button
              onClick={() => setActiveView("home")}
              className="flex items-center gap-2 text-blue-600 font-bold text-sm mb-6 hover:translate-x-[-4px] transition-transform"
            >
              <ArrowRight size={18} className="rotate-180" /> {t.back}
            </button>

            <div className="bg-white rounded-3xl p-8 lg:p-12 mb-8 border border-slate-200 shadow-sm">
              <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-6">
                <h2 className="text-4xl font-black text-slate-900">
                  {activeSeriesData.name}
                </h2>
                <span className="px-4 py-1.5 bg-blue-100 text-blue-700 rounded-xl text-xs font-black uppercase tracking-widest border border-blue-200">
                  {activeSeriesData.agency}
                </span>
              </div>

              <div className="p-6 bg-slate-50 rounded-2xl border-l-4 border-blue-600">
                <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">
                  Definición Oficial
                </h4>
                <p className="text-lg text-slate-700 font-medium leading-relaxed">
                  {activeSeriesData.description || activeSeriesData.fullName}
                </p>

                {/* Botón de Buscador de CIIU SOLO aparece si la serie es s_ciiu */}
                {activeSeriesData.id === "s_ciiu" && (
                  <div className="mt-6 pt-6 border-t border-slate-200">
                    <button
                      onClick={openSearchSystem}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors shadow-sm text-sm"
                    >
                      <Search size={16} /> Buscar en Sistema de Consulta CIIU
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-amber-100 text-amber-600 rounded-lg shadow-sm">
                <History size={24} />
              </div>
              <h3 className="text-2xl font-black text-slate-800">
                {t.histTitle}
              </h3>
            </div>

            <div className="relative py-10 px-4">
              <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-slate-200 transform md:-translate-x-1/2"></div>
              <div className="space-y-12">
                {mockData.versions
                  .filter((v) => v.seriesId === selectedSeries)
                  .sort((a, b) => b.validFrom.localeCompare(a.validFrom))
                  .map((ver, idx) => {
                    const isVigente = ver.status === "Vigente";
                    return (
                      <div
                        key={ver.id}
                        className={`relative flex flex-col md:flex-row items-start ${
                          idx % 2 === 0 ? "md:flex-row-reverse" : ""
                        }`}
                      >
                        <div
                          className={`absolute left-0 md:left-1/2 w-8 h-8 rounded-full border-4 border-white transform md:-translate-x-1/2 mt-6 z-10 shadow-md ${
                            isVigente ? "bg-blue-600" : "bg-slate-300"
                          }`}
                        ></div>
                        <div
                          className={`w-full md:w-1/2 pl-14 md:pl-0 ${
                            idx % 2 === 0
                              ? "md:pl-14"
                              : "md:pr-14 text-left md:text-right"
                          }`}
                        >
                          <div
                            onClick={() =>
                              handleSelectVersionFromTimeline(ver.id)
                            }
                            className={`p-6 rounded-[2rem] border-2 cursor-pointer transition-all hover:shadow-2xl hover:scale-[1.02] bg-white group ${
                              isVigente
                                ? "border-blue-500 shadow-blue-100 shadow-xl"
                                : "border-slate-200 shadow-sm"
                            }`}
                          >
                            <span
                              className={`text-3xl font-black block mb-2 ${
                                isVigente ? "text-blue-600" : "text-slate-400"
                              }`}
                            >
                              {ver.validFrom}
                            </span>
                            <h4 className="text-xl font-bold text-slate-800 mb-3">
                              {ver.name}
                            </h4>
                            <span
                              className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full border ${
                                isVigente
                                  ? "text-emerald-600 bg-emerald-50 border-emerald-100"
                                  : "text-slate-500 bg-slate-50 border-slate-200"
                              }`}
                            >
                              {ver.status}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          </div>
        )}

        {/* VISTA 3: JERARQUÍA Y RECURSOS CON FILTROS VERTICALES */}
        {activeView === "jerarquia" && activeVersionData && (
          <div className="animate-in fade-in duration-300 flex flex-col space-y-6">
            <button
              onClick={() => setActiveView("serie-detalle")}
              className="text-sm font-bold text-blue-600 flex items-center gap-2 hover:translate-x-[-4px] transition-transform w-fit"
            >
              <ArrowRight size={16} className="rotate-180" /> Volver a la línea
              de tiempo
            </button>

            {/* PANEL DE FILTROS VERTICAL (ÍNDICE) */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 lg:p-8">
              <h2 className="text-lg font-black text-slate-800 mb-6 flex items-center gap-2 border-b border-slate-100 pb-4">
                <Layers size={20} className="text-blue-600" /> Filtros de
                Exploración
              </h2>
              <div className="flex flex-col md:flex-row gap-6 items-end">
                <div className="w-full md:w-1/3">
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">
                    {t.selSer}
                  </label>
                  <select
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={selectedSeries}
                    onChange={(e) => handleFilterSeries(e.target.value)}
                  >
                    {mockData.series.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} - {s.fullName}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="w-full md:w-1/3">
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">
                    {t.selVer}
                  </label>
                  <select
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={selectedVersion}
                    onChange={(e) => setSelectedVersion(e.target.value)}
                  >
                    {mockData.versions
                      .filter((v) => v.seriesId === selectedSeries)
                      .map((v) => (
                        <option key={v.id} value={v.id}>
                          {v.name} ({v.status})
                        </option>
                      ))}
                  </select>
                </div>
                <div className="w-full md:w-1/3">
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">
                    {t.selLang}
                  </label>
                  <select
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={contentLang}
                    onChange={(e) => setContentLang(e.target.value)}
                  >
                    <option value="es">Español (ES)</option>
                    <option value="en">Inglés (EN)</option>
                  </select>
                </div>
              </div>

              {/* Botón de Buscador de CIIU dentro de Filtros */}
              {selectedSeries === "s_ciiu" && (
                <div className="mt-6 pt-6 border-t border-slate-100 flex justify-end">
                  <button
                    onClick={openSearchSystem}
                    className="bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-600 hover:text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 transition-colors shadow-sm text-sm"
                  >
                    <Search size={16} /> Acceda al Sistema de Consulta CIIU en
                    línea
                  </button>
                </div>
              )}
            </div>

            {/* CAJA PRINCIPAL CON LAS 3 PESTAÑAS */}
            <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden flex flex-col min-h-[60vh]">
              {/* TABS HEADER */}
              <div className="flex flex-wrap bg-slate-50 border-b border-slate-200 px-4 pt-4 gap-2">
                <button
                  onClick={() => setExplorerTab("estructura")}
                  className={`px-5 py-3 text-sm font-bold rounded-t-xl transition-all border-x border-t flex items-center gap-2 ${
                    explorerTab === "estructura"
                      ? "bg-white text-blue-700 border-slate-200 shadow-[0_4px_0_0_#ffffff]"
                      : "bg-transparent text-slate-500 border-transparent hover:bg-slate-100"
                  }`}
                >
                  <ListTree size={16} /> {t.tabStruct}
                </button>
                <button
                  onClick={() => setExplorerTab("documentos")}
                  className={`px-5 py-3 text-sm font-bold rounded-t-xl transition-all border-x border-t flex items-center gap-2 ${
                    explorerTab === "documentos"
                      ? "bg-white text-blue-700 border-slate-200 shadow-[0_4px_0_0_#ffffff]"
                      : "bg-transparent text-slate-500 border-transparent hover:bg-slate-100"
                  }`}
                >
                  <Book size={16} /> {t.tabDocs}
                </button>
                <button
                  onClick={() => setExplorerTab("correspondencia")}
                  className={`px-5 py-3 text-sm font-bold rounded-t-xl transition-all border-x border-t flex items-center gap-2 ${
                    explorerTab === "correspondencia"
                      ? "bg-white text-blue-700 border-slate-200 shadow-[0_4px_0_0_#ffffff]"
                      : "bg-transparent text-slate-500 border-transparent hover:bg-slate-100"
                  }`}
                >
                  <ArrowLeftRight size={16} /> {t.tabCorr}
                </button>
              </div>

              {/* TAB CONTENT */}
              <div className="flex-1 overflow-y-auto bg-white p-2">
                {/* 1. Estructura Jerárquica */}
                {explorerTab === "estructura" && (
                  <div className="divide-y divide-slate-100">
                    {mockData.elements.filter(
                      (el) => el.versionId === selectedVersion && !el.parentId
                    ).length > 0 ? (
                      mockData.elements
                        .filter(
                          (el) =>
                            el.versionId === selectedVersion && !el.parentId
                        )
                        .map((root) => (
                          <TreeNode key={root.id} elementId={root.id} />
                        ))
                    ) : (
                      <div className="text-center py-16 text-slate-400">
                        <Info size={40} className="mx-auto mb-4 opacity-30" />
                        <p>{t.noData}</p>
                      </div>
                    )}
                  </div>
                )}

                {/* 2. Descargas y Recursos */}
                {explorerTab === "documentos" && (
                  <div className="p-8">
                    <h3 className="text-lg font-bold text-slate-800 mb-6">
                      {t.docsFor} {activeVersionData.name} (
                      {contentLang.toUpperCase()})
                    </h3>
                    {currentDocs.length > 0 ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {currentDocs.map((doc, idx) => (
                          <div
                            key={idx}
                            className="flex items-center justify-between p-4 bg-slate-50 border border-slate-200 rounded-2xl group hover:border-blue-400 hover:shadow-md transition-all"
                          >
                            <div className="flex items-center gap-4">
                              <div className="p-3 bg-white rounded-xl shadow-sm border border-slate-100">
                                {doc.format === "CSV" ? (
                                  <FileCode className="text-emerald-500" />
                                ) : doc.format === "Access" ? (
                                  <Database className="text-purple-600" />
                                ) : (
                                  <FilePieChart className="text-blue-500" />
                                )}
                              </div>
                              <div>
                                <p className="font-bold text-slate-700 text-sm">
                                  {doc.title}
                                </p>
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                  {doc.format} · {doc.size}
                                </span>
                              </div>
                            </div>
                            {/* Lógica para renderizar un <a> si tiene URL, o un <button> si no la tiene */}
                            {doc.url ? (
                              <a
                                href={doc.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold text-blue-600 flex items-center gap-2 hover:bg-blue-600 hover:text-white transition-colors"
                              >
                                {t.btnDown} <Download size={14} />
                              </a>
                            ) : (
                              <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold text-blue-600 flex items-center gap-2 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                {t.btnDown} <Download size={14} />
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-12 text-slate-400 bg-slate-50 rounded-2xl border border-slate-100 border-dashed">
                        <p>{t.noDocs}</p>
                      </div>
                    )}
                  </div>
                )}

                {/* 3. Tabla de Correspondencia */}
                {explorerTab === "correspondencia" && (
                  <div className="p-8">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                      <h3 className="text-lg font-bold text-slate-800">
                        {t.corTitle}
                        {activeSeriesData?.name === "CIIU"
                          ? ": CIIU Rev. 3 / 3.1 ➔ CIIU Rev. 4"
                          : ""}
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        <button className="px-4 py-2 bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 rounded-lg text-xs font-bold flex items-center gap-2 transition-colors">
                          <Download size={14} /> {t.expExcel}
                        </button>
                        <button className="px-4 py-2 bg-slate-100 text-slate-700 border border-slate-200 hover:bg-slate-200 rounded-lg text-xs font-bold flex items-center gap-2 transition-colors">
                          <Download size={14} /> {t.expCsv}
                        </button>
                      </div>
                    </div>

                    {currentCorrs.length > 0 ? (
                      <div className="space-y-4">
                        {currentCorrs.map((item, idx) => (
                          <div
                            key={idx}
                            className="bg-slate-50 p-5 rounded-2xl border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4"
                          >
                            <div className="flex-1 w-full text-center md:text-left bg-white p-3 rounded-xl border border-slate-100">
                              <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">
                                Cód. Origen
                              </span>
                              <span className="font-mono font-black text-slate-700 mr-2 bg-slate-100 px-2 py-0.5 rounded">
                                {item.revAnt}
                              </span>
                              <span className="text-sm font-semibold text-slate-600">
                                {item.tituloAnt}
                              </span>
                            </div>
                            <div className="px-4 flex flex-col items-center justify-center shrink-0">
                              <ArrowRight className="text-blue-400 mb-1" />
                              <span className="text-[10px] font-black bg-blue-100 text-blue-800 px-3 py-1 rounded-full uppercase tracking-wider">
                                {item.relacion}
                              </span>
                            </div>
                            <div className="flex-1 w-full text-center md:text-right bg-white p-3 rounded-xl border border-slate-100 border-l-4 border-l-blue-400">
                              <span className="text-[10px] font-bold text-blue-400 uppercase block mb-1">
                                Cód. Destino
                              </span>
                              <span className="text-sm font-semibold text-slate-800 mr-2">
                                {item.tituloAct}
                              </span>
                              <span className="font-mono font-black text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
                                {item.revAct}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-12 text-slate-400 bg-slate-50 rounded-2xl border border-slate-100 border-dashed">
                        <p>{t.noCorr}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* MODAL DETALLES (NOTAS EXPLICATIVAS) */}
      {selectedElement && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-4xl overflow-hidden flex flex-col">
            <div className="flex justify-between items-center p-6 border-b bg-slate-50">
              <h2 className="font-black text-slate-500 uppercase tracking-widest text-[10px] flex items-center gap-2">
                <Info size={14} /> {t.detTitle}
              </h2>
              <button
                onClick={() => setSelectedElement(null)}
                className="p-2 hover:bg-slate-200 rounded-full transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-8 md:p-10 space-y-8 overflow-y-auto max-h-[75vh]">
              <div className="flex flex-col md:flex-row items-start gap-6">
                <span className="text-4xl font-mono font-black text-blue-600 bg-blue-50 px-5 py-3 rounded-2xl border-2 border-blue-100 shadow-sm shrink-0">
                  {selectedElement.code}
                </span>
                <div>
                  <span className="text-[10px] font-black uppercase text-blue-500 tracking-widest mb-1.5 block">
                    Nivel:{" "}
                    {mockData.levels.find(
                      (l) => l.id === selectedElement.levelId
                    )?.name || "Clase"}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-black text-slate-900 leading-tight">
                    {selectedElement.title}
                  </h3>
                </div>
              </div>

              {/* Notas Explicativas Generales */}
              <div>
                <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-3 border-b border-slate-100 pb-2">
                  {t.detDesc}
                </h4>
                <p className="text-base md:text-lg text-slate-700 leading-relaxed font-medium">
                  {selectedElement.desc ||
                    "No hay notas explicativas registradas para esta categoría."}
                </p>
              </div>

              {/* Inclusiones y Exclusiones */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
                {selectedElement.includes &&
                  selectedElement.includes.length > 0 && (
                    <div className="bg-[#f0fdf4] border border-[#bbf7d0] p-6 rounded-2xl h-full">
                      <h4 className="text-[11px] font-black text-emerald-700 uppercase tracking-widest mb-3">
                        {t.detInc}
                      </h4>
                      <ul className="list-disc list-outside ml-5 space-y-1.5 text-sm md:text-base text-emerald-900">
                        {selectedElement.includes.map((item, i) => (
                          <li key={i} className="pl-2">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                {selectedElement.excludes &&
                  selectedElement.excludes.length > 0 && (
                    <div className="bg-[#fef2f2] border border-[#fecaca] p-6 rounded-2xl h-full">
                      <h4 className="text-[11px] font-black text-red-700 uppercase tracking-widest mb-3">
                        {t.detExc}
                      </h4>
                      <ul className="list-disc list-outside ml-5 space-y-1.5 text-sm md:text-base text-red-900">
                        {selectedElement.excludes.map((item, i) => (
                          <li key={i} className="pl-2">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
              </div>
            </div>

            <div className="p-6 border-t border-slate-200 bg-slate-50 text-right">
              <button
                onClick={() => setSelectedElement(null)}
                className="px-8 py-2.5 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-colors shadow-md"
              >
                {t.close}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
