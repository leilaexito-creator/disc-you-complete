import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Legend, Tooltip } from 'recharts';

interface DiscRadarChartProps {
  d: number;
  i: number;
  s: number;
  c: number;
}

export default function DiscRadarChart({ d, i, s, c }: DiscRadarChartProps) {
  const data = [
    {
      name: 'Dominância',
      value: d,
      fullMark: 25,
    },
    {
      name: 'Influência',
      value: i,
      fullMark: 25,
    },
    {
      name: 'Estabilidade',
      value: s,
      fullMark: 25,
    },
    {
      name: 'Conformidade',
      value: c,
      fullMark: 25,
    },
  ];

  return (
    <div className="w-full h-96 flex items-center justify-center bg-gradient-to-br from-teal-50 to-cyan-50 rounded-lg p-4">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart
          data={data}
          margin={{ top: 20, right: 80, bottom: 20, left: 80 }}
        >
          <PolarGrid stroke="#d1d5db" strokeDasharray="5 5" />
          <PolarAngleAxis
            dataKey="name"
            tick={{ fill: '#374151', fontSize: 12, fontWeight: 500 }}
          />
          <PolarRadiusAxis
            angle={90}
            domain={[0, 25]}
            tick={{ fill: '#9ca3af', fontSize: 11 }}
          />
          <Radar
            name="Score DISC"
            dataKey="value"
            stroke="#0d9488"
            fill="#0d9488"
            fillOpacity={0.6}
            dot={{ fill: '#0d9488', r: 5 }}
            activeDot={{ r: 7, fill: '#0f766e' }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#ffffff',
              border: '2px solid #0d9488',
              borderRadius: '8px',
              boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
            }}
            formatter={(value: number) => [`${value}/25`, 'Score']}
            labelStyle={{ color: '#0d9488', fontWeight: 'bold' }}
          />
          <Legend
            wrapperStyle={{
              paddingTop: '20px',
            }}
            iconType="circle"
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
