import React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
} from "recharts";
import { SKILLS } from "../utils/Skill";

const Skills: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="bg-slate-800/40 border border-slate-700/50 p-8 rounded-3xl">
        <h3 className="text-xl font-bold mb-6">Proficiency Level</h3>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={SKILLS}>
              <XAxis
                dataKey="name"
                stroke="#64748b"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis hide />
              <Tooltip
                cursor={{ fill: "rgba(99, 102, 241, 0.1)" }}
                contentStyle={{
                  backgroundColor: "#1e293b",
                  border: "1px solid #334155",
                  borderRadius: "12px",
                }}
                itemStyle={{ color: "#818cf8", fontWeight: "bold" }}
              />
              <Bar dataKey="level" radius={[6, 6, 0, 0]}>
                {SKILLS.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={index % 2 === 0 ? "#6366f1" : "#8b5cf6"}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-slate-800/40 border border-slate-700/50 p-8 rounded-3xl">
        <h3 className="text-xl font-bold mb-6">Expertise Radar</h3>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart
              cx="50%"
              cy="50%"
              outerRadius="80%"
              data={SKILLS.filter((s) =>
                ["Frontend", "Backend", "Design", "Tools"].includes(s.category),
              )}
            >
              <PolarGrid stroke="#334155" />
              <PolarAngleAxis dataKey="name" stroke="#64748b" fontSize={10} />
              <Radar
                name="Expertise"
                dataKey="level"
                stroke="#818cf8"
                fill="#818cf8"
                fillOpacity={0.6}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {["Frontend", "Backend", "Design", "Tools"].map((category) => (
          <div
            key={category}
            className="bg-slate-800/40 border border-slate-700/50 p-6 rounded-2xl"
          >
            <p className="text-xs text-slate-500 uppercase font-bold mb-3">
              {category}
            </p>
            <div className="space-y-3">
              {SKILLS.filter((s) => s.category === category).map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between text-sm mb-1">
                    <span>{skill.name}</span>
                    <span className="text-indigo-400 font-bold">
                      {skill.level}%
                    </span>
                  </div>
                  <div className="h-1 w-full bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-indigo-500"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;
