export const SIMPLE_DATASET_EXPLANATIONS: Record<string, string> = {
  'players.csv':
    'The player ID card table for all 510 rookies (2023–2025 classes). Each row is one player, showing their name, NFL position, college, birthday, and draft pick (or blank if undrafted).',
  'combine_results.csv':
    'The official pre-NFL Scouting Combine scorecard for all 510 players. It records body measurements (height, weight, hand size, arm length, wingspan), sprint/jump scores, and official NFL athleticism & draft grades.',
  'combine_tracking.csv':
    'Sensor recordings from 6,310 pre-NFL Combine workout drills (463,189 rows). It records location, speed, acceleration, and direction 10 times every second—and includes both PLAYER and thrown BALL rows.',
  'player_career_successes.csv':
    'The scoreboard of how much each of the 510 players played and succeeded in the NFL: total snaps played, games active, games started, All-Pro honors, and Pro Bowl selections.',
  'games.csv':
    'A master schedule of 1,002 NFL games across 2023, 2024, and 2025 (816 Regular Season, 147 Preseason, and 39 Playoffs), listing the season, week, and home/visiting teams.',
  'player_play.csv':
    'Detailed play-by-play report card (314,197 rows, 64 columns). Each row shows what one of our cohort players did on one play—including routes, receiver separation, pass-rush get-off, pressure allowed, tackles, and win probability.',
  'game_tracking_2023.csv':
    '10-frames-per-second sensor tracking from real 2023 NFL games (3.67 million rows across 156 cohort players). Tracks only our rookie cohort players, not all 22 players on the field.',
  'game_tracking_2024.csv':
    '10-frames-per-second sensor tracking from real 2024 NFL games (7.83 million rows across 318 cohort players). Tracks only our rookie cohort players.',
  'game_tracking_2025.csv':
    '10-frames-per-second sensor tracking from real 2025 NFL games (11.16 million rows across 448 cohort players). Tracks only our rookie cohort players.',
};

export interface BeginnerTerm {
  term: string;
  group: 'Football Basics' | 'Player Positions' | 'Workout Drills' | 'Sensor & Data Terms';
  simple_explanation: string;
  real_world_analogy: string;
}

export const BEGINNER_NFL_GUIDE: BeginnerTerm[] = [
  {
    term: 'NFL (National Football League)',
    group: 'Football Basics',
    simple_explanation:
      'The top professional American football league in the United States, made up of 32 teams. Seasons include Preseason (PRE), Regular Season (REG), and Playoffs (POST).',
    real_world_analogy: 'Like the Premier League in soccer or the NBA in basketball.',
  },
  {
    term: 'The Draft, Prospects & UDFAs',
    group: 'Football Basics',
    simple_explanation:
      'Every spring, top college players enter the NFL Draft (7 rounds). Players who are not picked in Rounds 1–7 can still sign with teams as Undrafted Free Agents (UDFAs)—127 of the 510 players in this dataset are UDFAs.',
    real_world_analogy: 'Like companies hiring university graduates during annual campus recruiting (drafted) vs. open applications afterward (UDFA).',
  },
  {
    term: 'NFL Scouting Combine',
    group: 'Football Basics',
    simple_explanation:
      'A 1-week physical testing event before the Draft where college players get measured (height, weight, arm length, hand size) and run sprints, jumps, and position drills in front of NFL coaches.',
    real_world_analogy:
      'A standardized physical exam and fitness interview before teams decide who to hire.',
  },
  {
    term: 'A "Play" & "Ball Snap"',
    group: 'Football Basics',
    simple_explanation:
      'Unlike soccer where play is continuous, American football is broken into short ~5-second bursts of action called "plays" (or "snaps"). Every play starts at `ball_snap` when the ball is handed back to start the action.',
    real_world_analogy: 'Like a single point or rally in tennis or volleyball.',
  },
  {
    term: 'Line of Scrimmage & Downs',
    group: 'Football Basics',
    simple_explanation:
      'The imaginary line across the field where the ball sits before a play starts. The attacking team gets 4 tries ("downs") to advance the ball 10 yards (`yards_to_go`).',
    real_world_analogy: 'Having 4 turns to move the starting line forward by 10 yards.',
  },
  {
    term: 'Route & Separation',
    group: 'Football Basics',
    simple_explanation:
      'A "route" (`route_ran`) is a planned sprint path an attacking player runs to shake off a defender. "Separation" (`separation_at_pass_forward`) is how many yards of open space they created from the nearest defender when the pass is thrown.',
    real_world_analogy: 'A choreographed sprint path designed to create open space to catch a pass.',
  },
  {
    term: 'Sack, Pressure & Get-Off',
    group: 'Football Basics',
    simple_explanation:
      'When a defender chases the thrower (Quarterback), forcing them to rush their throw is a "pressure," and tackling them before they throw is a "sack." "Get-off" (`player_get_off`) is how fast the defender crosses the starting line after the snap.',
    real_world_analogy: 'A defender bursting off the starting blocks to disrupt the thrower.',
  },
  {
    term: 'WR — Wide Receiver (107 players)',
    group: 'Player Positions',
    simple_explanation:
      'Fast, agile attacking players who line up near the edges of the field. Their main job is to sprint downfield, make sharp turns, and catch passes.',
    real_world_analogy: 'Like a fast winger in soccer whose job is to outrun defenders.',
  },
  {
    term: 'TE — Tight End (42 players)',
    group: 'Player Positions',
    simple_explanation:
      'A hybrid attacking player who is both big enough to block defenders and fast enough to run routes and catch passes.',
    real_world_analogy: 'An all-rounder who combines strength and catching ability.',
  },
  {
    term: 'DB — Defensive Back (122 players)',
    group: 'Player Positions',
    simple_explanation:
      'Fast defensive players (Cornerbacks `CB` and Safeties `FS`/`SS`) whose job is to shadow Wide Receivers and Tight Ends, running backward and turning quickly to stop catches.',
    real_world_analogy: 'A one-on-one defender guarding the opposing team’s fastest scorer.',
  },
  {
    term: 'OL — Offensive Linemen (121 players)',
    group: 'Player Positions',
    simple_explanation:
      'The largest players on offense (Tackles `T`, Guards `G`, Centers `C`, often 300+ lbs) who form a protective wall to block defenders and keep the thrower safe.',
    real_world_analogy: 'Bodyguards protecting the player with the ball.',
  },
  {
    term: 'DL — Defensive Linemen (118 players)',
    group: 'Player Positions',
    simple_explanation:
      'Powerful, explosive defenders (Defensive Ends `DE`, Defensive Tackles `DT`, Edge rushers) who try to burst past the Offensive Linemen to tackle the ball carrier or sack the thrower.',
    real_world_analogy: 'Wrecking balls trying to break through the protective wall in under 2 seconds.',
  },
  {
    term: '40-Yard Dash (`forty`) & 10-Yard Split (`ten_yd_split`)',
    group: 'Workout Drills',
    simple_explanation:
      'A straight 40-yard sprint (~36.5 meters). The `ten_yd_split` measures just the first 10 yards to capture explosive starting burst.',
    real_world_analogy: 'Testing a car’s 0-to-60 mph acceleration vs. its top highway speed.',
  },
  {
    term: '3-Cone (`three_cone`) & Short Shuttle (`short_shuttle`)',
    group: 'Workout Drills',
    simple_explanation:
      'Agility cone drills where players sprint, slam on the brakes, and weave tightly around cones. Over 60% of prospects skip these stopwatch tests—which is why sensor tracking during on-field skill drills is so valuable!',
    real_world_analogy: 'Testing how well a sports car brakes and handles tight hairpin turns.',
  },
  {
    term: '10 Hz Sensor Tracking (Next Gen Stats)',
    group: 'Sensor & Data Terms',
    simple_explanation:
      'Optical/sensor tracking that records a player’s exact `(x, y)` field position, speed (`s`), acceleration (`a`), and direction (`dir`) 10 times every second (every 0.10 seconds).',
    real_world_analogy: 'High-precision sports GPS taking 10 snapshots per second.',
  },
  {
    term: 'Orientation (`o`) vs. Direction (`dir`)',
    group: 'Sensor & Data Terms',
    simple_explanation:
      '`o` (body orientation, available only in live game tracking) is the direction a player’s chest is facing (0–360°), while `dir` (available in both Combine and game tracking) is the angle their body is actually moving.',
    real_world_analogy: 'Looking north while running backward toward the south.',
  },
];
