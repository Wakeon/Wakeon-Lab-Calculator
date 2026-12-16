(function () {
  "use strict";

  const translations = {
    fr: {
      navCalculator: "Calculatrice", navGraph: "Graphiques", navGeometry: "Géométrie", navStatistics: "Statistiques", navCurrency: "Devises", navScanner: "Scanner & résoudre",
      eyebrow: "VOTRE ESPACE MATHÉMATIQUE", headline: "Les maths, <span>sans limites.</span>", subheadline: "Du calcul rapide à l’exploration scientifique, tout au même endroit.",
      workspace: "ESPACE DE TRAVAIL", scientificCalculator: "Calculatrice scientifique", expression: "EXPRESSION", result: "Résultat", keyboardHint: "Entrée pour calculer · fonctions accessibles au clavier",
      recent: "RÉCENT", history: "Historique", clear: "Effacer", emptyHistory: "Vos calculs apparaîtront ici.", localHistory: "Historique conservé sur cet appareil",
      engineNote: "Calculs scientifiques propulsés par Math.js · Les expressions sont évaluées localement dans votre navigateur.",
      visualize: "VISUALISER", functionPlotter: "Traceur de fonctions", functionOfX: "FONCTION f(x)", plot: "Tracer la courbe", xMin: "x minimum", xMax: "x maximum", graphDegrees: "Angles en degrés",
      graphHelp: "Exemples : x^2 - 3*x, cos(x), exp(-x^2), 1/x. Utilisez x comme variable.", measure: "MESURER", geometryTools: "Géométrie & mesures",
      chooseShape: "CHOISIR UNE FORME", rectangle: "Rectangle", circle: "Cercle", triangle: "Triangle", cube: "Cube", sphere: "Sphère", cylinder: "Cylindre", calculateMeasure: "Calculer les mesures",
      area: "Aire", perimeter: "Périmètre", volume: "Volume", squareUnits: "unités²", linearUnits: "unités", cubicUnits: "unités³", geometryHelp: "Saisissez les dimensions dans la même unité pour obtenir des mesures cohérentes.",
      measureOne: "Aire", measureTwo: "Périmètre", measureThree: "Volume", length: "Longueur", width: "Largeur", radius: "Rayon", sideA: "Côté a", sideB: "Côté b", sideC: "Côté c", side: "Côté", height: "Hauteur",
      analyze: "ANALYSER", statisticalTools: "Outils statistiques", dataset: "JEU DE DONNÉES", dataHelp: "Séparez les valeurs par des espaces, des virgules ou des points-virgules.",
      analyzeData: "Analyser les données", count: "Effectif", mean: "Moyenne", median: "Médiane", stdDev: "Écart-type", minimum: "Minimum", maximum: "Maximum", q1: "1er quartile", q3: "3e quartile",
      exchange: "CONVERTIR", currencyTitle: "Convertisseur de devises", amount: "MONTANT", fromCurrency: "DE", toCurrency: "VERS", convert: "Convertir", convertedAmount: "MONTANT CONVERTI",
      currencyLoading: "Chargement des taux de change…", currencyUpdated: "{count} devises · taux de référence mis à jour {date}.", currencyUnavailable: "Impossible de charger le taux de change. Vérifiez votre connexion, puis réessayez.",
      currencyInvalid: "Saisissez un montant valide, supérieur ou égal à zéro.", currencyPairUnavailable: "Ce taux de change n’est pas disponible pour le moment.", currencySame: "Même devise · taux 1:1.", currencyHelp: "Taux de référence indicatifs, mis à jour quotidiennement. Une connexion Internet est nécessaire.",
      importSolve: "IMPORTER & RÉSOUDRE", scanTitle: "Scanner un exercice", dropFile: "Choisissez un fichier à analyser", fileTypes: "Images, PDF ou fichier texte · traitement local", chooseFile: "Parcourir les fichiers",
      scanReady: "En attente d’un fichier", extractedText: "TEXTE EXTRAIT / ÉNONCÉ", findSolutions: "Rechercher des solutions", privacy: "Vos fichiers sont analysés localement dans votre navigateur ; ils ne sont pas envoyés à un serveur.",
      footerNote: "Explorer · comprendre · calculer", dimension: "Dimension", invalidExpression: "Expression invalide. Vérifiez la syntaxe.", mathUnavailable: "Le moteur mathématique n’est pas chargé. Vérifiez votre connexion Internet et rechargez la page.",
      graphUnavailable: "Le moteur de graphiques n’est pas chargé. Vérifiez votre connexion Internet.", graphInvalid: "Fonction ou intervalle invalide.", enterData: "Entrez au moins une valeur numérique valide.", positiveDimensions: "Toutes les dimensions doivent être des nombres positifs.", triangleInvalid: "Ces côtés ne forment pas un triangle valide.",
      readingFile: "Lecture du fichier…", extractingPdf: "Extraction du texte du PDF…", scanningImage: "Reconnaissance du texte de l’image…", fileLoaded: "Fichier chargé. Vérifiez le texte, puis recherchez les solutions.",
      fileError: "Impossible de lire ce fichier. Essayez un fichier texte, une image ou un PDF.", emptyProblem: "Saisissez ou importez un énoncé avant de chercher les solutions.", noEquations: "Aucune équation reconnue. Vous pouvez coller une équation contenant x, par exemple : x^2 - 4 = 0.",
      equationsFound: "Équation(s) analysée(s) :", noRoots: "Aucune racine réelle trouvée dans l’intervalle testé (-100 à 100).", roots: "Solution(s) approchée(s)", unrecognizedEquation: "Impossible de résoudre cette équation numériquement.", equationFormat: "Format d’équation non reconnu", footerCount: "valeur(s)", standardDeviation: "Écart-type (population)", OCRUnavailable: "Le moteur OCR n’est pas chargé. Vous pouvez coller le texte de l’énoncé manuellement.",
      loadingOCR: "Chargement de la reconnaissance optique…", pdfPageLimit: "Seule la première page PDF est utilisée pour la reconnaissance d’image.", recognizePage: "Reconnaissance de la première page PDF…"
    },
    en: {
      navCalculator: "Calculator", navGraph: "Graphs", navGeometry: "Geometry", navStatistics: "Statistics", navCurrency: "Currency", navScanner: "Scan & solve",
      eyebrow: "YOUR MATHEMATICS WORKSPACE", headline: "Math, <span>without limits.</span>", subheadline: "From quick calculations to scientific exploration, all in one place.",
      workspace: "WORKSPACE", scientificCalculator: "Scientific calculator", expression: "EXPRESSION", result: "Result", keyboardHint: "Press Enter to calculate · type functions with your keyboard",
      recent: "RECENT", history: "History", clear: "Clear", emptyHistory: "Your calculations will appear here.", localHistory: "History is stored on this device",
      engineNote: "Scientific calculations powered by Math.js · Expressions are evaluated locally in your browser.",
      visualize: "VISUALIZE", functionPlotter: "Function plotter", functionOfX: "FUNCTION f(x)", plot: "Plot function", xMin: "x minimum", xMax: "x maximum", graphDegrees: "Angles in degrees",
      graphHelp: "Examples: x^2 - 3*x, cos(x), exp(-x^2), 1/x. Use x as the variable.", measure: "MEASURE", geometryTools: "Geometry & measures",
      chooseShape: "CHOOSE A SHAPE", rectangle: "Rectangle", circle: "Circle", triangle: "Triangle", cube: "Cube", sphere: "Sphere", cylinder: "Cylinder", calculateMeasure: "Calculate measures",
      area: "Area", perimeter: "Perimeter", volume: "Volume", squareUnits: "units²", linearUnits: "units", cubicUnits: "units³", geometryHelp: "Enter dimensions in the same unit for consistent measurements.",
      measureOne: "Area", measureTwo: "Perimeter", measureThree: "Volume", length: "Length", width: "Width", radius: "Radius", sideA: "Side a", sideB: "Side b", sideC: "Side c", side: "Side", height: "Height",
      analyze: "ANALYZE", statisticalTools: "Statistical tools", dataset: "DATASET", dataHelp: "Separate values with spaces, commas, or semicolons.",
      analyzeData: "Analyze data", count: "Count", mean: "Mean", median: "Median", stdDev: "Std. deviation", minimum: "Minimum", maximum: "Maximum", q1: "1st quartile", q3: "3rd quartile",
      exchange: "CONVERT", currencyTitle: "Currency converter", amount: "AMOUNT", fromCurrency: "FROM", toCurrency: "TO", convert: "Convert", convertedAmount: "CONVERTED AMOUNT",
      currencyLoading: "Loading exchange rates…", currencyUpdated: "{count} currencies · reference rates updated {date}.", currencyUnavailable: "Could not load the exchange rate. Check your connection and try again.",
      currencyInvalid: "Enter a valid amount greater than or equal to zero.", currencyPairUnavailable: "This exchange rate is currently unavailable.", currencySame: "Same currency · 1:1 rate.", currencyHelp: "Indicative reference rates, updated daily. An internet connection is required.",
      importSolve: "IMPORT & SOLVE", scanTitle: "Scan a problem", dropFile: "Choose a file to analyze", fileTypes: "Images, PDF or text file · processed locally", chooseFile: "Browse files",
      scanReady: "Waiting for a file", extractedText: "EXTRACTED TEXT / PROBLEM", findSolutions: "Find solutions", privacy: "Your files are analyzed locally in your browser; they are not sent to a server.",
      footerNote: "Explore · understand · calculate", dimension: "Dimension", invalidExpression: "Invalid expression. Check the syntax.", mathUnavailable: "The math engine did not load. Check your internet connection and reload the page.",
      graphUnavailable: "The graphing engine did not load. Check your internet connection.", graphInvalid: "Invalid function or interval.", enterData: "Enter at least one valid numeric value.", positiveDimensions: "All dimensions must be positive numbers.", triangleInvalid: "These side lengths do not form a valid triangle.",
      readingFile: "Reading file…", extractingPdf: "Extracting PDF text…", scanningImage: "Recognizing text in image…", fileLoaded: "File loaded. Review the text, then find solutions.",
      fileError: "Could not read this file. Try a text file, image, or PDF.", emptyProblem: "Enter or upload a problem before searching for solutions.", noEquations: "No equations detected. Paste an equation containing x, for example: x^2 - 4 = 0.",
      equationsFound: "Equation(s) analyzed:", noRoots: "No real roots found in the tested interval (-100 to 100).", roots: "Approximate solution(s)", unrecognizedEquation: "Could not solve this equation numerically.", equationFormat: "Unrecognized equation format", footerCount: "value(s)", standardDeviation: "Standard deviation (population)", OCRUnavailable: "The OCR engine did not load. You can paste the problem text manually.",
      loadingOCR: "Loading optical character recognition…", pdfPageLimit: "Only the first PDF page is used for image recognition.", recognizePage: "Recognizing first PDF page…"
    }
  };

  let language = "fr";
  let angleMode = "DEG";
  const currencyList = [
    ["USD", "Dollar américain", "US dollar"], ["EUR", "Euro", "Euro"], ["GBP", "Livre sterling", "Pound sterling"],
    ["CDF", "Franc congolais", "Congolese franc"], ["XAF", "Franc CFA (BEAC)", "Central African CFA franc"], ["XOF", "Franc CFA (BCEAO)", "West African CFA franc"],
    ["CAD", "Dollar canadien", "Canadian dollar"], ["AUD", "Dollar australien", "Australian dollar"], ["NZD", "Dollar néo-zélandais", "New Zealand dollar"],
    ["CHF", "Franc suisse", "Swiss franc"], ["JPY", "Yen japonais", "Japanese yen"], ["CNY", "Yuan chinois", "Chinese yuan"],
    ["INR", "Roupie indienne", "Indian rupee"], ["BRL", "Réal brésilien", "Brazilian real"], ["MXN", "Peso mexicain", "Mexican peso"],
    ["SGD", "Dollar de Singapour", "Singapore dollar"], ["HKD", "Dollar de Hong Kong", "Hong Kong dollar"], ["ZAR", "Rand sud-africain", "South African rand"],
    ["SEK", "Couronne suédoise", "Swedish krona"], ["NOK", "Couronne norvégienne", "Norwegian krone"], ["DKK", "Couronne danoise", "Danish krone"],
    ["PLN", "Zloty polonais", "Polish złoty"], ["TRY", "Livre turque", "Turkish lira"], ["KRW", "Won sud-coréen", "South Korean won"],
    ["IDR", "Roupie indonésienne", "Indonesian rupiah"], ["THB", "Baht thaïlandais", "Thai baht"], ["PHP", "Peso philippin", "Philippine peso"],
    ["AED", "Dirham des Émirats", "UAE dirham"], ["SAR", "Riyal saoudien", "Saudi riyal"], ["EGP", "Livre égyptienne", "Egyptian pound"],
    ["NGN", "Naira nigérian", "Nigerian naira"], ["KES", "Shilling kényan", "Kenyan shilling"]
  ];
  const currencyNames = new Map(currencyList.map(([code, frenchName, englishName]) => [code, [frenchName, englishName]]));
  const currencyCodes = currencyList.map(([code]) => code);
  const rateCache = new Map();
  let currencyRequestId = 0;
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => Array.from(document.querySelectorAll(selector));
  const t = (key) => translations[language][key] || key;
  const mathEngine = () => window.math;

  function angleBindings(degrees) {
    if (!degrees || !mathEngine()) return {};
    const engine = mathEngine();
    const factor = Math.PI / 180;
    return {
      sin: (value) => engine.sin(engine.multiply(value, factor)),
      cos: (value) => engine.cos(engine.multiply(value, factor)),
      tan: (value) => engine.tan(engine.multiply(value, factor)),
      asin: (value) => engine.multiply(engine.asin(value), 180 / Math.PI),
      acos: (value) => engine.multiply(engine.acos(value), 180 / Math.PI),
      atan: (value) => engine.multiply(engine.atan(value), 180 / Math.PI)
    };
  }

  function formatNumber(value) {
    if (typeof value !== "number" || !Number.isFinite(value)) return String(value);
    if (Math.abs(value) < 1e-12) value = 0;
    return new Intl.NumberFormat(language === "fr" ? "fr-FR" : "en-US", { maximumFractionDigits: 10 }).format(value);
  }

  function evaluate(expression, scope) {
    if (!mathEngine()) throw new Error(t("mathUnavailable"));
    const normalized = expression.replace(/[×]/g, "*").replace(/[÷]/g, "/").replace(/[−]/g, "-");
    return mathEngine().evaluate(normalized, Object.assign(angleBindings(angleMode === "DEG"), scope || {}));
  }

  function displayValue(value) {
    if (typeof value === "number") return formatNumber(value);
    if (value && typeof value.toString === "function") return value.toString();
    return String(value);
  }

  function saveHistory(expression, result) {
    let entries = [];
    try { entries = JSON.parse(localStorage.getItem("wakeon-history") || "[]"); } catch (error) { entries = []; }
    entries.unshift({ expression, result, time: Date.now() });
    entries = entries.slice(0, 12);
    try { localStorage.setItem("wakeon-history", JSON.stringify(entries)); } catch (error) { /* storage may be disabled */ }
    renderHistory(entries);
  }

  function renderHistory(entries) {
    const list = $("#history-list");
    if (!entries.length) {
      list.innerHTML = `<p class="empty-state" data-i18n="emptyHistory">${t("emptyHistory")}</p>`;
      return;
    }
    list.innerHTML = entries.map((item, index) => `<div class="history-item" data-index="${index}" title="${escapeHtml(item.expression)}"><div class="history-expression">${escapeHtml(item.expression)}</div><div class="history-result">${escapeHtml(item.result)}</div></div>`).join("");
    $$(".history-item").forEach((item, index) => item.addEventListener("click", () => {
      $("#expression").value = entries[index].expression;
      $("#expression").focus();
    }));
  }

  function escapeHtml(text) {
    return String(text).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
  }

  function calculate() {
    const expression = $("#expression").value.trim();
    if (!expression) return;
    $("#calc-error").textContent = "";
    try {
      const result = displayValue(evaluate(expression));
      $("#result").textContent = result;
      saveHistory(expression, result);
    } catch (error) {
      $("#calc-error").textContent = error.message || t("invalidExpression");
    }
  }

  function insertAtCursor(text) {
    const input = $("#expression");
    const start = input.selectionStart === null ? input.value.length : input.selectionStart;
    const end = input.selectionEnd === null ? input.value.length : input.selectionEnd;
    input.value = input.value.slice(0, start) + text + input.value.slice(end);
    input.focus();
    const cursor = start + text.length;
    input.setSelectionRange(cursor, cursor);
  }

  function setLanguage(nextLanguage) {
    language = nextLanguage;
    document.documentElement.lang = language;
    $$("[data-i18n]").forEach((element) => {
      const key = element.dataset.i18n;
      if (translations[language][key]) element.innerHTML = translations[language][key];
    });
    initializeCurrencies();
    convertCurrency();
    $("#scan-text").placeholder = language === "fr" ? "Le texte reconnu apparaîtra ici. Vous pouvez aussi coller un énoncé ou une équation." : "Recognized text will appear here. You can also paste a problem or equation.";
    $("#data-values").placeholder = "12, 18, 18, 24, 31, 42";
    try { renderHistory(JSON.parse(localStorage.getItem("wakeon-history") || "[]")); } catch (error) { renderHistory([]); }
  }

  function showPanel(name) {
    $$(".nav-link").forEach((button) => button.classList.toggle("active", button.dataset.panel === name));
    $$(".tool-panel").forEach((panel) => panel.classList.toggle("active", panel.id === `panel-${name}`));
    if (name === "graph" && window.Plotly && !$("#plot").data) drawGraph();
  }

  function drawGraph() {
    const errorEl = $("#graph-error");
    errorEl.textContent = "";
    if (!window.Plotly || !mathEngine()) {
      errorEl.textContent = !window.Plotly ? t("graphUnavailable") : t("mathUnavailable");
      return;
    }
    const expression = $("#graph-function").value.trim();
    const min = Number($("#x-min").value);
    const max = Number($("#x-max").value);
    if (!expression || !Number.isFinite(min) || !Number.isFinite(max) || min >= max || max - min > 10000) {
      errorEl.textContent = t("graphInvalid");
      return;
    }
    try {
      const compiled = mathEngine().compile(expression.replace(/[×]/g, "*").replace(/[÷]/g, "/").replace(/[−]/g, "-"));
      const x = [];
      const y = [];
      const count = 501;
      for (let i = 0; i < count; i++) {
        const value = min + (max - min) * i / (count - 1);
        x.push(value);
        try {
          const bindings = angleBindings($("#graph-degrees").checked);
          const result = compiled.evaluate(Object.assign(bindings, { x: value }));
          const numeric = typeof result === "number" ? result : Number(result);
          y.push(Number.isFinite(numeric) && Math.abs(numeric) < 1e8 ? numeric : null);
        } catch (error) { y.push(null); }
      }
      window.Plotly.newPlot("plot", [{ x, y, type: "scatter", mode: "lines", line: { color: "#10a1dc", width: 3 }, hovertemplate: "x = %{x:.4g}<br>f(x) = %{y:.4g}<extra></extra>" }], {
        paper_bgcolor: "rgba(0,0,0,0)", plot_bgcolor: "rgba(0,0,0,0)", margin: { l: 47, r: 18, t: 18, b: 38 },
        font: { color: "#a9b8c2", family: "DM Sans, sans-serif", size: 10 },
        xaxis: { gridcolor: "rgba(210,224,232,.1)", zerolinecolor: "rgba(210,224,232,.25)", title: "x" },
        yaxis: { gridcolor: "rgba(210,224,232,.1)", zerolinecolor: "rgba(210,224,232,.25)", title: "f(x)" },
        showlegend: false
      }, { responsive: true, displaylogo: false, modeBarButtonsToRemove: ["lasso2d", "select2d"] });
    } catch (error) {
      errorEl.textContent = t("graphInvalid");
    }
  }

  const shapeFields = {
    rectangle: ["length", "width"], circle: ["radius"], triangle: ["sideA", "sideB", "sideC"],
    cube: ["side"], sphere: ["radius"], cylinder: ["radius", "height"]
  };

  function renderDimensions() {
    $("#dimension-fields").innerHTML = shapeFields[$("#shape").value].map((key) => `<label class="dimension-field">${t(key)}<input type="number" min="0" step="any" data-dimension="${key}" aria-label="${t(key)}"></label>`).join("");
    const is3d = ["cube", "sphere", "cylinder"].includes($("#shape").value);
    $("#measure-one-label").textContent = t("area");
    $("#measure-two-label").textContent = t("perimeter");
    $("#measure-two").parentElement.hidden = is3d;
    $("#measure-three-label").textContent = t("volume");
    $("#measure-one").textContent = "—";
    $("#measure-two").textContent = "—";
    $("#measure-three").textContent = "—";
    $("#geometry-error").textContent = "";
  }

  function calculateGeometry() {
    const shape = $("#shape").value;
    const values = {};
    for (const input of $$("#dimension-fields input")) values[input.dataset.dimension] = Number(input.value);
    if (Object.values(values).some((value) => !Number.isFinite(value) || value <= 0)) {
      $("#geometry-error").textContent = t("positiveDimensions");
      return;
    }
    let area = NaN;
    let perimeter = NaN;
    let volume = NaN;
    if (shape === "rectangle") {
      area = values.length * values.width;
      perimeter = 2 * (values.length + values.width);
    } else if (shape === "circle") {
      area = Math.PI * values.radius ** 2;
      perimeter = 2 * Math.PI * values.radius;
    } else if (shape === "triangle") {
      const { sideA: a, sideB: b, sideC: c } = values;
      if (a + b <= c || a + c <= b || b + c <= a) {
        $("#geometry-error").textContent = t("triangleInvalid");
        return;
      }
      perimeter = a + b + c;
      const semi = perimeter / 2;
      area = Math.sqrt(semi * (semi - a) * (semi - b) * (semi - c));
    } else if (shape === "cube") {
      area = 6 * values.side ** 2;
      volume = values.side ** 3;
    } else if (shape === "sphere") {
      area = 4 * Math.PI * values.radius ** 2;
      volume = (4 / 3) * Math.PI * values.radius ** 3;
    } else if (shape === "cylinder") {
      area = 2 * Math.PI * values.radius * (values.radius + values.height);
      volume = Math.PI * values.radius ** 2 * values.height;
    }
    $("#geometry-error").textContent = "";
    $("#measure-one").textContent = formatNumber(area);
    $("#measure-two").textContent = Number.isFinite(perimeter) ? formatNumber(perimeter) : "—";
    $("#measure-three").textContent = Number.isFinite(volume) ? formatNumber(volume) : "—";
  }

  function quantile(sorted, fraction) {
    const position = (sorted.length - 1) * fraction;
    const lower = Math.floor(position);
    const upper = Math.ceil(position);
    if (lower === upper) return sorted[lower];
    return sorted[lower] + (sorted[upper] - sorted[lower]) * (position - lower);
  }

  function analyzeData() {
    const raw = $("#data-values").value.trim();
    const numbers = raw.split(/[,\s;]+/).filter(Boolean).map(Number);
    if (!numbers.length || numbers.some((number) => !Number.isFinite(number))) {
      $("#stats-error").textContent = t("enterData");
      return;
    }
    numbers.sort((a, b) => a - b);
    const mean = numbers.reduce((sum, number) => sum + number, 0) / numbers.length;
    const variance = numbers.reduce((sum, number) => sum + (number - mean) ** 2, 0) / numbers.length;
    const middle = Math.floor(numbers.length / 2);
    const median = numbers.length % 2 ? numbers[middle] : (numbers[middle - 1] + numbers[middle]) / 2;
    $("#stat-count").textContent = `${numbers.length} ${t("footerCount")}`;
    $("#stat-mean").textContent = formatNumber(mean);
    $("#stat-median").textContent = formatNumber(median);
    $("#stat-std").textContent = formatNumber(Math.sqrt(variance));
    $("#stat-min").textContent = formatNumber(numbers[0]);
    $("#stat-max").textContent = formatNumber(numbers[numbers.length - 1]);
    $("#stat-q1").textContent = formatNumber(quantile(numbers, .25));
    $("#stat-q3").textContent = formatNumber(quantile(numbers, .75));
    $("#stats-error").textContent = "";
  }

  function initializeCurrencies() {
    const previousFrom = $("#currency-from").value;
    const previousTo = $("#currency-to").value;
    const displayNames = new Intl.DisplayNames([language === "fr" ? "fr-FR" : "en-US"], { type: "currency" });
    const options = currencyCodes.map((code) => {
      const knownNames = currencyNames.get(code);
      let localizedName;
      try { localizedName = displayNames.of(code); } catch (error) { localizedName = code; }
      const name = knownNames
        ? knownNames[language === "fr" ? 0 : 1]
        : localizedName && localizedName.toUpperCase() !== code ? localizedName : code;
      return `<option value="${code}">${code} · ${name}</option>`;
    }).join("");
    $("#currency-from").innerHTML = options;
    $("#currency-to").innerHTML = options;
    $("#currency-from").value = currencyCodes.includes(previousFrom) ? previousFrom : "USD";
    $("#currency-to").value = currencyCodes.includes(previousTo) ? previousTo : "CDF";
  }

  function formatCurrency(value, code) {
    try {
      return new Intl.NumberFormat(language === "fr" ? "fr-FR" : "en-US", {
        style: "currency",
        currency: code,
        currencyDisplay: "code",
        maximumFractionDigits: 4
      }).format(value);
    } catch (error) {
      return `${formatNumber(value)} ${code}`;
    }
  }

  function setCurrencyStatus(message, isError) {
    const status = $("#currency-status");
    status.textContent = message;
    status.classList.toggle("error", Boolean(isError));
  }

  function convertCurrency() {
    const amount = Number($("#currency-amount").value);
    const from = $("#currency-from").value;
    const to = $("#currency-to").value;
    $("#currency-equation").textContent = "";
    if (!Number.isFinite(amount) || amount < 0) {
      $("#currency-result").textContent = "—";
      setCurrencyStatus(t("currencyInvalid"), true);
      return;
    }
    if (from === to) {
      $("#currency-result").textContent = formatCurrency(amount, to);
      $("#currency-equation").textContent = `${formatNumber(amount)} ${from} = ${formatNumber(amount)} ${to}`;
      setCurrencyStatus(t("currencySame"), false);
      return;
    }
    const cached = rateCache.get(from);
    if (!cached) {
      $("#currency-result").textContent = "—";
      return;
    }
    const rate = cached.rates[to];
    if (!Number.isFinite(rate)) {
      $("#currency-result").textContent = "—";
      setCurrencyStatus(t("currencyPairUnavailable"), true);
      return;
    }
    const converted = amount * rate;
    $("#currency-result").textContent = formatCurrency(converted, to);
    $("#currency-equation").textContent = `1 ${from} = ${formatNumber(rate)} ${to}`;
    const updatedAt = new Date(cached.updatedAt);
    const date = Number.isNaN(updatedAt.getTime())
      ? cached.updatedAt
      : new Intl.DateTimeFormat(language === "fr" ? "fr-FR" : "en-US", { dateStyle: "medium", timeZone: "UTC" }).format(updatedAt);
    setCurrencyStatus(t("currencyUpdated").replace("{date}", date).replace("{count}", String(currencyCodes.length)), false);
  }

  async function loadCurrencyRates(forceRefresh) {
    const base = $("#currency-from").value;
    if (base === $("#currency-to").value) {
      convertCurrency();
      return;
    }
    const cached = rateCache.get(base);
    if (!forceRefresh && cached && Date.now() - cached.fetchedAt < 24 * 60 * 60 * 1000) {
      convertCurrency();
      return;
    }
    const requestId = ++currencyRequestId;
    setCurrencyStatus(t("currencyLoading"), false);
    try {
      const response = await fetch(`https://open.er-api.com/v6/latest/${encodeURIComponent(base)}`);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      if (data.result !== "success" || !data.rates || !Number.isFinite(data.rates[base])) {
        throw new Error(data["error-type"] || "Invalid exchange-rate response");
      }
      const supportedCodes = Object.keys(data.rates)
        .filter((code) => /^[A-Z]{3}$/.test(code) && Number.isFinite(data.rates[code]))
        .sort();
      if (!supportedCodes.includes(base)) throw new Error("The exchange-rate response omitted its base currency.");
      currencyCodes.splice(0, currencyCodes.length, ...supportedCodes);
      initializeCurrencies();
      rateCache.set(base, {
        rates: data.rates,
        updatedAt: data.time_last_update_utc || new Date().toISOString(),
        fetchedAt: Date.now()
      });
      if (requestId === currencyRequestId) convertCurrency();
    } catch (error) {
      if (requestId === currencyRequestId) {
        $("#currency-result").textContent = "—";
        setCurrencyStatus(t("currencyUnavailable"), true);
      }
    }
  }

  function solveEquation(equation) {
    if (!mathEngine()) return [];
    const pieces = equation.split("=");
    if (pieces.length !== 2 || !/[a-zA-Z]/.test(equation)) return [];
    const variableMatch = equation.match(/[a-zA-Z]/);
    const variable = variableMatch[0];
    if (["e", "i"].includes(variable) && !/\b[a-df-hj-z]\b/i.test(equation)) return [];
    const left = mathEngine().compile(pieces[0].replace(/[×]/g, "*").replace(/[÷]/g, "/").replace(/[−]/g, "-"));
    const right = mathEngine().compile(pieces[1].replace(/[×]/g, "*").replace(/[÷]/g, "/").replace(/[−]/g, "-"));
    const bindings = angleBindings(angleMode === "DEG");
    const difference = (x) => {
      const scope = Object.assign({}, bindings, { [variable]: x });
      const value = Number(left.evaluate(scope)) - Number(right.evaluate(scope));
      return Number.isFinite(value) ? value : NaN;
    };
    const roots = [];
    const steps = 12000;
    const min = -100;
    const max = 100;
    let previousX = min;
    let previousY = difference(previousX);
    for (let index = 1; index <= steps; index++) {
      const currentX = min + (max - min) * index / steps;
      const currentY = difference(currentX);
      if (Number.isFinite(previousY) && Math.abs(previousY) < 1e-9) roots.push(previousX);
      if (Number.isFinite(previousY) && Number.isFinite(currentY) && previousY * currentY < 0) {
        let low = previousX;
        let high = currentX;
        let lowValue = previousY;
        for (let iteration = 0; iteration < 55; iteration++) {
          const mid = (low + high) / 2;
          const midValue = difference(mid);
          if (!Number.isFinite(midValue)) break;
          if (Math.abs(midValue) < 1e-12) { low = high = mid; break; }
          if (lowValue * midValue <= 0) high = mid;
          else { low = mid; lowValue = midValue; }
        }
        roots.push((low + high) / 2);
      }
      previousX = currentX;
      previousY = currentY;
    }
    if (Number.isFinite(previousY) && Math.abs(previousY) < 1e-9) roots.push(previousX);
    return roots.filter((root, index) => roots.findIndex((other) => Math.abs(other - root) < 1e-5) === index).sort((a, b) => a - b);
  }

  function solveProblem() {
    const text = $("#scan-text").value.trim();
    const output = $("#solution-output");
    output.textContent = "";
    if (!text) {
      output.textContent = t("emptyProblem");
      return;
    }
    if (!mathEngine()) {
      output.textContent = t("mathUnavailable");
      return;
    }
    const lines = text.split(/\r?\n/).flatMap((line) => line.split(/[;。]/)).map((line) => line.trim()).filter((line) => line.includes("="));
    const matches = [];
    for (const line of lines) {
      const clean = line.replace(/^[^a-zA-Z0-9(+-]*/, "").replace(/[?？]+$/, "").trim();
      if (!clean || clean.length > 180) continue;
      try {
        const roots = solveEquation(clean);
        if (roots.length) matches.push({ equation: clean, roots });
        else matches.push({ equation: clean, roots: null });
      } catch (error) {
        matches.push({ equation: clean, roots: null });
      }
    }
    if (!matches.length) {
      output.textContent = t("noEquations");
      return;
    }
    output.innerHTML = `<strong>${t("equationsFound")}</strong>${matches.map((item) => {
      const result = item.roots && item.roots.length
        ? `<strong>${t("roots")} :</strong> ${item.roots.map((root) => `${item.equation.match(/[a-zA-Z]/)[0]} ≈ ${formatNumber(root)}`).join(", ")}`
        : t("noRoots");
      return `<div class="equation-result"><div>${escapeHtml(item.equation)}</div><div>${escapeHtml(result)}</div></div>`;
    }).join("")}<p class="helper-text">${language === "fr" ? "Résolution numérique approchée · intervalle limité à [-100, 100]." : "Approximate numerical solving · search interval limited to [-100, 100]."}</p>`;
  }

  async function loadFile(file) {
    if (!file) return;
    const status = $("#scan-status");
    const textArea = $("#scan-text");
    status.textContent = t("readingFile");
    $("#solution-output").textContent = "";
    try {
      if (file.type === "text/plain" || file.type === "text/csv" || /\.(txt|csv)$/i.test(file.name)) {
        textArea.value = await file.text();
      } else if (file.type === "application/pdf" || /\.pdf$/i.test(file.name)) {
        if (!window.pdfjsLib) throw new Error(t("fileError"));
        window.pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
        const pdf = await window.pdfjsLib.getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise;
        const page = await pdf.getPage(1);
        const content = await page.getTextContent();
        const extracted = content.items.map((item) => item.str || "").join(" ").trim();
        if (extracted) {
          textArea.value = extracted;
        } else {
          if (!window.Tesseract) throw new Error(t("OCRUnavailable"));
          status.textContent = t("recognizePage");
          const viewport = page.getViewport({ scale: 2 });
          const canvas = document.createElement("canvas");
          canvas.width = viewport.width;
          canvas.height = viewport.height;
          await page.render({ canvasContext: canvas.getContext("2d"), viewport }).promise;
          const result = await window.Tesseract.recognize(canvas, language);
          textArea.value = result.data.text;
        }
        if (pdf.numPages > 1) status.textContent = `${t("fileLoaded")} ${t("pdfPageLimit")}`;
      } else if (file.type.startsWith("image/")) {
        if (!window.Tesseract) throw new Error(t("OCRUnavailable"));
        status.textContent = t("scanningImage");
        const result = await window.Tesseract.recognize(file, language);
        textArea.value = result.data.text;
      } else {
        throw new Error(t("fileError"));
      }
      if (!status.textContent.includes(t("pdfPageLimit"))) status.textContent = t("fileLoaded");
    } catch (error) {
      status.textContent = error.message || t("fileError");
    }
  }

  $$(".nav-link").forEach((button) => button.addEventListener("click", () => showPanel(button.dataset.panel)));
  $("#language").addEventListener("change", (event) => setLanguage(event.target.value));
  $("#keypad").addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    if (button.dataset.action === "clear") {
      $("#expression").value = "";
      $("#result").textContent = "0";
      $("#calc-error").textContent = "";
    } else if (button.dataset.action === "calculate") calculate();
    else if (button.dataset.insert) insertAtCursor(button.dataset.insert);
  });
  $("#expression").addEventListener("keydown", (event) => { if (event.key === "Enter") { event.preventDefault(); calculate(); } });
  $$(".mode-btn").forEach((button) => button.addEventListener("click", () => {
    angleMode = button.dataset.angle;
    $$(".mode-btn").forEach((item) => item.classList.toggle("selected", item === button));
  }));
  $("#clear-history").addEventListener("click", () => {
    try { localStorage.removeItem("wakeon-history"); } catch (error) { /* storage may be disabled */ }
    renderHistory([]);
  });
  $("#plot-button").addEventListener("click", drawGraph);
  $("#graph-function").addEventListener("keydown", (event) => { if (event.key === "Enter") drawGraph(); });
  $("#shape").addEventListener("change", renderDimensions);
  $("#geometry-button").addEventListener("click", calculateGeometry);
  $("#stats-button").addEventListener("click", analyzeData);
  $("#currency-from").addEventListener("change", () => loadCurrencyRates(false));
  $("#currency-to").addEventListener("change", convertCurrency);
  $("#currency-amount").addEventListener("input", convertCurrency);
  $("#convert-currency").addEventListener("click", () => loadCurrencyRates(true));
  $("#swap-currencies").addEventListener("click", () => {
    const from = $("#currency-from").value;
    $("#currency-from").value = $("#currency-to").value;
    $("#currency-to").value = from;
    loadCurrencyRates(false);
  });
  $("#solve-button").addEventListener("click", solveProblem);
  $("#file-input").addEventListener("change", (event) => loadFile(event.target.files[0]));
  window.addEventListener("resize", () => {
    if ($("#panel-graph").classList.contains("active") && window.Plotly) window.Plotly.Plots.resize($("#plot"));
  });

  renderDimensions();
  setLanguage("fr");
  loadCurrencyRates(false);
  if (!mathEngine()) $("#calc-error").textContent = t("mathUnavailable");
  if (window.pdfjsLib) window.pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
  if (window.Plotly) drawGraph();
})();
