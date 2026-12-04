import React from 'react';
import { EvidenceBadge } from '../components/EvidenceBadge';

export const MethodologyPage: React.FC = () => {
  const cards = [
    {
      title: '1. Right-Censoring Across 2023–2025 Draft Cohorts',
      status: 'Verified from data' as const,
      body: '2023 draftees (160 players) have up to 3 NFL seasons (51 regular-season games), 2024 draftees (177 players) have 2 seasons, and 2025 rookies (173 players) have 1 season. Always normalize cumulative metrics in `player_career_successes.csv` by eligible seasons (`2026 - draft_year`).',
    },
    {
      title: '2. Draft-Capital Selection & UDFA Survivorship Bias',
      status: 'Verified from data' as const,
      body: 'Of the 510 cohort prospects, 383 were drafted (Rounds 1–7) and 127 (24.9%) are Undrafted Free Agents (`draft_round` is null), while 13 prospects never logged a play in `player_play.csv`. Evaluate Combine sensor traits conditional on `draft_overall_pick` and `ngs_final_score`.',
    },
    {
      title: '3. Cohort-Only Tracking & Preseason Filtering',
      status: 'Verified from data' as const,
      body: '`game_tracking_2023/2024/2025.csv` tracks ONLY the 510 rookie cohort prospects—NOT all 22 players on the field. Use `player_play.csv` for separation (`separation_at_pass_forward`) and join `games.csv` to exclude the 147 preseason (`season_type == "PRE"`) games.',
    },
    {
      title: '4. Essential Tracking Hygiene Before Modeling',
      status: 'Verified from data' as const,
      body: 'Filter `entity_type == "PLAYER"` in `combine_tracking.csv` (to remove 32,095 thrown `BALL` rows), note that orientation `o` exists only in `game_tracking_*.csv`, sanitize 82 negative-`a` rows in `game_tracking_2025.csv`, and standardize Rams `LA` -> `LAR`.',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Research Methodology, Bias Mitigation & Limitations
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Verified statistical and engineering guidelines for analyzing the 510-player 2023–2025 cohort.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {cards.map((c) => (
          <div
            key={c.title}
            className="p-5 rounded-xl border border-slate-200 bg-white shadow-sm space-y-2"
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-bold text-slate-900">{c.title}</h2>
              <EvidenceBadge status={c.status} />
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{c.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
