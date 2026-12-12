import { useEffect, useMemo, useState, useRef } from "react";
import { useTheme } from "next-themes";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useTiltCard } from "@/hooks/useTiltCard";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Sector,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import { Github, Code2, Calendar, Award, Star, TrendingUp, Target } from "lucide-react";

type ContributionDay = { date: string; count: number };

const LEETCODE_URL = "https://leetcode.com/u/BhavyaKansal20/";
const GFG_URL = "https://www.geeksforgeeks.org/profile/kansalbhavya20";
const GITHUB_URL = "https://github.com/BhavyaKansal20";
const GOOGLE_DEV_URL = "https://g.dev/kansalbhavya20";

const COLORS = {
  Easy: "#16a34a",
  Medium: "#f59e0b",
  Hard: "#ef4444",
};

const LeetCodeIcon = () => (
  <svg viewBox="0 0 24 24" fill="#ffa116" className="w-5 h-5">
    <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.939 5.939 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114l5.313-5.694a.458.458 0 0 1 .32-.146.458.458 0 0 1 .32.146l2.127 2.279c.54.58 1.455.61 2.035.069.58-.54.61-1.455.069-2.035l-2.127-2.28A1.374 1.374 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382H10.617z" />
  </svg>
);

const GfgIcon = () => (
  <svg role="img" viewBox="0 0 24 24" fill="#2f8d46" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
    <path d="M21.45 14.315c-.143.28-.334.532-.565.745a3.691 3.691 0 0 1-1.104.695 4.51 4.51 0 0 1-3.116-.016 3.79 3.79 0 0 1-2.135-2.078 3.571 3.571 0 0 1-.13-.353h7.418a4.26 4.26 0 0 1-.368 1.008zm-11.99-.654a3.793 3.793 0 0 1-2.134 2.078 4.51 4.51 0 0 1-3.117.016 3.7 3.7 0 0 1-1.104-.695 2.652 2.652 0 0 1-.564-.745 4.221 4.221 0 0 1-.368-1.006H9.59c-.038.12-.08.238-.13.352zm14.501-1.758a3.849 3.849 0 0 0-.082-.475l-9.634-.008a3.932 3.932 0 0 1 1.143-2.348c.363-.35.79-.625 1.26-.809a3.97 3.97 0 0 1 4.484.957l1.521-1.49a5.7 5.7 0 0 0-1.922-1.357 6.283 6.283 0 0 0-2.544-.49 6.35 6.35 0 0 0-2.405.457 6.007 6.007 0 0 0-1.963 1.276 6.142 6.142 0 0 0-1.325 1.94 5.862 5.862 0 0 0-.466 1.864h-.063a5.857 5.857 0 0 0-.467-1.865 6.13 6.13 0 0 0-1.325-1.939A6 6 0 0 0 8.21 6.34a6.698 6.698 0 0 0-4.949.031A5.708 5.708 0 0 0 1.34 7.73l1.52 1.49a4.166 4.166 0 0 1 4.484-.958c.47.184.898.46 1.26.81.368.36.66.792.859 1.268.146.344.242.708.285 1.08l-9.635.008A4.714 4.714 0 0 0 0 12.457a6.493 6.493 0 0 0 .345 2.127 4.927 4.927 0 0 0 1.08 1.783c.528.56 1.17 1 1.88 1.293a6.454 6.454 0 0 0 2.504.457c.824.005 1.64-.15 2.404-.457a5.986 5.986 0 0 0 1.964-1.277 6.116 6.116 0 0 0 1.686-3.076h.273a6.13 6.13 0 0 0 1.686 3.077 5.99 5.99 0 0 0 1.964 1.276 6.345 6.345 0 0 0 2.405.457 6.45 6.45 0 0 0 2.502-.457 5.42 5.42 0 0 0 1.882-1.293 4.928 4.928 0 0 0 1.08-1.783A6.52 6.52 0 0 0 24 12.457a4.757 4.757 0 0 0-.039-.554z" />
  </svg>
);

const GoogleIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.16v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.16C1.43 8.55 1 10.22 1 12s.43 3.45 1.16 4.93l3.68-2.84z" fill="#FBBC05" />
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.16 7.07l3.68 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
  </svg>
);

const PlatformLink = ({ name, url, user, icon }: { name: string; url: string; user: string; icon: React.ReactNode }) => (
  <a
    href={url}
    target="_blank"
    rel="noopener noreferrer"
    className="group glass-card inline-flex items-center gap-3 hover:-translate-y-1 transition-all px-4 py-2.5 rounded-xl"
  >
    <div className="clay-well flex items-center justify-center w-9 h-9 rounded-lg border border-border/70">
      {icon}
    </div>
    <div className="flex flex-col leading-tight text-left">
      <span className="text-sm font-semibold text-foreground">{name}</span>
      <span className="text-xs text-muted-foreground">{user}</span>
    </div>
  </a>
);

 
const renderActiveShape = (props: any) => {
  const { cx, cy, innerRadius, outerRadius, startAngle, endAngle, fill } = props;
  return (
    <g>
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={Math.max(8, innerRadius - 4)}
        outerRadius={outerRadius + 7}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
        stroke="rgba(128,128,128,0.25)"
      />
    </g>
  );
};

 
const CustomPieTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const p = payload[0];
    return (
      <div className="bg-popover border border-border text-sm rounded-xl px-3 py-2 shadow-xl text-popover-foreground">
        <div className="font-bold text-base">{p.name}</div>
        <div className="text-muted-foreground">{p.value} questions</div>
      </div>
    );
  }
  return null;
};

const AnimatedCount = ({ target, isVisible }: { target: number; isVisible: boolean }) => {
  const [val, setVal] = useState(target);
  const raf = useRef<number>();
  const currentRef = useRef(target);

  useEffect(() => {
    if (!isVisible) return;
    if (target === currentRef.current) {
      setVal(target);
      return;
    }
    const from = currentRef.current;
    const start = performance.now();
    const duration = 420;
    const step = (ts: number) => {
      const p = Math.min((ts - start) / duration, 1);
      const nextVal = Math.round(from + p * (target - from));
      currentRef.current = nextVal;
      setVal(nextVal);
      if (p < 1) {
        raf.current = requestAnimationFrame(step);
      } else {
        currentRef.current = target;
        setVal(target);
      }
    };
    raf.current = requestAnimationFrame(step);
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [isVisible, target]);

  return <>{val}</>;
};

 
const RatingTooltip = ({ active, payload }: any) => {
  if (active && payload?.length) {
    return (
      <div className="bg-popover border border-border rounded-xl px-3 py-2 text-xs text-popover-foreground shadow-xl">
        <p className="font-bold text-base">{payload[0].value}</p>
        <p className="text-muted-foreground">{payload[0].payload.label}</p>
      </div>
    );
  }
  return null;
};

const StatCard = ({
  label,
  value,
  text,
  sub,
  icon,
  isVisible,
  revealStage,
  delayIdx,
}: {
  label: string;
  value: number | null;
  text?: string;
  sub: string;
  icon: React.ReactNode;
  isVisible: boolean;
  revealStage: number;
  delayIdx: number;
}) => {
  const tilt = useTiltCard(7);
  return (
    <div
      ref={tilt.cardRef}
      onMouseMove={tilt.onMouseMove}
      onMouseLeave={tilt.onMouseLeave}
      className={`glass-card rounded-2xl p-5 flex flex-col justify-between transition-colors relative overflow-hidden ${
        revealStage >= 2 ? "scroll-animate" : "opacity-0"
      }`}
      style={revealStage >= 2 ? { animationDelay: `${delayIdx * 65}ms` } : undefined}
    >
      <div className="card-spotlight" ref={tilt.spotRef} />
      <div className="flex items-center justify-between mb-2 relative z-10">
        <p className="text-xs text-muted-foreground font-semibold">{label}</p>
        {icon}
      </div>
      {text ? (
        <p className="text-base sm:text-lg font-bold text-foreground leading-snug break-words relative z-10">{text}</p>
      ) : (
        <p className="text-3xl font-bold text-foreground relative z-10 tabular-nums">
          <AnimatedCount target={value ?? 0} isVisible={isVisible} />
        </p>
      )}
      <p className="text-xs text-muted-foreground mt-1 relative z-10">{sub}</p>
    </div>
  );
};

const CodingDashboard = () => {
  const { resolvedTheme } = useTheme();
  const isDarkTheme = resolvedTheme !== "light";
  const { ref, isVisible } = useScrollAnimation();
  const [contributions, setContributions] = useState<ContributionDay[]>([]);
  const [githubLoading, setGithubLoading] = useState(true);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [revealStage, setRevealStage] = useState(0);
   
  const [leetcodeData, setLeetcodeData] = useState<any>(null);
   
  const [gfgData, setGfgData] = useState<any>(null);
   
  const [googleData, setGoogleData] = useState<any>(null);

  useEffect(() => {
    const fetchGithub = async () => {
      setGithubLoading(true);
      try {
        const res = await fetch(`/github-contributions.json?ts=${Date.now()}`);
        if (res.ok) {
          const data = await res.json();
          if (data?.contributions) setContributions(data.contributions);
        }
      } catch {
        // Fallback silently if offline
      } finally {
        setGithubLoading(false);
      }

      try {
        const live = await fetch(
          `https://github-contributions-api.jogruber.de/v4/BhavyaKansal20?y=last`,
          { cache: "no-store" }
        );
        if (live.ok) {
          const json = await live.json();
          const days = (json?.contributions || []).map((d: any) => ({ date: d.date, count: d.count }));
          if (days.length) {
            setContributions(days);
          }
        }
      } catch {
        // Live GitHub calendar blocked/offline; local build-synced JSON already displayed
      }
    };

    const fetchLeetCode = async () => {
      let base: any = null;
      try {
        const res = await fetch(`/leetcode-profile.json?ts=${Date.now()}`);
        if (res.ok) {
          base = await res.json();
          if (base) setLeetcodeData(base);
        }
      } catch {
        // Local JSON missing/unavailable
      }

      try {
        const live = await fetch(`https://leetcode-api-faisalshohag.vercel.app/BhavyaKansal20`, {
          cache: "no-store",
        });
        if (live.ok) {
          const l = await live.json();
          if (typeof l?.totalSolved === "number") {
            base = {
              ...(base || {}),
              matchedUser: {
                ...(base?.matchedUser || {}),
                submitStats: {
                  ...(base?.matchedUser?.submitStats || {}),
                  acSubmissionNum: [
                    { difficulty: "All", count: l.totalSolved },
                    { difficulty: "Easy", count: l.easySolved ?? 0 },
                    { difficulty: "Medium", count: l.mediumSolved ?? 0 },
                    { difficulty: "Hard", count: l.hardSolved ?? 0 },
                  ],
                },
              },
            };
            setLeetcodeData(base);
          }
        }
      } catch {
        // Live LeetCode API blocked/offline; local JSON already displayed
      }
    };

    const fetchGFG = async () => {
      try {
        const res = await fetch(`/gfg-profile.json?ts=${Date.now()}`);
        if (res.ok) setGfgData(await res.json());
      } catch (err) {
        console.error("GFG fetch error:", err);
      }
    };

    const fetchGoogle = async () => {
      try {
        const res = await fetch(`/google-profile.json?ts=${Date.now()}`);
        if (res.ok) setGoogleData(await res.json());
      } catch (err) {
        console.error("Google fetch error:", err);
      }
    };

    fetchGithub();
    fetchLeetCode();
    fetchGFG();
    fetchGoogle();
  }, []);

  useEffect(() => {
    if (!isVisible) {
      setRevealStage(0);
      return;
    }

    const timers = [
      window.setTimeout(() => setRevealStage(1), 40),
      window.setTimeout(() => setRevealStage(2), 110),
      window.setTimeout(() => setRevealStage(3), 180),
      window.setTimeout(() => setRevealStage(4), 250),
      window.setTimeout(() => setRevealStage(5), 320),
      window.setTimeout(() => setRevealStage(6), 380),
    ];

    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [isVisible]);

  const stats = useMemo(() => {
    const activeDays = contributions.filter((d) => d.count > 0).length;

    let lcSolved = 0,
      lcEasy = 0,
      lcMedium = 0,
      lcHard = 0;
    let ratingHistory: { label: string; rating: number }[] = [];

    if (leetcodeData?.matchedUser?.submitStats?.acSubmissionNum) {
      const s = leetcodeData.matchedUser.submitStats.acSubmissionNum;
       
      lcSolved = s.find((x: any) => x.difficulty === "All")?.count || 0;
       
      lcEasy = s.find((x: any) => x.difficulty === "Easy")?.count || 0;
       
      lcMedium = s.find((x: any) => x.difficulty === "Medium")?.count || 0;
       
      lcHard = s.find((x: any) => x.difficulty === "Hard")?.count || 0;
    }

    if (leetcodeData?.userContestRankingHistory?.length) {
      const hist = leetcodeData.userContestRankingHistory
         
        .filter((c: any) => c.attended && c.rating > 0)
        .slice(-12);
       
      ratingHistory = hist.map((c: any) => {
        const d = new Date(c.contest.startTime * 1000);
        const label = d.toLocaleDateString("en-US", { month: "short", year: "2-digit" });
        return { label, rating: Math.round(c.rating) };
      });
    }

    const gfgSolved = gfgData?.total_problems_solved || 0;
    const totalQuestions = lcSolved + gfgSolved;
    const googleBadges = googleData?.totalBadges || 0;
    const googleExp = googleData?.experience || "Developer";

    return {
      activeDays,
      totalQuestions,
      googleBadges,
      googleExp,
      lcEasy,
      lcMedium,
      lcHard,
      lcSolved,
      gfgSolved,
      ratingHistory,
    };
  }, [contributions, leetcodeData, gfgData, googleData]);

  const contributionValues = useMemo(
    () => contributions.map((e) => ({ date: e.date, count: e.count })),
    [contributions]
  );

  const statCards = [
    {
      label: "Total Questions",
      value: stats.totalQuestions,
      icon: <Code2 className="w-5 h-5 text-blue-500" />,
      sub: `LC: ${stats.lcSolved} + GFG: ${stats.gfgSolved}`,
    },
    {
      label: "Active Days",
      value: stats.activeDays,
      icon: <Calendar className="w-5 h-5 text-amber-500" />,
      sub: "GitHub contributions",
    },
    {
      label: "Developer Level",
      value: null,
      icon: <Star className="w-5 h-5 text-emerald-500" />,
      text: stats.googleExp,
      sub: "Google Dev Program",
    },
    {
      label: "Google Badges",
      value: stats.googleBadges,
      icon: <Award className="w-5 h-5 text-indigo-500" />,
      sub: "Verified Google credentials",
    },
  ];

  return (
    <section id="coding" ref={ref} className="py-20 sm:py-24 bg-transparent relative overflow-hidden">
      <div className="aurora-bg" aria-hidden />
      <div className="max-w-6xl mx-auto px-5 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-10 sm:mb-12 ${isVisible ? "scroll-animate" : "opacity-0"}`}>
          <span className="eyebrow justify-center">Live Developer Telemetry</span>
          <h2 className="display-heading text-4xl sm:text-5xl md:text-6xl font-bold mt-4 mb-3">
            Coding Journey
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg">
            Daily engineering consistency, algorithmic depth, and Google Developer credentials
          </p>
        </div>

        {/* Profile Links including Google Developer integration */}
        <div
          className={`flex flex-wrap justify-center gap-3 sm:gap-4 mb-10 ${
            revealStage >= 1 ? "scroll-animate" : "opacity-0"
          }`}
        >
          <PlatformLink name="LeetCode" url={LEETCODE_URL} user="BhavyaKansal20" icon={<LeetCodeIcon />} />
          <PlatformLink name="GeeksforGeeks" url={GFG_URL} user="kansalbhavya20" icon={<GfgIcon />} />
          <PlatformLink name="GitHub" url={GITHUB_URL} user="BhavyaKansal20" icon={<Github className="w-5 h-5 text-foreground" />} />
          <PlatformLink name="Google Dev" url={GOOGLE_DEV_URL} user="kansalbhavya20" icon={<GoogleIcon />} />
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {statCards.map((s, idx) => (
            <StatCard
              key={s.label}
              label={s.label}
              value={s.value}
              text={s.text}
              sub={s.sub}
              icon={s.icon}
              isVisible={isVisible}
              revealStage={revealStage}
              delayIdx={idx}
            />
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Problem Breakdown */}
          <div
            className={`glass-card rounded-3xl p-6 ${revealStage >= 4 ? "scroll-animate" : "opacity-0"}`}
            style={revealStage >= 4 ? { animationDelay: "50ms" } : undefined}
          >
            <h3 className="text-lg font-bold flex items-center gap-2 mb-6 text-foreground">
              <Target className="w-5 h-5 text-accent" /> Problem Breakdown
            </h3>
            <div className="flex flex-col items-center justify-between gap-4 h-[220px]">
              <div className="w-full flex-1 flex justify-center items-center">
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={[
                        { name: "Easy", value: stats.lcEasy, color: COLORS.Easy },
                        { name: "Medium", value: stats.lcMedium, color: COLORS.Medium },
                        { name: "Hard", value: stats.lcHard, color: COLORS.Hard },
                      ]}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={6}
                      cornerRadius={6}
                      startAngle={-45}
                      endAngle={225}
                      activeIndex={activeIndex ?? undefined}
                      activeShape={renderActiveShape}
                      onMouseEnter={(_, index) => setActiveIndex(index)}
                      onMouseLeave={() => setActiveIndex(null)}
                    >
                      {[
                        { name: "Easy", value: stats.lcEasy, color: COLORS.Easy },
                        { name: "Medium", value: stats.lcMedium, color: COLORS.Medium },
                        { name: "Hard", value: stats.lcHard, color: COLORS.Hard },
                      ].map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={entry.color}
                          stroke="rgba(128,128,128,0.15)"
                          strokeWidth={activeIndex === index ? 4 : 1}
                        />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomPieTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="w-full flex justify-center gap-4 flex-shrink-0">
                {[
                  { label: "Easy", val: stats.lcEasy, color: COLORS.Easy },
                  { label: "Medium", val: stats.lcMedium, color: COLORS.Medium },
                  { label: "Hard", val: stats.lcHard, color: COLORS.Hard },
                ].map((d, index) => (
                  <div
                    key={d.label}
                    className="flex items-center gap-2"
                    style={{
                      opacity: revealStage >= 4 ? 1 : 0,
                      transition: "opacity 300ms ease",
                      transitionDelay: `${index * 80}ms`,
                    }}
                  >
                    <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: d.color }} />
                    <span className="text-sm font-medium text-muted-foreground">
                      {d.label}: <strong className="text-foreground font-bold">{d.val}</strong>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Rating Progress */}
          <div
            className={`glass-card rounded-3xl p-6 ${revealStage >= 3 ? "scroll-animate" : "opacity-0"}`}
            style={revealStage >= 3 ? { animationDelay: "60ms" } : undefined}
          >
            <h3 className="text-lg font-bold flex items-center gap-2 mb-6 text-foreground">
              <TrendingUp className="w-5 h-5 text-accent" /> Rating Progress
            </h3>
            {(() => {
              const hasData = stats.ratingHistory.length > 0;
              const chartData = hasData
                ? stats.ratingHistory
                : [
                    { label: "Jan", rating: 1400 },
                    { label: "Feb", rating: 1450 },
                    { label: "Mar", rating: 1350 },
                    { label: "Apr", rating: 1600 },
                    { label: "May", rating: 1680 },
                    { label: "Jun", rating: 1580 },
                    { label: "Jul", rating: 1720 },
                    { label: "Aug", rating: 1900 },
                    { label: "Sep", rating: 1980 },
                    { label: "Oct", rating: 1970 },
                  ];

              return (
                <div className="relative">
                  <ResponsiveContainer width="100%" height={220}>
                    <LineChart data={chartData} margin={{ left: -15, right: 15, top: 8, bottom: 24 }}>
                      <XAxis
                        dataKey="label"
                        stroke={isDarkTheme ? "#94a3b8" : "#64748b"}
                        tick={{ fontSize: 10, fill: isDarkTheme ? "#94a3b8" : "#475569" }}
                        tickLine={false}
                        axisLine={false}
                        dy={10}
                      />
                      <YAxis
                        stroke={isDarkTheme ? "#94a3b8" : "#64748b"}
                        tick={{ fontSize: 11, fill: isDarkTheme ? "#94a3b8" : "#475569" }}
                        tickLine={false}
                        axisLine={false}
                        dx={-5}
                      />
                      <Tooltip content={<RatingTooltip />} />
                      <Line
                        type="monotone"
                        dataKey="rating"
                        stroke="#f59e0b"
                        strokeWidth={3}
                        dot={{
                          fill: isDarkTheme ? "#1e293b" : "#ffffff",
                          r: 4,
                          stroke: "#f59e0b",
                          strokeWidth: 2,
                        }}
                        activeDot={{ fill: "#f59e0b", r: 6 }}
                        animationDuration={900}
                        animationEasing="ease-out"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              );
            })()}
          </div>
        </div>

        {/* GitHub Heatmap (Theme-adaptive light & dark!) */}
        <div
          className={`glass-card rounded-3xl p-5 sm:p-6 md:p-8 ${
            revealStage >= 6 ? "scroll-animate" : "opacity-0"
          }`}
          style={revealStage >= 6 ? { animationDelay: "100ms" } : undefined}
        >
          <div className="flex items-center justify-between gap-3 mb-5">
            <h3 className="text-xl font-bold flex items-center gap-3 text-foreground">
              <Github className="w-5 h-5" /> GitHub Contributions
            </h3>
            <span className="text-xs text-muted-foreground hidden sm:inline">Past 365 Days</span>
          </div>
          <div className="overflow-x-auto select-none py-2 pr-2">
            {githubLoading ? (
              <div className="h-[120px] flex items-center justify-center text-muted-foreground">
                Loading contribution graph...
              </div>
            ) : (
              (() => {
                const sorted = [...contributionValues].sort((a, b) => a.date.localeCompare(b.date));
                const getContributionLevel = (count: number) => {
                  if (count === 0) return 0;
                  if (count <= 2) return 1;
                  if (count <= 5) return 2;
                  if (count <= 8) return 3;
                  return 4;
                };

                const getContributionColor = (level: number) => {
                  if (isDarkTheme) {
                    switch (level) {
                      case 1: return "#0e4429";
                      case 2: return "#006d32";
                      case 3: return "#26a641";
                      case 4: return "#39d353";
                      default: return "rgba(255, 255, 255, 0.06)";
                    }
                  }
                  switch (level) {
                    case 1: return "#9be9a8";
                    case 2: return "#40c463";
                    case 3: return "#30a14e";
                    case 4: return "#216e39";
                    default: return "#e8edf5";
                  }
                };

                return (
                  <div
                    className="grid gap-[3px] min-w-[640px] w-full select-none"
                    style={{ gridTemplateColumns: "repeat(53, minmax(0, 1fr))" }}
                  >
                    {Array.from({ length: 53 }).map((_, colIndex) => (
                      <div key={colIndex} className="grid grid-rows-7 gap-[3px]">
                        {Array.from({ length: 7 }).map((_, rowIndex) => {
                          const index = colIndex * 7 + rowIndex;
                          const day = sorted[index];
                          if (!day) return <div key={rowIndex} className="aspect-square" />;

                          const level = getContributionLevel(day.count);
                          const color = getContributionColor(level);

                          return (
                            <div
                              key={day.date}
                              className="aspect-square rounded-[3px] transition-transform duration-150 hover:scale-125 cursor-pointer"
                              style={{
                                backgroundColor: color,
                                boxShadow: level > 0 ? `0 0 3px ${color}60` : "none",
                              }}
                              title={`${day.date}: ${day.count} contributions`}
                            />
                          );
                        })}
                      </div>
                    ))}
                  </div>
                );
              })()
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CodingDashboard;
