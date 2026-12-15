import { useEffect, useState, useCallback } from 'react';
import { Github, ArrowUpRight } from 'lucide-react';

type ContributionDay = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
};

type APIResponse = {
  total: Record<string, number>;
  contributions: ContributionDay[];
};

const USERNAME = 'audhee';
const API_URL = `https://github-contributions-api.jogruber.de/v4/${USERNAME}`;
const GITHUB_URL = `https://github.com/${USERNAME}`;

const LEVEL_COLORS: Record<number, string> = {
  0: '#1B241E',
  1: 'rgba(137, 156, 145, 0.3)',
  2: 'rgba(137, 156, 145, 0.55)',
  3: 'rgba(180, 197, 186, 0.78)',
  4: '#B4C5BA',
};

const MONTH_LABELS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const WEEKDAY_LABELS = ['Mon', '', 'Wed', '', 'Fri', '', ''];

function groupIntoWeeks(days: ContributionDay[]): (ContributionDay | null)[][] {
  if (days.length === 0) return [];
  const firstDate = new Date(days[0].date + 'T00:00:00');
  const offset = firstDate.getDay();
  const padded: (ContributionDay | null)[] = [...Array(offset).fill(null), ...days];
  const weeks: (ContributionDay | null)[][] = [];
  for (let i = 0; i < padded.length; i += 7) {
    weeks.push(padded.slice(i, i + 7));
  }
  return weeks;
}

function getMonthPositions(weeks: (ContributionDay | null)[][]): { label: string; col: number }[] {
  const seen = new Set<string>();
  const positions: { label: string; col: number }[] = [];
  weeks.forEach((week, col) => {
    const day = week.find((d) => d !== null);
    if (!day) return;
    const month = day.date.slice(0, 7);
    if (!seen.has(month)) {
      seen.add(month);
      const monthIndex = parseInt(month.slice(5, 7), 10) - 1;
      positions.push({ label: MONTH_LABELS[monthIndex], col });
    }
  });
  return positions;
}

function getYears(contributions: ContributionDay[]): number[] {
  const years = new Set<number>();
  contributions.forEach((d) => years.add(parseInt(d.date.slice(0, 4), 10)));
  return Array.from(years).sort((a, b) => b - a);
}

export default function GitHubActivity() {
  const [contributions, setContributions] = useState<ContributionDay[]>([]);
  const [selectedYear, setSelectedYear] = useState<number | null>(null);
  const [availableYears, setAvailableYears] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data: APIResponse = await res.json();
      const days: ContributionDay[] = data.contributions ?? [];
      const years = getYears(days);
      setContributions(days);
      setAvailableYears(years);
      setSelectedYear(years[0] ?? null);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const filtered = selectedYear
    ? contributions.filter((d) => d.date.startsWith(String(selectedYear)))
    : contributions;

  const weeks = groupIntoWeeks(filtered);
  const monthPositions = getMonthPositions(weeks);
  const totalForYear = filtered.reduce((sum, d) => sum + d.count, 0);

  return (
    <section
      id="github-activity"
      className="border-t border-line bg-canvas px-6 py-20 md:py-24 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="editorial-kicker">05 // Open-Source Cadence</span>
            <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-fg sm:text-3xl">
              GitHub Activity
            </h2>
          </div>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-fg-muted transition-colors hover:text-accent"
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            @{USERNAME}
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="rounded-lg border border-line bg-surface p-6 md:p-8">
          {loading && (
            <div className="flex flex-col items-center justify-center gap-3 py-14">
              <div className="h-7 w-7 animate-spin rounded-full border-2 border-line border-t-accent" />
              <p className="font-mono text-xs text-fg-muted">Loading contribution feed&hellip;</p>
            </div>
          )}

          {!loading && error && (
            <div className="flex flex-col items-center justify-center gap-4 py-14 text-center">
              <Github className="h-8 w-8 text-fg-muted" aria-hidden="true" />
              <p className="text-sm text-fg-muted">
                GitHub contributions feed is temporarily unreachable.
              </p>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="studio-btn-ghost !px-4 !py-2 !text-xs"
              >
                Open GitHub Profile
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          )}

          {!loading && !error && (
            <>
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="font-heading text-2xl font-bold tracking-tight text-fg tabular-nums">
                    {totalForYear.toLocaleString()}
                  </span>
                  <span className="ml-2 font-mono text-xs text-fg-muted">
                    contributions in {selectedYear}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {availableYears.map((yr) => (
                    <button
                      key={yr}
                      type="button"
                      aria-pressed={selectedYear === yr}
                      onClick={() => setSelectedYear(yr)}
                      className={`rounded-full border px-3.5 py-1 font-mono text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                        selectedYear === yr
                          ? 'border-accent bg-elevated text-accent'
                          : 'border-line bg-canvas text-fg-muted hover:border-accent/50 hover:text-fg'
                      }`}
                    >
                      {yr}
                    </button>
                  ))}
                </div>
              </div>

              <div className="overflow-x-auto pb-2">
                <div style={{ minWidth: '640px' }}>
                  <div className="relative mb-1.5 flex" style={{ paddingLeft: '32px' }}>
                    {monthPositions.map(({ label, col }) => (
                      <span
                        key={`${label}-${col}`}
                        className="absolute font-mono text-[10px] text-fg-muted"
                        style={{ left: `calc(32px + ${col} * 13px)` }}
                      >
                        {label}
                      </span>
                    ))}
                    <span className="invisible font-mono text-[10px]">Jan</span>
                  </div>

                  <div className="flex gap-0">
                    <div className="flex flex-col gap-[2px] pr-1.5" style={{ width: '32px' }}>
                      {WEEKDAY_LABELS.map((label, i) => (
                        <div key={i} className="flex h-[11px] items-center">
                          {label && (
                            <span className="font-mono text-[10px] text-fg-muted">
                              {label}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>

                    <div className="flex gap-[2px]">
                      {weeks.map((week, wi) => (
                        <div key={wi} className="flex flex-col gap-[2px]">
                          {week.map((day, di) =>
                            day ? (
                              <div
                                key={day.date}
                                title={`${day.date}: ${day.count} contribution${day.count !== 1 ? 's' : ''}`}
                                className="h-[11px] w-[11px] rounded-[2px] transition-transform duration-150 hover:scale-125"
                                style={{
                                  backgroundColor: LEVEL_COLORS[day.level],
                                  outline:
                                    day.level > 0 ? '1px solid rgba(180, 197, 186, 0.22)' : 'none',
                                }}
                              />
                            ) : (
                              <div key={`empty-${wi}-${di}`} className="h-[11px] w-[11px]" />
                            )
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-end gap-1.5">
                    <span className="font-mono text-[10px] text-fg-muted">Less</span>
                    {([0, 1, 2, 3, 4] as const).map((lvl) => (
                      <div
                        key={lvl}
                        className="h-[11px] w-[11px] rounded-[2px]"
                        style={{ backgroundColor: LEVEL_COLORS[lvl] }}
                      />
                    ))}
                    <span className="font-mono text-[10px] text-fg-muted">More</span>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
