import { useEffect, useState, useCallback } from 'react';
import { Github, ArrowUpRight } from 'lucide-react';

// ─── Types ────────────────────────────────────────────────────────────────────

type ContributionDay = {
  date: string; // "YYYY-MM-DD"
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
};

type APIResponse = {
  total: Record<string, number>;
  contributions: ContributionDay[];
};

// ─── Constants ────────────────────────────────────────────────────────────────

const USERNAME = 'audhee';
const API_URL = `https://github-contributions-api.jogruber.de/v4/${USERNAME}`;
const GITHUB_URL = `https://github.com/${USERNAME}`;

const LEVEL_COLORS: Record<number, string> = {
  0: 'var(--line)',
  1: 'color-mix(in oklab, var(--accent) 28%, transparent)',
  2: 'color-mix(in oklab, var(--accent) 48%, transparent)',
  3: 'color-mix(in oklab, var(--accent) 72%, transparent)',
  4: 'var(--accent)',
};

const MONTH_LABELS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const WEEKDAY_LABELS = ['Mon', '', 'Wed', '', 'Fri', '', ''];

// ─── Helpers ─────────────────────────────────────────────────────────────────

/** Group days into week columns (7 rows each), padded with nulls to align Sunday=0 */
function groupIntoWeeks(days: ContributionDay[]): (ContributionDay | null)[][] {
  if (days.length === 0) return [];
  const firstDate = new Date(days[0].date + 'T00:00:00');
  const offset = firstDate.getDay(); // 0 Sun … 6 Sat
  const padded: (ContributionDay | null)[] = [...Array(offset).fill(null), ...days];
  const weeks: (ContributionDay | null)[][] = [];
  for (let i = 0; i < padded.length; i += 7) {
    weeks.push(padded.slice(i, i + 7));
  }
  return weeks;
}

/** Return which column each month label should appear above */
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

/** Unique years from contribution data, descending */
function getYears(contributions: ContributionDay[]): number[] {
  const years = new Set<number>();
  contributions.forEach((d) => years.add(parseInt(d.date.slice(0, 4), 10)));
  return Array.from(years).sort((a, b) => b - a);
}

// ─── Component ────────────────────────────────────────────────────────────────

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
      className="relative bg-canvas px-6 py-24 md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section header */}
        <div className="mb-14 md:mb-20">
          <span className="kicker">
            <span className="kicker-dot" />
            Personal GitHub activity
          </span>
          <h2 className="mt-5 font-light text-xl tracking-tight text-fg md:text-display">
            Coding consistency
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-fg-muted text-balance">
            A year-long view of my open-source contributions and coding activity on GitHub.
          </p>
        </div>

        {/* Card */}
        <div className="rounded-md border border-line bg-surface p-6 md:p-8">

          {/* Loading */}
          {loading && (
            <div className="flex flex-col items-center justify-center gap-4 py-20">
              <div className="h-8 w-8 animate-spin rounded-full border-2 border-line border-t-accent" />
              <p className="text-sm text-fg-muted">Loading GitHub activity&hellip;</p>
            </div>
          )}

          {/* Error fallback */}
          {!loading && error && (
            <div className="flex flex-col items-center justify-center gap-4 py-20 text-center">
              <Github className="h-10 w-10 text-fg-muted" />
              <p className="text-base text-fg-muted">
                Couldn&apos;t load GitHub activity
              </p>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-text"
              >
                View on GitHub
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          )}

          {/* Success */}
          {!loading && !error && (
            <>
              {/* Top row: count + year pills */}
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="text-xl font-normal tracking-tight text-fg">
                    {totalForYear.toLocaleString()}
                  </span>
                  <span className="ml-2 text-sm text-fg-muted">
                    contributions in {selectedYear}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {availableYears.map((yr) => (
                    <button
                      key={yr}
                      id={`year-toggle-${yr}`}
                      type="button"
                      aria-pressed={selectedYear === yr}
                      onClick={() => setSelectedYear(yr)}
                      className={`rounded-xl border px-4 py-1.5 text-xs transition-colors duration-300 focus-visible:shadow-focus ${
                        selectedYear === yr
                          ? 'border-accent bg-accent/10 text-accent-light'
                          : 'border-line bg-transparent text-fg-muted hover:border-accent-text hover:text-fg'
                      }`}
                    >
                      {yr}
                    </button>
                  ))}
                </div>
              </div>

              {/* Heatmap */}
              <div className="overflow-x-auto pb-2">
                <div style={{ minWidth: '600px' }}>
                  {/* Month labels */}
                  <div
                    className="relative mb-1 flex"
                    style={{ paddingLeft: '30px' }}
                  >
                    {monthPositions.map(({ label, col }) => (
                      <span
                        key={`${label}-${col}`}
                        className="absolute text-xs text-fg-muted"
                        style={{ left: `calc(30px + ${col} * 13px)` }}
                      >
                        {label}
                      </span>
                    ))}
                    <span className="invisible text-xs">Jan</span>
                  </div>

                  {/* Grid */}
                  <div className="flex gap-0">
                    {/* Weekday labels */}
                    <div className="flex flex-col gap-[2px] pr-1.5" style={{ width: '30px' }}>
                      {WEEKDAY_LABELS.map((label, i) => (
                        <div key={i} className="flex h-[11px] items-center">
                          {label && (
                            <span className="text-xs text-fg-muted">
                              {label}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>

                    {/* Week columns */}
                    <div className="flex gap-[2px]">
                      {weeks.map((week, wi) => (
                        <div key={wi} className="flex flex-col gap-[2px]">
                          {week.map((day, di) =>
                            day ? (
                              <div
                                key={day.date}
                                title={`${day.date}: ${day.count} contribution${day.count !== 1 ? 's' : ''}`}
                                className="relative h-[11px] w-[11px] cursor-default rounded-none transition-transform duration-150 hover:z-10 hover:scale-125"
                                style={{
                                  backgroundColor: LEVEL_COLORS[day.level],
                                  outline: day.level > 0 ? '1px solid color-mix(in oklab, var(--accent) 35%, transparent)' : 'none',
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

                  {/* Legend */}
                  <div className="mt-4 flex items-center justify-end gap-1.5">
                    <span className="text-xs text-fg-muted">Less</span>
                    {([0, 1, 2, 3, 4] as const).map((lvl) => (
                      <div
                        key={lvl}
                        className="h-[11px] w-[11px] rounded-none"
                        style={{ backgroundColor: LEVEL_COLORS[lvl] }}
                      />
                    ))}
                    <span className="text-xs text-fg-muted">More</span>
                  </div>
                </div>
              </div>

              {/* Footer link */}
              <div className="mt-6 flex justify-end">
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-text"
                >
                  <Github className="h-4 w-4" />
                  View on GitHub
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
