import { Brain, Zap, Shield, Clock, TrendingUp, Users } from "lucide-react";

export function ProjectInfo() {
  const features = [
    {
      icon: Brain,
      title: "Autonomous AI Agents",
      description: "Multi-agent system with specialized AI agents working collaboratively to process your loan application with precision and speed.",
      color: "rgb(59, 130, 246)",
    },
    {
      icon: Zap,
      title: "Lightning Fast Processing",
      description: "Complete loan decisions in under 5 minutes. Our AI network processes applications 50x faster than traditional methods.",
      color: "rgb(249, 115, 22)",
    },
    {
      icon: Shield,
      title: "Bank-Grade Security",
      description: "End-to-end encryption and advanced fraud detection. Your data is protected by enterprise-level security protocols.",
      color: "rgb(34, 197, 94)",
    },
    {
      icon: Clock,
      title: "24/7 Availability",
      description: "Our AI agents never sleep. Apply for a loan anytime, anywhere, and get instant decisions around the clock.",
      color: "rgb(168, 85, 247)",
    },
    {
      icon: TrendingUp,
      title: "Smart Credit Analysis",
      description: "Advanced machine learning models analyze over 200 data points to provide fair and accurate credit assessments.",
      color: "rgb(236, 72, 153)",
    },
    {
      icon: Users,
      title: "Transparent Process",
      description: "Watch each AI agent work in real-time. Complete visibility into every step of your application journey.",
      color: "rgb(14, 165, 233)",
    },
  ];

  return (
    <div
      className="bg-white rounded-2xl p-8"
      style={{
        boxShadow: "8px 8px 20px rgba(0,0,0,0.05), -8px -8px 20px rgba(255,255,255,0.9)",
      }}
    >
      <div className="text-center mb-10">
        <h2 className="text-gray-900 mb-3">How SwiftLoan AI Works</h2>
        <p className="text-gray-600 max-w-3xl mx-auto">
          Our revolutionary multi-agent AI system transforms loan processing through specialized autonomous agents that work together seamlessly. 
          Each agent focuses on a specific task, ensuring accuracy, speed, and transparency throughout your application journey.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        {features.map((feature, index) => (
          <div
            key={index}
            className="p-6 rounded-xl bg-gradient-to-br from-gray-50 to-white border border-gray-100 hover:border-gray-200 transition-all duration-300"
            style={{
              boxShadow: "4px 4px 10px rgba(0,0,0,0.05), -4px -4px 10px rgba(255,255,255,0.9)",
            }}
          >
            <div
              className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
              style={{
                background: `linear-gradient(135deg, ${feature.color}, ${feature.color}dd)`,
                boxShadow: `0 4px 15px ${feature.color}40, inset 0 1px 2px rgba(255,255,255,0.5)`,
              }}
            >
              <feature.icon className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-gray-900 mb-2">{feature.title}</h3>
            <p className="text-sm text-gray-600">{feature.description}</p>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-blue-50 via-purple-50 to-blue-50 rounded-xl p-6 border border-blue-100">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-blue-600 mb-1">3.2 min</div>
            <div className="text-sm text-gray-600">Avg. Processing Time</div>
          </div>
          <div>
            <div className="text-purple-600 mb-1">98.7%</div>
            <div className="text-sm text-gray-600">Approval Accuracy</div>
          </div>
          <div>
            <div className="text-green-600 mb-1">$50M+</div>
            <div className="text-sm text-gray-600">Loans Processed</div>
          </div>
          <div>
            <div className="text-orange-600 mb-1">15K+</div>
            <div className="text-sm text-gray-600">Happy Customers</div>
          </div>
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-gray-200">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-gray-900 mb-3">AI Agent Network Architecture</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <span className="text-blue-500 mt-1">•</span>
                <span><strong>Intake Agent:</strong> Collects and validates application data with natural language processing</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-500 mt-1">•</span>
                <span><strong>Verification Agent:</strong> Authenticates identity and employment information across databases</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-orange-500 mt-1">•</span>
                <span><strong>Underwriting Agent:</strong> Performs advanced credit analysis using machine learning models</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500 mt-1">•</span>
                <span><strong>Decision Agent:</strong> Reviews all data and makes final approval determination</span>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-gray-900 mb-3">Why Choose SwiftLoan AI?</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <span className="text-green-500 mt-1">✓</span>
                <span>No human bias - Fair and objective AI-driven decisions</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500 mt-1">✓</span>
                <span>Instant pre-approval - Know your status in minutes</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500 mt-1">✓</span>
                <span>Competitive rates - AI optimization finds you the best terms</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500 mt-1">✓</span>
                <span>Zero paperwork - Fully digital application process</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
