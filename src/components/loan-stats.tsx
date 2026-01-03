import { TrendingUp, Clock, DollarSign, Users } from "lucide-react";
import { motion } from "motion/react";

interface StatCardProps {
  icon: React.ElementType;
  label: string;
  value: string;
  color: string;
  delay: number;
}

function StatCard({ icon: Icon, label, value, color, delay }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      className="rounded-2xl p-6 relative overflow-hidden transform transition-all duration-300 hover:scale-105 hover:-translate-y-1 cursor-pointer group"
      style={{
        background: "linear-gradient(145deg, rgba(255,255,255,0.95), rgba(249,250,251,0.95))",
        boxShadow: "10px 10px 25px rgba(0,0,0,0.08), -8px -8px 20px rgba(255,255,255,0.9), inset 0 0 30px rgba(255,255,255,0.5)",
        backdropFilter: "blur(20px)",
        border: "1px solid rgba(255,255,255,0.6)"
      }}
    >
      {/* Shine effect on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>

      <div className="relative flex items-center gap-4">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center transform transition-all duration-300 group-hover:scale-110 group-hover:rotate-6"
          style={{
            background: `linear-gradient(135deg, ${color}20, ${color}40)`,
            boxShadow: `0 6px 20px ${color}30, inset 0 2px 4px rgba(255,255,255,0.6)`,
          }}
        >
          <Icon className="w-6 h-6" style={{ color }} />
        </div>
        <div className="flex-1">
          <p className="text-gray-500 text-sm">{label}</p>
          <p className="text-gray-900 mt-1">{value}</p>
        </div>
      </div>
    </motion.div>
  );
}

export function LoanStats() {
  const stats = [
    { icon: Clock, label: "Avg. Processing Time", value: "3.5 minutes", color: "rgb(59, 130, 246)" },
    { icon: DollarSign, label: "Total Approved", value: "$2.4M", color: "rgb(34, 197, 94)" },
    { icon: Users, label: "Active Applications", value: "127", color: "rgb(168, 85, 247)" },
    { icon: TrendingUp, label: "Approval Rate", value: "94%", color: "rgb(249, 115, 22)" },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <StatCard
          key={stat.label}
          icon={stat.icon}
          label={stat.label}
          value={stat.value}
          color={stat.color}
          delay={index * 0.1}
        />
      ))}
    </div>
  );
}