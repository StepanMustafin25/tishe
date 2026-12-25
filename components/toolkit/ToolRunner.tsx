"use client";
import { useEffect, useRef } from "react";
import { Card, SecondaryButton } from "../ui";
import type { Tool } from "./tools";

export function ToolRunner({ tool, onClose }: { tool: Tool; onClose: () => void }) {
  const h = useRef<HTMLHeadingElement>(null);
  useEffect(() => { h.current?.focus(); window.scrollTo(0, 0); }, []);
  const { Component } = tool;
  return (
    <div className="space-y-5">
      <SecondaryButton onClick={onClose}>← К инструментам</SecondaryButton>
      <h1 ref={h} tabIndex={-1} className="font-display text-3xl outline-none">{tool.name}</h1>
      <Card className="!p-4"><Component /></Card>
    </div>
  );
}
