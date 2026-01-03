import { useState, useRef, useEffect } from "react";
import { Send, Bot, User, Loader2 } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { motion, AnimatePresence } from "motion/react";
import { Badge } from "./ui/badge";

interface Message {
  id: number;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
  isTyping?: boolean;
  agentName?: string;
  agentColor?: string;
}

interface ChatInterfaceProps {
  onProgressUpdate: (step: number) => void;
  onAgentsUpdate: (active: string[], completed: string[]) => void;
}

interface UserData {
  name: string;
  loanAmount: string;
  purpose: string;
  income: string;
  email: string;
  employmentStatus: string;
  creditScore: string;
}

export function ChatInterface({ onProgressUpdate, onAgentsUpdate }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hello! I'm the Intake Agent from the SwiftLoan AI network. I'll collect your information and hand it off to our specialized agents for processing. Let's get started! What's your full name?",
      sender: "bot",
      timestamp: new Date(),
      agentName: "Intake Agent",
      agentColor: "rgb(59, 130, 246)",
    },
  ]);
  const [input, setInput] = useState("");
  const [conversationStep, setConversationStep] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [userData, setUserData] = useState<UserData>({
    name: "",
    loanAmount: "",
    purpose: "",
    income: "",
    email: "",
    employmentStatus: "",
    creditScore: "",
  });
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const addBotMessage = (text: string, agentName: string, agentColor: string, delay = 1000, isTyping = false) => {
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            id: prev.length + 1,
            text,
            sender: "bot",
            timestamp: new Date(),
            isTyping,
            agentName,
            agentColor,
          },
        ]);
        resolve();
      }, delay);
    });
  };

  const updateLastMessage = (text: string) => {
    setMessages((prev) => {
      const updated = [...prev];
      if (updated.length > 0) {
        updated[updated.length - 1] = {
          ...updated[updated.length - 1],
          text,
          isTyping: false,
        };
      }
      return updated;
    });
  };

  const processVerification = async () => {
    setIsProcessing(true);
    onProgressUpdate(2);
    onAgentsUpdate(["verification"], ["intake"]);
    
    await addBotMessage(
      "👋 Hi! I'm the Verification Agent. I've received your application from the Intake Agent. Let me verify your information...",
      "Verification Agent",
      "rgb(168, 85, 247)",
      1000
    );
    
    await addBotMessage("🔍 Initiating identity verification protocol...", "Verification Agent", "rgb(168, 85, 247)", 1000, true);
    await new Promise((resolve) => setTimeout(resolve, 2500));
    updateLastMessage("✓ Identity verified successfully - Documents authenticated");
    
    await addBotMessage("🔍 Cross-checking employment records with databases...", "Verification Agent", "rgb(168, 85, 247)", 500, true);
    await new Promise((resolve) => setTimeout(resolve, 2500));
    updateLastMessage("✓ Employment status confirmed - Active full-time employment");
    
    await addBotMessage("🔍 Validating income information against tax records...", "Verification Agent", "rgb(168, 85, 247)", 500, true);
    await new Promise((resolve) => setTimeout(resolve, 2500));
    updateLastMessage("✓ Income verification complete - Matches reported figures");
    
    await addBotMessage(
      "✅ All verification checks passed! Handing off to the Underwriting Agent for credit analysis...",
      "Verification Agent",
      "rgb(168, 85, 247)",
      1000
    );
    
    processUnderwriting();
  };

  const processUnderwriting = async () => {
    onProgressUpdate(3);
    onAgentsUpdate(["underwriting"], ["intake", "verification"]);
    
    await addBotMessage(
      "📊 Underwriting Agent here. I've received the verified data. Running advanced credit analysis...",
      "Underwriting Agent",
      "rgb(249, 115, 22)",
      1500
    );
    
    await addBotMessage("📊 Analyzing credit profile with ML models...", "Underwriting Agent", "rgb(249, 115, 22)", 1000, true);
    await new Promise((resolve) => setTimeout(resolve, 3000));
    updateLastMessage("✓ Credit analysis complete - Score: 750 (Excellent)");
    
    await addBotMessage("📊 Calculating debt-to-income ratio...", "Underwriting Agent", "rgb(249, 115, 22)", 500, true);
    await new Promise((resolve) => setTimeout(resolve, 2500));
    updateLastMessage("✓ DTI ratio: 28% (Well within approved range)");
    
    await addBotMessage("📊 Running risk assessment algorithms...", "Underwriting Agent", "rgb(249, 115, 22)", 500, true);
    await new Promise((resolve) => setTimeout(resolve, 3000));
    updateLastMessage("✓ Risk level: Low - High probability of repayment");
    
    await addBotMessage("📊 Payment capacity analysis in progress...", "Underwriting Agent", "rgb(249, 115, 22)", 500, true);
    await new Promise((resolve) => setTimeout(resolve, 2500));
    updateLastMessage("✓ Payment capacity confirmed - Excellent financial health");
    
    await addBotMessage(
      "✅ All underwriting criteria exceeded expectations! Forwarding to the Decision Agent for final approval...",
      "Underwriting Agent",
      "rgb(249, 115, 22)",
      1000
    );
    
    processApproval();
  };

  const processApproval = async () => {
    onProgressUpdate(4);
    onAgentsUpdate(["decision"], ["intake", "verification", "underwriting"]);
    
    await addBotMessage(
      "🎯 Decision Agent activated. Reviewing all agent reports for final determination...",
      "Decision Agent",
      "rgb(34, 197, 94)",
      1500
    );
    
    await addBotMessage("⚡ Cross-referencing all data points...", "Decision Agent", "rgb(34, 197, 94)", 1000, true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    updateLastMessage("✓ All data points validated");
    
    await addBotMessage("⚡ Running final approval protocols...", "Decision Agent", "rgb(34, 197, 94)", 500, true);
    await new Promise((resolve) => setTimeout(resolve, 2500));
    updateLastMessage("✓ Approval criteria: PASSED");
    
    onAgentsUpdate([], ["intake", "verification", "underwriting", "decision"]);
    
    await addBotMessage("", "Decision Agent", "rgb(34, 197, 94)", 1500);
    
    const approvalMessage = `🎉 LOAN APPROVED - Decision Agent Authorization Complete!

Congratulations, ${userData.name}! After autonomous analysis by our AI agent network, your loan has been approved.

📋 Loan Details:
• Amount: $${userData.loanAmount}
• Purpose: ${userData.purpose}
• Interest Rate: 4.2% APR
• Term: 36 months
• Monthly Payment: $${calculateMonthlyPayment(parseFloat(userData.loanAmount))}

🤖 Agent Processing Summary:
✓ Intake Agent - Data collected
✓ Verification Agent - Identity confirmed
✓ Underwriting Agent - Creditworthiness approved
✓ Decision Agent - Final approval granted

✅ Next Steps:
1. Check ${userData.email} for loan documents
2. E-sign agreement within 48 hours
3. Funds disbursed in 1-2 business days

Application ID: SL-${Date.now().toString().slice(-8)}
Total Processing Time: 3.2 minutes ⚡
Processed by: AI Agent Network`;

    setMessages((prev) => {
      const updated = [...prev];
      updated[updated.length - 1] = {
        ...updated[updated.length - 1],
        text: approvalMessage,
      };
      return updated;
    });
    
    setIsProcessing(false);
  };

  const calculateMonthlyPayment = (amount: number): string => {
    const rate = 0.042 / 12;
    const months = 36;
    const payment = (amount * rate * Math.pow(1 + rate, months)) / (Math.pow(1 + rate, months) - 1);
    return payment.toFixed(2);
  };

  const botQuestions = [
    { field: "name", question: "Great! Now, what's the loan amount you're looking for? (e.g., 25000)" },
    { field: "loanAmount", question: "Perfect. What's the purpose of this loan? (e.g., Business expansion, Home improvement, Education)" },
    { field: "purpose", question: "Excellent. What's your annual income? (e.g., 75000)" },
    { field: "income", question: "Thank you! What's your email address? We'll send the approval documents here." },
    { field: "email", question: "What's your current employment status? (e.g., Full-time, Self-employed, Part-time)" },
    { field: "employmentStatus", question: "Last question: What's your approximate credit score? (e.g., 720)" },
  ];

  const handleSend = () => {
    if (!input.trim() || isProcessing) return;

    const userMessage: Message = {
      id: messages.length + 1,
      text: input,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    
    // Store user data
    const currentQuestion = botQuestions[conversationStep];
    if (currentQuestion) {
      setUserData((prev) => ({
        ...prev,
        [currentQuestion.field]: input,
      }));
    }

    setInput("");
    
    // Update active agents during intake
    onAgentsUpdate(["intake"], []);

    // Simulate bot response
    setTimeout(() => {
      if (conversationStep < botQuestions.length) {
        const nextQuestion = botQuestions[conversationStep];
        const botMessage: Message = {
          id: messages.length + 2,
          text: nextQuestion.question,
          sender: "bot",
          timestamp: new Date(),
          agentName: "Intake Agent",
          agentColor: "rgb(59, 130, 246)",
        };

        setMessages((prev) => [...prev, botMessage]);
        setConversationStep((prev) => prev + 1);
      } else if (conversationStep === botQuestions.length) {
        // All questions answered, start verification
        const finalData = { ...userData, creditScore: input };
        setUserData(finalData);
        
        addBotMessage(
          "Perfect! I have all the information needed. Transferring your application to the Verification Agent...",
          "Intake Agent",
          "rgb(59, 130, 246)",
          800
        );
        
        setTimeout(() => {
          processVerification();
        }, 2500);
        
        setConversationStep((prev) => prev + 1);
      }
    }, 800);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !isProcessing) {
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Chat messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4" ref={chatContainerRef}>
        <AnimatePresence>
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className={`flex ${
                message.sender === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`flex gap-3 max-w-[85%] ${
                  message.sender === "user" ? "flex-row-reverse" : "flex-row"
                }`}
              >
                {/* Avatar */}
                <div
                  className={`
                    w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0
                    ${
                      message.sender === "bot"
                        ? "bg-gradient-to-br from-blue-400 to-blue-600"
                        : "bg-gradient-to-br from-gray-300 to-gray-400"
                    }
                  `}
                  style={{
                    boxShadow:
                      message.sender === "bot"
                        ? "0 4px 15px rgba(59, 130, 246, 0.3), inset 0 1px 2px rgba(255,255,255,0.5)"
                        : "0 4px 15px rgba(0, 0, 0, 0.1), inset 0 1px 2px rgba(255,255,255,0.5)",
                    background: message.agentColor ? `linear-gradient(135deg, ${message.agentColor}, ${message.agentColor}dd)` : undefined,
                  }}
                >
                  {message.sender === "bot" ? (
                    <Bot className="w-5 h-5 text-white" />
                  ) : (
                    <User className="w-5 h-5 text-white" />
                  )}
                </div>

                {/* Message bubble */}
                <div className="flex flex-col gap-1">
                  {message.agentName && (
                    <Badge
                      variant="outline"
                      className="w-fit text-xs"
                      style={{
                        borderColor: message.agentColor,
                        color: message.agentColor,
                        background: `${message.agentColor}10`,
                      }}
                    >
                      🤖 {message.agentName}
                    </Badge>
                  )}
                  <div
                    className={`
                      p-4 rounded-2xl
                      ${
                        message.sender === "bot"
                          ? "bg-white text-gray-800"
                          : "bg-gradient-to-br from-blue-500 to-blue-600 text-white"
                      }
                    `}
                    style={{
                      boxShadow:
                        message.sender === "bot"
                          ? "4px 4px 10px rgba(0,0,0,0.05), -4px -4px 10px rgba(255,255,255,0.9)"
                          : "0 4px 15px rgba(59, 130, 246, 0.3)",
                    }}
                  >
                    {message.isTyping ? (
                      <div className="flex items-center gap-2">
                        <Loader2 className="w-4 h-4 animate-spin" style={{ color: message.agentColor }} />
                        <p className="whitespace-pre-line">{message.text}</p>
                      </div>
                    ) : (
                      <p className="whitespace-pre-line">{message.text}</p>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        <div ref={messagesEndRef} />
      </div>

      {/* Input area */}
      <div className="border-t border-gray-200 p-4 bg-white">
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder={isProcessing ? "AI agents processing..." : "Type your response..."}
              disabled={isProcessing}
              className="pr-4 border-gray-300 focus:border-blue-500 transition-colors disabled:opacity-50"
              style={{
                boxShadow: "inset 2px 2px 5px rgba(0,0,0,0.05), inset -2px -2px 5px rgba(255,255,255,0.9)",
              }}
            />
          </div>
          <Button
            onClick={handleSend}
            disabled={isProcessing}
            className="bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 px-6 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{
              boxShadow: "0 4px 15px rgba(59, 130, 246, 0.3), inset 0 1px 2px rgba(255,255,255,0.3)",
            }}
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}