"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Wind } from "lucide-react";
import { journalService, emotions as allEmotions } from "@/lib/journalService";
import { useSettings } from "../settings/SettingsProvider";
import { Card, PrimaryButton, SecondaryButton } from "../ui";
import { Breathing } from "./Breathing";
import { Beads } from "./Beads";
import { Symbols } from "./Symbols";

type EmotionalState = Exclude<keyof typeof allEmotions, "tension">;
type ExerciseId = "beads" | "breathing" | "symbols" | "palms" | "squeeze" | "posture" | "competing";
const states: [EmotionalState, string][] = [["anxiety", "Тревога"], ["boredom", "Скука"], ["stress", "Стресс"], ["fatigue", "Усталость"], ["focus", "Сосредоточенность"], ["unsure", "Не понимаю, что чувствую"]];
const groups: [string, [ExerciseId, string][]][] = [
  ["Занять руки", [["beads", "Интерактивные бусины"]]],
  ["Расслабиться", [["breathing", "Дыхательная практика"]]],
  ["Переключить внимание", [["symbols", "Найти одинаковые символы"]]],
  ["Альтернативное действие", [["palms", "Ладони на бёдра"], ["squeeze", "Сжать мягкий предмет"], ["posture", "Сменить позу"], ["competing", "Конкурирующая реакция (HRT)"]]],
];
const guides: Partial<Record<ExerciseId, string>> = {
  palms: "Положи ладони на бёдра и почувствуй их тепло и вес. Побудь так, сколько комфортно, примерно минуту.",
  squeeze: "Возьми мягкий мяч, ткань или подушку. Мягко сожми и отпусти, замечая ощущения в ладонях.",
  posture: "Встань или сядь иначе, опусти руки от лица. Заметь опору под ногами.",
  competing: "В тренинге изменения привычек (HRT) выбирают действие, несовместимое с выдёргиванием: например, мягко сжать кулаки и держать руки вдоль тела около минуты, дыша свободно. Полный метод лучше осваивать со специалистом.",
};

function Urge({ value, onChange, label }: { value: number | null; onChange: (v: number | null) => void; label: string }) {
  return (
    <fieldset>
      <legend className="mb-3">{label} <span className="text-sm text-muted">0 — нет, 10 — очень сильное. Можно пропустить.</span></legend>
      <div className="grid grid-cols-6 gap-2 sm:grid-cols-11">
        {Array.from({ length: 11 }, (_, n) => <button type="button" key={n} aria-pressed={value === n} onClick={() => onChange(value === n ? null : n)} className="min-h-12 rounded-2xl border border-line bg-surface aria-pressed:bg-dark aria-pressed:text-surface">{n}</button>)}
      </div>
    </fieldset>
  );
}

type Step = "start" | "state" | "choose" | "exercise" | "finish" | "now";
const titles: Record<Step, string> = { start: "Давай немного замедлимся", state: "Что сейчас с тобой?", choose: "Что попробуем?", exercise: "Побудь здесь", finish: "Как ты себя чувствуешь сейчас?", now: "Ты здесь. Начнём с одного шага" };

export function PauseFlow() {
  const { exercises } = useSettings();
  const preferred = groups.flatMap(([, items]) => items).filter(([id]) => exercises.includes(id));
  const [step, setStep] = useState<Step>("start");
  const [emotion, setEmotion] = useState<EmotionalState | null>(null);
  const [initial, setInitial] = useState<number | null>(null);
  const [final, setFinal] = useState<number | null>(null);
  const [exercise, setExercise] = useState<ExerciseId>("breathing");
  const [result, setResult] = useState({ duration: 0, completed: false });
  const [status, setStatus] = useState<"idle" | "saved" | "error">("idle");
  const started = useRef(0);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => { if (step !== "start") { heading.current?.focus(); window.scrollTo(0, 0); } }, [step]);

  const open = (id: ExerciseId) => { setExercise(id); started.current = Date.now(); setStep("exercise"); };
  const finish = (completed: boolean) => {
    setResult({ duration: Math.round((Date.now() - started.current) / 1000), completed });
    setFinal(null); setStatus("idle"); setStep("finish");
  };
  const saving = useRef(false);
  const store = async () => {
    if (saving.current) return;
    saving.current = true;
    try {
      await journalService.createEntry({ date: new Date().toISOString(), event: null, emotions: emotion ? [emotion] : [], place: null, activity: null, note: "",
        pause: { initialUrge: initial, finalUrge: final, selectedExercise: exercise, duration: result.duration, completed: result.completed } });
      setStatus("saved");
    } catch { setStatus("error"); }
    saving.current = false;
  };
  return (
    <motion.div key={step} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }} className="space-y-8">
      <h1 ref={heading} tabIndex={-1} className="text-center font-display text-3xl outline-none md:text-4xl">{titles[step]}</h1>
      {step === "start" && <div className="flex flex-col items-center gap-6 text-center">
        <p className="max-w-md text-muted">Не обязательно бороться с желанием. Достаточно попробовать заметить его.</p>
        <div className="grid size-56 place-items-center rounded-full bg-line"><div className="grid size-36 place-items-center rounded-full bg-secondary/60"><Wind aria-hidden size={64} strokeWidth={1} /></div></div>
        <p className="text-sm text-muted">Около 1–3 минут</p>
        <PrimaryButton onClick={() => setStep("state")}>Начать паузу</PrimaryButton>
        <button type="button" onClick={() => { setEmotion(null); setInitial(null); setStep("now"); }} className="min-h-11 underline underline-offset-4">Мне нужна помощь прямо сейчас</button>
      </div>}
      {step === "now" && <div className="space-y-5 text-center">
        <Card><p className="font-display text-2xl">Опусти руки на бёдра. Медленно выдохни. Заметь три предмета вокруг.</p></Card>
        <div className="flex flex-wrap justify-center gap-3"><PrimaryButton onClick={() => open("breathing")}>Дышать вместе</PrimaryButton><SecondaryButton onClick={() => open("beads")}>Занять руки</SecondaryButton></div>
        <p className="text-sm text-muted">Если есть угроза жизни или мысли причинить себе вред, позвони в экстренную службу (112) или обратись к тому, кто рядом.</p>
      </div>}
      {step === "state" && <>
        <div className="grid grid-cols-2 gap-3">{states.map(([id, label]) => <button type="button" key={id} aria-pressed={emotion === id} onClick={() => setEmotion(emotion === id ? null : id)} className="min-h-16 rounded-3xl border border-line bg-surface px-3 aria-pressed:border-dark aria-pressed:bg-line">{label}</button>)}</div>
        <Urge label="Насколько сильное желание?" value={initial} onChange={setInitial} />
        <div className="text-center"><PrimaryButton onClick={() => setStep("choose")}>Дальше</PrimaryButton></div>
      </>}
      {step === "choose" && preferred.length > 0 && <Card className="!bg-line"><h2 className="mb-3 font-display text-xl">Твои предпочтения</h2><div className="flex flex-wrap gap-2">{preferred.map(([id, label]) => <SecondaryButton key={id} onClick={() => open(id)}>{label}</SecondaryButton>)}</div></Card>}
      {step === "choose" && <div className="grid gap-4 sm:grid-cols-2">{groups.map(([name, items]) => <Card key={name}><h2 className="mb-3 font-display text-xl">{name}</h2><div className="flex flex-col gap-2">{items.map(([id, label]) => <SecondaryButton key={id} onClick={() => open(id)}>{label}</SecondaryButton>)}</div></Card>)}</div>}
      {step === "exercise" && <>
        <Card>{exercise === "breathing" ? <Breathing /> : exercise === "beads" ? <Beads /> : exercise === "symbols" ? <Symbols /> : <p className="py-10 text-center font-display text-2xl">{guides[exercise]}</p>}</Card>
        <div className="flex flex-wrap justify-center gap-3"><PrimaryButton onClick={() => finish(true)}>Завершить</PrimaryButton><SecondaryButton onClick={() => setStep("choose")}>Другое упражнение</SecondaryButton><SecondaryButton onClick={() => finish(false)}>Остановиться сейчас</SecondaryButton></div>
      </>}
      {step === "finish" && <>
        <Urge label="Желание сейчас" value={final} onChange={(v) => { setFinal(v); setStatus("idle"); }} />
        <p aria-live="polite" className="text-center text-muted">{status === "saved" ? "Наблюдение сохранено в дневнике." : status === "error" ? "Не получилось сохранить. Возможно, браузер блокирует хранилище." : "Любой ответ подходит."}</p>
        <div className="flex flex-wrap justify-center gap-3">{status !== "saved" && <PrimaryButton onClick={store}>Сохранить наблюдение</PrimaryButton>}<SecondaryButton href="/">Вернуться на главную</SecondaryButton></div>
      </>}
    </motion.div>
  );
}
