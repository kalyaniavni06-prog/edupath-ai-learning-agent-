import { useMemo, useState, type FormEvent } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  BookmarkCheck,
  BookOpen,
  BriefcaseBusiness,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleHelp,
  Clock3,
  Compass,
  FileText,
  Flag,
  Lightbulb,
  MessageCircle,
  Plus,
  Search,
  Send,
  Sparkles,
  Target,
  Upload,
  Zap,
} from "lucide-react";
import { toast } from "sonner";
import { completionPercent } from "@/lib/learning-progress";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";

type HeaderProps = { eyebrow: string; title: string; description: string; action?: React.ReactNode };

function PageHeader({ eyebrow, title, description, action }: HeaderProps) {
  return (
    <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
      <div className="max-w-3xl">
        <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.17em] text-primary">{eyebrow}</p>
        <h2 className="text-[clamp(25px,3vw,34px)] font-bold leading-[1.1] tracking-[-0.055em] text-foreground">{title}</h2>
        <p className="mt-2 max-w-2xl text-[13px] leading-6 text-muted-foreground">{description}</p>
      </div>
      {action}
    </div>
  );
}

function DemoLabel({ children = "DEMO DATA" }: { children?: React.ReactNode }) {
  return <span className="inline-flex items-center gap-1.5 rounded-full border border-info/15 bg-info/10 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.1em] text-info"><span className="h-1.5 w-1.5 rounded-full bg-info" />{children}</span>;
}

function PanelTitle({ title, note, action }: { title: string; note?: string; action?: React.ReactNode }) {
  return <div className="mb-5 flex items-start justify-between gap-3"><div><h3 className="text-[14px] font-semibold tracking-[-0.025em] text-foreground">{title}</h3>{note && <p className="mt-1 text-[11px] text-muted-foreground">{note}</p>}</div>{action}</div>;
}

function ProgressBar({ value, label }: { value: number; label?: string }) {
  const safeValue = Math.min(100, Math.max(0, value));
  return <div className="progress-track" role="progressbar" aria-label={label ?? "Progress"} aria-valuenow={safeValue} aria-valuemin={0} aria-valuemax={100}><div className="progress-fill" style={{ width: `${safeValue}%` }} /></div>;
}

function Pill({ children, tone = "blue" }: { children: React.ReactNode; tone?: "blue" | "green" | "amber" | "neutral" }) {
  const toneClass = tone === "green" ? "bg-success/10 text-success" : tone === "amber" ? "bg-warning/15 text-warning" : tone === "neutral" ? "bg-muted text-muted-foreground" : "bg-primary/10 text-primary";
  return <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-semibold ${toneClass}`}>{children}</span>;
}

const weekActivity = [
  { day: "Mon", height: 45, time: "35 min" },
  { day: "Tue", height: 78, time: "1 hr 5 min" },
  { day: "Wed", height: 58, time: "50 min" },
  { day: "Thu", height: 90, time: "1 hr 20 min" },
  { day: "Fri", height: 37, time: "30 min" },
  { day: "Sat", height: 66, time: "55 min" },
  { day: "Sun", height: 22, time: "20 min" },
];

function WeeklyChart({ compact = false }: { compact?: boolean }) {
  return <div className={`flex items-end gap-3 ${compact ? "h-[112px]" : "h-[154px]"}`} aria-label="Weekly learning activity chart">
    {weekActivity.map((item, index) => (
      <div key={item.day} className="flex min-w-0 flex-1 flex-col items-center justify-end gap-2">
        <span className="text-[9px] font-medium text-muted-foreground">{compact ? "" : item.time}</span>
        <div className="flex h-full w-full items-end rounded-t-lg bg-muted/70">
          <div className="mini-bar" style={{ height: `${item.height}%`, opacity: index === 3 ? 1 : 0.62 }} title={`${item.day}: ${item.time}`} />
        </div>
        <span className="text-[9px] font-medium text-muted-foreground">{item.day}</span>
      </div>
    ))}
  </div>;
}

function StatCard({ icon: Icon, label, value, detail, tone = "blue" }: { icon: typeof Target; label: string; value: string; detail: string; tone?: "blue" | "green" | "amber" }) {
  const toneClass = tone === "green" ? "bg-success/10 text-success" : tone === "amber" ? "bg-warning/15 text-warning" : "bg-primary/10 text-primary";
  return <div className="panel p-4 sm:p-5">
    <div className="flex items-start justify-between gap-2"><span className={`flex h-9 w-9 items-center justify-center rounded-xl ${toneClass}`}><Icon className="h-[17px] w-[17px]" /></span><span className="text-[9px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">This month</span></div>
    <p className="mt-4 text-[24px] font-bold tracking-[-0.05em] text-foreground">{value}</p>
    <p className="mt-0.5 text-[11px] font-semibold text-foreground">{label}</p>
    <p className="mt-1 text-[10px] text-muted-foreground">{detail}</p>
  </div>;
}

export function OverviewPage() {
  const [done, setDone] = useState([false, true, false]);
  const tasks = [
    { title: "Practice SQL joins", skill: "Data analytics", time: "25 min", priority: "High" },
    { title: "Review descriptive statistics", skill: "Foundations", time: "20 min", priority: "Medium" },
    { title: "Write a short project insight", skill: "Communication", time: "15 min", priority: "Low" },
  ];
  const completed = done.filter(Boolean).length;
  return <>
    <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
      <div>
        <div className="mb-2 flex items-center gap-2"><p className="text-[10px] font-bold uppercase tracking-[0.17em] text-primary">Friday, May 16, 2025</p><DemoLabel /></div>
        <h2 className="text-[clamp(27px,3vw,36px)] font-bold leading-[1.1] tracking-[-0.06em] text-foreground">Good morning, Jordan <span aria-hidden="true">✦</span></h2>
        <p className="mt-2 text-[13px] text-muted-foreground">Keep the momentum going — your next small step is ready.</p>
      </div>
      <div className="rounded-xl border border-border bg-card px-4 py-3"><p className="text-[9px] font-bold uppercase tracking-[0.12em] text-muted-foreground">Your current goal</p><p className="mt-1 text-[12px] font-semibold text-foreground">Become a data analyst <span className="ml-1 text-primary">↗</span></p></div>
    </div>

    <div className="mb-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
      <StatCard icon={CheckCircle2} label="Skills acquired" value="6" detail="2 added this month" tone="green" />
      <StatCard icon={Compass} label="Skills in progress" value="4" detail="Across 3 learning tracks" />
      <StatCard icon={BookOpen} label="Tasks completed" value="18 / 24" detail="75% of your plan" tone="amber" />
      <StatCard icon={Zap} label="Learning streak" value="12 days" detail="Your best is 16 days" tone="green" />
    </div>

    <div className="mb-5 grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
      <section className="panel p-5 sm:p-6">
        <PanelTitle title="My learning journey" note="A steady path toward your next opportunity" action={<span className="rounded-lg bg-brand-soft px-2.5 py-1.5 text-[10px] font-semibold text-primary">Stage 2 of 5</span>} />
        <div className="rounded-[14px] bg-brand-soft p-4 sm:p-5">
          <div className="flex flex-wrap items-start justify-between gap-3"><div><p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-primary">Your destination</p><h4 className="mt-1 text-[17px] font-bold tracking-[-0.035em] text-foreground">Data analyst</h4><p className="mt-1 text-[11px] text-muted-foreground">Build confidence with data, insight, and storytelling.</p></div><div className="rounded-xl border border-primary/10 bg-card px-3 py-2 text-center"><p className="text-[21px] font-bold tracking-[-0.05em] text-primary">38%</p><p className="text-[9px] font-medium text-muted-foreground">journey progress</p></div></div>
          <div className="mt-4"><div className="mb-2 flex justify-between text-[10px] font-medium"><span className="text-foreground">Build your foundation</span><span className="text-muted-foreground">Next: SQL essentials</span></div><ProgressBar value={38} label="Learning journey progress" /></div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-primary/10 pt-4"><div className="flex items-center gap-2"><span className="flex h-7 w-7 items-center justify-center rounded-full bg-card text-primary"><Flag className="h-3.5 w-3.5" /></span><div><p className="text-[10px] font-semibold text-foreground">Next milestone</p><p className="text-[10px] text-muted-foreground">Complete SQL fundamentals · 3 lessons left</p></div></div><Button asChild size="sm" className="h-8 rounded-lg px-3 text-[10px]"><a href="/roadmap">View roadmap <ArrowRight className="h-3 w-3" /></a></Button></div>
        </div>
      </section>
      <section className="panel p-5 sm:p-6">
        <PanelTitle title="Your week, at a glance" note="Learning time across the last 7 days" action={<span className="text-[10px] font-semibold text-success">↑ 18% vs last week</span>} />
        <WeeklyChart compact />
        <div className="mt-4 flex items-center justify-between border-t border-border pt-3"><div><p className="text-[10px] text-muted-foreground">Total learning time</p><p className="mt-0.5 text-[17px] font-bold tracking-[-0.04em] text-foreground">5h 35m</p></div><div className="text-right"><p className="text-[10px] text-muted-foreground">Weekly target</p><p className="mt-0.5 text-[12px] font-semibold text-foreground">5 / 7 hours</p></div></div>
      </section>
    </div>

    <div className="mb-5 grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
      <section className="panel p-5 sm:p-6">
        <PanelTitle title="Today's learning plan" note={`${completed} of ${tasks.length} activities completed`} action={<Pill tone={completed === tasks.length ? "green" : "blue"}>{completed}/{tasks.length} done</Pill>} />
        <div className="space-y-2">
          {tasks.map((task, index) => <button key={task.title} className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition hover:bg-muted/50 ${done[index] ? "border-success/20 bg-success/5" : "border-border"}`} onClick={() => setDone((current) => current.map((value, i) => i === index ? !value : value))} aria-pressed={done[index]}>
            <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${done[index] ? "border-success bg-success text-primary-foreground" : "border-border bg-card"}`}>{done[index] && <Check className="h-3 w-3" />}</span>
            <span className="min-w-0 flex-1"><span className={`block truncate text-[11px] font-semibold ${done[index] ? "text-muted-foreground line-through" : "text-foreground"}`}>{task.title}</span><span className="mt-1 block text-[9px] text-muted-foreground">{task.skill} · {task.time}</span></span>
            <Pill tone={task.priority === "High" ? "amber" : "neutral"}>{task.priority}</Pill>
          </button>)}
        </div>
        <p className="mt-3 text-[10px] text-muted-foreground">Demo interactions reset when you refresh this preview.</p>
      </section>
      <section className="panel p-5 sm:p-6">
        <PanelTitle title="A good next step" note="Suggested for your current goal" />
        <div className="rounded-[14px] border border-primary/10 bg-brand-soft p-4">
          <div className="flex items-start justify-between gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-card text-primary"><Lightbulb className="h-4 w-4" /></span><Pill>15 min</Pill></div>
          <h4 className="mt-3 text-[13px] font-semibold text-foreground">Tell a story with one chart</h4>
          <p className="mt-1.5 text-[10px] leading-[1.6] text-muted-foreground">Practice turning a simple finding into a clear takeaway someone can act on.</p>
          <Button asChild variant="outline" size="sm" className="mt-4 h-8 rounded-lg border-primary/20 bg-card px-3 text-[10px] text-primary"><a href="/practice-lab">Explore practice ideas <ArrowRight className="h-3 w-3" /></a></Button>
        </div>
        <div className="mt-4 flex items-start gap-2.5"><span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-success/10 text-success"><Sparkles className="h-3.5 w-3.5" /></span><p className="text-[10px] leading-[1.65] text-muted-foreground"><span className="font-semibold text-foreground">A note for you:</span> You tend to finish more practice when you split it into smaller sessions.</p></div>
      </section>
    </div>

    <section className="panel p-5 sm:p-6">
      <PanelTitle title="Upcoming goals" note="Milestones you are working toward" action={<a href="/roadmap" className="inline-flex items-center gap-1 text-[10px] font-semibold text-primary">See all goals <ChevronRight className="h-3 w-3" /></a>} />
      <div className="grid gap-3 md:grid-cols-3">
        {[
          { title: "Finish SQL foundations", date: "May 23", progress: 60, type: "Skill milestone", tone: "blue" as const },
          { title: "Publish a first portfolio case study", date: "Jun 02", progress: 25, type: "Career goal", tone: "amber" as const },
          { title: "Complete 20 practice activities", date: "Jun 10", progress: 90, type: "Learning habit", tone: "green" as const },
        ].map((goal) => <div key={goal.title} className="rounded-xl border border-border p-3.5"><div className="flex items-start justify-between gap-2"><Pill tone={goal.tone}>{goal.type}</Pill><span className="text-[9px] font-medium text-muted-foreground">{goal.date}</span></div><p className="mt-3 text-[11px] font-semibold text-foreground">{goal.title}</p><div className="mt-3 flex items-center gap-2"><div className="flex-1"><ProgressBar value={goal.progress} label={`${goal.title} progress`} /></div><span className="text-[9px] font-semibold text-muted-foreground">{goal.progress}%</span></div></div>)}
      </div>
    </section>
  </>;
}

export function ProfilePage() {
  const [name, setName] = useState("Jordan Miller");
  const [background, setBackground] = useState("Recent graduate · Psychology");
  const [level, setLevel] = useState("Early-career");
  const [objective, setObjective] = useState("Become a data analyst");
  const [hours, setHours] = useState("7");
  const [style, setStyle] = useState("Hands-on projects");
  const [portfolio, setPortfolio] = useState("I enjoy finding patterns in everyday information and turning them into clear recommendations.");
  const [resumeName, setResumeName] = useState("");
  const [saved, setSaved] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); setSaved(true); toast.success("Profile updated", { description: "Your changes are shown in this preview only." }); };
  return <>
    <PageHeader eyebrow="Your starting point" title="My profile" description="Tell EduPath where you are today and where you would like your learning to take you." action={<DemoLabel />} />
    <form onSubmit={submit} className="grid gap-5 xl:grid-cols-[minmax(0,1.4fr)_minmax(260px,0.6fr)]">
      <div className="space-y-5">
        <section className="panel p-5 sm:p-6">
          <PanelTitle title="About you" note="Your background helps shape a more relevant learning journey." />
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-[11px] font-semibold text-foreground">Full name<Input className="mt-2 h-10 rounded-xl text-[12px]" value={name} onChange={(event) => { setName(event.target.value); setSaved(false); }} /></label>
            <label className="text-[11px] font-semibold text-foreground">Experience level<Input className="mt-2 h-10 rounded-xl text-[12px]" value={level} onChange={(event) => { setLevel(event.target.value); setSaved(false); }} /></label>
            <label className="text-[11px] font-semibold text-foreground sm:col-span-2">Education or professional background<Input className="mt-2 h-10 rounded-xl text-[12px]" value={background} onChange={(event) => { setBackground(event.target.value); setSaved(false); }} /></label>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div><p className="text-[11px] font-semibold text-foreground">Skills you already have</p><div className="mt-2 flex flex-wrap gap-2">{[{name:"Research",level:"Strong"},{name:"Excel",level:"Comfortable"},{name:"Writing",level:"Strong"},{name:"SQL",level:"New"}].map((skill)=><span key={skill.name} className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-2.5 py-1.5 text-[10px] text-foreground"><span className="font-semibold">{skill.name}</span><span className="text-muted-foreground">· {skill.level}</span></span>)}</div><button type="button" className="mt-3 inline-flex items-center gap-1 text-[10px] font-semibold text-primary" onClick={() => toast("Skill editing is a preview interaction", { description: "Detailed skill entry will be connected to your profile later." })}><Plus className="h-3 w-3" /> Add a skill</button></div>
            <div><p className="text-[11px] font-semibold text-foreground">Interests</p><div className="mt-2 flex flex-wrap gap-2">{["Data storytelling", "Behavior", "Social impact", "Product"].map((interest)=><Pill key={interest} tone="neutral">{interest}</Pill>)}</div><button type="button" className="mt-3 inline-flex items-center gap-1 text-[10px] font-semibold text-primary" onClick={() => toast("Interest editing is a preview interaction") }><Plus className="h-3 w-3" /> Add an interest</button></div>
          </div>
        </section>
        <section className="panel p-5 sm:p-6">
          <PanelTitle title="Your goals & preferences" note="Shape a plan that fits your life and the way you like to learn." />
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-[11px] font-semibold text-foreground">Target role or learning objective<Input className="mt-2 h-10 rounded-xl text-[12px]" value={objective} onChange={(event) => { setObjective(event.target.value); setSaved(false); }} /></label>
            <label className="text-[11px] font-semibold text-foreground">Learning hours per week<Input type="number" min="1" max="60" className="mt-2 h-10 rounded-xl text-[12px]" value={hours} onChange={(event) => { setHours(event.target.value); setSaved(false); }} /></label>
            <label className="text-[11px] font-semibold text-foreground sm:col-span-2">Preferred learning style<Input className="mt-2 h-10 rounded-xl text-[12px]" value={style} onChange={(event) => { setStyle(event.target.value); setSaved(false); }} /></label>
          </div>
        </section>
        <section className="panel p-5 sm:p-6">
          <PanelTitle title="Portfolio or project experience" note="A short description is enough to get started." />
          <Textarea className="min-h-[105px] rounded-xl text-[12px] leading-5" value={portfolio} onChange={(event) => { setPortfolio(event.target.value); setSaved(false); }} />
        </section>
      </div>
      <div className="space-y-5">
        <section className="panel p-5 sm:p-6">
          <PanelTitle title="Resume" note="PDF or DOCX · up to 10 MB" />
          <label className="flex cursor-pointer flex-col items-center rounded-[14px] border border-dashed border-primary/30 bg-brand-soft/60 px-4 py-6 text-center transition hover:bg-brand-soft">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-card text-primary"><Upload className="h-4 w-4" /></span>
            <span className="mt-3 text-[11px] font-semibold text-foreground">Choose a resume file</span>
            <span className="mt-1 text-[9px] text-muted-foreground">or drop it here</span>
            <input className="sr-only" type="file" accept=".pdf,.doc,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document" onChange={(event) => setResumeName(event.currentTarget.files?.[0]?.name ?? "")} />
          </label>
          {resumeName && <p className="mt-3 flex items-center gap-2 rounded-lg bg-muted p-2.5 text-[10px] text-foreground"><FileText className="h-4 w-4 text-primary" />{resumeName}</p>}
          <p className="mt-3 text-[9px] leading-4 text-muted-foreground">This preview only displays the selected file name. It does not upload, store, or parse your resume.</p>
        </section>
        <div className="panel p-5">
          <div className="flex items-start gap-3"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-success/10 text-success"><Target className="h-4 w-4" /></span><div><h3 className="text-[12px] font-semibold text-foreground">Your profile, your pace</h3><p className="mt-1 text-[10px] leading-[1.6] text-muted-foreground">You can update your goals whenever they change. A learning path should grow with you.</p></div></div>
        </div>
        <div className="flex items-center justify-between gap-3">
          <p role="status" className="text-[10px] text-success">{saved ? "Changes applied in this preview." : "Changes are not saved to an account."}</p>
          <Button type="submit" className="h-10 rounded-xl px-5 text-[11px]">Save profile <Check className="h-3.5 w-3.5" /></Button>
        </div>
      </div>
    </form>
  </>;
}

const skillGaps = [
  { name: "SQL querying", current: 35, target: 80, gap: "High priority", detail: "Filter, join, and summarize datasets" },
  { name: "Data visualization", current: 42, target: 75, gap: "High priority", detail: "Choose clear charts and explain patterns" },
  { name: "Statistics", current: 58, target: 75, gap: "Build confidence", detail: "Use descriptive and inferential methods" },
  { name: "Communication", current: 72, target: 80, gap: "Nearly there", detail: "Present findings for different audiences" },
];

export function SkillAnalysisPage() {
  const [analyzed, setAnalyzed] = useState(false);
  return <>
    <PageHeader eyebrow="Know your next step" title="Skill analysis" description="Compare the skills you already bring with the capabilities your goal may call for." action={<DemoLabel>Sample learner</DemoLabel>} />
    <div className="mb-5 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
      <section className="panel p-5 sm:p-6">
        <PanelTitle title="Goal being explored" note="Example comparison for a data analyst learning path" action={<Pill>Data analyst</Pill>} />
        <div className="mb-5 flex flex-wrap gap-2">{["Research", "Excel", "Writing", "SQL basics"].map((skill) => <Pill key={skill} tone="green">✓ {skill}</Pill>)}</div>
        <div className="space-y-4">
          {skillGaps.map((skill) => <div key={skill.name}>
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2"><div><span className="text-[11px] font-semibold text-foreground">{skill.name}</span><span className="ml-2 text-[9px] text-muted-foreground">{skill.detail}</span></div><Pill tone={skill.gap === "High priority" ? "amber" : "neutral"}>{skill.gap}</Pill></div>
            <div className="flex items-center gap-2"><div className="relative h-2 flex-1 rounded-full bg-muted"><div className="absolute left-0 top-0 h-2 rounded-full bg-primary" style={{ width: `${skill.current}%` }} /><div className="absolute -top-1 h-4 w-px bg-foreground/50" style={{ left: `${skill.target}%` }} /></div><span className="w-16 text-right text-[9px] text-muted-foreground">{skill.current}% / {skill.target}%</span></div>
          </div>)}
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-border pt-4 text-[9px] text-muted-foreground"><span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-primary" /> Current confidence</span><span className="inline-flex items-center gap-1.5"><span className="h-3 w-px bg-foreground/50" /> Example target</span></div>
      </section>
      <section className="panel flex flex-col p-5 sm:p-6">
        <PanelTitle title="A clearer learning plan" note="Turn sample gaps into focused next steps" />
        <div className="flex-1 rounded-[14px] bg-brand-soft p-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-card text-primary"><Sparkles className="h-4 w-4" /></div>
          <p className="mt-3 text-[12px] font-semibold text-foreground">Start with the foundations</p>
          <p className="mt-1.5 text-[10px] leading-[1.65] text-muted-foreground">SQL and data visualization are the largest example gaps for this sample goal. A short sequence of query practice and chart critique can create a useful base.</p>
          <div className="mt-4 space-y-2"><div className="flex items-center gap-2 text-[10px] text-foreground"><CheckCircle2 className="h-3.5 w-3.5 text-success" /> Learn to filter and join data</div><div className="flex items-center gap-2 text-[10px] text-foreground"><CheckCircle2 className="h-3.5 w-3.5 text-success" /> Explain one chart in plain language</div></div>
        </div>
        <Button className="mt-4 h-10 rounded-xl text-[11px]" onClick={() => { setAnalyzed(true); toast.success("Sample analysis ready", { description: "This is an example view, not a live AI assessment." }); }}><ScanSearchIcon /> Analyze My Skill Gaps</Button>
        {analyzed && <p role="status" className="mt-2 text-center text-[9px] font-medium text-info">Example comparison refreshed using sample learner data. No AI service is connected.</p>}
      </section>
    </div>
    <section className="panel p-5 sm:p-6">
      <PanelTitle title="What the comparison means" note="A starting point, not a verdict on your potential." />
      <div className="grid gap-3 sm:grid-cols-3">{[{ title:"Already mastered", text:"Skills you can lean on now.", icon:CheckCircle2, tone:"green" as const },{title:"Worth strengthening",text:"Skills where a bit more practice could help.",icon:ArrowUpRight,tone:"blue" as const},{title:"New territory",text:"Areas to introduce gradually in your roadmap.",icon:Compass,tone:"amber" as const}].map((item)=><div key={item.title} className="rounded-xl border border-border p-4"><span className={`flex h-8 w-8 items-center justify-center rounded-lg ${item.tone === "green" ? "bg-success/10 text-success" : item.tone === "amber" ? "bg-warning/15 text-warning" : "bg-primary/10 text-primary"}`}><item.icon className="h-4 w-4" /></span><p className="mt-3 text-[11px] font-semibold text-foreground">{item.title}</p><p className="mt-1 text-[10px] leading-4 text-muted-foreground">{item.text}</p></div>)}</div>
    </section>
  </>;
}

function ScanSearchIcon() { return <Search className="h-4 w-4" />; }

const roadmapSeed = [
  { title: "Data foundations", description: "Get comfortable with data types, tables, and asking useful questions.", skill: "Data literacy", duration: "1 week", difficulty: "Beginner", status: "Complete" },
  { title: "SQL essentials", description: "Write queries that filter, join, and summarize real-world data.", skill: "SQL", duration: "2 weeks", difficulty: "Beginner", status: "In progress" },
  { title: "Make data understandable", description: "Choose visual forms that make a pattern easier to see.", skill: "Visualization", duration: "2 weeks", difficulty: "Intermediate", status: "Up next" },
  { title: "Statistics for decisions", description: "Use summary measures and simple comparisons with care.", skill: "Statistics", duration: "3 weeks", difficulty: "Intermediate", status: "Planned" },
  { title: "Tell the story", description: "Bring your analysis together in a concise case study.", skill: "Communication", duration: "2 weeks", difficulty: "Intermediate", status: "Planned" },
];

export function RoadmapPage() {
  const [complete, setComplete] = useState([true, false, false, false, false]);
  const [expanded, setExpanded] = useState<number | null>(1);
  const percent = completionPercent(complete.filter(Boolean).length, complete.length);
  return <>
    <PageHeader eyebrow="A path that adapts" title="Learning roadmap" description="A practical sequence of milestones for your sample data analyst goal." action={<DemoLabel />} />
    <section className="panel mb-5 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-4"><div><p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-primary">Current learning goal</p><h3 className="mt-1 text-[17px] font-bold tracking-[-0.035em] text-foreground">Become a data analyst</h3><p className="mt-1 text-[10px] text-muted-foreground">5 milestones · estimated 10 weeks at your selected pace</p></div><div className="w-full max-w-[220px]"><div className="mb-2 flex justify-between text-[10px]"><span className="font-semibold text-foreground">Your progress</span><span className="font-bold text-primary">{percent}%</span></div><ProgressBar value={percent} label="Roadmap completion" /></div></div>
    </section>
    <section className="panel p-5 sm:p-6">
      <PanelTitle title="Your learning sequence" note="Open a milestone for details, then mark it complete when you are ready." />
      <div className="relative space-y-3 before:absolute before:bottom-8 before:left-[15px] before:top-8 before:w-px before:bg-border">
        {roadmapSeed.map((item,index)=>{
          const isComplete=complete[index] ?? false;
          const isOpen=expanded===index;
          return <div key={item.title} className={`relative rounded-xl border ${isOpen ? "border-primary/20 bg-brand-soft/60" : "border-border bg-card"}`}>
            <div className="flex items-start gap-3 p-3.5 sm:p-4">
              <button className={`relative z-10 mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border ${isComplete ? "border-success bg-success text-primary-foreground" : isOpen ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground"}`} aria-label={`${isComplete ? "Mark incomplete" : "Mark complete"}: ${item.title}`} aria-pressed={isComplete} onClick={()=>setComplete((current)=>current.map((value,i)=>i===index?!value:value))}>{isComplete?<Check className="h-3.5 w-3.5"/>:<span className="text-[10px] font-bold">{index+1}</span>}</button>
              <button className="min-w-0 flex-1 text-left" onClick={()=>setExpanded(isOpen?null:index)} aria-expanded={isOpen}><span className="flex flex-wrap items-center gap-2"><span className={`text-[12px] font-semibold ${isComplete?"text-muted-foreground":"text-foreground"}`}>{item.title}</span><Pill tone={isComplete?"green":item.status==="In progress"?"blue":"neutral"}>{isComplete?"Complete":item.status}</Pill></span><span className="mt-1 block text-[10px] text-muted-foreground">{item.skill} · {item.duration} · {item.difficulty}</span>{isOpen&&<span className="mt-2 block max-w-3xl text-[10px] leading-5 text-muted-foreground">{item.description}</span>}</button>
              <ChevronRight className={`mt-1 h-4 w-4 shrink-0 text-muted-foreground transition ${isOpen?"rotate-90":""}`} />
            </div>
            {isOpen&&<div className="ml-10 flex flex-wrap items-center justify-between gap-2 border-t border-border/70 px-4 py-3"><span className="text-[9px] text-muted-foreground">Suggested next action: finish one focused lesson, then try a short practice activity.</span><button className="text-[10px] font-semibold text-primary" onClick={()=>setComplete((current)=>current.map((value,i)=>i===index?true:value))}>{isComplete?"Completed":"Mark milestone complete"}</button></div>}
          </div>;
        })}
      </div>
    </section>
  </>;
}

type LearningHubFilters = { query: string; category: string; level: string; onQueryChange: (value: string) => void; onCategoryChange: (value: string) => void; onLevelChange: (value: string) => void };
const resources = [
  { title:"A gentle introduction to SQL", provider:"Course suggestion", category:"Free courses", level:"Beginner", description:"A structured starting point for selecting, filtering, and combining data." },
  { title:"SQL query practice", provider:"Practice suggestion", category:"Coding practice", level:"Beginner", description:"Short exercises to build fluency with everyday query patterns." },
  { title:"Choosing an effective chart", provider:"Article suggestion", category:"Articles", level:"Intermediate", description:"A practical guide to matching a visual to the question you need to answer." },
  { title:"Data analysis documentation", provider:"Documentation suggestion", category:"Documentation", level:"Intermediate", description:"A reference-style resource for exploring common analysis concepts." },
  { title:"Data storytelling essentials", provider:"Video suggestion", category:"Video tutorials", level:"Beginner", description:"Learn to connect a finding with context and a clear takeaway." },
  { title:"Statistics for curious analysts", provider:"Reading suggestion", category:"Books & study", level:"Advanced", description:"A deeper reading path for probability, inference, and thoughtful interpretation." },
];
const resourceCategories = ["All", "Video tutorials", "Free courses", "Documentation", "Articles", "Coding practice", "Books & study"];

export function LearningHubPage({ query, category, level, onQueryChange, onCategoryChange, onLevelChange }: LearningHubFilters) {
  const [bookmarks, setBookmarks] = useState<string[]>(["Choosing an effective chart"]);
  const filtered = useMemo(() => resources.filter((resource) => (category === "All" || resource.category === category) && (level === "All" || resource.level === level) && `${resource.title} ${resource.description} ${resource.provider}`.toLowerCase().includes(query.toLowerCase())), [category, level, query]);
  return <>
    <PageHeader eyebrow="Keep exploring" title="Learning hub" description="Browse resource ideas across formats. Sample cards do not contain verified external destinations." action={<DemoLabel />} />
    <section className="panel mb-5 p-4 sm:p-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <label className="relative block w-full lg:max-w-[330px]"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"/><Input aria-label="Search learning resources" placeholder="Search topics or resources" value={query} onChange={(event)=>onQueryChange(event.target.value)} className="h-10 rounded-xl pl-9 text-[11px]" /></label>
        <div className="flex flex-wrap gap-1.5">{resourceCategories.map((item)=><button key={item} className={`rounded-full border px-3 py-1.5 text-[9px] font-semibold transition ${category===item?"border-primary bg-primary text-primary-foreground":"border-border bg-card text-muted-foreground hover:bg-muted"}`} onClick={()=>onCategoryChange(item)} aria-pressed={category===item}>{item}</button>)}</div>
      </div>
      <div className="mt-3 flex items-center gap-2"><span className="text-[9px] font-semibold text-muted-foreground">LEVEL</span>{["All","Beginner","Intermediate","Advanced"].map((item)=><button key={item} className={`rounded-lg px-2.5 py-1 text-[9px] font-medium ${level===item?"bg-brand-soft text-primary":"text-muted-foreground hover:bg-muted"}`} onClick={()=>onLevelChange(item)} aria-pressed={level===item}>{item}</button>)}</div>
    </section>
    {filtered.length>0?<div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{filtered.map((resource)=>{
      const bookmarked=bookmarks.includes(resource.title);
      return <article key={resource.title} className="panel flex min-h-[220px] flex-col p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-soft text-primary"><BookOpen className="h-4 w-4"/></span><button aria-label={`${bookmarked?"Remove bookmark from":"Bookmark"} ${resource.title}`} aria-pressed={bookmarked} onClick={()=>setBookmarks((current)=>bookmarked?current.filter((title)=>title!==resource.title):[...current,resource.title])} className={`rounded-lg p-2 ${bookmarked?"text-primary":"text-muted-foreground hover:bg-muted"}`}>{bookmarked?<BookmarkCheck className="h-4 w-4"/>:<Bookmark className="h-4 w-4"/>}</button></div>
        <div className="mt-4 flex flex-wrap gap-1.5"><Pill>{resource.category}</Pill><Pill tone="neutral">{resource.level}</Pill></div>
        <h3 className="mt-3 text-[13px] font-semibold text-foreground">{resource.title}</h3><p className="mt-1 text-[9px] font-medium text-muted-foreground">{resource.provider}</p><p className="mt-2 flex-1 text-[10px] leading-[1.6] text-muted-foreground">{resource.description}</p>
        <div className="mt-4 flex items-center justify-between border-t border-border pt-3"><span className="text-[9px] text-muted-foreground">External link not provided</span><button className="text-[9px] font-semibold text-primary" onClick={()=>toast("No external link is attached", {description:"This sample resource has not been verified or linked."})}>Link unavailable</button></div>
      </article>;
    })}</div>:<div className="panel p-10 text-center"><span className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-muted text-muted-foreground"><Search className="h-4 w-4"/></span><h3 className="mt-3 text-[12px] font-semibold text-foreground">No matching resources</h3><p className="mt-1 text-[10px] text-muted-foreground">Try another topic or reset a filter.</p><Button variant="outline" size="sm" className="mt-4" onClick={()=>{onQueryChange("");onCategoryChange("All");onLevelChange("All");}}>Clear filters</Button></div>}
    <p className="mt-5 text-[9px] leading-4 text-muted-foreground">Resource names are illustrative suggestions. EduPath has not checked providers, availability, or destinations in this preview.</p>
  </>;
}

type PracticeFilters = { skill: string; difficulty: string; activity: string; onSkillChange: (value: string) => void; onDifficultyChange: (value: string) => void; onActivityChange: (value: string) => void };
const practiceItems = [
  { title:"Write your first multi-table query", skill:"SQL", difficulty:"Beginner", activity:"Challenge", time:"20 min", description:"Use two small tables to answer a question with a clear, readable query." },
  { title:"Read a chart before you remake it", skill:"Visualization", difficulty:"Beginner", activity:"Concept quiz", time:"10 min", description:"Notice what the chart communicates well and what context is still missing." },
  { title:"Explain one finding in three sentences", skill:"Communication", difficulty:"Intermediate", activity:"Mini-project", time:"25 min", description:"Turn a result into a concise observation, implication, and next question." },
  { title:"Spot a misleading comparison", skill:"Statistics", difficulty:"Advanced", activity:"Interview practice", time:"15 min", description:"Walk through the assumptions you would check before comparing groups." },
  { title:"Sketch a small portfolio case study", skill:"Portfolio", difficulty:"Intermediate", activity:"Project idea", time:"30 min", description:"Outline a question, a useful dataset, a method, and an audience for your work." },
];
const practiceKinds=["All","Challenge","Concept quiz","Mini-project","Project idea","Interview practice"];

export function PracticeLabPage({ skill, difficulty, activity, onSkillChange, onDifficultyChange, onActivityChange }: PracticeFilters) {
  const [opened, setOpened] = useState<string | null>(null);
  const [completed, setCompleted] = useState<string[]>([]);
  const filtered=practiceItems.filter((item)=>(skill==="All"||item.skill===skill)&&(difficulty==="All"||item.difficulty===difficulty)&&(activity==="All"||item.activity===activity));
  const skills=["All",...Array.from(new Set(practiceItems.map((item)=>item.skill)))];
  return <>
    <PageHeader eyebrow="Learn by doing" title="Practice lab" description="Choose a small activity to apply a skill, test an idea, or make something you can reflect on." action={<DemoLabel />} />
    <section className="panel mb-5 space-y-3 p-4 sm:p-5">
      {[{label:"Skill",value:skill,options:skills,change:onSkillChange},{label:"Difficulty",value:difficulty,options:["All","Beginner","Intermediate","Advanced"],change:onDifficultyChange},{label:"Activity",value:activity,options:practiceKinds,change:onActivityChange}].map((group)=><div key={group.label} className="flex flex-wrap items-center gap-2"><span className="w-[56px] text-[9px] font-bold uppercase tracking-[0.1em] text-muted-foreground">{group.label}</span>{group.options.map((option)=><button key={option} onClick={()=>group.change(option)} aria-pressed={group.value===option} className={`rounded-full border px-3 py-1.5 text-[9px] font-semibold ${group.value===option?"border-primary bg-brand-soft text-primary":"border-border text-muted-foreground hover:bg-muted"}`}>{option}</button>)}</div>)}
    </section>
    <div className="grid gap-4 lg:grid-cols-2">{filtered.map((item)=>{const isOpen=opened===item.title;const isDone=completed.includes(item.title);return <article key={item.title} className="panel p-5"><div className="flex items-start justify-between gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-soft text-primary">{item.activity==="Interview practice"?<MessageCircle className="h-4 w-4"/>:item.activity==="Mini-project"||item.activity==="Project idea"?<Lightbulb className="h-4 w-4"/>:<DumbbellIcon/>}</span>{isDone?<Pill tone="green">Completed</Pill>:<Pill>{item.activity}</Pill>}</div><h3 className="mt-4 text-[13px] font-semibold text-foreground">{item.title}</h3><div className="mt-1 flex flex-wrap gap-2 text-[9px] text-muted-foreground"><span>{item.skill}</span><span>·</span><span>{item.difficulty}</span><span>·</span><span>{item.time}</span></div><p className="mt-3 text-[10px] leading-[1.6] text-muted-foreground">{item.description}</p>{isOpen&&<div className="mt-4 rounded-xl bg-muted/70 p-3"><p className="text-[10px] font-semibold text-foreground">Suggested first step</p><p className="mt-1 text-[10px] leading-5 text-muted-foreground">Write down what you already know, try a first attempt, and note one question to explore next. This sample activity does not include an external grader.</p></div>}<div className="mt-4 flex justify-between border-t border-border pt-3"><button className="text-[10px] font-semibold text-primary" onClick={()=>setOpened(isOpen?null:item.title)}>{isOpen?"Hide instructions":"View instructions"}</button><button className="inline-flex items-center gap-1 text-[10px] font-semibold text-foreground" onClick={()=>setCompleted((current)=>isDone?current.filter((title)=>title!==item.title):[...current,item.title])}>{isDone?"Mark not done":"Mark complete"}<Check className="h-3 w-3 text-success"/></button></div></article>})}</div>
    {filtered.length===0&&<div className="panel p-10 text-center"><CircleHelp className="mx-auto h-6 w-6 text-muted-foreground"/><p className="mt-3 text-[12px] font-semibold text-foreground">No activities match these filters.</p><button className="mt-2 text-[10px] font-semibold text-primary" onClick={()=>{onSkillChange("All");onDifficultyChange("All");onActivityChange("All");}}>Reset filters</button></div>}
  </>;
}
function DumbbellIcon(){return <Target className="h-4 w-4"/>;}

const careerChecks=[
  {title:"Resume tells a clear story",detail:"Highlight transferable skills and outcomes."},
  {title:"Portfolio shows one complete project",detail:"Include your question, approach, and reflection."},
  {title:"Project links are easy to explore",detail:"Add a short description and working context."},
  {title:"Interview examples are prepared",detail:"Practice explaining decisions and lessons learned."},
  {title:"Ready to explore opportunities",detail:"Identify roles and communities that fit your goals."},
];

export function CareerHubPage(){
  const [done,setDone]=useState([true,false,false,false,false]);
  const count=done.filter(Boolean).length;
  return <>
    <PageHeader eyebrow="Bring your skills forward" title="Career hub" description="Prepare thoughtfully for your next opportunity, whatever your field or career path." action={<DemoLabel />} />
    <div className="mb-5 grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
      <section className="panel p-5 sm:p-6"><PanelTitle title="Career goal" note="Sample learner direction"/><div className="rounded-[14px] bg-brand-soft p-4"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-card text-primary"><BriefcaseBusiness className="h-4 w-4"/></span><p className="mt-3 text-[9px] font-bold uppercase tracking-[0.1em] text-primary">Exploring</p><h3 className="mt-1 text-[16px] font-bold tracking-[-0.03em] text-foreground">Data analyst roles</h3><p className="mt-2 text-[10px] leading-[1.6] text-muted-foreground">A flexible goal can evolve as you learn more about the work you enjoy.</p><button className="mt-4 inline-flex items-center gap-1 text-[10px] font-semibold text-primary" onClick={()=>toast("Goal editing is available in your profile preview",{description:"Open My Profile to change your learning objective."})}>Update this goal <ArrowRight className="h-3 w-3"/></button></div><div className="mt-4 rounded-xl border border-warning/20 bg-warning/10 p-3"><p className="text-[9px] leading-4 text-foreground">EduPath can help you prepare, but it does not guarantee employment or internships.</p></div></section>
      <section className="panel p-5 sm:p-6"><PanelTitle title="Readiness checklist" note="Small career-prep steps you can take at your own pace" action={<Pill tone={count===careerChecks.length?"green":"blue"}>{count} / {careerChecks.length} ready</Pill>}/><ProgressBar value={completionPercent(count,careerChecks.length)} label="Career checklist progress"/><div className="mt-4 space-y-2">{careerChecks.map((item,index)=><button key={item.title} className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left ${done[index]?"border-success/15 bg-success/5":"border-border hover:bg-muted/50"}`} onClick={()=>setDone((current)=>current.map((value,i)=>i===index?!value:value))} aria-pressed={done[index]}><span className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${done[index]?"border-success bg-success text-primary-foreground":"border-border bg-card"}`}>{done[index]&&<Check className="h-2.5 w-2.5"/>}</span><span><span className="block text-[10px] font-semibold text-foreground">{item.title}</span><span className="mt-1 block text-[9px] text-muted-foreground">{item.detail}</span></span></button>)}</div></section>
    </div>
    <div className="grid gap-4 md:grid-cols-3">
      {[{title:"Show your work",text:"Choose a small project, explain your decisions, and make the result easy to understand.",icon:BookOpen},{title:"Practice conversations",text:"Prepare examples about collaboration, problem solving, and what you learned.",icon:MessageCircle},{title:"Find your community",text:"Look for meetups, student groups, hackathons, or professional spaces that welcome learners.",icon:Compass}].map((item)=><article key={item.title} className="panel p-5"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-soft text-primary"><item.icon className="h-4 w-4"/></span><h3 className="mt-4 text-[12px] font-semibold text-foreground">{item.title}</h3><p className="mt-2 text-[10px] leading-[1.65] text-muted-foreground">{item.text}</p></article>)}
    </div>
  </>;
}

export function ProgressReportsPage(){
  const [range,setRange]=useState("This week");
  return <>
    <PageHeader eyebrow="Notice your progress" title="Progress reports" description="A snapshot of learning activity and areas to focus on next." action={<DemoLabel />} />
    <section className="panel mb-5 p-5 sm:p-6"><div className="flex flex-wrap items-start justify-between gap-4"><div><PanelTitle title="Your learning snapshot" note="Illustrative learner data · not calculated from a real account"/><div className="flex flex-wrap gap-2"><Pill tone="green">6 skills acquired</Pill><Pill>4 in progress</Pill><Pill tone="amber">3 gaps to explore</Pill></div></div><div className="flex rounded-xl border border-border bg-muted/60 p-1">{["This week","This month"].map((item)=><button key={item} onClick={()=>setRange(item)} className={`rounded-lg px-3 py-1.5 text-[9px] font-semibold ${range===item?"bg-card text-foreground shadow-sm":"text-muted-foreground"}`}>{item}</button>)}</div></div></section>
    <div className="mb-5 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
      <section className="panel p-5 sm:p-6"><PanelTitle title="Learning activity" note={`${range} · sample activity`} action={<span className="inline-flex items-center gap-1 text-[10px] font-semibold text-success"><ArrowUpRight className="h-3 w-3"/> 18%</span>}/><WeeklyChart/><div className="mt-4 grid grid-cols-3 gap-3 border-t border-border pt-4"><div><p className="text-[9px] text-muted-foreground">Learning time</p><p className="mt-1 text-[15px] font-bold text-foreground">5h 35m</p></div><div><p className="text-[9px] text-muted-foreground">Activities</p><p className="mt-1 text-[15px] font-bold text-foreground">8</p></div><div><p className="text-[9px] text-muted-foreground">Milestones</p><p className="mt-1 text-[15px] font-bold text-foreground">2 / 5</p></div></div></section>
      <section className="panel p-5 sm:p-6"><PanelTitle title="Skill movement" note="Example confidence levels"/><div className="space-y-4">{[{name:"SQL",v:35,change:"+8%"},{name:"Data visualization",v:42,change:"+6%"},{name:"Communication",v:72,change:"+3%"},{name:"Research",v:84,change:"steady"}].map((item)=><div key={item.name}><div className="mb-1.5 flex justify-between"><span className="text-[10px] font-semibold text-foreground">{item.name}</span><span className="text-[9px] font-semibold text-success">{item.change}</span></div><ProgressBar value={item.v} label={`${item.name} sample confidence`}/></div>)}</div><div className="mt-4 rounded-xl bg-brand-soft p-3"><p className="text-[10px] font-semibold text-foreground">Keep your practice varied</p><p className="mt-1 text-[9px] leading-4 text-muted-foreground">A mix of short exercises and one portfolio project can help you connect concepts.</p></div></section>
    </div>
    <div className="grid gap-5 lg:grid-cols-2"><section className="panel p-5 sm:p-6"><PanelTitle title="Where you may need more support" note="Patterns suggested by the sample activity"/><div className="space-y-3">{[{title:"SQL joins feel new",text:"Try a small example with two tables before adding more complexity."},{title:"Finding the right chart",text:"Compare two chart types and explain what each makes easy to notice."}].map((item)=><div key={item.title} className="flex gap-3 rounded-xl border border-border p-3"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-warning/15 text-warning"><Lightbulb className="h-3.5 w-3.5"/></span><div><p className="text-[10px] font-semibold text-foreground">{item.title}</p><p className="mt-1 text-[9px] leading-4 text-muted-foreground">{item.text}</p></div></div>)}</div></section><section className="panel p-5 sm:p-6"><PanelTitle title="Suggested next steps" note="Based on the example learning journey"/><div className="space-y-2">{["Finish the SQL fundamentals milestone","Complete one chart critique activity","Write a short reflection for your portfolio"].map((item,index)=><div key={item} className="flex items-center gap-3 rounded-xl bg-muted/60 p-3"><span className="flex h-6 w-6 items-center justify-center rounded-full bg-card text-[9px] font-bold text-primary">0{index+1}</span><p className="flex-1 text-[10px] font-medium text-foreground">{item}</p><ArrowRight className="h-3 w-3 text-muted-foreground"/></div>)}</div></section></div>
  </>;
}

type ChatMessage={role:"assistant"|"user";text:string};
const assistantStarters=["What should I learn next?","Explain my skill gaps","Recommend a project based on my skills","Help me update my weekly plan"];
export function AssistantPage(){
  const [messages,setMessages]=useState<ChatMessage[]>([{role:"assistant",text:"Hi Jordan! I can help you think through your learning journey. This preview uses sample learner information, and replies are placeholders because no AI service is connected yet."}]);
  const [input,setInput]=useState("");
  const send=(text:string)=>{const trimmed=text.trim();if(!trimmed)return;setMessages((current)=>[...current,{role:"user",text:trimmed},{role:"assistant",text:"Thanks for sharing that. In a connected EduPath experience, I would use your profile and learning activity to tailor this answer. For now, this is a demo placeholder—not AI-generated guidance."}]);setInput("");};
  const submit=(event:FormEvent<HTMLFormElement>)=>{event.preventDefault();send(input);};
  return <>
    <PageHeader eyebrow="A place to think out loud" title="EduPath assistant" description="Ask about your next learning step, unpack a concept, or brainstorm a project." action={<Pill tone="amber">AI not connected</Pill>} />
    <section className="panel mx-auto flex min-h-[610px] max-w-[920px] flex-col overflow-hidden">
      <div className="flex items-center justify-between border-b border-border px-4 py-3 sm:px-5"><div className="flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-soft text-primary"><Sparkles className="h-4 w-4"/></span><div><p className="text-[11px] font-semibold text-foreground">Learning companion</p><p className="mt-0.5 text-[9px] text-muted-foreground">Sample conversation · not connected to AI</p></div></div><span className="rounded-full bg-warning/15 px-2.5 py-1 text-[9px] font-semibold text-warning">Preview mode</span></div>
      <div className="flex-1 space-y-4 overflow-y-auto bg-muted/30 p-4 sm:p-6" aria-live="polite">{messages.map((message,index)=><div key={`${message.role}-${index}`} className={`flex ${message.role==="user"?"justify-end":"justify-start"}`}><div className={`max-w-[84%] rounded-2xl px-4 py-3 text-[10px] leading-[1.7] ${message.role==="user"?"rounded-br-md bg-primary text-primary-foreground":"rounded-bl-md border border-border bg-card text-foreground"}`}>{message.text}</div></div>)}
        {messages.length===1&&<div className="pt-4"><p className="mb-2 text-[9px] font-bold uppercase tracking-[0.12em] text-muted-foreground">Try asking</p><div className="flex flex-wrap gap-2">{assistantStarters.map((starter)=><button key={starter} className="rounded-full border border-border bg-card px-3 py-2 text-[9px] font-medium text-foreground transition hover:border-primary/30 hover:bg-brand-soft" onClick={()=>send(starter)}>{starter}</button>)}</div></div>}
      </div>
      <form onSubmit={submit} className="border-t border-border bg-card p-3 sm:p-4"><div className="flex items-end gap-2 rounded-[14px] border border-border bg-background p-1.5 pl-3 focus-within:ring-1 focus-within:ring-ring"><Textarea aria-label="Message the EduPath assistant" placeholder="Ask a learning question…" value={input} onChange={(event)=>setInput(event.target.value)} className="min-h-[38px] max-h-28 resize-y border-0 bg-transparent px-0 py-2 text-[11px] shadow-none focus-visible:ring-0" rows={1}/><Button aria-label="Send message" type="submit" size="icon" disabled={!input.trim()} className="mb-0.5 h-8 w-8 shrink-0 rounded-xl"><Send className="h-3.5 w-3.5"/></Button></div><p className="mt-2 text-center text-[9px] text-muted-foreground">Demo messages stay in this page and reset when you refresh.</p></form>
    </section>
  </>;
}

export function SettingsPage(){
  const [weekly,setWeekly]=useState(true);const [milestones,setMilestones]=useState(true);const [tips,setTips]=useState(false);const [publicProfile,setPublicProfile]=useState(false);
  const toggle=(label:string,value:boolean)=>toast.success(`${label} ${value?"enabled":"disabled"}`,{description:"This preference is preview-only and is not saved to an account."});
  return <>
    <PageHeader eyebrow="Make it yours" title="Settings" description="Tune your learning preferences and choose which reminders would be useful." action={<DemoLabel />} />
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
      <div className="space-y-5">
        <section className="panel p-5 sm:p-6"><PanelTitle title="Learning preferences" note="A few details that can make a plan easier to follow."/><div className="divide-y divide-border">{[{label:"Weekly learning reminder",description:"A gentle nudge to make space for your learning plan.",checked:weekly,set:setWeekly},{label:"Milestone celebrations",description:"Let me know when I finish a roadmap milestone.",checked:milestones,set:setMilestones},{label:"Learning tips",description:"Occasional suggestions for building a steady routine.",checked:tips,set:setTips}].map((item)=><div key={item.label} className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0"><div><p className="text-[11px] font-semibold text-foreground">{item.label}</p><p className="mt-1 text-[9px] text-muted-foreground">{item.description}</p></div><Switch aria-label={item.label} checked={item.checked} onCheckedChange={(checked)=>{item.set(checked);toggle(item.label,checked);}} /></div>)}</div></section>
        <section className="panel p-5 sm:p-6"><PanelTitle title="Account & privacy" note="Preview account settings"/><div className="flex items-center justify-between gap-4 rounded-xl border border-border p-3.5"><div><p className="text-[11px] font-semibold text-foreground">Profile visibility</p><p className="mt-1 text-[9px] text-muted-foreground">Keep your sample learner profile private.</p></div><Switch aria-label="Make profile visible" checked={publicProfile} onCheckedChange={(checked)=>{setPublicProfile(checked);toggle("Profile visibility",checked);}} /></div><div className="mt-3 flex items-start gap-2 rounded-xl bg-muted/70 p-3"><span className="mt-0.5 text-muted-foreground"><CircleHelp className="h-3.5 w-3.5"/></span><p className="text-[9px] leading-4 text-muted-foreground">There is no sign-in or account storage in this preview. Your settings are held only while this page is open.</p></div></section>
      </div>
      <aside className="panel h-fit p-5"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-soft text-primary"><Target className="h-4 w-4"/></span><h3 className="mt-4 text-[12px] font-semibold text-foreground">Your learning journey</h3><p className="mt-2 text-[10px] leading-[1.65] text-muted-foreground">EduPath is designed to help you keep a useful record of your goals and progress. This preview does not save account data or personal settings.</p><div className="mt-4 rounded-xl bg-muted/70 p-3"><p className="text-[9px] font-semibold text-foreground">Privacy-first by design</p><p className="mt-1 text-[9px] leading-4 text-muted-foreground">Resume files are not uploaded or parsed in this demo.</p></div></aside>
    </div>
  </>;
}