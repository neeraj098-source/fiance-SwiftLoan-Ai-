import { TrendingUp, DollarSign, Clock, CheckCircle, ArrowUpRight } from "lucide-react";

interface LoanDetail {
  label: string;
  value: string;
  icon: React.ReactNode;
  color: string;
  gradient: string;
}

export function LoanDashboard() {
  const loanDetails: LoanDetail[] = [
    {
      label: "Loan Amount",
      value: "₹5,00,000",
      icon: <DollarSign className="w-5 h-5" />,
      color: "from-blue-500 to-blue-600",
      gradient: "from-blue-50 to-blue-100/50"
    },
    {
      label: "Interest Rate",
      value: "8.5% p.a.",
      icon: <TrendingUp className="w-5 h-5" />,
      color: "from-purple-500 to-purple-600",
      gradient: "from-purple-50 to-purple-100/50"
    },
    {
      label: "Tenure",
      value: "36 Months",
      icon: <Clock className="w-5 h-5" />,
      color: "from-pink-500 to-pink-600",
      gradient: "from-pink-50 to-pink-100/50"
    },
    {
      label: "Status",
      value: "Processing",
      icon: <CheckCircle className="w-5 h-5" />,
      color: "from-green-500 to-green-600",
      gradient: "from-green-50 to-green-100/50"
    }
  ];

  return (
    <div 
      className="rounded-3xl overflow-hidden relative"
      style={{
        background: "linear-gradient(145deg, rgba(255,255,255,0.95), rgba(245,247,255,0.9))",
        boxShadow: "15px 15px 40px rgba(0,0,0,0.1), -15px -15px 40px rgba(255,255,255,0.95), inset 0 0 60px rgba(255,255,255,0.5)",
        backdropFilter: "blur(30px)",
        border: "1px solid rgba(255,255,255,0.7)"
      }}
    >
      {/* Animated glass shine */}
      <div 
        className="absolute inset-0 bg-gradient-to-br from-white/70 via-transparent to-blue-50/50 pointer-events-none animate-shine"
        style={{
          animation: "shine 8s ease-in-out infinite",
        }}
      ></div>

      {/* Floating orbs */}
      <div className="absolute top-10 right-10 w-32 h-32 rounded-full bg-gradient-to-br from-blue-200/30 to-purple-200/30 blur-3xl animate-float"></div>
      <div className="absolute bottom-10 left-10 w-40 h-40 rounded-full bg-gradient-to-br from-pink-200/30 to-blue-200/30 blur-3xl animate-float-delayed"></div>

      <div className="relative p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-gray-900 text-2xl mb-2">Loan Dashboard</h2>
            <p className="text-sm text-gray-600">Your application overview</p>
          </div>
          
          <div 
            className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center transform transition-all duration-300 hover:scale-110 hover:rotate-6 cursor-pointer"
            style={{
              boxShadow: "0 10px 30px rgba(59, 130, 246, 0.5), inset 0 2px 4px rgba(255,255,255,0.4)",
            }}
          >
            <ArrowUpRight className="w-7 h-7 text-white" />
          </div>
        </div>

        {/* Main loan amount card with 3D effect */}
        <div 
          className="rounded-2xl p-8 mb-6 relative overflow-hidden group cursor-pointer transform transition-all duration-500 hover:scale-[1.02]"
          style={{
            background: "linear-gradient(145deg, rgba(59, 130, 246, 0.95), rgba(147, 51, 234, 0.95))",
            boxShadow: "0 20px 50px rgba(59, 130, 246, 0.4), inset 0 2px 8px rgba(255,255,255,0.3)",
          }}
        >
          {/* Animated gradient overlay */}
          <div 
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[200%] transition-transform duration-1000"
          ></div>

          <div className="relative">
            <p className="text-blue-100 text-sm mb-2">Total Loan Applied</p>
            <div className="flex items-end justify-between">
              <div>
                <h3 className="text-white text-4xl mb-1">₹5,00,000</h3>
                <p className="text-blue-100 text-sm">Processing...</p>
              </div>
              
              <div 
                className="w-16 h-16 rounded-xl bg-white/20 flex items-center justify-center"
                style={{
                  boxShadow: "inset 0 4px 12px rgba(0,0,0,0.1)",
                  backdropFilter: "blur(10px)"
                }}
              >
                <DollarSign className="w-8 h-8 text-white" />
              </div>
            </div>

            {/* Progress bar */}
            <div className="mt-4 h-2 bg-white/20 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-white to-green-200 rounded-full transition-all duration-1000"
                style={{
                  width: "60%",
                  boxShadow: "0 0 20px rgba(255,255,255,0.5)"
                }}
              ></div>
            </div>
          </div>
        </div>

        {/* Detail cards grid */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          {loanDetails.map((detail, index) => (
            <div
              key={index}
              className="rounded-2xl p-5 transform transition-all duration-300 hover:scale-105 hover:-translate-y-1 cursor-pointer"
              style={{
                background: `linear-gradient(145deg, rgba(255,255,255,0.9), rgba(249,250,251,0.9))`,
                boxShadow: "10px 10px 25px rgba(0,0,0,0.08), -8px -8px 20px rgba(255,255,255,0.9), inset 0 0 30px rgba(255,255,255,0.4)",
                animation: `fadeInUp 0.6s ease-out ${index * 0.1}s backwards`
              }}
            >
              <div className="flex items-start justify-between mb-3">
                <div 
                  className={`w-10 h-10 rounded-xl bg-gradient-to-br ${detail.color} flex items-center justify-center`}
                  style={{
                    boxShadow: "0 6px 20px rgba(0,0,0,0.15), inset 0 1px 3px rgba(255,255,255,0.4)",
                  }}
                >
                  <div className="text-white">{detail.icon}</div>
                </div>
              </div>
              
              <p className="text-xs text-gray-600 mb-1">{detail.label}</p>
              <p className="text-gray-900 text-lg">{detail.value}</p>
            </div>
          ))}
        </div>

        {/* EMI Calculator preview with glass effect */}
        <div 
          className="rounded-2xl p-6 relative overflow-hidden"
          style={{
            background: "linear-gradient(145deg, rgba(255,255,255,0.7), rgba(249,250,251,0.7))",
            boxShadow: "8px 8px 20px rgba(0,0,0,0.05), -4px -4px 15px rgba(255,255,255,0.8), inset 0 0 30px rgba(255,255,255,0.6)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.6)"
          }}
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-gray-600 mb-1">Monthly EMI</p>
              <p className="text-gray-900 text-2xl">₹15,673</p>
            </div>
            
            <div 
              className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center"
              style={{
                boxShadow: "0 8px 25px rgba(34, 197, 94, 0.4), inset 0 2px 4px rgba(255,255,255,0.3)",
              }}
            >
              <CheckCircle className="w-6 h-6 text-white" />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 text-center">
            <div 
              className="rounded-xl p-3"
              style={{
                background: "linear-gradient(145deg, #f0f9ff, #dbeafe)",
                boxShadow: "inset 0 2px 8px rgba(59, 130, 246, 0.1)",
              }}
            >
              <p className="text-xs text-gray-600 mb-1">Principal</p>
              <p className="text-sm text-gray-900">₹13,889</p>
            </div>
            <div 
              className="rounded-xl p-3"
              style={{
                background: "linear-gradient(145deg, #fdf2f8, #fce7f3)",
                boxShadow: "inset 0 2px 8px rgba(236, 72, 153, 0.1)",
              }}
            >
              <p className="text-xs text-gray-600 mb-1">Interest</p>
              <p className="text-sm text-gray-900">₹1,784</p>
            </div>
            <div 
              className="rounded-xl p-3"
              style={{
                background: "linear-gradient(145deg, #f0fdf4, #dcfce7)",
                boxShadow: "inset 0 2px 8px rgba(34, 197, 94, 0.1)",
              }}
            >
              <p className="text-xs text-gray-600 mb-1">Total</p>
              <p className="text-sm text-gray-900">₹5,64,228</p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes shine {
          0%, 100% {
            opacity: 0.3;
          }
          50% {
            opacity: 0.6;
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          50% {
            transform: translate(20px, -20px) scale(1.1);
          }
        }

        @keyframes float-delayed {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          50% {
            transform: translate(-20px, 20px) scale(1.1);
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-float-delayed {
          animation: float-delayed 8s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
