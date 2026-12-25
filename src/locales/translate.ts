type Language = "en" | "fr" | "hi" | "ru" | "de" | "ja" | "zh-CN";
type TextMap = Record<string, string>;

const localeLoaders: Partial<Record<Language, () => Promise<{ default: TextMap }>>> = {
  fr: () => import("./fr.json"),
  hi: () => import("./hi.json"),
  ru: () => import("./ru.json"),
  de: () => import("./de.json"),
  ja: () => import("./ja.json"),
  "zh-CN": () => import("./zh-CN.json"),
};

const sourceTextByNode = new WeakMap<Text, string>();
const sourceAttributesByElement = new WeakMap<Element, Map<string, string>>();
let activeLanguage: Language = "en";
let translationMap: TextMap = {};
let previousTranslationMap: TextMap = {};
let reverseMap = new Map<string, string>();
let previousReverseMap = new Map<string, string>();
let compositeEntries: Array<[string, string]> = [];
let observer: MutationObserver | undefined;
let loadVersion = 0;

const normalize = (value: string) => value.replace(/\s+/g, " ").trim();

function findSourceForValue(value: string): string | undefined {
  const current = normalize(value);
  return reverseMap.get(current) ?? previousReverseMap.get(current);
}

function decodeEntities(value: string) {
  return value.replace(/&(?:apos|#39);/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

const brandForms: Partial<Record<Language, Array<[string, string[]]>>> = {
  fr: [["Struct", ["Structure", "Structr"]], ["Anthropic", ["Anthropique"]], ["Gemini", ["Gémeaux"]], ["DeepSeek", ["Recherche profonde"]], ["OpenRouter", ["OuvrirRouter"]]],
  hi: [["Struct", ["संरचना"]]],
  ru: [["Struct", ["Структура"]]],
  de: [["Struct", ["Struktur", "Structieren", "Structr"]]],
  ja: [["Struct", ["構造"]]],
  "zh-CN": [["Struct", ["结构"]], ["Gemini", ["双子座"]], ["DeepSeek", ["深度搜索"]], ["OpenRouter", ["开放路由器"]]],
};

function protectBrandNames(source: string, translated: string) {
  let result = translated;
  for (const [brand, translatedForms] of brandForms[activeLanguage] ?? []) {
    if (!new RegExp(`\\b${brand}\\b`, "i").test(source)) continue;
    for (const form of translatedForms) result = result.replace(new RegExp(form, "gi"), brand);
  }
  if (/\bStruct\b/i.test(source)) {
    if (activeLanguage === "de") result = result.replace(/\b(?:strukturen?|structieren)\b/gi, "Struct");
    if (activeLanguage === "fr") result = result.replace(/\bstructures?\b/gi, "Struct");
  }
  return result;
}

function sourceForText(node: Text, visibleText: string): string {
  const current = normalize(visibleText);
  const remembered = sourceTextByNode.get(node);
  if (remembered && (current === remembered || current === translationMap[remembered] || current === previousTranslationMap[remembered])) return remembered;
  return translationMap[current] !== undefined ? current : findSourceForValue(current) ?? current;
}

function translateText(node: Text) {
  const current = node.nodeValue ?? "";
  const source = sourceForText(node, current);
  sourceTextByNode.set(node, source);
  const translated = activeLanguage === "en"
    ? source
    : protectBrandNames(source, translationMap[source] ?? translateComposite(source) ?? "");
  if (!translated) return;

  const leading = current.match(/^\s*/)?.[0] ?? "";
  const trailing = current.match(/\s*$/)?.[0] ?? "";
  const nextValue = `${leading}${translated}${trailing}`;
  if (nextValue !== current) node.nodeValue = nextValue;
}

function translateComposite(source: string): string | undefined {
  let output = source;
  let changed = false;
  for (const [phrase, translated] of compositeEntries) {
    if (!output.includes(phrase)) continue;
    output = output.split(phrase).join(translated);
    changed = true;
  }
  return changed ? output : undefined;
}

function translateAttributes(element: Element) {
  const remembered = sourceAttributesByElement.get(element) ?? new Map<string, string>();
  for (const name of ["aria-label", "title", "placeholder", "alt", "label"]) {
    const current = element.getAttribute(name);
    if (current === null) continue;
    const priorSource = remembered.get(name);
    const source = priorSource && (normalize(current) === priorSource || normalize(current) === translationMap[priorSource] || normalize(current) === previousTranslationMap[priorSource])
      ? priorSource
      : findSourceForValue(current) ?? normalize(current);
    remembered.set(name, source);
    const translated = activeLanguage === "en" ? source : protectBrandNames(source, translationMap[source] ?? "");
    if (translated && translated !== current) element.setAttribute(name, translated);
  }
  sourceAttributesByElement.set(element, remembered);
}

function translateTree(root: Node) {
  if (root.nodeType === Node.TEXT_NODE) {
    const parent = root.parentElement;
    if (!parent?.closest("script, style, code, pre, textarea, input, [contenteditable='true'], [data-no-translate]")) {
      translateText(root as Text);
    }
    return;
  }
  if (root.nodeType !== Node.ELEMENT_NODE) return;

  const element = root as Element;
  if (element.matches("script, style, code, pre, textarea, input, [contenteditable='true'], [data-no-translate]")) return;
  translateAttributes(element);
  for (const child of Array.from(element.childNodes)) translateTree(child);
}

async function loadLanguage(language: Language) {
  const version = ++loadVersion;
  previousTranslationMap = translationMap;
  previousReverseMap = reverseMap;
  translationMap = {};
  reverseMap = new Map();
  compositeEntries = [];
  const loader = localeLoaders[language];
  const nextMap = loader ? (await loader()).default : {};
  if (version !== loadVersion) return;
  translationMap = Object.fromEntries(Object.entries(nextMap).flatMap(([source, translated]) => [
    [source, translated],
    [decodeEntities(source), translated],
  ]));
  reverseMap = new Map(Object.entries(translationMap).map(([source, translated]) => [translated, source]));
  compositeEntries = Object.entries(translationMap)
    .filter(([phrase]) => phrase.length >= 14 && phrase.includes(" "))
    .sort(([a], [b]) => b.length - a.length);
  if (document.body) translateTree(document.body);
}

export function setSiteLanguage(language: string) {
  activeLanguage = ["en", "fr", "hi", "ru", "de", "ja", "zh-CN"].includes(language)
    ? language as Language
    : "en";
  document.documentElement.lang = activeLanguage;
  void loadLanguage(activeLanguage);
}

export function observeSiteTranslation() {
  if (!document.body || observer) return () => {};

  activeLanguage = ["en", "fr", "hi", "ru", "de", "ja", "zh-CN"].includes(document.documentElement.lang)
    ? document.documentElement.lang as Language
    : "en";
  void loadLanguage(activeLanguage);

  observer = new MutationObserver((records) => {
    for (const record of records) {
      if (record.type === "characterData") translateTree(record.target);
      if (record.type === "attributes") translateTree(record.target);
      for (const node of Array.from(record.addedNodes)) translateTree(node);
    }
  });
  observer.observe(document.body, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: ["aria-label", "title", "placeholder", "alt", "label"],
  });

  return () => {
    observer?.disconnect();
    observer = undefined;
  };
}
