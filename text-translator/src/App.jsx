import { useState } from "react";
import axios from "axios";

const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "hi", label: "Hindi" },
  { code: "es", label: "Spanish" },
  { code: "de", label: "German" },
  { code: "fr", label: "French" },
  { code: "ja", label: "Japanese" },
];

const RAPIDAPI_KEY = import.meta.env.VITE_RAPIDAPI_KEY;

function extractTranslation(data) {
  return (
    data?.data?.translations?.[0]?.translatedText ??
    data?.translatedText ??
    data?.translation ??
    ""
  );
}

function App() {
  const [textinput, setTextinput] = useState("");
  const [translatedtext, setTranslatedtext] = useState("");
  const [sourceLang, setSourceLang] = useState("en");
  const [targetLang, setTargetLang] = useState("hi");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleTranslate = async () => {
    const trimmed = textinput.trim();
    if (!trimmed) {
      setError("Please enter some text to translate.");
      return;
    }

    if (sourceLang === targetLang) {
      setError("Source and target languages must be different.");
      return;
    }

    if (!RAPIDAPI_KEY) {
      setError("Missing API key. Add VITE_RAPIDAPI_KEY to your .env file.");
      return;
    }

    setLoading(true);
    setError("");
    setTranslatedtext("");

    try {
      const response = await axios.request({
        method: "POST",
        url: "https://google-translator9.p.rapidapi.com/v2",
        headers: {
          "x-rapidapi-key": RAPIDAPI_KEY,
          "x-rapidapi-host": "google-translator9.p.rapidapi.com",
          "Content-Type": "application/json",
        },
        data: {
          q: trimmed,
          source: sourceLang,
          target: targetLang,
          format: "text",
        },
      });

      const result = extractTranslation(response.data);
      if (!result) {
        setError("Could not read translation from the API response.");
        return;
      }

      setTranslatedtext(result);
    } catch (err) {
      const message =
        err.response?.data?.message ??
        err.response?.data?.error ??
        err.message ??
        "Translation failed. Please try again.";
      setError(message);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setTextinput("");
    setTranslatedtext("");
    setError("");
  };

  const handleSwapLanguages = () => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    setTextinput(translatedtext);
    setTranslatedtext("");
    setError("");
  };

  const handleCopy = async () => {
    if (!translatedtext) return;

    try {
      await navigator.clipboard.writeText(translatedtext);
    } catch (err) {
      console.error(err);
      setError("Could not copy to clipboard.");
    }
  };

  return (
    <div className="min-h-screen w-screen bg-slate-200 flex items-center justify-center p-6">
      <div className="flex flex-col items-center gap-6 w-full max-w-2xl">
        <h1 className="text-3xl font-bold text-slate-800">Text Translator</h1>

        <div className="flex flex-col sm:flex-row items-center gap-3 w-full">
          <div className="flex flex-col gap-1 w-full sm:w-auto">
            <label htmlFor="source-language" className="text-sm font-medium text-slate-600">
              From
            </label>
            <select
              id="source-language"
              className="bg-white rounded-md border-2 border-gray-300 text-base p-2 px-4 w-full sm:w-44"
              value={sourceLang}
              onChange={(e) => setSourceLang(e.target.value)}
              disabled={loading}
            >
              {LANGUAGES.map(({ code, label }) => (
                <option key={code} value={code}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={handleSwapLanguages}
            disabled={loading}
            className="mt-5 sm:mt-6 bg-white border-2 border-gray-300 rounded-md px-3 py-2 text-sm hover:bg-slate-50 disabled:opacity-50"
            aria-label="Swap languages"
          >
            ⇄
          </button>

          <div className="flex flex-col gap-1 w-full sm:w-auto">
            <label htmlFor="target-language" className="text-sm font-medium text-slate-600">
              To
            </label>
            <select
              id="target-language"
              className="bg-white rounded-md border-2 border-gray-300 text-base p-2 px-4 w-full sm:w-44"
              value={targetLang}
              onChange={(e) => setTargetLang(e.target.value)}
              disabled={loading}
            >
              {LANGUAGES.map(({ code, label }) => (
                <option key={code} value={code}>
                  {label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-col gap-4 w-full">
          <div className="flex flex-col gap-1">
            <label htmlFor="text-to-translate" className="text-sm font-medium text-slate-600">
              Text to translate
            </label>
            <textarea
              id="text-to-translate"
              placeholder="Enter text here..."
              className="bg-white min-h-32 w-full rounded-md border-2 border-gray-300 text-lg p-3 resize-y"
              value={textinput}
              onChange={(e) => setTextinput(e.target.value)}
              disabled={loading}
            />
          </div>

          <div className="flex flex-col gap-1">
            <div className="flex items-center justify-between">
              <label htmlFor="translated-text" className="text-sm font-medium text-slate-600">
                Translated text
              </label>
              {translatedtext && (
                <button
                  type="button"
                  onClick={handleCopy}
                  className="text-sm text-blue-600 hover:text-blue-800"
                >
                  Copy
                </button>
              )}
            </div>
            <textarea
              id="translated-text"
              placeholder="Translation will appear here..."
              className="bg-slate-50 min-h-32 w-full rounded-md border-2 border-gray-300 text-lg p-3 resize-y"
              value={translatedtext}
              readOnly
            />
          </div>
        </div>

        {error && (
          <p className="w-full text-sm text-red-600 bg-red-50 border border-red-200 rounded-md p-3">
            {error}
          </p>
        )}

        <div className="flex items-center gap-4">
          <button
            type="button"
            className="bg-blue-500 hover:bg-blue-600 text-white p-2 px-6 rounded-md disabled:opacity-50 disabled:cursor-not-allowed"
            onClick={handleTranslate}
            disabled={loading || !textinput.trim()}
          >
            {loading ? "Translating..." : "Translate"}
          </button>
          <button
            type="button"
            className="bg-red-500 hover:bg-red-600 text-white p-2 px-6 rounded-md disabled:opacity-50"
            onClick={handleClear}
            disabled={loading}
          >
            Clear
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
