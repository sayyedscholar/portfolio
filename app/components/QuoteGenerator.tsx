"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaQuoteLeft, FaRedo, FaCopy, FaCheck, FaMagic } from "react-icons/fa";
import { useLanguage } from "../lib/LanguageContext";
import { getLocalizedText } from "../lib/data";

type Localized = { en: string; hi: string; ur: string; ar: string };

type Quote = {
  text: Localized;
  author: Localized;
  category: string;
};

const L = (en: string, hi: string, ur: string, ar: string): Localized => ({
  en,
  hi,
  ur,
  ar,
});

const quotes: Quote[] = [
  {
    text: L(
      "The only way to do great work is to love what you do.",
      "महान काम करने का एकमात्र तरीका यह है कि आप जो करते हैं उससे प्यार करें।",
      "شاندار کام کرنے کا واحد طریقہ یہ ہے کہ آپ جو کرتے ہیں اسے پسند کریں۔",
      "الطريقة الوحيدة للقيام بعمل رائع هي أن تحب ما تفعله.",
    ),
    author: L("Steve Jobs", "स्टीव जॉब्स", "سٹیو جابز", "ستيف جوبز"),
    category: "Inspiration",
  },
  {
    text: L(
      "Code is like humor. When you have to explain it, it's bad.",
      "कोड हास्य की तरह है। जब आपको इसे समझाना पड़े, तो वह खराब है।",
      "کوڈ مزاح کی طرح ہے۔ جب آپ کو اسے سمجھانا پڑے تو وہ برا ہے۔",
      "البرمجة تشبه الفكاهة. عندما تضطر إلى شرحها، تكون سيئة.",
    ),
    author: L("Cory House", "कोरी हाउस", "کوری ہاؤس", "كوري هاوس"),
    category: "Programming",
  },
  {
    text: L(
      "The best error message is the one that never shows up.",
      "सबसे अच्छा त्रुटि संदेश वह है जो कभी सामने न आए।",
      "بہترین ایرر میسج وہ ہے جو کبھی سامنے نہ آئے۔",
      "أفضل رسالة خطأ هي التي لا تظهر أبدًا.",
    ),
    author: L("Thomas Fuchs", "थॉमस फ़ुक्स", "تھامس فوکس", "توماس فوكس"),
    category: "Programming",
  },
  {
    text: L(
      "First, solve the problem. Then, write the code.",
      "पहले समस्या हल करें। फिर कोड लिखें।",
      "پہلے مسئلہ حل کریں۔ پھر کوڈ لکھیں۔",
      "أولًا، حل المشكلة. ثم اكتب الكود.",
    ),
    author: L("John Johnson", "जॉन जॉनसन", "جان جانسن", "جون جونسون"),
    category: "Programming",
  },
  {
    text: L(
      "Simplicity is the soul of efficiency.",
      "सादगी दक्षता की आत्मा है।",
      "سادگی کارکردگی کی روح ہے۔",
      "البساطة هي روح الكفاءة.",
    ),
    author: L(
      "Austin Freeman",
      "ऑस्टिन फ़्रीमैन",
      "آسٹن فری مین",
      "أوستن فريمان",
    ),
    category: "Wisdom",
  },
  {
    text: L(
      "Make it work, make it right, make it fast.",
      "इसे काम करने दें, इसे सही करें, इसे तेज़ करें।",
      "اسے کام کرنے دیں، درست کریں، پھر تیز کریں۔",
      "اجعلها تعمل، اجعلها صحيحة، اجعلها سريعة.",
    ),
    author: L("Kent Beck", "केंट बेक", "کینٹ بیک", "كينت بيك"),
    category: "Programming",
  },
  {
    text: L(
      "Talk is cheap. Show me the code.",
      "बातें सस्ती हैं। मुझे कोड दिखाओ।",
      "باتیں سستی ہیں۔ مجھے کوڈ دکھائیں۔",
      "الكلام رخيص. أرني الكود.",
    ),
    author: L(
      "Linus Torvalds",
      "लिनस टोरवाल्ड्स",
      "لینس ٹوروالڈز",
      "لينوس تورفالدس",
    ),
    category: "Programming",
  },
  {
    text: L(
      "Programs must be written for people to read, and only incidentally for machines to execute.",
      "प्रोग्राम लोगों के पढ़ने के लिए लिखे जाने चाहिए, और मशीनों के चलाने के लिए केवल संयोगवश।",
      "پروگرام لوگوں کے پڑھنے کے لیے لکھے جائیں، اور مشینوں کے چلانے کے لیے صرف اتفاقاً۔",
      "يجب كتابة البرامج ليقرأها البشر، ولمجرد تنفيذها على الآلات بشكل عرضي.",
    ),
    author: L(
      "Harold Abelson",
      "हैरल्ड एबेल्सन",
      "ہیرالڈ ایبلسن",
      "هارولد أبيلسون",
    ),
    category: "Programming",
  },
  {
    text: L(
      "Any fool can write code that a computer can understand. Good programmers write code that humans can understand.",
      "कोई भी मूर्ख ऐसा कोड लिख सकता है जो कंप्यूटर समझ सके। अच्छे प्रोग्रामर वह कोड लिखते हैं जो इंसान समझ सकें।",
      "کوئی بھی نادان کوڈ لکھ سکتا ہے جو کمپیوٹر سمجھ سکے۔ اچھے پروگرامر وہ کوڈ لکھتے ہیں جو انسان سمجھ سکیں۔",
      "يمكن لأي أحمق كتابة كود يفهمه الحاسوب. المبرمجون الجيدون يكتبون كودًا يفهمه البشر.",
    ),
    author: L("Martin Fowler", "मार्टिन फ़ाउलर", "مارٹن فاؤلر", "مارتن فاولر"),
    category: "Programming",
  },
  {
    text: L(
      "The most damaging phrase in the language is 'It's always been done this way.'",
      "भाषा में सबसे हानिकारक वाक्य है: 'यह हमेशा से ऐसे ही होता आया है।'",
      "زبان کا سب سے نقصان دہ جملہ ہے: 'یہ ہمیشہ سے ایسے ہی ہوتا آیا ہے۔'",
      "أكثر عبارة مضرّة في اللغة هي: 'لقد كان الأمر دائمًا على هذا النحو.'",
    ),
    author: L("Grace Hopper", "ग्रेस हॉपर", "گریس ہاپر", "غريس هوبير"),
    category: "Innovation",
  },
  {
    text: L(
      "Knowledge is power.",
      "ज्ञान शक्ति है।",
      "علم طاقت ہے۔",
      "المعرفة قوة.",
    ),
    author: L("Francis Bacon", "फ़्रांसिस बेकन", "فرانسس بیکن", "فرانسيس بيكون"),
    category: "Wisdom",
  },
  {
    text: L(
      "The future belongs to those who believe in the beauty of their dreams.",
      "भविष्य उनका है जो अपने सपनों की सुंदरता पर विश्वास करते हैं।",
      "مستقبل ان لوگوں کا ہے جو اپنے خوابوں کی خوبصورتی پر یقین رکھتے ہیں۔",
      "المستقبل لمن يؤمنون بجمال أحلامهم.",
    ),
    author: L(
      "Eleanor Roosevelt",
      "एलेनोर रूज़वेल्ट",
      "ایلینور روزویلٹ",
      "إليانور روزفلت",
    ),
    category: "Inspiration",
  },
  {
    text: L(
      "Success is not final, failure is not fatal: it is the courage to continue that counts.",
      "सफलता अंतिम नहीं, असफलता घातक नहीं: मायने रखता है आगे बढ़ने का साहस।",
      "کامیابی حتمی نہیں، ناکامی مہلک نہیں: اہمیت جاری رکھنے کی ہمت کی ہے۔",
      "النجاح ليس نهائيًا، والفشل ليس قاتلًا: الشجاعة على الاستمرار هي ما يهم.",
    ),
    author: L(
      "Winston Churchill",
      "विंस्टन चर्चिल",
      "ونسٹن چرچل",
      "ونستون تشرشل",
    ),
    category: "Motivation",
  },
  {
    text: L(
      "It always seems impossible until it's done.",
      "जब तक हो न जाए, यह हमेशा असंभव लगता है।",
      "جب تک ہو نہ جائے، یہ ہمیشہ ناممکن لگتا ہے۔",
      "يبدو الأمر دائمًا مستحيلًا حتى يتحقق.",
    ),
    author: L(
      "Nelson Mandela",
      "नेल्सन मंडेला",
      "نیلسن منڈیلا",
      "نيلسون مانديلا",
    ),
    category: "Motivation",
  },
  {
    text: L(
      "Don't watch the clock; do what it does. Keep going.",
      "घड़ी को मत देखो; वह जो करती है वही करो। चलते रहो।",
      "گھڑی کو نہ دیکھیں؛ وہ جو کرتی ہے وہ کریں۔ چلتے رہیں۔",
      "لا تنظر إلى الساعة؛ افعل ما تفعله. استمر.",
    ),
    author: L("Sam Levenson", "सैम लेवेन्सन", "سیم لیونسن", "سام ليفنسون"),
    category: "Productivity",
  },
  {
    text: L(
      "The best time to plant a tree was 20 years ago. The second best time is now.",
      "पेड़ लगाने का सबसे अच्छा समय 20 साल पहले था। दूसरा सबसे अच्छा समय अब है।",
      "درخت لگانے کا بہترین وقت 20 سال پہلے تھا۔ دوسرا بہترین وقت اب ہے۔",
      "أفضل وقت لزراعة شجرة كان قبل 20 عامًا. وثاني أفضل وقت هو الآن.",
    ),
    author: L("Chinese Proverb", "चीनी कहावत", "چینی کہاوت", "مثل صيني"),
    category: "Wisdom",
  },
  {
    text: L(
      "Your limitation is only your imagination.",
      "आपकी सीमा केवल आपकी कल्पना है।",
      "آپ کی حد صرف آپ کا تصور ہے۔",
      "حدودك هي خيالك فقط.",
    ),
    author: L("Unknown", "अज्ञात", "نامعلوم", "مجهول"),
    category: "Inspiration",
  },
  {
    text: L(
      "Push yourself, because no one else is going to do it for you.",
      "खुद को आगे बढ़ाएँ, क्योंकि कोई और आपके लिए यह नहीं करेगा।",
      "خود کو آگے بڑھائیں، کیونکہ کوئی اور آپ کے لیے یہ نہیں کرے گا۔",
      "ادفع نفسك، لأن لا أحد سيفعل ذلك نيابة عنك.",
    ),
    author: L("Unknown", "अज्ञात", "نامعلوم", "مجهول"),
    category: "Motivation",
  },
  {
    text: L(
      "Great things never come from comfort zones.",
      "महान चीज़ें कभी आराम क्षेत्र से नहीं आतीं।",
      "عظیم چیزیں کبھی آرام کے دائرے سے نہیں آتیں۔",
      "الأشياء العظيمة لا تأتي أبدًا من مناطق الراحة.",
    ),
    author: L("Unknown", "अज्ञात", "نامعلوم", "مجهول"),
    category: "Motivation",
  },
  {
    text: L(
      "Dream it. Wish it. Do it.",
      "इसका सपना देखो। इसकी कामना करो। इसे करो।",
      "اس کا خواب دیکھیں۔ اس کی خواہش کریں۔ اسے کریں۔",
      "احلم به. تمنّه. افعله.",
    ),
    author: L("Unknown", "अज्ञात", "نامعلوم", "مجهول"),
    category: "Inspiration",
  },
  {
    text: L(
      "Success doesn't just find you. You have to go out and get it.",
      "सफलता खुद आपको नहीं ढूँढती। आपको बाहर जाकर उसे पाना होता है।",
      "کامیابی خود آپ کو نہیں ڈھونڈتی۔ آپ کو نکل کر اسے حاصل کرنا ہوتا ہے۔",
      "النجاح لا يجدك من تلقاء نفسه. عليك أن تخرج وتحصل عليه.",
    ),
    author: L("Unknown", "अज्ञात", "نامعلوم", "مجهول"),
    category: "Motivation",
  },
  {
    text: L(
      "The harder you work for something, the greater you'll feel when you achieve it.",
      "किसी चीज़ के लिए जितनी मेहनत करेंगे, उसे पाने पर उतना ही बेहतर महसूस करेंगे।",
      "کسی چیز کے لیے جتنی محنت کریں گے، حاصل کرنے پر اتنا ہی بہتر محسوس کریں گے۔",
      "كلما عملت بجد أكبر لشيء ما، شعرت بعظمة أكبر عند تحقيقه.",
    ),
    author: L("Unknown", "अज्ञात", "نامعلوم", "مجهول"),
    category: "Motivation",
  },
  {
    text: L(
      "Dream bigger. Do bigger.",
      "बड़े सपने देखो। बड़े काम करो।",
      "بڑے خواب دیکھیں۔ بڑے کام کریں۔",
      "احلم أكبر. افعل أكبر.",
    ),
    author: L("Unknown", "अज्ञात", "نامعلوم", "مجهول"),
    category: "Inspiration",
  },
  {
    text: L(
      "Don't stop when you're tired. Stop when you're done.",
      "थकने पर मत रुको। काम पूरा होने पर रुको।",
      "تھک جانے پر نہ رکیں۔ کام مکمل ہونے پر رکیں۔",
      "لا تتوقف عندما تتعب. توقف عندما تنتهي.",
    ),
    author: L("Unknown", "अज्ञात", "نامعلوم", "مجهول"),
    category: "Productivity",
  },
  {
    text: L(
      "Wake up with determination. Go to bed with satisfaction.",
      "संकल्प के साथ जागो। संतोष के साथ सोओ।",
      "عزم کے ساتھ جاگیں۔ اطمینان کے ساتھ سوئیں۔",
      "استيقظ بعزيمة. ونم برضا.",
    ),
    author: L("Unknown", "अज्ञात", "نامعلوم", "مجهول"),
    category: "Productivity",
  },
];

const categories = [
  "All",
  "Programming",
  "Inspiration",
  "Motivation",
  "Wisdom",
  "Productivity",
  "Innovation",
];

const categoryKey = (category: string) =>
  `tools.quotes.${category.toLowerCase()}`;

export default function QuoteGenerator() {
  const { t, language } = useLanguage();
  const [currentQuote, setCurrentQuote] = useState<Quote>(quotes[0]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [copied, setCopied] = useState(false);
  const [history, setHistory] = useState<Quote[]>([quotes[0]]);

  const text = getLocalizedText(currentQuote.text, language);
  const author = getLocalizedText(currentQuote.author, language);

  const filteredQuotes =
    selectedCategory === "All"
      ? quotes
      : quotes.filter((q) => q.category === selectedCategory);

  const generateQuote = () => {
    const availableQuotes = filteredQuotes.filter(
      (q) => q.text.en !== currentQuote.text.en,
    );
    const quotesToChoose =
      availableQuotes.length > 0 ? availableQuotes : filteredQuotes;
    const randomQuote =
      quotesToChoose[Math.floor(Math.random() * quotesToChoose.length)];
    setCurrentQuote(randomQuote);
    setHistory((prev) => [randomQuote, ...prev].slice(0, 5));
  };

  const copyToClipboard = () => {
    const value = `"${text}" - ${author}`;
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 p-4">
      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => {
              setSelectedCategory(category);
              // Generate new quote from this category
              const catQuotes =
                category === "All"
                  ? quotes
                  : quotes.filter((q) => q.category === category);
              const randomQuote =
                catQuotes[Math.floor(Math.random() * catQuotes.length)];
              setCurrentQuote(randomQuote);
            }}
            className={`rounded-full px-3 py-1.5 text-sm font-medium transition-all ${
              selectedCategory === category
                ? "bg-gradient-to-r from-primary-500 to-accent-500 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700"
            }`}
          >
            {t(categoryKey(category))}
          </button>
        ))}
      </div>

      {/* Quote Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuote.text.en}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="w-full rounded-2xl border border-primary-200 bg-gradient-to-br from-primary-50 to-accent-50 p-8 dark:border-primary-800 dark:from-primary-900/20 dark:to-accent-900/20"
        >
          <div className="mb-4 flex justify-center">
            <FaQuoteLeft className="h-8 w-8 text-primary-500 opacity-50" />
          </div>

          <blockquote className="mb-6 text-center">
            <p className="text-xl font-semibold leading-relaxed text-gray-800 dark:text-gray-200 sm:text-2xl">
              &quot;{text}&quot;
            </p>
          </blockquote>

          <div className="flex flex-col items-center gap-2">
            <div className="flex items-center gap-2">
              <FaMagic className="h-4 w-4 text-accent-500" />
              <span className="font-medium text-accent-600 dark:text-accent-400">
                {author}
              </span>
            </div>
            <span className="rounded-full bg-white/50 px-3 py-1 text-xs text-gray-500 dark:bg-gray-800/50">
              {t(categoryKey(currentQuote.category))}
            </span>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={generateQuote}
          className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary-500 to-accent-500 px-6 py-3 font-semibold text-white transition-all hover:shadow-lg"
        >
          <FaRedo className="h-5 w-5" />
          {t("tools.quotes.newQuote")}
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={copyToClipboard}
          className="flex items-center gap-2 rounded-xl border-2 border-gray-200 bg-white px-6 py-3 font-semibold text-gray-700 transition-all hover:border-primary-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300"
        >
          {copied ? (
            <>
              <FaCheck className="h-5 w-5 text-green-500" />
              {t("tools.quotes.copied")}
            </>
          ) : (
            <>
              <FaCopy className="h-5 w-5" />
              {t("tools.quotes.copy")}
            </>
          )}
        </motion.button>
      </div>

      {/* Recent History */}
      {history.length > 1 && (
        <div className="w-full">
          <h4 className="mb-3 text-center text-sm font-semibold text-gray-600 dark:text-gray-400">
            {t("tools.quotes.recent")}
          </h4>
          <div className="flex flex-wrap justify-center gap-2">
            {history.slice(1, 5).map((quote, index) => {
              const quoteText = getLocalizedText(quote.text, language);
              return (
                <button
                  key={`${quote.text.en}-${index}`}
                  onClick={() => setCurrentQuote(quote)}
                  className="max-w-[200px] truncate rounded-lg bg-gray-100 px-3 py-1.5 text-xs text-gray-600 transition-colors hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700"
                  title={`"${quoteText}" - ${getLocalizedText(quote.author, language)}`}
                >
                  {quoteText.slice(0, 30)}...
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
