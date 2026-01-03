import { useState } from "react";
import { Languages, Eye, Volume2 } from "lucide-react";

export function AccessibilityHub() {
  const [language, setLanguage] = useState<"en" | "hi">("en");
  const [accessibilityMode, setAccessibilityMode] = useState(false);

  return (
    <div 
      className="fixed bottom-6 right-6 z-50 rounded-2xl overflow-hidden"
      style={{
        background: "linear-gradient(145deg, rgba(255,255,255,0.95), rgba(240,245,255,0.95))",
        boxShadow: "0 20px 60px rgba(0,0,0,0.15), inset 0 1px 2px rgba(255,255,255,0.8)",
        backdropFilter: "blur(20px)",
        border: "1px solid rgba(255,255,255,0.7)"
      }}
    >
      {/* Glass shine effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/60 via-transparent to-blue-50/40 pointer-events-none"></div>
      
      <div className="relative p-4">
        <div className="flex items-center gap-6">
          {/* Language Toggle */}
          <div className="flex items-center gap-3">
            <div 
              className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center"
              style={{
                boxShadow: "0 6px 20px rgba(147, 51, 234, 0.4), inset 0 1px 2px rgba(255,255,255,0.3)",
              }}
            >
              <Languages className="w-5 h-5 text-white" />
            </div>
            
            <button
              onClick={() => setLanguage(lang => lang === "en" ? "hi" : "en")}
              className="relative w-32 h-10 rounded-xl transition-all duration-300 hover:scale-105"
              style={{
                background: "linear-gradient(145deg, #ffffff, #f0f4ff)",
                boxShadow: "6px 6px 15px rgba(0,0,0,0.08), -4px -4px 12px rgba(255,255,255,0.9)",
              }}
            >
              <div 
                className={`absolute top-1 left-1 w-14 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-pink-600 transition-all duration-300 ${
                  language === "hi" ? "translate-x-16" : "translate-x-0"
                }`}
                style={{
                  boxShadow: "0 4px 15px rgba(147, 51, 234, 0.4)",
                }}
              ></div>
              
              <div className="relative flex items-center justify-between px-2 h-full">
                <span className={`text-xs z-10 transition-colors duration-300 ${
                  language === "en" ? "text-white" : "text-gray-700"
                }`}>
                  EN
                </span>
                <span className={`text-xs z-10 transition-colors duration-300 ${
                  language === "hi" ? "text-white" : "text-gray-700"
                }`}>
                  हिन्दी
                </span>
              </div>
            </button>
          </div>

          {/* Divider */}
          <div 
            className="w-px h-10"
            style={{
              background: "linear-gradient(to bottom, transparent, rgba(0,0,0,0.1), transparent)",
            }}
          ></div>

          {/* Accessibility Mode */}
          <div className="flex items-center gap-3">
            <div 
              className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center"
              style={{
                boxShadow: "0 6px 20px rgba(59, 130, 246, 0.4), inset 0 1px 2px rgba(255,255,255,0.3)",
              }}
            >
              <Eye className="w-5 h-5 text-white" />
            </div>
            
            <button
              onClick={() => setAccessibilityMode(mode => !mode)}
              className={`relative w-16 h-10 rounded-xl transition-all duration-300 hover:scale-105 ${
                accessibilityMode ? "ring-2 ring-blue-400" : ""
              }`}
              style={{
                background: "linear-gradient(145deg, #ffffff, #f0f4ff)",
                boxShadow: accessibilityMode 
                  ? "6px 6px 15px rgba(59, 130, 246, 0.2), -4px -4px 12px rgba(255,255,255,0.9), inset 0 0 20px rgba(59, 130, 246, 0.1)"
                  : "6px 6px 15px rgba(0,0,0,0.08), -4px -4px 12px rgba(255,255,255,0.9)",
              }}
            >
              <div 
                className={`absolute top-1 left-1 w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-600 transition-all duration-300 ${
                  accessibilityMode ? "translate-x-6 opacity-100" : "translate-x-0 opacity-50"
                }`}
                style={{
                  boxShadow: "0 4px 15px rgba(59, 130, 246, 0.4)",
                }}
              >
                <div className="flex items-center justify-center h-full">
                  {accessibilityMode ? (
                    <Volume2 className="w-4 h-4 text-white" />
                  ) : (
                    <div className="w-2 h-2 rounded-full bg-white"></div>
                  )}
                </div>
              </div>
            </button>
          </div>
        </div>

        {/* Tooltip on hover */}
        <div className="mt-3 pt-3 border-t border-gray-200/50">
          <div className="flex items-center gap-2 text-xs text-gray-600">
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-purple-500"></div>
              <span>Language</span>
            </div>
            <span className="text-gray-400">•</span>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-blue-500"></div>
              <span>Accessibility</span>
            </div>
          </div>
        </div>
      </div>

      {/* Notification badge */}
      {accessibilityMode && (
        <div 
          className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center animate-pulse"
          style={{
            boxShadow: "0 4px 15px rgba(34, 197, 94, 0.5)",
          }}
        >
          <span className="text-xs text-white">✓</span>
        </div>
      )}
    </div>
  );
}
