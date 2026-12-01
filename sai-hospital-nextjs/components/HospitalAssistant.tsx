"use client";
import { useEffect, useRef, useState } from "react";
import { LuMessageCircle, LuRotateCcw, LuSend, LuX } from "react-icons/lu";
import { useHospital } from "./HospitalContext";
import { translateText } from "@/lib/translate";
import { hospitals } from "@/lib/hospitals";
import { useLanguage } from "@/components/Language";
import { assistantTopics, matchAssistantTopic } from "@/lib/hospital-assistant";
import styles from "./HospitalAssistant.module.css";

export default function HospitalAssistant() {
  const { locale } = useLanguage();
  const hospital = useHospital(); const data = hospitals[hospital];
  const [language, setLanguage] = useState(locale);
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<{ question: string; topic: string }[]>([]);
  const launcher = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const lang = language === "hi" ? 1 : language === "mr" ? 2 : 0;
  const pick = (en: string, hi: string, mr: string) => [en, hi, mr][lang];
  useEffect(() => setLanguage(locale), [locale]);
  useEffect(() => { if (open) input.current?.focus(); }, [open]);
  useEffect(() => { if (open && log.current) log.current.scrollTop = log.current.scrollHeight; }, [messages, open]);
  function close() { setOpen(false); launcher.current?.focus(); }
  function send(text: string, topic = matchAssistantTopic(text)) {
    const value = text.trim();
    if (!value) return;
    setMessages(previous => [...previous.slice(-19), { question: value, topic }]);
    setQuestion("");
  }
  return <div className={styles.widget}>
    {open && <section className={styles.panel} role="dialog" aria-modal="false" aria-labelledby="assistant-title" onKeyDown={event => { if (event.key === "Escape") close(); }}>
      <header className={styles.header}><div><small>{pick("Om Sai Ram", "ॐ साई राम", "ॐ साई राम")}</small><h2 id="assistant-title">{pick("Hospital assistant", "अस्पताल सहायक", "रुग्णालय सहाय्यक")}</h2></div><button type="button" aria-label={pick("Start a new conversation", "नई बातचीत शुरू करें", "नवीन संभाषण सुरू करा")} onClick={() => setMessages([])}><LuRotateCcw /></button><button type="button" aria-label={pick("Close hospital assistant", "अस्पताल सहायक बंद करें", "रुग्णालय सहाय्यक बंद करा")} onClick={close}><LuX /></button></header>
      <div className={styles.language}><label htmlFor="assistant-language">{pick("Language", "भाषा", "भाषा")}</label><select id="assistant-language" value={language} onChange={event => setLanguage(event.target.value as typeof language)}><option value="en">English</option><option value="hi">हिंदी</option><option value="mr">मराठी</option></select></div>
      <div className={styles.log} ref={log} role="log" aria-live="polite" aria-relevant="additions" tabIndex={0}>
        <p className={styles.reply}>{pick("Welcome. I can help you find hospital services, admission guidance, donations and health camps. Choose a topic or type a question.", "स्वागत है। अस्पताल सेवाओं, भर्ती, दान और स्वास्थ्य शिविरों की जानकारी के लिए विषय चुनें या सवाल लिखें।", "स्वागत आहे. रुग्णालय सेवा, प्रवेश, देणगी व आरोग्य शिबिरांच्या माहितीसाठी विषय निवडा किंवा प्रश्न विचारा.")}</p>
        {messages.map((message, index) => {
          const topic = assistantTopics.find(item => item.id === message.topic);
          return <div key={index}><p className={styles.question}>{message.question}</p><div className={styles.reply}>{topic ? <><p>{hospital === "saibaba" && ["admission", "welfare"].includes(topic.id) ? pick("Contact reception for admission and patient support arrangements.", "भर्ती और रोगी सहायता के लिए रिसेप्शन से संपर्क करें।", "प्रवेश व रुग्ण सहाय्यासाठी रिसेप्शनशी संपर्क करा.") : hospital === "saibaba" && topic.id === "location" ? `${translateText(data.name, language)}, ${translateText(data.address, language)}, ${pick("Shirdi", "शिर्डी", "शिर्डी")} 423109. ${data.phone}` : topic.answer[lang].replaceAll("02423-258555", data.phone)}</p><a href={topic.href}>{topic.title[lang]} →</a></> : <><p>{message.topic === "clinical" ? pick("I cannot assess symptoms or provide medical advice. For emergency or ambulance assistance, call the hospital reception or seek immediate in-person medical care.", "मैं लक्षणों का आकलन या चिकित्सा सलाह नहीं दे सकता। आपातकाल या एम्बुलेंस सहायता के लिए अस्पताल के रिसेप्शन पर कॉल करें या तुरंत चिकित्सा सहायता लें।", "मी लक्षणांचे निदान किंवा वैद्यकीय सल्ला देऊ शकत नाही. आपत्कालीन किंवा रुग्णवाहिका मदतीसाठी रुग्णालयाच्या रिसेप्शनशी संपर्क करा किंवा त्वरित प्रत्यक्ष वैद्यकीय मदत घ्या.") : pick("I don’t have confirmed information for that question. Please choose a topic below or contact reception for help.", "इस प्रश्न की पुष्ट जानकारी मेरे पास नहीं है। नीचे विषय चुनें या रिसेप्शन से संपर्क करें।", "या प्रश्नाची खात्रीशीर माहिती माझ्याकडे नाही. खालील विषय निवडा किंवा रिसेप्शनशी संपर्क करा.")}</p><a href={data.tel}>{data.phone}</a></>}</div></div>;
        })}
      </div>
      <div className={styles.topics}>{assistantTopics.map(topic => <button type="button" key={topic.id} onClick={() => send(topic.title[lang], topic.id)}>{topic.title[lang]}</button>)}</div>
      <form className={styles.form} onSubmit={event => { event.preventDefault(); send(question); }}><label className={styles.srOnly} htmlFor="assistant-question">{pick("Ask a hospital question", "अस्पताल के बारे में पूछें", "रुग्णालयाबद्दल विचारा")}</label><input id="assistant-question" ref={input} value={question} maxLength={300} autoComplete="off" placeholder={pick("How can I help?", "मैं कैसे मदद कर सकता हूँ?", "मी कशी मदत करू?")} onChange={event => setQuestion(event.target.value)} /><button type="submit" disabled={!question.trim()} aria-label={pick("Send question", "प्रश्न भेजें", "प्रश्न पाठवा")}><LuSend /></button></form>
      <p className={styles.notice}>{pick("Automated information guide, not live staff. No bookings or medical advice. Messages stay in this page; do not enter personal or medical details.", "यह स्वचालित सूचना सहायक है, लाइव स्टाफ नहीं। बुकिंग या चिकित्सा सलाह नहीं देता। संदेश इसी पेज पर रहते हैं; निजी या चिकित्सा जानकारी न लिखें।", "ही स्वयंचलित माहिती सेवा आहे, प्रत्यक्ष कर्मचारी नाहीत. बुकिंग किंवा वैद्यकीय सल्ला दिला जात नाही. संदेश याच पानावर राहतात; वैयक्तिक किंवा वैद्यकीय माहिती देऊ नका.")}</p>
    </section>}
    <button type="button" className={styles.launcher} ref={launcher} aria-label={pick("Open hospital assistant", "अस्पताल सहायक खोलें", "रुग्णालय सहाय्यक उघडा")} aria-expanded={open} onClick={() => open ? close() : setOpen(true)}><LuMessageCircle aria-hidden="true" /><span>{pick("Ask us", "पूछें", "विचारा")}</span></button>
  </div>;
}
