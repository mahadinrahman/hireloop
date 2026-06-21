import React from 'react';
import { FileText, Users, Zap, CheckCircle2 } from 'lucide-react';

export default function DashboardStats() {
  const stats = [
    {
      id: 1,
      title: 'Total Job Posts',
      value: '48',
      icon: FileText,
    },
    {
      id: 2,
      title: 'Total Applicants',
      value: '1,284',
      icon: Users,
    },
    {
      id: 3,
      title: 'Active Jobs',
      value: '18',
      icon: Zap,
    },
    {
      id: 4,
      title: 'Jobs Closed',
      value: '32',
      icon: CheckCircle2,
    },
  ];

  return (
    <div className="w-full bg-[#0d0d0d] p-8">
      {/* রেসপনসিভ গ্রিড লেআউট */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {stats.map((stat) => {
          const IconComponent = stat.icon;
          return (
            <div
              key={stat.id}
              className="bg-[#1a1a1a] border border-[#262626] rounded-2xl p-6 flex flex-col justify-between min-h-[180px] transition-all hover:border-[#333333]"
            >
              {/* আইকন বক্স */}
              <div className="w-12 h-12 rounded-xl bg-[#262626] flex items-center justify-center text-gray-300">
                <IconComponent className="w-5 h-5" />
              </div>

              {/* টেক্সট এবং ভ্যালু */}
              <div className="mt-6">
                <p className="text-gray-400 text-sm font-medium tracking-wide">
                  {stat.title}
                </p>
                <h3 className="text-white text-3xl font-bold mt-2 font-sans tracking-tight">
                  {stat.value}
                </h3>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}