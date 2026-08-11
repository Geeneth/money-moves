"use client";

import * as React from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { formatCents } from "@/lib/formatting/money";

export interface ExpenseTypeBarChartProps {
  data: Array<{ name: string; value: number }>;
  currency: string;
  onSelect?: (name: string) => void;
}

function shortLabel(value: string): string {
  return value.length > 18 ? `${value.slice(0, 17)}...` : value;
}

export function ExpenseTypeBarChart({
  data,
  currency,
  onSelect,
}: ExpenseTypeBarChartProps): React.JSX.Element {
  const sorted = React.useMemo(
    () => [...data].filter((item) => item.value > 0).sort((a, b) => b.value - a.value),
    [data]
  );

  if (sorted.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center text-sm text-muted-foreground">
        No expense spending in this range yet.
      </div>
    );
  }

  const height = Math.max(280, sorted.length * 40 + 48);

  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart
        data={sorted}
        layout="vertical"
        margin={{ top: 8, right: 88, left: 8, bottom: 8 }}
        barCategoryGap={10}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" horizontal={false} />
        <XAxis
          type="number"
          tick={{ fontSize: 12 }}
          stroke="hsl(var(--muted-foreground))"
          tickFormatter={(value: number) => formatCents(value, currency, { compact: true })}
        />
        <YAxis
          dataKey="name"
          type="category"
          tick={{ fontSize: 12 }}
          stroke="hsl(var(--muted-foreground))"
          tickFormatter={shortLabel}
          width={132}
        />
        <Tooltip
          formatter={(value: number) => formatCents(value, currency)}
          labelFormatter={(label) => label}
          contentStyle={{
            background: "hsl(var(--popover))",
            border: "1px solid hsl(var(--border))",
            borderRadius: "var(--radius)",
            fontSize: 12,
          }}
        />
        <Bar
          dataKey="value"
          name="Spent"
          fill="hsl(var(--chart-5))"
          radius={[0, 6, 6, 0]}
          cursor={onSelect ? "pointer" : undefined}
          onClick={(entry: { name?: string }) => {
            if (onSelect && entry?.name) onSelect(entry.name);
          }}
        >
          <LabelList
            dataKey="value"
            position="right"
            formatter={(value: number) => formatCents(value, currency, { compact: true })}
            style={{ fill: "hsl(var(--foreground))", fontSize: 12 }}
          />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
