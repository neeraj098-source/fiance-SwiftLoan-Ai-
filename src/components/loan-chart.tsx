import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { motion } from "motion/react";

const data = [
  { month: "Jan", applications: 45, approved: 42 },
  { month: "Feb", applications: 52, approved: 48 },
  { month: "Mar", applications: 61, approved: 57 },
  { month: "Apr", applications: 58, approved: 55 },
  { month: "May", applications: 70, approved: 66 },
  { month: "Jun", applications: 78, approved: 74 },
];

export function LoanChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.5 }}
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
        <div className="mb-6">
          <h3 className="text-gray-900">Loan Applications Overview</h3>
          <p className="text-gray-500 text-sm mt-1">Monthly applications and approval trends</p>
        </div>
        
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorApplications" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="rgb(59, 130, 246)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="rgb(59, 130, 246)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorApproved" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="rgb(34, 197, 94)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="rgb(34, 197, 94)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="month" stroke="#9ca3af" />
            <YAxis stroke="#9ca3af" />
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "none",
                borderRadius: "12px",
                boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
              }}
            />
            <Area
              type="monotone"
              dataKey="applications"
              stroke="rgb(59, 130, 246)"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorApplications)"
            />
            <Area
              type="monotone"
              dataKey="approved"
              stroke="rgb(34, 197, 94)"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorApproved)"
            />
          </AreaChart>
        </ResponsiveContainer>

        <div className="flex justify-center gap-6 mt-4">
          <div 
            className="flex items-center gap-2 px-3 py-1 rounded-lg"
            style={{
              background: "linear-gradient(145deg, rgba(59, 130, 246, 0.05), rgba(59, 130, 246, 0.1))",
              boxShadow: "inset 0 2px 6px rgba(59, 130, 246, 0.1)"
            }}
          >
            <div 
              className="w-3 h-3 rounded-full bg-blue-500"
              style={{ boxShadow: "0 0 10px rgba(59, 130, 246, 0.5)" }}
            ></div>
            <span className="text-sm text-gray-600">Applications</span>
          </div>
          <div 
            className="flex items-center gap-2 px-3 py-1 rounded-lg"
            style={{
              background: "linear-gradient(145deg, rgba(34, 197, 94, 0.05), rgba(34, 197, 94, 0.1))",
              boxShadow: "inset 0 2px 6px rgba(34, 197, 94, 0.1)"
            }}
          >
            <div 
              className="w-3 h-3 rounded-full bg-green-500"
              style={{ boxShadow: "0 0 10px rgba(34, 197, 94, 0.5)" }}
            ></div>
            <span className="text-sm text-gray-600">Approved</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}