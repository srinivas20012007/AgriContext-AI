import React, { useState } from 'react';
import { Mic, MicOff, Volume2, Square, Globe } from 'lucide-react';
import { voiceManager } from '../utils/voiceUtils';
import { getTranslation } from '../utils/i18n';

export default function VoiceAssistantBar({ lang, onVoiceInput, textToSpeak }) {
  const [isListening, setIsListening] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [recognizedText, setRecognizedText] = useState('');

  const handleMicClick = () => {
    if (isListening) {
      voiceManager.stopListening();
      setIsListening(false);
    } else {
      setIsListening(true);
      setRecognizedText('Listening...');
      voiceManager.startListening(
        (text) => {
          setRecognizedText(text);
          setIsListening(false);
          if (onVoiceInput) onVoiceInput(text);
        },
        (err) => {
          setRecognizedText(`Error: ${err}`);
          setIsListening(false);
        },
        lang
      );
    }
  };

  const handleSpeakClick = () => {
    if (isPlaying) {
      voiceManager.stopSpeaking();
      setIsPlaying(false);
    } else if (textToSpeak) {
      setIsPlaying(true);
      voiceManager.speak(textToSpeak, lang);
      setTimeout(() => setIsPlaying(false), 8000);
    }
  };

  return (
    <div className="bg-gradient-to-r from-emerald-950/90 via-slate-900 to-emerald-950/90 border border-emerald-500/30 rounded-xl p-3 flex flex-wrap items-center justify-between gap-3 text-xs shadow-lg">
      <div className="flex items-center space-x-3">
        <button
          onClick={handleMicClick}
          className={`p-2.5 rounded-full transition flex items-center justify-center font-bold ${
            isListening ? 'bg-red-600 animate-pulse text-white' : 'bg-emerald-600 hover:bg-emerald-500 text-white'
          }`}
          title="Voice Search / Input"
        >
          {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
        </button>

        <div>
          <div className="flex items-center space-x-1.5 font-bold text-emerald-300">
            <Globe className="w-3.5 h-3.5 text-emerald-400" />
            <span>Voice Assistant ({lang === 'ta' ? 'தமிழ் 🇮🇳' : 'English 🇬🇧'})</span>
          </div>
          <p className="text-[11px] text-slate-300 mt-0.5 truncate max-w-xs md:max-w-md">
            {recognizedText || (isListening ? "Say parameter (e.g. 'pH 6.5', 'Rice')..." : "Click mic to speak voice commands")}
          </p>
        </div>
      </div>

      {textToSpeak && (
        <div className="flex items-center space-x-2">
          <button
            onClick={handleSpeakClick}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition ${
              isPlaying ? 'bg-amber-600 text-white animate-pulse' : 'bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-emerald-500/30'
            }`}
          >
            {isPlaying ? (
              <>
                <Square className="w-3.5 h-3.5" />
                <span>{getTranslation(lang, 'stop_audio')}</span>
              </>
            ) : (
              <>
                <Volume2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>{getTranslation(lang, 'speak_advisory')}</span>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
