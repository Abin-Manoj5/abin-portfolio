import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  FiSend,
  FiCpu,
  FiUser,
  FiMinimize2,
  FiMic,
  FiVolume2,
  FiVolumeX,
} from "react-icons/fi";

import "./AIAssistant.css";
import PrimeRobot from "./PrimeRobot";

const suggestions = [
  "Who is Abin Manoj?",
  "What are his technical skills?",
  "Tell me about his projects",
  "How can I contact him?",
];

const welcomeMessage =
  "Greetings! I am Optimus Prime. Welcome to Abin Manoj's portfolio. I am here to guide you through his skills, projects, experience and achievements. How may I assist you today?";

const getRelevantSection = (text) => {
  const lower = text.toLowerCase();

  if (/skill|technology|tech stack/.test(lower)) return "skills";
  if (/project|built|developed/.test(lower)) return "projects";
  if (/experience|internship|work/.test(lower)) return "experience";
  if (/certificate/.test(lower)) return "certifications";
  if (/contact|email|reach/.test(lower)) return "contact";
  if (/github|repository/.test(lower)) return "github";

  if (/who is abin|about abin|background|education/.test(lower)) {
    return "about";
  }

  return null;
};

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [voiceReplies, setVoiceReplies] = useState(true);
  const [showGreeting, setShowGreeting] = useState(false);

  const recognitionRef = useRef(null);
  const chatBodyRef = useRef(null);

  const voiceEnabledRef = useRef(true);
  const speechUnlockedRef = useRef(false);
  const greetingSpokenRef = useRef(false);
  const speechFinishRef = useRef(null);

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: welcomeMessage,
    },
  ]);

  // Synchronize voice preference.
  useEffect(() => {
    voiceEnabledRef.current = voiceReplies;
  }, [voiceReplies]);

  // Show greeting near PRIME.
  useEffect(() => {
    const showTimer = setTimeout(() => {
      setShowGreeting(true);
    }, 2500);

    const hideTimer = setTimeout(() => {
      setShowGreeting(false);
    }, 8500);

    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  // Scroll to latest message.
  useEffect(() => {
    if (chatBodyRef.current) {
      chatBodyRef.current.scrollTop =
        chatBodyRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  // ==========================================
  // PRIME NORMAL BROWSER VOICE
  // ==========================================

  const stopPrimeAudio = (finish = true) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }

    if (finish) {
      const callback = speechFinishRef.current;
      speechFinishRef.current = null;
      callback?.();
    }
  };

const speakResponse = (text, onFinished) => {
  if (!text || !voiceEnabledRef.current) {
    onFinished?.();
    return;
  }

  if (!("speechSynthesis" in window)) {
    console.error("Browser speech synthesis is unavailable.");
    onFinished?.();
    return;
  }

  stopPrimeAudio(false);

  const utterance = new SpeechSynthesisUtterance(text);

  utterance.lang = "en-US";
  utterance.rate = 0.95;
  utterance.pitch = 1;
  utterance.volume = 1;

  const voices = window.speechSynthesis.getVoices();

  const selectedVoice =
    voices.find(
      (voice) =>
        voice.lang === "en-US" &&
        !voice.name.toLowerCase().includes("compact")
    ) ||
    voices.find((voice) => voice.lang.startsWith("en"));

  if (selectedVoice) {
    utterance.voice = selectedVoice;
  }

  let finished = false;

  const finishSpeaking = () => {
    if (finished) return;

    finished = true;

    if (speechFinishRef.current === finishSpeaking) {
      speechFinishRef.current = null;
    }

    onFinished?.();
  };

  speechFinishRef.current = finishSpeaking;

  utterance.onend = finishSpeaking;

  utterance.onerror = (event) => {
    console.error("PRIME voice error:", event.error);
    finishSpeaking();
  };

  // Resume browser speech engine.
  window.speechSynthesis.resume();

  window.speechSynthesis.speak(utterance);

  // Prevent Chrome speech engine from remaining paused.
  setTimeout(() => {
    window.speechSynthesis.resume();
  }, 100);
};

  // ==========================================
  // END PRIME VOICE SYSTEM
  // ==========================================

  // Unlock voice after user interaction.
useEffect(() => {
  const unlockAudio = () => {
    if (!("speechSynthesis" in window)) return;

    // Resume speech whenever the user interacts.
    window.speechSynthesis.resume();

    if (speechUnlockedRef.current) return;

    speechUnlockedRef.current = true;

    if (!greetingSpokenRef.current && voiceEnabledRef.current) {
      greetingSpokenRef.current = true;
      speakResponse(welcomeMessage);
    }
  };

  window.addEventListener("pointerdown", unlockAudio, true);
window.addEventListener("keydown", unlockAudio, true);
window.addEventListener("touchstart", unlockAudio, true);

  return () => {
    window.removeEventListener("pointerdown", unlockAudio);
    window.removeEventListener("keydown", unlockAudio);
    window.removeEventListener("touchstart", unlockAudio, true);
  };
}, []);

  // Cleanup.
  useEffect(() => {
    return () => {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }

      recognitionRef.current?.stop();
    };
  }, []);

  // ==========================================
  // MICROPHONE INPUT
  // ==========================================

  const startVoiceInput = () => {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Voice input is not supported in this browser.");
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-US";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event) => {
      setInput(event.results[0][0].transcript);
    };

    recognition.onerror = (event) => {
      console.error("Microphone Error:", event.error);
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;

    recognition.start();
  };

  // ==========================================
  // PORTFOLIO NAVIGATION
  // ==========================================

  const navigateToSection = (section) => {
    const element = document.getElementById(section);

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  // ==========================================
  // SEND MESSAGE TO GEMINI
  // ==========================================

  const sendMessage = async (message = input) => {
    const userMessage = message.trim();

    if (!userMessage || isTyping) return;

    setInput("");

    const history = messages
      .slice(1)
      .filter((item) => item.text)
      .slice(-8)
      .map((item) => ({
        role: item.role === "assistant" ? "model" : "user",
        parts: [{ text: item.text }],
      }));

    setMessages((previous) => [
      ...previous,
      {
        role: "user",
        text: userMessage,
      },
      {
        role: "assistant",
        text: "",
      },
    ]);

    setIsTyping(true);

    let botReply = "";

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userMessage,
          history,
        }),
      });

      if (!response.ok) {
  const errorData = await response.json();

  console.error("PRIME API Error:", errorData);

  throw new Error(
    errorData.details || errorData.error || "Unable to connect to PRIME."
  );
}

      if (!response.body) {
        throw new Error("Streaming response is unavailable.");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { value, done } = await reader.read();

        if (done) break;

        botReply += decoder.decode(value, {
          stream: true,
        });

        setMessages((previous) => {
          const updated = [...previous];

          updated[updated.length - 1] = {
            role: "assistant",
            text: botReply,
          };

          return updated;
        });
      }

      botReply += decoder.decode();

      const relevantSection = getRelevantSection(userMessage);

      if (relevantSection) {
        setIsOpen(false);

        setTimeout(() => {
          navigateToSection(relevantSection);

          if (voiceEnabledRef.current) {
            speakResponse(botReply, () => {
              setIsOpen(true);
            });
          } else {
            setIsOpen(true);
          }
        }, 500);
      } else {
        speakResponse(botReply);
      }
    } catch (error) {
      console.error("PRIME Chat Error:", error);

      setMessages((previous) => {
        const updated = [...previous];

        updated[updated.length - 1] = {
          role: "assistant",
          text: "I am experiencing a temporary communication issue. Please try again.",
        };

        return updated;
      });
    } finally {
      setIsTyping(false);
    }
  };

  // ==========================================
  // VOICE TOGGLE
  // ==========================================

  const toggleVoice = () => {
    const newValue = !voiceReplies;

    setVoiceReplies(newValue);
    voiceEnabledRef.current = newValue;

    if (!newValue) {
      stopPrimeAudio(true);
    }
  };

  // ==========================================
  // COMPONENT UI
  // ==========================================

  return (
    <>
      {/* PRIME greeting */}
      <AnimatePresence>
        {showGreeting && !isOpen && (
          <motion.div
            className="ai-greeting"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
          >
            <span className="ai-greeting-label">
              PRIME SYSTEM ONLINE
            </span>

            <strong>Greetings! I am PRIME.</strong>

            <span>Click me to start a conversation.</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating PRIME launcher */}
      {!isOpen && (
        <motion.button
          className="ai-launcher"
          onClick={() => {
            setIsOpen(true);
            setShowGreeting(false);
          }}
          aria-label="Open PRIME AI assistant"
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
        >
          <PrimeRobot />

          <span className="ai-launcher-indicator" />
        </motion.button>
      )}

      {/* Chat interface */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              className="ai-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
            />

            <div className="ai-chat-positioner">
              <motion.div
                className="ai-chat-window"
                initial={{ opacity: 0, y: 30, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 30, scale: 0.94 }}
                transition={{ duration: 0.3 }}
              >
                {/* Header */}
                <div className="ai-header">
                  <div className="ai-header-info">
                    <div className="ai-avatar">
                      <FiCpu />

                      <span className="status-dot" />
                    </div>

                    <div>
                      <h3>OPTIMUS PRIME</h3>

                      <span className="ai-status">
                        <span className="ai-online-dot" />

                        Online • Ready to assist
                      </span>
                    </div>
                  </div>

                  <div className="ai-header-actions">
                    <button
                      onClick={toggleVoice}
                      aria-label={
                        voiceReplies
                          ? "Disable voice replies"
                          : "Enable voice replies"
                      }
                    >
                      {voiceReplies ? (
                        <FiVolume2 />
                      ) : (
                        <FiVolumeX />
                      )}
                    </button>

                    <button
                      onClick={() => setIsOpen(false)}
                      aria-label="Minimize assistant"
                    >
                      <FiMinimize2 />
                    </button>
                  </div>
                </div>

                {/* Messages */}
                <div className="ai-messages" ref={chatBodyRef}>
                  {messages.map((message, index) => (
                    <div
                      key={index}
                      className={`ai-message ${
                        message.role === "user"
                          ? "user-message"
                          : "bot-message"
                      }`}
                    >
                      <div className="message-avatar">
                        {message.role === "user" ? (
                          <FiUser />
                        ) : (
                          <FiCpu />
                        )}
                      </div>

                      <div className="message-content">
                        {message.text}
                      </div>
                    </div>
                  ))}

                  {isTyping && (
                    <div className="ai-message bot-message">
                      <div className="message-avatar">
                        <FiCpu />
                      </div>

                      <div className="typing-indicator">
                        <span />
                        <span />
                        <span />
                      </div>
                    </div>
                  )}

                  {messages.length === 1 && (
                    <div className="ai-suggestions">
                      <span>QUICK QUESTIONS</span>

                      {suggestions.map((suggestion) => (
                        <button
                          key={suggestion}
                          onClick={() => sendMessage(suggestion)}
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Input */}
                <form
                  className="ai-input-area"
                  onSubmit={(event) => {
                    event.preventDefault();
                    sendMessage();
                  }}
                >
                  <input
                    type="text"
                    value={input}
                    onChange={(event) =>
                      setInput(event.target.value)
                    }
                    placeholder="Ask PRIME anything..."
                    disabled={isTyping}
                  />

                  <button
                    type="button"
                    className={isListening ? "listening" : ""}
                    onClick={startVoiceInput}
                    aria-label="Use microphone"
                  >
                    <FiMic />
                  </button>

                  <button
                    type="submit"
                    disabled={!input.trim() || isTyping}
                    aria-label="Send message"
                  >
                    <FiSend />
                  </button>
                </form>

                <div className="ai-footer">
                  <span className="ai-footer-dot" />

                  POWERED BY GEMINI AI
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}