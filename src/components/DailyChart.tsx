import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import type { DailyPoint } from "../types";
import "./DailyChart.css";

type DailyChartProps = {
  data: DailyPoint[];
  maxValue: number;
};

export function DailyChart(props: DailyChartProps) {
  const { data, maxValue } = props;

  return (
    <div className="chart-box">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{ top: 10, right: 10, left: 10, bottom: 0 }}
        >
          <defs>
            <linearGradient id="countFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--primary)" stopOpacity={0.35} />
              <stop offset="100%" stopColor="var(--primary)" stopOpacity={0} />
            </linearGradient>
          </defs>

          <CartesianGrid
            vertical={false}
            stroke="var(--grid-line)"
            strokeDasharray="4 4"
          />

          <XAxis
            dataKey="day"
            tickLine={false}
            axisLine={false}
            interval={0}
            tick={{ fontSize: 11, fill: "var(--axis)" }}
          />

          <YAxis hide domain={[0, maxValue]} />

          <Tooltip
            contentStyle={{
              borderRadius: 12,
              border: "none",
              background: "var(--tooltip-bg)",
              color: "var(--text)",
              boxShadow: "0 8px 24px rgba(0,0,0,0.25)",
            }}
          />

          <Area
            type="monotone"
            dataKey="count"
            name="Habits done"
            stroke="var(--primary)"
            strokeWidth={2.5}
            fill="url(#countFill)"
            dot={false}
            activeDot={{ r: 5 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}