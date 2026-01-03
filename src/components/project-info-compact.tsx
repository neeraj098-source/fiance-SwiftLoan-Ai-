import { Brain, Zap, Shield, Clock } from "lucide-react";

export function ProjectInfoCompact() {
  const features = [
    {
      icon: Brain,
      title: "Multi-Agent AI",
      description: "Specialized autonomous agents collaborate to process your application",
      color: "rgb(59, 130, 246)",
    },
    {
      icon: Zap,
      title: "3-Min Processing",
      description: "Complete loan decisions in under 5 minutes with 98.7% accuracy",
      color: "rgb(249, 115, 22)",
    },
    {
      icon: Shield,
      title: "Bank-Grade Security",
      description: "End-to-end encryption with advanced fraud detection protocols",
      color: "rgb(34, 197, 94)",
    },
    {
      icon: Clock,
      title: "24/7 Availability",
      description: "AI agents never sleep - apply anytime and get instant decisions",
      color: "rgb(168, 85, 247)",
    },
  ];

  return (
    <div
      className="rounded-3xl p-6 relative overflow-hidden transform transition-all duration-300 hover:scale-[1.01]"
      style={{
        background: "linear-gradient(145deg, rgba(255,255,255,0.95), rgba(249,250,251,0.95))",
        boxShadow: "12px 12px 30px rgba(0,0,0,0.08), -12px -12px 30px rgba(255,255,255,0.9), inset 0 0 40px rgba(255,255,255,0.5)",
        backdropFilter: "blur(20px)",
        border: "1px solid rgba(255,255,255,0.6)"
      }}
    >
      {/* Glass shine effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/50 via-transparent to-blue-50/30 pointer-events-none"></div>

      <div className="relative">
        <div className="mb-4">
          <h3 className="text-gray-900 mb-2">SwiftLoan AI Technology</h3>
          <p className="text-sm text-gray-600">
            Powered by autonomous AI agents that work together to deliver lightning-fast loan decisions with unmatched accuracy and transparency.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {features.map((feature, index) => (
            <div
              key={index}
              className="p-4 rounded-xl border border-gray-100/50 hover:border-gray-200 transition-all duration-300 group cursor-pointer transform hover:scale-105 hover:-translate-y-1"
              style={{
                background: "linear-gradient(145deg, rgba(255,255,255,0.9), rgba(249,250,251,0.9))",
                boxShadow: "6px 6px 15px rgba(0,0,0,0.05), -4px -4px 12px rgba(255,255,255,0.9), inset 0 0 20px rgba(255,255,255,0.4)",
              }}
            >
              <div className="flex items-start gap-3">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 transform transition-all duration-300 group-hover:scale-110 group-hover:rotate-6"
                  style={{
                    background: `linear-gradient(135deg, ${feature.color}, ${feature.color}dd)`,
                    boxShadow: `0 4px 15px ${feature.color}40, inset 0 2px 4px rgba(255,255,255,0.5)`,
                  }}
                >
                  <feature.icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="text-gray-900 text-sm mb-1">{feature.title}</h4>
                  <p className="text-xs text-gray-600">{feature.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}