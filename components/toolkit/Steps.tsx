"use client";
import { useState } from "react";
import { PrimaryButton, SecondaryButton } from "../ui";

function Steps({ items }: { items: string[] }) {
  const [i, setI] = useState(0);
  return (
    <div className="space-y-6 text-center">
      <p className="text-sm text-muted">{i + 1} из {items.length}. Пропускать и останавливаться можно.</p>
      <p aria-live="polite" className="min-h-24 font-display text-2xl">{items[i]}</p>
      <div className="flex justify-center gap-3">
        {i > 0 && <SecondaryButton onClick={() => setI(i - 1)}>Назад</SecondaryButton>}
        <PrimaryButton onClick={() => setI((i + 1) % items.length)}>{i === items.length - 1 ? "Сначала" : "Дальше"}</PrimaryButton>
      </div>
    </div>
  );
}
export const Relax = () => <Steps items={["Если комфортно, мягко сожми кулаки. Без боли.", "Отпусти и заметь разницу.", "Подними плечи, затем свободно опусти.", "Расслабь лоб и челюсть. Выдохни."]} />;
export const Grounding = () => <Steps items={["Назови 5 вещей, которые видишь.", "Заметь 4 прикосновения: опору, одежду, воздух.", "Прислушайся к 3 звукам.", "Заметь 2 запаха. Если их нет, вспомни приятные.", "Заметь 1 вкус."]} />;
export const BodyScan = () => <Steps items={["Заметь стопы и опору под ними.", "Перенеси внимание на ноги.", "Живот и грудь: как движется дыхание?", "Кисти и руки: где они сейчас?", "Лицо и голова: замечай, ничего не исправляя."]} />;
export const Urge = () => <Steps items={["«Сейчас есть желание». Просто назови это.", "Где оно ощущается в теле?", "Какое оно: тепло, зуд, напряжение, что-то другое?", "Понаблюдай несколько выдохов. Оно может меняться, а может нет.", "Что сейчас будет заботой о себе?"]} />;
export const Actions = () => <Steps items={["Возьми мягкий предмет и сожми.", "Повертей в руках ткань или игрушку.", "Встань и пройди несколько шагов.", "Напиши кому-то, кому доверяешь."]} />;
export const HandPositions = () => <Steps items={["Положи ладони на бёдра.", "Сцепи пальцы перед собой.", "Убери локти со стола и опусти руки от лица.", "Обхвати обеими руками чашку."]} />;
export const Competing = () => <Steps items={["Конкурирующая реакция — действие, несовместимое с выдёргиванием.", "Например: мягко сожми кулаки и держи руки вдоль тела.", "Побудь так около минуты, дыша свободно.", "Полный метод HRT лучше осваивать со специалистом."]} />;
