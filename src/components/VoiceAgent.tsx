import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mic, MicOff, X, Phone, PhoneOff, Volume2, Loader2 } from 'lucide-react';
import { Button } from './ui/Button';
import { GoogleGenAI, Modality, LiveServerMessage } from "@google/genai";

export function VoiceAgent() {
  const [isActive, setIsActive] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const sessionRef = useRef<any>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [isSpeaking, setIsSpeaking] = useState(false);
  const nextStartTimeRef = useRef<number>(0);

  const addLog = (msg: string) => {
    setLogs(prev => [msg, ...prev].slice(0, 5));
  };

  const playAudio = async (base64Data: string) => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
    }
    const context = audioContextRef.current;
    
    if (context.state === 'suspended') {
      await context.resume();
    }
    
    try {
      const binaryString = atob(base64Data);
      const bytes = new Uint8Array(binaryString.length);
      for (let i = 0; i < binaryString.length; i++) {
        bytes[i] = binaryString.charCodeAt(i);
      }
      
      const int16Data = new Int16Array(bytes.buffer);
      const float32Data = new Float32Array(int16Data.length);
      for (let i = 0; i < int16Data.length; i++) {
        float32Data[i] = int16Data[i] / 32768.0;
      }
      
      const audioBuffer = context.createBuffer(1, float32Data.length, 24000);
      audioBuffer.getChannelData(0).set(float32Data);
      
      const source = context.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(context.destination);
      
      const startTime = Math.max(context.currentTime, nextStartTimeRef.current);
      source.start(startTime);
      nextStartTimeRef.current = startTime + audioBuffer.duration;
      
      setIsSpeaking(true);
      source.onended = () => {
        if (context.currentTime >= nextStartTimeRef.current - 0.1) {
          setIsSpeaking(false);
        }
      };
    } catch (e) {
      console.error("Error playing audio:", e);
      addLog("Playback error.");
    }
  };

  const startCall = async () => {
    setIsConnecting(true);
    setLogs([]);
    addLog("Connecting to Lumina AI...");
    
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      
      const session = await ai.live.connect({
        model: "gemini-2.5-flash-native-audio-preview-09-2025",
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: "Zephyr" } },
          },
          systemInstruction: "You are Alex, a friendly medical voice assistant for Lumina Health. Help patients with scheduling and general clinic info. Keep responses brief and conversational. Introduce yourself briefly when the call starts.",
        },
        callbacks: {
          onopen: () => {
            setIsActive(true);
            setIsConnecting(false);
            addLog("Connected. Alex is ready.");
            
            if (!audioContextRef.current) {
              audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
            }
            nextStartTimeRef.current = audioContextRef.current.currentTime;
            
            startAudioCapture();
          },
          onmessage: async (message: LiveServerMessage) => {
            if (message.serverContent?.modelTurn?.parts[0]?.inlineData?.data) {
              playAudio(message.serverContent.modelTurn.parts[0].inlineData.data);
            }
            if (message.serverContent?.interrupted) {
              setIsSpeaking(false);
              if (audioContextRef.current) {
                nextStartTimeRef.current = audioContextRef.current.currentTime;
              }
              addLog("Alex was interrupted.");
            }
            if (message.setupComplete) {
              addLog("Setup complete.");
            }
          },
          onclose: () => {
            addLog("Session closed.");
            endCall();
          },
          onerror: (err) => {
            console.error("Live API Error:", err);
            addLog("AI connection error.");
            endCall();
          }
        }
      });
      
      sessionRef.current = session;
    } catch (error) {
      console.error("Failed to start call:", error);
      setIsConnecting(false);
      addLog("Connection failed.");
    }
  };

  const endCall = () => {
    if (sessionRef.current) {
      sessionRef.current.close();
      sessionRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setIsActive(false);
    setIsConnecting(false);
    setIsListening(false);
    setIsSpeaking(false);
  };

  const startAudioCapture = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      
      const captureContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      const source = captureContext.createMediaStreamSource(stream);
      const processor = captureContext.createScriptProcessor(4096, 1, 1);
      
      source.connect(processor);
      processor.connect(captureContext.destination);
      
      processor.onaudioprocess = (e) => {
        if (!sessionRef.current || sessionRef.current.readyState === 3) return;
        
        const inputData = e.inputBuffer.getChannelData(0);
        const pcmData = new Int16Array(inputData.length);
        for (let i = 0; i < inputData.length; i++) {
          pcmData[i] = Math.max(-1, Math.min(1, inputData[i])) * 0x7FFF;
        }
        
        // Robust base64 conversion
        const bytes = new Uint8Array(pcmData.buffer);
        let binary = '';
        for (let i = 0; i < bytes.byteLength; i++) {
          binary += String.fromCharCode(bytes[i]);
        }
        const base64Data = btoa(binary);
        
        try {
          sessionRef.current.sendRealtimeInput({
            media: { data: base64Data, mimeType: 'audio/pcm;rate=16000' }
          });
        } catch (err) {
          console.error("Error sending audio:", err);
        }
      };
      
      setIsListening(true);
    } catch (error) {
      console.error("Audio capture error:", error);
      addLog("Mic access denied.");
    }
  };

  return (
    <div className="fixed bottom-6 left-6 z-50 flex items-end gap-4">
      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="bg-white rounded-2xl shadow-2xl border border-slate-100 p-4 w-64 mb-2"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">Live Log</span>
              </div>
              <button onClick={endCall} className="text-slate-400 hover:text-red-500">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-2">
              {logs.map((log, i) => (
                <p key={i} className={`text-[11px] leading-tight ${i === 0 ? 'text-emerald-600 font-medium' : 'text-slate-400'}`}>
                  {log}
                </p>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col items-center gap-4">
        <AnimatePresence>
          {isActive && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              className="relative"
            >
              <motion.div
                animate={{ scale: isSpeaking ? [1, 1.4, 1] : [1, 1.1, 1] }}
                transition={{ duration: isSpeaking ? 0.5 : 2, repeat: Infinity }}
                className={`absolute inset-0 ${isSpeaking ? 'bg-emerald-400/40' : 'bg-emerald-400/20'} rounded-full`}
              />
              <div className="relative w-16 h-16 bg-emerald-600 rounded-full flex items-center justify-center shadow-lg">
                {isSpeaking ? <Volume2 className="text-white w-8 h-8" /> : <Mic className="text-white w-8 h-8" />}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <Button
          onClick={isActive ? endCall : startCall}
          disabled={isConnecting}
          className={`rounded-full h-14 px-6 shadow-xl gap-3 ${isActive ? 'bg-red-500 hover:bg-red-600' : 'bg-slate-900 hover:bg-slate-800'}`}
        >
          {isConnecting ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : isActive ? (
            <>
              <PhoneOff className="w-5 h-5" />
              End Call
            </>
          ) : (
            <>
              <Phone className="w-5 h-5" />
              Talk to Alex
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
