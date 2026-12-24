import Link from "next/link";
import { NotebookPen, BookOpen, Shapes, Sprout, Wind } from "lucide-react";
import { PageContainer } from "@/components/PageContainer";
import { Header } from "@/components/Header";
import { Greeting } from "@/components/Greeting";
import { DailyReminder } from "@/components/DailyReminder";
import { Reveal } from "@/components/Reveal";
import { MoreLinks } from "@/components/MoreLinks";
import { Card, SectionHeading, PrimaryButton } from "@/components/ui";
import { getDashboardStats, isDemo } from "@/lib/dashboard";

const actions = [
  ["/journal", "Мой дневник", "Заметить без оценки", NotebookPen],
  ["/learn", "Узнать о трихотилломании", "Бережно и понятно", BookOpen],
  ["/toolkit", "Инструменты самопомощи", "Способы переключить внимание", Shapes],
  ["/progress", "Мой прогресс", "В своём темпе", Sprout],
] as const;

export default function Home() {
  const s = getDashboardStats();
  const stats = [
    ["Наблюдений сегодня", s.observationsToday],
    ["Осознанных пауз", s.mindfulPauses],
    ["Последнее упражнение", s.lastExercise ?? "Пока нет"],
  ] as const;
  return (
    <PageContainer>
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="mb-6 font-display text-2xl md:hidden">тише.</p>
          <Greeting />
          <Header title="Привет. Как ты сегодня?" subtitle="Ты можешь двигаться в своём темпе." />
        </div>
        <svg viewBox="0 0 160 160" className="w-16 shrink-0 self-start sm:w-40 sm:self-center" aria-hidden>
          <circle cx="80" cy="80" r="76" fill="#E8E9E1" />
          <circle cx="105" cy="52" r="18" fill="#fff" />
          <path d="M14 112Q55 76 92 108T148 104Q135 154 80 156T14 112" fill="#A8B49A" />
          <path d="M62 128Q55 90 72 55M62 100q-27-3-31-27q27 0 31 27M64 80q25-4 28-29q-24 3-28 29" fill="none" stroke="#647D6B" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </div>

      <Reveal delay={0.05}>
        <section className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#E8E9E1] to-secondary p-7 md:p-10">
          <Wind aria-hidden strokeWidth={0.7} className="absolute -bottom-8 -right-8 size-32 text-surface md:-top-6 md:bottom-auto md:size-48 transition-transform duration-700 motion-safe:group-hover:-translate-x-4" />
          <div className="relative max-w-md">
            <h2 className="font-display text-3xl">Тебе нужна пауза?</h2>
            <p className="mb-6 mt-3">Можно остановиться на минуту и заметить, что сейчас происходит. Без оценки.</p>
            <PrimaryButton href="/pause">Сделать паузу</PrimaryButton>
          </div>
        </section>
      </Reveal>

      <Reveal delay={0.15}>
        <nav aria-label="Быстрые действия" className="grid gap-3 sm:grid-cols-2">
          {actions.map(([href, title, text, Icon]) => (
            <Link key={href} href={href} className="rounded-3xl transition hover:-translate-y-1 active:scale-[.98]">
              <Card className="flex h-full items-center gap-4 hover:border-primary">
                <Icon aria-hidden className="shrink-0 text-dark" strokeWidth={1.5} />
                <span><span className="block font-semibold">{title}</span><span className="text-sm text-muted">{text}</span></span>
              </Card>
            </Link>
          ))}
        </nav>
      </Reveal>

      <Reveal delay={0.25}>
        <div className="grid gap-4 lg:grid-cols-5">
          <Card className="lg:col-span-3">
            <SectionHeading title="Твои наблюдения" text={isDemo ? "Пример: это демонстрационные данные, не твои записи." : undefined} />
            <dl className="divide-y divide-line">
              {stats.map(([label, value]) => (
                <div key={label} className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-muted">{label}</dt>
                  <dd className="text-right font-display text-xl">{value}</dd>
                </div>
              ))}
            </dl>
          </Card>
          <div className="lg:col-span-2"><DailyReminder /></div>
        </div>
      </Reveal>

      <MoreLinks />
      <p className="text-sm text-muted">«тише.» — пространство поддержки при трихотилломании и других BFRB. Оно не ставит диагнозы и не заменяет психотерапию.</p>
    </PageContainer>
  );
}
