import { useMemo, useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
} from 'recharts';
import { TrendingUp, TrendingDown, Minus, BarChart3 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  GRAIN_COMMODITIES,
  type GrainCommodityId,
  type GrainPricePoint,
  type MarketRangeDays,
  getCommodityMeta,
  getGrainMarketSeries,
  summarizeMarketTrend,
  formatInrPerQuintal,
} from '../utils/grainMarketData';

interface GrainMarketTrendChartProps {
  selectedCommodityId: GrainCommodityId;
  onSelectCommodity: (id: GrainCommodityId) => void;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ payload: GrainPricePoint }>;
  lang: 'en' | 'hi';
}

function MarketTooltip({ active, payload, lang }: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;
  const pt = payload[0].payload;
  const deltaPrefix = pt.dailyChange > 0 ? '+' : '';

  return (
    <div className="rounded-lg bg-[#141518] text-white border border-zinc-700 px-3 py-2.5 shadow-xl text-xs min-w-[170px]">
      <div className="flex items-center justify-between gap-3 border-b border-zinc-800 pb-1.5 mb-1.5">
        <span className="font-semibold text-zinc-200">{pt.shortDate}</span>
        <span
          className={`font-mono font-semibold tabular-nums ${
            pt.dailyChange > 0
              ? 'text-emerald-400'
              : pt.dailyChange < 0
                ? 'text-rose-400'
                : 'text-zinc-400'
          }`}
        >
          {deltaPrefix}₹{pt.dailyChange}
        </span>
      </div>
      <div className="space-y-1">
        <div className="flex items-center justify-between gap-3">
          <span className="text-zinc-400">{lang === 'hi' ? 'मॉडल भाव' : 'Modal Rate'}</span>
          <span className="font-mono font-bold text-brand-yellow tabular-nums">
            {formatInrPerQuintal(pt.modalPrice)}/Qtl
          </span>
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-zinc-400">{lang === 'hi' ? 'दिन की रेंज' : 'Day Range'}</span>
          <span className="font-mono text-zinc-200 tabular-nums">
            {formatInrPerQuintal(pt.lowPrice)} – {formatInrPerQuintal(pt.highPrice)}
          </span>
        </div>
      </div>
    </div>
  );
}

const RANGE_OPTIONS: readonly MarketRangeDays[] = [7, 14, 30];

export function GrainMarketTrendChart({
  selectedCommodityId,
  onSelectCommodity,
}: GrainMarketTrendChartProps) {
  const { lang } = useLanguage();
  const [rangeDays, setRangeDays] = useState<MarketRangeDays>(30);

  const meta = useMemo(() => getCommodityMeta(selectedCommodityId), [selectedCommodityId]);
  const series = useMemo(
    () => getGrainMarketSeries(selectedCommodityId, rangeDays),
    [selectedCommodityId, rangeDays]
  );
  const summary = useMemo(() => summarizeMarketTrend(series), [series]);

  const yDomain = useMemo<[number, number]>(() => {
    const pad = Math.max(25, Math.round((summary.periodHigh - summary.periodLow) * 0.25));
    const min = Math.floor((summary.periodLow - pad) / 10) * 10;
    const max = Math.ceil((summary.periodHigh + pad) / 10) * 10;
    return [min, max];
  }, [summary.periodHigh, summary.periodLow]);

  const gradientId = `grainTrendFill-${meta.id}`;
  const isUp = summary.direction === 'up';
  const isDown = summary.direction === 'down';

  return (
    <div
      className="ui-card overflow-hidden"
      data-testid="grain-market-trend"
      aria-label={lang === 'hi' ? '30 दिन का अनाज बाज़ार भाव रुझान' : '30-Day Grain Market Trend'}
    >
      {/* Top Header & Controls */}
      <div className="p-4 sm:p-5 border-b border-zinc-200 flex flex-col lg:flex-row lg:items-center justify-between gap-3.5">
        <div className="space-y-0.5">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-red">
            <BarChart3 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              {lang === 'hi'
                ? `बाज़ार भाव रुझान · पिछले ${rangeDays} दिन`
                : `Market Trend · Last ${rangeDays} Days`}
            </span>
          </div>
          <h2 className="font-display font-bold text-lg sm:text-xl text-ink">
            {lang === 'hi'
              ? `${meta.nameHi} — ${rangeDays}-दिवसीय मंडी भाव विश्लेषण`
              : `${meta.nameEn} — Regional Market Trend`}
          </h2>
          <p className="text-xs text-zinc-500">
            {lang === 'hi' ? meta.gradeHi : meta.gradeEn}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Commodity Tabs */}
          <div
            role="tablist"
            aria-label={lang === 'hi' ? 'अनाज चुनें' : 'Select grain commodity'}
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-zinc-100 border border-zinc-200"
          >
            {GRAIN_COMMODITIES.map((item) => {
              const active = item.id === selectedCommodityId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectCommodity(item.id)}
                  className={`h-8 px-2.5 sm:px-3 rounded-md text-xs font-semibold cursor-pointer transition-colors ${
                    active
                      ? 'bg-[#141518] text-brand-yellow shadow-sm'
                      : 'text-zinc-700 hover:text-ink hover:bg-white'
                  }`}
                >
                  {lang === 'hi' ? item.nameHi : item.nameEn}
                </button>
              );
            })}
          </div>

          {/* Range Switcher */}
          <div
            role="group"
            aria-label={lang === 'hi' ? 'समय अवधि' : 'Timeframe'}
            className="inline-flex items-center gap-1 p-1 rounded-lg bg-zinc-100 border border-zinc-200"
          >
            {RANGE_OPTIONS.map((days) => (
              <button
                key={days}
                type="button"
                aria-pressed={rangeDays === days}
                onClick={() => setRangeDays(days)}
                className={`h-8 px-2.5 rounded-md font-mono text-xs font-bold cursor-pointer tabular-nums transition-colors ${
                  rangeDays === days
                    ? 'bg-brand-red text-white'
                    : 'text-zinc-600 hover:text-ink hover:bg-white'
                }`}
              >
                {days}D
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* KPI Metrics Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 divide-x divide-zinc-200 bg-zinc-50 border-b border-zinc-200">
        <div className="px-4 py-3">
          <div className="text-[11px] font-medium text-zinc-500">
            {lang === 'hi' ? 'नवीनतम मॉडल भाव' : 'Latest Modal Rate'}
          </div>
          <div className="font-mono font-bold text-lg sm:text-xl text-ink tabular-nums mt-0.5">
            {formatInrPerQuintal(summary.latestPrice)}
            <span className="text-xs font-normal text-zinc-500 ml-1">/Qtl</span>
          </div>
        </div>

        <div className="px-4 py-3">
          <div className="text-[11px] font-medium text-zinc-500">
            {lang === 'hi' ? `${rangeDays}-दिन का बदलाव` : `${rangeDays}-Day Change`}
          </div>
          <div
            className={`font-mono font-bold text-lg sm:text-xl tabular-nums mt-0.5 inline-flex items-center gap-1.5 ${
              isUp ? 'text-emerald-700' : isDown ? 'text-brand-red' : 'text-zinc-700'
            }`}
          >
            {isUp ? (
              <TrendingUp className="w-4 h-4 shrink-0" aria-hidden="true" />
            ) : isDown ? (
              <TrendingDown className="w-4 h-4 shrink-0" aria-hidden="true" />
            ) : (
              <Minus className="w-4 h-4 shrink-0" aria-hidden="true" />
            )}
            <span>
              {summary.netChange > 0 ? '+' : ''}₹{summary.netChange}
            </span>
            <span className="text-xs font-semibold">
              ({summary.changePercent > 0 ? '+' : ''}
              {summary.changePercent}%)
            </span>
          </div>
        </div>

        <div className="px-4 py-3">
          <div className="text-[11px] font-medium text-zinc-500">
            {lang === 'hi' ? `${rangeDays}-दिन उच्च / निम्न` : `${rangeDays}D High / Low`}
          </div>
          <div className="font-mono font-bold text-base sm:text-lg text-ink tabular-nums mt-1">
            {formatInrPerQuintal(summary.periodHigh)}{' '}
            <span className="text-zinc-400 font-normal">/</span>{' '}
            <span className="text-zinc-600">{formatInrPerQuintal(summary.periodLow)}</span>
          </div>
        </div>

        <div className="px-4 py-3">
          <div className="text-[11px] font-medium text-zinc-500">
            {lang === 'hi' ? `${rangeDays}-दिन औसत भाव` : `${rangeDays}D Average`}
          </div>
          <div className="font-mono font-bold text-base sm:text-lg text-ink tabular-nums mt-1">
            {formatInrPerQuintal(summary.periodAverage)}
            <span className="text-xs font-normal text-zinc-500 ml-1">/Qtl</span>
          </div>
        </div>
      </div>

      {/* Recharts Visualization */}
      <div className="p-4 sm:p-5 bg-white">
        <div className="w-full h-[260px] sm:h-[300px]" data-testid="recharts-wrapper">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={series}
              margin={{ top: 12, right: 26, left: 4, bottom: 4 }}
            >
              <defs>
                <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={meta.accentColor} stopOpacity={0.22} />
                  <stop offset="95%" stopColor={meta.accentColor} stopOpacity={0.01} />
                </linearGradient>
              </defs>

              <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e7" vertical={false} />

              <XAxis
                dataKey="shortDate"
                tick={{ fontSize: 11, fill: '#52525b', fontFamily: 'JetBrains Mono, monospace' }}
                tickLine={false}
                axisLine={{ stroke: '#d4d4d8' }}
                minTickGap={24}
              />

              <YAxis
                domain={yDomain}
                width={64}
                tick={{ fontSize: 11, fill: '#52525b', fontFamily: 'JetBrains Mono, monospace' }}
                tickLine={false}
                axisLine={false}
                tickFormatter={(val: number) => `₹${val.toLocaleString('en-IN')}`}
              />

              <Tooltip content={<MarketTooltip lang={lang} />} />

              <ReferenceLine
                y={summary.periodAverage}
                stroke="#71717a"
                strokeDasharray="4 4"
                label={{
                  value: `${lang === 'hi' ? 'औसत' : 'Avg'} ${formatInrPerQuintal(summary.periodAverage)}`,
                  position: 'insideTopRight',
                  fill: '#52525b',
                  fontSize: 11,
                  fontFamily: 'JetBrains Mono, monospace',
                }}
              />

              <Area
                type="monotone"
                dataKey="modalPrice"
                name={lang === 'hi' ? meta.nameHi : meta.nameEn}
                stroke={meta.accentColor}
                strokeWidth={2.5}
                fillOpacity={1}
                fill={`url(#${gradientId})`}
                activeDot={{ r: 5, stroke: '#ffffff', strokeWidth: 2, fill: meta.accentColor }}
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Footer Disclaimer */}
        <div className="mt-3 pt-3 border-t border-zinc-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-zinc-500">
          <p>
            {lang === 'hi'
              ? 'नोट: यह चार्ट क्षेत्रीय मंडी के पिछले 30 दिनों के सांकेतिक भाव रुझान (₹/क्विंटल) दर्शाता है। आज के लाइव खरीद/बिक्री भाव के लिए सीधे प्रोप्राइटर आशीर्वाद पाठक से संपर्क करें।'
              : 'Indicative 30-day regional mandi price movement (₹ / Quintal) for market insight. Confirm live daily procurement and sale rates directly with Proprietor Ashirwad Pathak.'}
          </p>
          <span className="font-mono text-zinc-400 shrink-0 tabular-nums">
            {series[0]?.shortDate} – {series[series.length - 1]?.shortDate}
          </span>
        </div>
      </div>
    </div>
  );
}
