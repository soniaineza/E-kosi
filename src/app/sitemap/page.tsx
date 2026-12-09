import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Logo } from "@/components/brand";

type Page = { name: string; about: string; href?: string };
type Group = { title: string; who: string; bar: string; pages: Page[] };

// From the Figma "Site map" frame: every page the first launch needs, grouped by who uses it.
const GROUPS: Group[] = [
  {
    title: "Public",
    who: "Anyone, before signing in",
    bar: "#13233A",
    pages: [
      { name: "Landing page", about: "Explains e-kosi and gets people to sign up", href: "/" },
      { name: "Explore", about: "Browse and search courses and goal paths", href: "/explore" },
      { name: "Course detail", about: "What a course covers, teacher, lessons, start button" },
      { name: "Sign up and log in", about: "Phone or email, password reset", href: "/signup" },
      { name: "Pricing and checkout", about: "Monthly plan and payment" },
      { name: "Public profile", about: "A learner's portfolio as visitors see it", href: "/profile" },
      { name: "Project page", about: "One published project in a single scroll", href: "/projects/kigali-cafe-intro" },
    ],
  },
  {
    title: "Learner",
    who: "Signed-in, subscribed users",
    bar: "#1E7A4C",
    pages: [
      { name: "My courses", about: "Dashboard: resume, paths, tasks, downloads", href: "/my-courses" },
      { name: "Lesson", about: "Video player, files, task, course outline", href: "/learn/edit-your-first-video" },
      { name: "Surprise quiz", about: "Pop-up questions during a course", href: "/learn/edit-your-first-video" },
      { name: "Project feedback", about: "Frame-accurate comments and versions", href: "/feedback" },
      { name: "My Projects", about: "All projects, with an Add project button", href: "/projects" },
      { name: "Create project", about: "Upload MP4, MOV, PDF, PNG, JPEG into one scroll", href: "/projects/new" },
      { name: "Edit profile", about: "Photo, bio, skills, contact links, privacy" },
      { name: "Account and settings", about: "Plan, language, download quality, notifications" },
      { name: "Notifications", about: "New feedback, replies, quiz reminders" },
    ],
  },
  {
    title: "Teacher",
    who: "Approved teachers",
    bar: "#C9901A",
    pages: [
      { name: "Apply to teach", about: "Profile, sample lesson, ID check", href: "/teach" },
      { name: "Teacher studio", about: "Upload lessons, set tasks and quizzes", href: "/teach/studio" },
      { name: "Review queue", about: "Student work waiting for feedback", href: "/teach/studio#review" },
      { name: "Earnings", about: "Watch time, monthly payouts" },
    ],
  },
  {
    title: "Admin",
    who: "Beta and the 10 Bitz team",
    bar: "#B0003A",
    pages: [
      { name: "Teacher approvals", about: "Review applications and sample lessons" },
      { name: "Course manager", about: "Add and edit paths, courses, lessons" },
      { name: "Payouts", about: "Monthly teacher payments" },
      { name: "Reports and moderation", about: "Flagged comments, projects and uploads" },
    ],
  },
  {
    title: "System",
    who: "Shown across the site",
    bar: "#5B6B62",
    pages: [
      { name: "Loading screen", about: "The hopping cat while content loads", href: "/loading-demo" },
      { name: "Empty states", about: "No projects, no courses yet", href: "/projects?empty=1" },
      { name: "Error and 404", about: "Something went wrong, page not found" },
    ],
  },
];

const designed = GROUPS.flatMap((g) => g.pages).filter((p) => p.href).length;
const total = GROUPS.flatMap((g) => g.pages).length;

function Card({ p }: { p: Page }) {
  const body = (
    <>
      <div className="flex items-start justify-between gap-2">
        <span className="text-[14px] font-semibold text-navy">{p.name}</span>
        {p.href ? (
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-green-tint px-2 py-0.5 text-[10px] font-semibold text-green-dark">
            Designed <ArrowRight size={10} />
          </span>
        ) : (
          <span className="shrink-0 rounded-full bg-yellow-soft px-2 py-0.5 text-[10px] font-semibold text-yellow-ink">To design</span>
        )}
      </div>
      <p className="pt-1 text-[12px] leading-[1.5] text-ink-muted">{p.about}</p>
    </>
  );
  return p.href ? (
    <Link href={p.href} className="block rounded-xl border border-line-strong bg-white px-3.5 py-3 transition-colors hover:border-green">
      {body}
    </Link>
  ) : (
    <div className="rounded-xl border border-dashed border-line-strong bg-white/50 px-3.5 py-3">{body}</div>
  );
}

export default function SiteMap() {
  return (
    <div className="min-h-screen bg-[#eef2ea]">
      <main className="mx-auto max-w-[1600px] px-5 py-12 md:px-12">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
          <div>
            <Logo />
            <div className="pt-6 text-[12px] font-semibold text-green">e-kosi, first version</div>
            <h1 className="pt-1 font-display text-[30px] leading-[1.1] text-navy md:text-[36px]">
              Must-have pages
            </h1>
            <p className="max-w-[640px] pt-2 text-[14px] text-navy-soft">Every page the first launch needs, grouped by who uses it. Designed pages open when you click them.</p>
          </div>
          <div className="w-full rounded-2xl bg-white p-[18px] md:w-[316px]">
            <div className="text-[12px] text-ink-muted">Progress</div>
            <div className="pt-1 text-[20px] font-semibold text-navy">
              {designed} of {total} pages designed
            </div>
            <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-sage">
              <div className="h-full rounded-full bg-green" style={{ width: `${(designed / total) * 100}%` }} />
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {GROUPS.map((g) => {
            const done = g.pages.filter((p) => p.href).length;
            return (
              <section key={g.title}>
                <div className="h-1 rounded-full" style={{ background: g.bar }} />
                <h2 className="pt-3 font-display text-[22px] text-navy">
                  {g.title}
                </h2>
                <p className="text-[12px] text-ink-muted">
                  {g.who}. {done} of {g.pages.length} designed
                </p>
                <div className="mt-3 flex flex-col gap-2">
                  {g.pages.map((p) => (
                    <Card key={p.name} p={p} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </main>
    </div>
  );
}
