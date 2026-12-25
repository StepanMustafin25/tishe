"use client";
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card, SectionHeading } from "../ui";

type Props = { title: string; text?: string; data: object[]; series: [string, string, string][]; horizontal?: boolean };
export function ChartCard({ title, text, data, series, horizontal }: Props) {
  const rows = data as Record<string, string | number>[];
  return (
    <Card className="!p-4">
      <SectionHeading title={title} text={text} />
      {!rows.length ? <p className="text-muted">Пока нет отмеченных ответов.</p> : <>
        <div aria-hidden style={{ height: horizontal ? rows.length * 44 + 30 : 240 }}>
          <ResponsiveContainer>
            <BarChart data={rows} layout={horizontal ? "vertical" : "horizontal"} accessibilityLayer={false}>
              <CartesianGrid stroke="var(--color-line)" vertical={!!horizontal} horizontal={!horizontal} />
              {horizontal ? <><XAxis type="number" allowDecimals={false} fontSize={12} /><YAxis type="category" dataKey="name" width={130} fontSize={11} /></>
                : <><XAxis dataKey="name" fontSize={12} /><YAxis allowDecimals={false} width={28} fontSize={12} /></>}
              <Tooltip cursor={{ fill: "#F7F6F1" }} />
              {series.length > 1 && <Legend />}
              {series.map(([key, label, color]) => <Bar key={key} dataKey={key} name={label} fill={color} radius={6} />)}
            </BarChart>
          </ResponsiveContainer>
        </div>
        <table className="sr-only"><caption>{title}</caption><tbody>{rows.map((r, i) => <tr key={i}><th>{r.name}</th>{series.map(([k, l]) => <td key={k}>{l}: {r[k]}</td>)}</tr>)}</tbody></table>
      </>}
    </Card>
  );
}
