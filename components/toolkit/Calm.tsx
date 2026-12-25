"use client";
import { useEffect, useRef, useState } from "react";
import { useSettings } from "../settings/SettingsProvider";
import { PrimaryButton, SecondaryButton } from "../ui";

// Звуки синтезируются в браузере: [частота фильтра, скорость волн громкости]
const sounds = { "Дождь": [2500, 0], "Ветер": [400, 0.12], "Прибой": [800, 0.09] } as const;
export function Sounds() {
  const { sounds: allowed } = useSettings();
  const ctx = useRef<AudioContext | null>(null);
  const [playing, setPlaying] = useState("");
  const stop = () => { ctx.current?.close(); ctx.current = null; setPlaying(""); };
  useEffect(() => () => { ctx.current?.close(); }, []);
  const play = (name: keyof typeof sounds) => {
    stop();
    const a = new AudioContext(), [freq, lfo] = sounds[name];
    const buf = a.createBuffer(1, a.sampleRate * 3, a.sampleRate);
    buf.getChannelData(0).forEach((_, i, d) => { d[i] = Math.random() * 2 - 1; });
    const src = new AudioBufferSourceNode(a, { buffer: buf, loop: true });
    const filter = new BiquadFilterNode(a, { type: "lowpass", frequency: freq });
    const gain = new GainNode(a, { gain: 0.15 });
    src.connect(filter).connect(gain).connect(a.destination);
    if (lfo) { const o = new OscillatorNode(a, { frequency: lfo }); o.connect(new GainNode(a, { gain: 0.1 })).connect(gain.gain); o.start(); }
    src.start(); ctx.current = a; setPlaying(name);
  };
  if (!allowed) return <div className="space-y-4 text-center"><p>Звуки выключены в настройках.</p><SecondaryButton href="/settings">Открыть настройки</SecondaryButton></div>;
  return (
    <div className="space-y-4 text-center">
      <p aria-live="polite">{playing ? `Играет: ${playing}` : "Выбери звук. Это мягкая имитация, не запись природы."}</p>
      <div className="flex flex-wrap justify-center gap-2">{(Object.keys(sounds) as (keyof typeof sounds)[]).map((n) => <SecondaryButton key={n} onClick={() => play(n)}>{n}</SecondaryButton>)}</div>
      {playing && <PrimaryButton onClick={stop}>Остановить</PrimaryButton>}
    </div>
  );
}
export function Waves() {
  const [run, setRun] = useState(true);
  return (
    <div className="space-y-4 text-center">
      <style>{"@keyframes wave{to{transform:translateX(-400px)}}"}</style>
      <svg viewBox="0 0 400 200" aria-hidden className="w-full rounded-3xl bg-line">
        {["#A8B49A", "#829B88", "#647D6B"].map((c, i) => <path key={c} fill={c} opacity={0.8} d={`M0 ${90 + i * 30}q50 -30 100 0t100 0t100 0t100 0t100 0t100 0t100 0t100 0V200H0Z`}
          style={{ animation: `wave ${14 - i * 3}s linear infinite`, animationPlayState: run ? "running" : "paused" }} />)}
      </svg>
      <SecondaryButton onClick={() => setRun(!run)}>{run ? "Остановить" : "Продолжить"}</SecondaryButton>
    </div>
  );
}
