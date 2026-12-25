import { hindi } from "./i18n-hi";
import { marathi } from "./i18n-mr";

const months: Record<string, readonly [string, string]> = {
  January: ["जनवरी", "जानेवारी"], February: ["फ़रवरी", "फेब्रुवारी"], March: ["मार्च", "मार्च"],
  April: ["अप्रैल", "एप्रिल"], May: ["मई", "मे"], June: ["जून", "जून"], July: ["जुलाई", "जुलै"],
  August: ["अगस्त", "ऑगस्ट"], September: ["सितंबर", "सप्टेंबर"], October: ["अक्टूबर", "ऑक्टोबर"],
  November: ["नवंबर", "नोव्हेंबर"], December: ["दिसंबर", "डिसेंबर"],
};

export function translateText(text: string, locale: "en" | "hi" | "mr"): string {
  if (locale === "en") return text;
  const source = text.replace(/\s+/g, " ").trim();
  const dictionary = locale === "hi" ? hindi : marathi;
  let translated = dictionary[source];
  if (!translated) {
    const media = source.match(/^(.+?)( event video| — event photograph (\d+))$/);
    if (media && dictionary[media[1]]) translated = `${dictionary[media[1]]} — ${media[3]
      ? `${locale === "hi" ? "कार्यक्रम की तस्वीर" : "कार्यक्रमाचे छायाचित्र"} ${media[3]}`
      : locale === "hi" ? "कार्यक्रम का वीडियो" : "कार्यक्रमाचा व्हिडिओ"}`;
    const date = source.match(/^(\d{1,2}) ([A-Za-z]+) (\d{4})$/);
    if (date && months[date[2]]) translated = `${date[1]} ${months[date[2]][locale === "hi" ? 0 : 1]} ${date[3]}`;
    const contact = source.match(/^Contact the (.+) department through hospital reception\.$/);
    if (contact && dictionary[contact[1]]) translated = locale === "hi"
      ? `अस्पताल के स्वागत कक्ष के माध्यम से ${dictionary[contact[1]]} विभाग से संपर्क करें।`
      : `रुग्णालयाच्या स्वागत कक्षामार्फत ${dictionary[contact[1]]} विभागाशी संपर्क साधा.`;
  }
  if (!translated) return text;
  return (text.match(/^\s*/)?.[0] ?? "") + translated + (text.match(/\s*$/)?.[0] ?? "");
}
