import { useEffect, useMemo, useState, useRef } from "react";
import { useTheme } from "next-themes";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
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
import { Github, Code2, Calendar, Award, Star, TrendingUp, Target, ExternalLink } from "lucide-react";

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

const PlatformLink = ({
  name,
  url,
  user,
  icon,
}: {
  name: string;
  url: string;
  user: string;
  icon: React.ReactNode;
}) => (
  <a
    href={url}
    target="_blank"
    rel="noopener noreferrer"
    className="surface-card inline-flex items-center gap-3 px-4 py-2.5 rounded-xl hover:-translate-y-0.5 transition-all"
  >
    <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-secondary border border-border">
      {icon}
    </div>
    <div className="flex flex-col leading-tight text-left">
      <span className="text-sm font-semibold text-foreground">{name}</span>
      <span className="text-xs text-muted-foreground font-mono">{user}</span>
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
        innerRadius={Math.max(8, innerRadius - 3)}
        outerRadius={outerRadius + 6}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
        stroke="rgba(0,0,0,0.12)"
      />
    </g>
  );
};

 
const CustomPieTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const p = payload[0];
    return (
      <div className="bg-popover border border-border text-sm rounded-xl px-3 py-2 shadow-lg text-popover-foreground">
        <div className="font-bold">{p.name}</div>
        <div className="text-xs text-muted-foreground">{p.value} problems solved</div>
      </div>
    );
  }
  return null;
};

 
const RatingTooltip = ({ active, payload }: any) => {
  if (active && payload?.length) {
    return (
      <div className="bg-popover border border-border rounded-xl px-3 py-2 text-xs text-popover-foreground shadow-lg">
        <p className="font-bold text-sm">{payload[0].value}</p>
        <p className="text-muted-foreground">{payload[0].payload.label}</p>
      </div>
    );
  }
  return null;
};

const AnimatedCount = ({ target, isVisible }: { target: number; isVisible: boolean }) => {
  const [val, setVal] = useState(0);
  const raf = useRef<number>();

  useEffect(() => {
    if (!isVisible || target === 0) return;
    const start = performance.now();
    const duration = 700;
    const step = (ts: number) => {
      const p = Math.min((ts - start) / duration, 1);
      setVal(Math.round(p * target));
      if (p < 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [isVisible, target]);

  return <>{val}</>;
};

async function fetchWithTimeout(url: string, timeoutMs = 4000) {
  const controller = new AbortController();
  const id = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { cache: "no-store", signal: controller.signal });
  } finally {
    window.clearTimeout(id);
  }
}

const CodingDashboard = () => {
  const { ref, isVisible } = useScrollAnimation();
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme !== "light";

  const [contributions, setContributions] = useState<ContributionDay[]>([]);
  const [githubLoading, setGithubLoading] = useState(true);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
   
  const [leetcodeData, setLeetcodeData] = useState<any>(null);
   
  const [gfgData, setGfgData] = useState<any>(null);
   
  const [googleData, setGoogleData] = useState<any>(null);

  useEffect(() => {
    const fetchGithub = async () => {
      try {
        // Load committed snapshot immediately so heatmap renders with zero wait
        const snapRes = await fetch(`/github-contributions.json`);
        if (snapRes.ok) {
          const snap = await snapRes.json();
          if (snap?.contributions?.length) {
            setContributions(snap.contributions);
            setGithubLoading(false);
          }
        }
      } catch {
        /* ignore snapshot failure */
      }

      try {
        const live = await fetchWithTimeout(
          `https://github-contributions-api.jogruber.de/v4/BhavyaKansal20?y=last`,
          3800
        );
        if (live.ok) {
          const json = await live.json();
           
          const days = (json?.contributions || []).map((d: any) => ({ date: d.date, count: d.count }));
          if (days.length) setContributions(days);
        }
      } catch {
        /* snapshot already rendered */
      } finally {
        setGithubLoading(false);
      }
    };

    const fetchLeetCode = async () => {
       
      let base: any = null;
      try {
        const res = await fetch(`/leetcode-profile.json`);
        if (res.ok) {
          base = await res.json();
          setLeetcodeData(base);
        }
      } catch {
        /* ignore */
      }

      try {
        const live = await fetchWithTimeout(`https://leetcode-api-faisalshohag.vercel.app/BhavyaKansal20`, 3800);
        if (live.ok) {
          const l = await live.json();
          if (typeof l?.totalSolved === "number") {
            setLeetcodeData({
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
            });
          }
        }
      } catch {
        /* snapshot already rendered */
      }
    };

    const fetchGFG = async () => {
      try {
        const res = await fetch(`/gfg-profile.json`);
        if (res.ok) setGfgData(await res.json());
      } catch {
        /* ignore */
      }
    };

    const fetchGoogle = async () => {
      try {
        const res = await fetch(`/google-profile.json`);
        if (res.ok) setGoogleData(await res.json());
      } catch {
        /* ignore */
      }
    };

    fetchGithub();
    fetchLeetCode();
    fetchGFG();
    fetchGoogle();
  }, []);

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
    const googleBadges = googleData?.totalBadges || 10;
    const googleExp = googleData?.experience || "Early Career";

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
      label: "Problems Solved",
      value: stats.totalQuestions,
      icon: <Code2 className="w-4.5 h-4.5 text-blue-600 dark:text-blue-400" />,
      sub: `LC: ${stats.lcSolved} + GFG: ${stats.gfgSolved}`,
    },
    {
      label: "Active GitHub Days",
      value: stats.activeDays,
      icon: <Calendar className="w-4.5 h-4.5 text-amber-600 dark:text-amber-400" />,
      sub: "Trailing 12 months",
    },
    {
      label: "Google Developer",
      value: null,
      icon: <Star className="w-4.5 h-4.5 text-emerald-600 dark:text-emerald-400" />,
      text: stats.googleExp,
      sub: "Google Developer Program",
    },
    {
      label: "Google Badges",
      value: stats.googleBadges,
      icon: <Award className="w-4.5 h-4.5 text-indigo-600 dark:text-indigo-400" />,
      sub: "Verified ecosystem badges",
    },
  ];

  const getContributionLevel = (count: number) => {
    if (count === 0) return 0;
    if (count <= 2) return 1;
    if (count <= 5) return 2;
    if (count <= 8) return 3;
    return 4;
  };

  const getContributionColor = (level: number) => {
    if (!isDark) {
      switch (level) {
        case 1:
          return "#9be9a8";
        case 2:
          return "#40c463";
        case 3:
          return "#30a14e";
        case 4:
          return "#216e39";
        default:
          return "#e2e8f0";
      }
    }
    switch (level) {
      case 1:
        return "#0e4429";
      case 2:
        return "#006d32";
      case 3:
        return "#26a641";
      case 4:
        return "#39d353";
      default:
        return "#161b22";
    }
  };

  return (
    <section id="coding" ref={ref} className="py-16 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className={`text-center max-w-2xl mx-auto mb-10 sm:mb-12 ${isVisible ? "scroll-animate" : "opacity-0"}`}>
          <span className="eyebrow justify-center">Engineering Velocity</span>
          <h2 className="display-heading text-3xl sm:text-5xl font-extrabold mt-4 tracking-tight">
            Coding &amp; Developer Ecosystem
          </h2>
          <p className="text-muted-foreground text-base mt-3">
            Consistent algorithmic problem solving, open-source engineering, and Google Developer integrations.
          </p>
        </div>

        {/* Profile Links */}
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-8">
          <PlatformLink name="LeetCode" url={LEETCODE_URL} user="BhavyaKansal20" icon={<LeetCodeIcon />} />
          <PlatformLink name="GeeksforGeeks" url={GFG_URL} user="kansalbhavya20" icon={<GfgIcon />} />
          <PlatformLink
            name="GitHub"
            url={GITHUB_URL}
            user="BhavyaKansal20"
            icon={<Github className="w-5 h-5 text-foreground" />}
          />
          <PlatformLink name="Google Dev" url={GOOGLE_DEV_URL} user="kansalbhavya20" icon={<GoogleIcon />} />
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {statCards.map((s) => (
            <div
              key={s.label}
              className="surface-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-semibold text-muted-foreground">{s.label}</p>
                {s.icon}
              </div>
              {s.text ? (
                <p className="text-lg sm:text-xl font-bold text-foreground truncate">{s.text}</p>
              ) : (
                <p className="text-2xl sm:text-3xl font-extrabold text-foreground tabular-nums">
                  <AnimatedCount target={s.value ?? 0} isVisible={isVisible} />
                </p>
              )}
              <p className="text-[11px] text-muted-foreground mt-1">{s.sub}</p>
            </div>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Problem Breakdown */}
          <div className="surface-card rounded-3xl p-5 sm:p-6">
            <h3 className="text-base sm:text-lg font-bold flex items-center gap-2 mb-4 text-foreground">
              <Target className="w-4.5 h-4.5 text-accent" /> Problem Breakdown (LeetCode)
            </h3>
            <div className="flex flex-col items-center justify-between gap-3 h-[220px]">
              <div className="w-full flex-1 flex justify-center items-center">
                <ResponsiveContainer width="100%" height={185}>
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
                      cy="54%"
                      innerRadius={48}
                      outerRadius={76}
                      paddingAngle={5}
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
                          stroke={isDark ? "rgba(255,255,255,0.06)" : "rgba(15,23,42,0.06)"}
                          strokeWidth={activeIndex === index ? 3 : 1}
                        />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomPieTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="w-full flex justify-center gap-5 flex-shrink-0">
                {[
                  { label: "Easy", val: stats.lcEasy, color: COLORS.Easy },
                  { label: "Medium", val: stats.lcMedium, color: COLORS.Medium },
                  { label: "Hard", val: stats.lcHard, color: COLORS.Hard },
                ].map((d) => (
                  <div key={d.label} className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: d.color }} />
                    <span className="text-xs sm:text-sm font-medium text-muted-foreground">
                      {d.label}: <strong className="text-foreground font-bold">{d.val}</strong>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Rating Progress */}
          <div className="surface-card rounded-3xl p-5 sm:p-6">
            <h3 className="text-base sm:text-lg font-bold flex items-center gap-2 mb-4 text-foreground">
              <TrendingUp className="w-4.5 h-4.5 text-accent" /> Contest Rating Progress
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
                <ResponsiveContainer width="100%" height={215}>
                  <LineChart data={chartData} margin={{ left: -16, right: 12, top: 8, bottom: 10 }}>
                    <XAxis
                      dataKey="label"
                      stroke={isDark ? "#64748b" : "#94a3b8"}
                      tick={{ fontSize: 11, fill: isDark ? "#94a3b8" : "#64748b" }}
                      tickLine={false}
                      axisLine={false}
                      dy={6}
                    />
                    <YAxis
                      stroke={isDark ? "#64748b" : "#94a3b8"}
                      tick={{ fontSize: 11, fill: isDark ? "#94a3b8" : "#64748b" }}
                      tickLine={false}
                      axisLine={false}
                      dx={-4}
                    />
                    <Tooltip content={<RatingTooltip />} />
                    <Line
                      type="monotone"
                      dataKey="rating"
                      stroke="#f59e0b"
                      strokeWidth={2.5}
                      dot={{ fill: isDark ? "#0f172a" : "#ffffff", r: 3.5, stroke: "#f59e0b", strokeWidth: 2 }}
                      activeDot={{ fill: "#f59e0b", r: 5.5 }}
                      animationDuration={600}
                    />
                  </LineChart>
                </ResponsiveContainer>
              );
            })()}
          </div>
        </div>

        {/* Google Developer & Ecosystem Memberships + GitHub Heatmap */}
        <div className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 surface-card rounded-3xl p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base sm:text-lg font-bold text-foreground flex items-center gap-2">
                  <GoogleIcon />
                  Developer Programs
                </h3>
                <a
                  href={GOOGLE_DEV_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-accent inline-flex items-center gap-1 hover:underline"
                >
                  g.dev <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-2xl bg-secondary/60 border border-border/80 flex flex-col items-center text-center gap-2">
                  <img
                    src="/badges/io-2026-registered-circle.png"
                    alt="Google I/O 2026 Registered Badge"
                    loading="lazy"
                    className="w-14 h-14 object-contain"
                  />
                  <div>
                    <p className="text-xs font-bold text-foreground">Google I/O 2026</p>
                    <p className="text-[11px] text-muted-foreground">Registered Developer</p>
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-secondary/60 border border-border/80 flex flex-col items-center text-center gap-2">
                  <img
                    src="/badges/nvidia-community-circle.png"
                    alt="NVIDIA Developer Program Badge"
                    loading="lazy"
                    className="w-14 h-14 object-contain"
                  />
                  <div>
                    <p className="text-xs font-bold text-foreground">NVIDIA Developer</p>
                    <p className="text-[11px] text-muted-foreground">Community Member</p>
                  </div>
                </div>
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-4">
              {stats.googleBadges}+ verified Google Developer Program badges earned across Cloud, AI &amp; ML tracks.
            </p>
          </div>

          <div className="lg:col-span-8 surface-card rounded-3xl p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3 mb-5">
              <h3 className="text-base sm:text-lg font-bold flex items-center gap-2.5 text-foreground">
                <Github className="w-5 h-5" /> GitHub Contributions
              </h3>
              <span className="text-xs font-mono text-muted-foreground">
                {stats.activeDays} active days
              </span>
            </div>
            <div className="overflow-x-auto select-none py-1">
              {githubLoading && contributionValues.length === 0 ? (
                <div className="h-[115px] flex items-center justify-center text-sm text-muted-foreground">
                  Loading contribution graph...
                </div>
              ) : (
                (() => {
                  const sorted = [...contributionValues].sort((a, b) => a.date.localeCompare(b.date));
                  return (
                    <div
                      className="grid gap-[3px] min-w-[600px] w-full select-none"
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
                                className="aspect-square rounded-[2px] transition-transform duration-150 hover:scale-125"
                                style={{ backgroundColor: color }}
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
      </div>
    </section>
  );
};

export default CodingDashboard;
