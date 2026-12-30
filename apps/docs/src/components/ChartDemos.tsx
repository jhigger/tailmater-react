import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@tailmater/react/chart";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  XAxis,
  YAxis,
} from "recharts";

import { Demo, Section } from "./Showcase";

const visitors = [
  { month: "January", desktop: 186, mobile: 80, tablet: 45 },
  { month: "February", desktop: 305, mobile: 200, tablet: 92 },
  { month: "March", desktop: 237, mobile: 120, tablet: 78 },
  { month: "April", desktop: 173, mobile: 190, tablet: 64 },
  { month: "May", desktop: 209, mobile: 130, tablet: 101 },
  { month: "June", desktop: 264, mobile: 170, tablet: 88 },
];

const visitorsConfig = {
  desktop: { label: "Desktop", color: "var(--chart-1)" },
  mobile: { label: "Mobile", color: "var(--chart-2)" },
  tablet: { label: "Tablet", color: "var(--chart-3)" },
} satisfies ChartConfig;

const storage = [
  { kind: "photos", size: 42 },
  { kind: "videos", size: 31 },
  { kind: "apps", size: 18 },
  { kind: "music", size: 12 },
  { kind: "files", size: 7 },
];

const storageConfig = {
  photos: { label: "Photos", color: "var(--chart-1)" },
  videos: { label: "Videos", color: "var(--chart-2)" },
  apps: { label: "Apps", color: "var(--chart-3)" },
  music: { label: "Music", color: "var(--chart-4)" },
  files: { label: "Files", color: "var(--chart-5)" },
} satisfies ChartConfig;

const shortMonth = (month: string) => month.slice(0, 3);

// Without lines or marks, so that only the data stands out.
const monthAxis = (
  <XAxis
    dataKey="month"
    tickFormatter={shortMonth}
    tickLine={false}
    tickMargin={8}
    axisLine={false}
  />
);
const valueAxis = <YAxis width={32} tickLine={false} axisLine={false} />;

export function ChartDemos() {
  return (
    <Section id="charts" title="Charts">
      <Demo title="Bar chart" className="w-[440px] max-w-full">
        <ChartContainer config={visitorsConfig}>
          <BarChart data={visitors} barGap={2} aria-label="Visitors per month">
            <CartesianGrid vertical={false} />
            {monthAxis}
            {valueAxis}
            <ChartTooltip content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />
            <Bar dataKey="desktop" fill="var(--color-desktop)" radius={[4, 4, 0, 0]} />
            <Bar dataKey="mobile" fill="var(--color-mobile)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ChartContainer>
      </Demo>

      <Demo title="Line chart" className="w-[440px] max-w-full">
        <ChartContainer config={visitorsConfig}>
          <LineChart data={visitors} aria-label="Visitors per month, by device">
            <CartesianGrid vertical={false} />
            {monthAxis}
            {valueAxis}
            <ChartTooltip content={<ChartTooltipContent indicator="line" />} />
            <ChartLegend content={<ChartLegendContent />} />
            {(["desktop", "mobile", "tablet"] as const).map((device) => (
              <Line
                key={device}
                dataKey={device}
                type="monotone"
                stroke={`var(--color-${device})`}
                strokeWidth={2}
                dot={false}
              />
            ))}
          </LineChart>
        </ChartContainer>
      </Demo>

      <Demo title="Area chart" className="w-[440px] max-w-full">
        <ChartContainer config={visitorsConfig}>
          <AreaChart data={visitors} aria-label="Desktop visitors per month">
            <CartesianGrid vertical={false} />
            {monthAxis}
            {valueAxis}
            <ChartTooltip content={<ChartTooltipContent />} />
            <Area
              dataKey="desktop"
              type="monotone"
              stroke="var(--color-desktop)"
              strokeWidth={2}
              fill="var(--color-desktop)"
              fillOpacity={0.12}
            />
          </AreaChart>
        </ChartContainer>
      </Demo>

      <Demo title="Donut chart" className="w-[440px] max-w-full">
        <ChartContainer config={storageConfig}>
          <PieChart aria-label="Storage in gigabytes">
            <ChartTooltip content={<ChartTooltipContent hideLabel nameKey="kind" />} />
            {/* In the order of the data instead of the alphabet. */}
            <ChartLegend itemSorter={null} content={<ChartLegendContent nameKey="kind" />} />
            <Pie
              data={storage}
              dataKey="size"
              nameKey="kind"
              innerRadius="60%"
              stroke="var(--background)"
              strokeWidth={2}
            >
              {storage.map(({ kind }) => (
                <Cell key={kind} fill={`var(--color-${kind})`} />
              ))}
            </Pie>
          </PieChart>
        </ChartContainer>
      </Demo>
    </Section>
  );
}
