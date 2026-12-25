"use client";
import { useEffect, useState } from "react";
import { journalService } from "@/lib/journalService";
import { phrases } from "@/lib/dashboard";
import { getLearning } from "@/lib/learning";
import { getFavorites, getHistory } from "@/lib/toolkit";
import { download, toCsv } from "@/lib/export";
import { reminderNames, settingsService, type ReminderId } from "@/lib/settingsService";
import { tools } from "../toolkit/tools";
import { Card, SectionHeading, SecondaryButton } from "../ui";
import { useSettings } from "./SettingsProvider";

const Check = ({ label, on, set }: { label: string; on: boolean; set: (v: boolean) => void }) =>
  <label className="flex min-h-11 items-center gap-3"><input type="checkbox" className="size-5 accent-primary" checked={on} onChange={(e) => set(e.target.checked)} />{label}</label>;
const flip = (list: string[], v: string) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

export function SettingsView() {
  const s = useSettings();
  const [msg, setMsg] = useState("");
  const [confirm, setConfirm] = useState(false);
  const [info, setInfo] = useState<string>("Считаем…");
  const up = (p: Parameters<typeof settingsService.update>[0]) => { if (!settingsService.update(p)) setMsg("Не получилось сохранить настройки."); };
  useEffect(() => {
    journalService.getEntries().then((e) => setInfo(`Записей дневника и пауз: ${e.length}. Пройденных уроков: ${getLearning().done.length}. Ответов на вопросы: ${Object.values(getLearning().answers).filter(Boolean).length}. Запусков инструментов: ${getHistory().length}. В избранном: ${getFavorites().length}.`)).catch(() => setInfo("Хранилище недоступно."));
  }, []);
  const exportAs = async (kind: "json" | "csv") => {
    try {
      const list = await journalService.getEntries();
      if (kind === "json") download("tishe-journal.json", "application/json", JSON.stringify(list, null, 2));
      else download("tishe-journal.csv", "text/csv;charset=utf-8", toCsv(list));
      setMsg("Файл создан. В нём личные записи — храни его там, где тебе спокойно.");
    } catch { setMsg("Не получилось создать файл."); }
  };
  const notify = async (v: boolean) => {
    if (!v) return up({ notify: false });
    const ok = "Notification" in window && (await Notification.requestPermission()) === "granted";
    up({ notify: ok });
    if (!ok) setMsg("Браузер не разрешил уведомления. Напоминания будут показываться внутри приложения.");
  };
  const remind = (id: ReminderId, p: Partial<{ on: boolean; time: string }>) => up({ reminders: { ...s.reminders, [id]: { ...s.reminders[id], ...p } } });
  return (
    <>
      {msg && <p role="status" className="rounded-2xl bg-line p-4">{msg}</p>}
      <Card className="space-y-3">
        <SectionHeading title="Внешний вид и обращение" />
        <label className="block">Как к тебе обращаться?<input value={s.name} maxLength={40} onChange={(e) => up({ name: e.target.value })} className="mt-1 min-h-12 w-full rounded-2xl border border-line bg-surface px-3" /></label>
        <Check label="Персональное приветствие" on={s.greeting} set={(greeting) => up({ greeting })} />
        <Check label="Тёмная тема" on={s.theme === "dark"} set={(v) => up({ theme: v ? "dark" : "light" })} />
        <Check label="Анимации" on={s.animations} set={(animations) => up({ animations })} />
        <Check label="Включить звуки" on={s.sounds} set={(sounds) => up({ sounds })} />
      </Card>
      <Card>
        <SectionHeading title="Предпочитаемые упражнения" text="Они будут первыми в «Инструментах» и под рукой в «Паузе»." />
        <div className="grid sm:grid-cols-2">{tools.map((t) => <Check key={t.id} label={t.name} on={s.exercises.includes(t.id)} set={() => up({ exercises: flip(s.exercises, t.id) })} />)}</div>
      </Card>
      <Card>
        <SectionHeading title="Поддерживающие фразы" text="Хотя бы одна остаётся выбранной." />
        {phrases.map((p) => <Check key={p} label={p} on={s.phrases.includes(p)} set={() => { const n = flip(s.phrases, p); if (n.length) up({ phrases: n }); }} />)}
      </Card>
      <Card className="space-y-3">
        <SectionHeading title="Напоминания" text="Необязательные. Работают, только пока приложение открыто в браузере, и не заменяют будильник." />
        {(Object.keys(reminderNames) as ReminderId[]).map((id) => <div key={id} className="flex flex-wrap items-center justify-between gap-2">
          <Check label={reminderNames[id][0]} on={s.reminders[id].on} set={(on) => remind(id, { on })} />
          <input type="time" aria-label={`Время: ${reminderNames[id][0]}`} value={s.reminders[id].time} onChange={(e) => e.target.value && remind(id, { time: e.target.value })} className="min-h-11 rounded-2xl border border-line bg-surface px-3" />
        </div>)}
        <Check label="Разрешить уведомления браузера" on={s.notify} set={notify} />
      </Card>
      <Card className="space-y-3">
        <SectionHeading title="Конфиденциальность (Privacy)" />
        <p>Данные хранятся на этом устройстве, в этом браузере: дневник — в IndexedDB, настройки и прогресс — в LocalStorage. Приложение не отправляет записи на серверы, не содержит трекеров и публичного профиля.</p>
        <p className="text-muted">Это не шифрование: записи может увидеть тот, у кого есть доступ к этому браузеру. Очистка данных сайта удалит их без возможности восстановления.</p>
        <p>{info}</p>
        <div className="flex flex-wrap gap-2"><SecondaryButton onClick={() => exportAs("json")}>Экспорт в JSON</SecondaryButton><SecondaryButton onClick={() => exportAs("csv")}>Экспорт в CSV</SecondaryButton></div>
        <p className="text-sm text-muted">Экспорт включает дневник и паузы. Ответы из уроков и настройки в файл не входят.</p>
        {confirm ? <div role="alert" className="space-y-3 rounded-2xl bg-line p-4"><p>Удалить дневник, паузы, прогресс, ответы, историю и настройки? Вернуть их будет нельзя.</p>
          <div className="flex flex-wrap gap-2"><SecondaryButton onClick={async () => { try { await settingsService.deleteAll(); location.reload(); } catch { setMsg("Не удалось удалить. Закрой другие вкладки приложения и попробуй снова."); setConfirm(false); } }}>Да, удалить всё</SecondaryButton><SecondaryButton onClick={() => setConfirm(false)}>Отмена</SecondaryButton></div></div>
          : <SecondaryButton onClick={() => setConfirm(true)}>Удалить все данные</SecondaryButton>}
      </Card>
    </>
  );
}
