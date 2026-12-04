import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Database,
  FileSpreadsheet,
  GitBranch,
  HelpCircle,
} from 'lucide-react';
import {
  analysisCatalog,
  columnDictionary,
  fileInventory,
  relationshipsData,
} from '../types/metadata';
import { SIMPLE_DATASET_EXPLANATIONS } from '../types/simpleExplanations';
import { EvidenceBadge } from '../components/EvidenceBadge';

export const HomePage: React.FC = () => {
  const { competition_overview } = analysisCatalog;

  return (
    <div className="space-y-8">
      {/* Clean Hero Header */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
            {competition_overview.edition}
          </span>
          <EvidenceBadge status="Verified from data" />
          {competition_overview.license && (
            <span className="text-xs text-slate-500 font-mono">
              License: CC BY-NC 4.0
            </span>
          )}
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
          NFL Big Data Bowl 2027 — Data Architecture & Research Documentation
        </h1>

        <p className="mt-2 text-sm text-slate-600 max-w-3xl leading-relaxed">
          Verified schema, row-level statistics, and join guide for all <strong>9 official CSV files</strong> (<strong>23.43M rows</strong>, <strong>158 columns</strong>) connecting 10 Hz NFL Scouting Combine tracking to 2023–2025 NFL game performance for <strong>510 rookie prospects</strong>.
        </p>

        <div className="mt-5 flex flex-wrap gap-2.5">
          <Link
            to="/datasets"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm transition-colors"
          >
            <Database className="w-4 h-4" />
            <span>Browse Datasets (9)</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/glossary"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-medium text-sm border border-emerald-200 transition-colors"
          >
            <BookOpen className="w-4 h-4 text-emerald-600" />
            <span>New to NFL? Read the Beginner Guide</span>
          </Link>
          <Link
            to="/dictionary"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white hover:bg-slate-50 text-slate-700 font-medium text-sm border border-slate-300 transition-colors"
          >
            <FileSpreadsheet className="w-4 h-4 text-blue-600" />
            <span>Data Dictionary ({columnDictionary.total_documented_columns} cols)</span>
          </Link>
          <Link
            to="/data-model"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white hover:bg-slate-50 text-slate-700 font-medium text-sm border border-slate-300 transition-colors"
          >
            <GitBranch className="w-4 h-4 text-slate-600" />
            <span>ER Diagram</span>
          </Link>
        </div>
      </section>

      {/* What is this data about? (In Simple Words) */}
      <section className="rounded-xl border border-blue-200 bg-blue-50/50 p-6 space-y-4">
        <div className="flex items-center gap-2 text-blue-900 font-bold text-lg">
          <HelpCircle className="w-5 h-5 text-blue-600 shrink-0" />
          <h2>What is this data about? (In Plain English)</h2>
        </div>

        <p className="text-sm text-slate-700 leading-relaxed">
          Every year, top college football players apply to join the professional league (<strong>the NFL</strong>). This dataset follows <strong>510 college players</strong> who entered the NFL in <strong>2023, 2024, and 2025</strong>—from their pre-NFL <strong>Scouting Combine</strong> workout drills all the way into real NFL games.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
          <div className="p-4 rounded-lg bg-white border border-blue-100 shadow-sm space-y-1">
            <div className="text-xs font-bold uppercase tracking-wider text-blue-600">
              1. The Old Way (Stopwatch)
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Traditionally, scouts only looked at a player’s final stopwatch time (like how fast they sprint 40 yards)—and over 60% of players skip agility stopwatch drills like the 3-cone!
            </p>
          </div>

          <div className="p-4 rounded-lg bg-white border border-blue-100 shadow-sm space-y-1">
            <div className="text-xs font-bold uppercase tracking-wider text-blue-600">
              2. The New Data (10 Hz Sensors)
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Now, optical sensors record each player’s exact location, speed, and direction <strong>10 times every second</strong> across 6,310 Combine drills and 22.65 million NFL game frames.
            </p>
          </div>

          <div className="p-4 rounded-lg bg-white border border-blue-100 shadow-sm space-y-1">
            <div className="text-xs font-bold uppercase tracking-wider text-blue-600">
              3. The Goal of This Project
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Connect how these 510 players move during pre-NFL Combine drills to how well they actually play in NFL games (separation, pass-rush get-off, snaps, and starts).
            </p>
          </div>
        </div>
      </section>

      {/* Verified Summary Stats */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="text-xs font-medium text-slate-500">Official Files & Volume</div>
          <div className="mt-1 text-2xl font-bold text-slate-900">
            {fileInventory.summary.total_official_files} CSVs
          </div>
          <div className="mt-1 text-xs text-slate-500">
            {fileInventory.summary.total_listed_size_formatted} •{' '}
            {(fileInventory.summary.total_verified_rows || 23434208).toLocaleString()} rows
          </div>
        </div>

        <div className="p-4 rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="text-xs font-medium text-slate-500">Rookie Prospect Cohort</div>
          <div className="mt-1 text-2xl font-bold text-slate-900">510 Players</div>
          <div className="mt-1 text-xs text-slate-500">
            383 Drafted • 127 UDFAs (2023–2025)
          </div>
        </div>

        <div className="p-4 rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="text-xs font-medium text-slate-500">Verified Columns</div>
          <div className="mt-1 text-2xl font-bold text-slate-900">
            {columnDictionary.total_documented_columns}
          </div>
          <div className="mt-1 text-xs text-slate-500">
            {columnDictionary.unique_column_names} unique column names
          </div>
        </div>

        <div className="p-4 rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="text-xs font-medium text-slate-500">Verified Table Joins</div>
          <div className="mt-1 text-2xl font-bold text-slate-900">
            {relationshipsData.relationships.length} Links
          </div>
          <div className="mt-1 text-xs text-slate-500">99.1%–100% key match verified</div>
        </div>
      </section>

      {/* Position Groups */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900">
            The 5 Combine Position Groups (510 Prospects)
          </h2>
          <Link to="/glossary" className="text-xs font-semibold text-blue-600 hover:underline">
            What do these positions do? →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
          {competition_overview.position_groups.map((pg) => (
            <div
              key={pg.code}
              className="p-3.5 rounded-xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded font-mono font-bold text-xs bg-blue-50 text-blue-700 border border-blue-200">
                  {pg.code}
                </span>
                <span className="font-semibold text-slate-900 text-xs">{pg.name}</span>
              </div>
              <p className="mt-2 text-xs text-slate-600 line-clamp-3">{pg.focus}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Verified Dataset Inventory Table */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900">Competition Files (9)</h2>
          <Link to="/datasets" className="text-xs font-semibold text-blue-600 hover:underline">
            View plain-English file guide →
          </Link>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <th className="py-2.5 px-4">File</th>
                <th className="py-2.5 px-4">In Simple Words</th>
                <th className="py-2.5 px-4 text-right">Rows</th>
                <th className="py-2.5 px-4 text-right">Size</th>
                <th className="py-2.5 px-4">Evidence</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-xs">
              {fileInventory.files.map((f) => (
                <tr key={f.filename} className="hover:bg-slate-50">
                  <td className="py-2.5 px-4 font-mono font-semibold whitespace-nowrap">
                    <Link
                      to={`/tables/${f.table_id}`}
                      className="text-blue-600 hover:underline"
                    >
                      {f.filename}
                    </Link>
                  </td>
                  <td className="py-2.5 px-4 text-slate-600 max-w-md">
                    {SIMPLE_DATASET_EXPLANATIONS[f.filename] || f.purpose}
                  </td>
                  <td className="py-2.5 px-4 text-right font-mono text-slate-800 whitespace-nowrap">
                    {f.row_count !== null ? f.row_count.toLocaleString() : '—'}
                  </td>
                  <td className="py-2.5 px-4 text-right font-mono text-slate-600 whitespace-nowrap">
                    {f.listed_size_Formatted}
                  </td>
                  <td className="py-2.5 px-4 whitespace-nowrap">
                    <EvidenceBadge status={f.evidence_status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
