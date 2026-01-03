import { useState } from "react";
import { Sparkles } from "lucide-react";
import { ProgressTracker } from "./components/progress-tracker";
import { ChatInterface } from "./components/chat-interface";
import { LoanStats } from "./components/loan-stats";
import { LoanChart } from "./components/loan-chart";
import { AIAgentsPanel } from "./components/ai-agents-panel";
import { ProjectInfoCompact } from "./components/project-info-compact";
import { DocumentUploadZone } from "./components/document-upload-zone";
import { AccessibilityHub } from "./components/accessibility-hub";
import { LoanDashboard } from "./components/loan-dashboard";

export default function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [activeAgents, setActiveAgents] = useState<string[]>([]);
  const [completedAgents, setCompletedAgents] = useState<string[]>([]);

  const handleAgentsUpdate = (active: string[], completed: string[]) => {
    setActiveAgents(active);
    setCompletedAgents(completed);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/30 relative overflow-x-hidden">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-br from-blue-200/20 to-purple-200/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-br from-pink-200/20 to-blue-200/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }}></div>
      </div>

      {/* Header with glass effect */}
      <header 
        className="relative border-b border-white/50"
        style={{
          background: "linear-gradient(145deg, rgba(255,255,255,0.9), rgba(255,255,255,0.7))",
          boxShadow: "0 8px 32px rgba(0,0,0,0.08), inset 0 1px 2px rgba(255,255,255,0.9)",
          backdropFilter: "blur(20px)"
        }}
      >
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div
                className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center transform transition-all duration-300 hover:scale-110 hover:rotate-6 cursor-pointer"
                style={{
                  boxShadow: "0 8px 30px rgba(59, 130, 246, 0.4), inset 0 2px 4px rgba(255,255,255,0.5)",
                }}
              >
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-gray-900">SwiftLoan AI</h1>
                <p className="text-sm text-gray-500">Powered by Autonomous AI Agent Network</p>
              </div>
            </div>
            <div 
              className="hidden md:flex items-center gap-2 px-4 py-2 rounded-lg border border-purple-200/50"
              style={{
                background: "linear-gradient(145deg, rgba(255,255,255,0.9), rgba(249,245,255,0.9))",
                boxShadow: "6px 6px 15px rgba(0,0,0,0.05), -4px -4px 12px rgba(255,255,255,0.9)",
              }}
            >
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" style={{ boxShadow: "0 0 10px rgba(34, 197, 94, 0.6)" }}></div>
              <span className="text-sm text-gray-700">AI Agents Online</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative max-w-7xl mx-auto px-6 py-8">
        {/* Progress Tracker with enhanced styling */}
        <div
          className="rounded-3xl p-6 mb-6 transform transition-all duration-300 hover:scale-[1.01]"
          style={{
            background: "linear-gradient(145deg, rgba(255,255,255,0.95), rgba(249,250,251,0.95))",
            boxShadow: "12px 12px 30px rgba(0,0,0,0.08), -12px -12px 30px rgba(255,255,255,0.9), inset 0 0 40px rgba(255,255,255,0.5)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.6)"
          }}
        >
          <h2 className="text-gray-900 mb-4">Application Progress</h2>
          <ProgressTracker currentStep={currentStep} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Left Column - Project Info, Document Upload, and Chat Interface */}
          <div className="lg:col-span-2 space-y-6">
            {/* Project Info Above Chat */}
            <ProjectInfoCompact />

            {/* Document Upload Zone */}
            <DocumentUploadZone />

            {/* Chat Interface with enhanced styling */}
            <div
              className="rounded-3xl h-[800px] flex flex-col transform transition-all duration-300 hover:scale-[1.01]"
              style={{
                background: "linear-gradient(145deg, rgba(255,255,255,0.95), rgba(249,250,251,0.95))",
                boxShadow: "12px 12px 30px rgba(0,0,0,0.08), -12px -12px 30px rgba(255,255,255,0.9), inset 0 0 40px rgba(255,255,255,0.5)",
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(255,255,255,0.6)"
              }}
            >
              <div 
                className="border-b border-gray-200/50 px-6 py-4 rounded-t-3xl"
                style={{
                  background: "linear-gradient(145deg, rgba(59, 130, 246, 0.08), rgba(147, 51, 234, 0.08))",
                }}
              >
                <h2 className="text-gray-900">AI Agent Communication</h2>
                <p className="text-sm text-gray-500 mt-1">Autonomous agents processing your application</p>
              </div>
              <div className="flex-1 overflow-hidden">
                <ChatInterface onProgressUpdate={setCurrentStep} onAgentsUpdate={handleAgentsUpdate} />
              </div>
            </div>
          </div>

          {/* Right Sidebar - Loan Dashboard, Chart and Agents Panel */}
          <div className="lg:col-span-1 space-y-6">
            {/* Loan Dashboard */}
            <LoanDashboard />

            {/* Loan Chart with enhanced styling */}
            <LoanChart />

            {/* AI Agents Panel */}
            <AIAgentsPanel activeAgents={activeAgents} completedAgents={completedAgents} />
          </div>
        </div>

        {/* Statistics */}
        <LoanStats />
      </main>

      {/* Accessibility Hub - Fixed position */}
      <AccessibilityHub />
    </div>
  );
}