import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { analysisCatalog, fileInventory } from '../types/metadata';
import { EvidenceBadge } from '../components/EvidenceBadge';

export const VisualExplorerPage: React.FC = () => {
  const maxBytes = useMemo(
    () => Math.max(...fileInventory.files.map((f) => f.listed_size_bytes), 1),
    []
  );

  const charts = analysisCatalog.empirical_charts;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Visual Explorer & Coverage Analytics
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Verified empirical distributions computed directly across all 9 CSV files (23,434,208 total rows).
        </p>
      </div>

      {/* Row 1: Position Cohort & Combine Opt-Out Missingness */}
      {charts && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <section className="p-5 rounded-xl border border-slate-200 bg-white shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  1. Prospect Cohort by Position Group (N = 510)
                </h2>
                <p className="text-xs text-slate-500">
                  Source: <code className="font-mono">combine_results.csv</code> (383 Drafted, 127 UDFAs across 2023–2025).
                </p>
              </div>
              <EvidenceBadge status="Verified from data" />
            </div>

            <div className="space-y-2.5">
              {charts.cohort_by_combine_position.map((pg) => (
                <div key={pg.code} className="space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span className="font-mono font-bold text-slate-900">{pg.code}</span>
                    <span className="font-mono text-slate-600">
                      {pg.count} players ({pg.pct}%)
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full bg-blue-600 rounded-full"
                      style={{ width: `${(pg.count / 130) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
              {charts.cohort_by_draft_year.map((dy) => (
                <span key={dy.year} className="font-mono">
                  <strong>{dy.year}:</strong> {dy.count}
                </span>
              ))}
            </div>
          </section>

          <section className="p-5 rounded-xl border border-slate-200 bg-white shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  2. Combine Drill Opt-Out Missingness (N = 510)
                </h2>
                <p className="text-xs text-slate-500">
                  % of prospects missing each stopwatch/physical test in <code className="font-mono">combine_results.csv</code>.
                </p>
              </div>
              <EvidenceBadge status="Verified from data" />
            </div>

            <div className="space-y-2.5">
              {charts.combine_drill_missingness.map((item) => (
                <div key={item.column} className="space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-800 font-medium">{item.label}</span>
                    <span className="font-mono text-slate-600">
                      {item.missing_count} null ({item.missing_pct}%)
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        item.missing_pct > 50 ? 'bg-amber-500' : 'bg-emerald-600'
                      }`}
                      style={{ width: `${Math.max(item.missing_pct, 1)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* Row 2: Combine Tracking Drill Types & Games Season Type */}
      {charts && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <section className="p-5 rounded-xl border border-slate-200 bg-white shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  3. Combine 10 Hz Frames by Drill Type (463,189 Rows)
                </h2>
                <p className="text-xs text-slate-500">
                  Source: <code className="font-mono">combine_tracking.csv</code> (6,310 drill attempts; 431,094 PLAYER + 32,095 BALL rows).
                </p>
              </div>
              <EvidenceBadge status="Verified from data" />
            </div>

            <div className="space-y-2">
              {charts.combine_tracking_drill_types.map((dt) => (
                <div key={dt.drill_type} className="space-y-1 text-xs">
                  <div className="flex justify-between font-mono">
                    <span className="text-slate-800">{dt.drill_type}</span>
                    <span className="text-slate-600">{dt.frames.toLocaleString()} frames</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full bg-indigo-600 rounded-full"
                      style={{ width: `${(dt.frames / 125000) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="p-5 rounded-xl border border-slate-200 bg-white shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  4. Official Dataset Sizes & Exact Row Counts (9 Files)
                </h2>
                <p className="text-xs text-slate-500">
                  Log10 byte-scale comparison across 2.31 GB total ({fileInventory.summary.total_listed_size_bytes.toLocaleString()} bytes).
                </p>
              </div>
              <EvidenceBadge status="Verified from data" />
            </div>

            <div className="space-y-2">
              {fileInventory.files
                .slice()
                .sort((a, b) => b.listed_size_bytes - a.listed_size_bytes)
                .map((f) => {
                  const logPct =
                    (Math.log10(Math.max(10, f.listed_size_bytes)) / Math.log10(maxBytes)) * 100;
                  return (
                    <div key={f.filename} className="space-y-1 text-xs">
                      <div className="flex justify-between font-mono">
                        <Link
                          to={`/tables/${f.table_id}`}
                          className="text-blue-600 hover:underline font-semibold"
                        >
                          {f.filename}
                        </Link>
                        <span className="text-slate-600">
                          {f.row_count?.toLocaleString()} rows • {f.listed_size_Formatted}
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                        <div
                          className="h-full bg-blue-600 rounded-full"
                          style={{ width: `${logPct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
