"use client";
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";

import { CardContent } from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { useData } from "@/hooks/context";

export const description = "An interactive bar chart";

const chartConfig = {
  totalSale: {
    label: "Total Sales",
    color: "var(--chart-2)",
  },
  label: {
    color: "var(--background)",
  },
} satisfies ChartConfig;

const BarChartComponent = ({ isMobile }: { isMobile: boolean }) => {
  const { TotalSales: chartData } = useData();

  const transformedData =
    chartData.length > 50
      ? chartData
          .map((d) => ({
            ...d,
            totalSale: Number(d.totalSale),
          }))
          .filter((_, i) => i % (isMobile ? 10 : 15) === 0)
      : chartData;

  return (
    <div className="border-none shadow-none">
      <CardContent className="px-2 sm:p-6">
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-[250px] w-full"
        >
          <BarChart
            accessibilityLayer
            data={transformedData}
            margin={{
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="day"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={32}
              tickFormatter={(value) => {
                const date = new Date(value);
                return date.toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                });
              }}
            />
            <ChartTooltip
              content={
                <ChartTooltipContent
                  className="w-[150px]"
                  nameKey="day"
                  labelFormatter={(value) => {
                    return new Date(value).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    });
                  }}
                />
              }
            />
            <Bar
              dataKey="totalSale"
              fill="var(--chart-2)"
              radius={4}
              barSize={18}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </div>
  );
};

export default BarChartComponent;
