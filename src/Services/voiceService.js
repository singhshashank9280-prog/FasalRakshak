// ========================================================
// FasalRakshak - Voice Service
// Speech Recognition + Text-to-Speech
// ========================================================

// ========================================================
// SUPPORTED LANGUAGES
// ========================================================

const voiceLanguages = {
    english: "en-IN",
    hindi: "hi-IN",
    bengali: "bn-IN",
    telugu: "te-IN",
    marathi: "mr-IN",
    tamil: "ta-IN",
    gujarati: "gu-IN",
    kannada: "kn-IN",
    malayalam: "ml-IN",
    punjabi: "pa-IN",
    odia: "or-IN",
    assamese: "as-IN"
};

// ========================================================
// GET LANGUAGE CODE
// ========================================================

const getLanguageCode = (language) => {
    return (
        voiceLanguages[language] ||
        voiceLanguages.english
    );
};

// ========================================================
// SPEECH RECOGNITION
// ========================================================

export const startSpeechRecognition = (
    language,
    onResult,
    onStart,
    onError,
    onEnd
) => {
    const SpeechRecognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
        throw new Error(
            "Speech recognition is not supported in this browser."
        );
    }

    const recognition =
        new SpeechRecognition();

    recognition.lang =
        getLanguageCode(language);

    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = onStart;

    recognition.onresult = (event) => {
        const text =
            event.results[0][0].transcript;

        onResult(text);
    };

    recognition.onerror = onError;
    recognition.onend = onEnd;

    recognition.start();

    return recognition;
};

// ========================================================
// GET AVAILABLE BROWSER VOICE
// ========================================================

const getVoiceForLanguage = (languageCode) => {
    const voices =
        window.speechSynthesis.getVoices();

    if (!voices.length) {
        return null;
    }

    // Exact match first
    let voice = voices.find(
        (item) =>
            item.lang.toLowerCase() ===
            languageCode.toLowerCase()
    );

    if (voice) {
        return voice;
    }

    // Match language without region
    const baseLanguage =
        languageCode
            .split("-")[0]
            .toLowerCase();

    voice = voices.find(
        (item) =>
            item.lang
                .toLowerCase()
                .startsWith(baseLanguage + "-")
    );

    if (voice) {
        return voice;
    }

    // Some browsers may return only the language
    voice = voices.find(
        (item) =>
            item.lang
                .toLowerCase() === baseLanguage
    );

    return voice || null;
};

// ========================================================
// TEXT TO SPEECH
// ========================================================

export const speakText = (
    text,
    language
) => {
    if (!window.speechSynthesis) {
        throw new Error(
            "Text-to-speech is not supported in this browser."
        );
    }

    if (!text || !text.trim()) {
        return null;
    }

    // Stop previous speech
    window.speechSynthesis.cancel();

    const languageCode =
        getLanguageCode(language);

    const utterance =
        new SpeechSynthesisUtterance(text);

    utterance.lang =
        languageCode;

    utterance.rate = 0.9;
    utterance.pitch = 1;
    utterance.volume = 1;

    // Try to find a voice for selected language
    const voice =
        getVoiceForLanguage(languageCode);

    if (voice) {
        utterance.voice = voice;
    }

    window.speechSynthesis.speak(
        utterance
    );

    return utterance;
};

// ========================================================
// STOP TEXT TO SPEECH
// ========================================================

export const stopSpeaking = () => {
    if (!window.speechSynthesis) {
        return;
    }

    window.speechSynthesis.cancel();
};

// ========================================================
// CHECK WHETHER SPEECH IS CURRENTLY PLAYING
// ========================================================

export const isSpeaking = () => {
    if (!window.speechSynthesis) {
        return false;
    }

    return window.speechSynthesis.speaking;
};
