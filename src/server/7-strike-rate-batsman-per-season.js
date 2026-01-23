function strikeRateBatsmanPerSeason(matches, deliveries, batsmanName) {
  const matchSeasonMap = {};

  // match_id -> season
  for (let i = 0; i < matches.length; i++) {
    matchSeasonMap[matches[i].id] = matches[i].season;
  }

  const runsPerSeason = {};
  const ballsPerSeason = {};

  for (let i = 0; i < deliveries.length; i++) {
    const d = deliveries[i];

    if (d.batsman !== batsmanName) continue;

    const season = matchSeasonMap[d.match_id];
    if (!season) continue;

    const wide = Number(d.wide_runs);

    // Runs scored by batsman
    const runs = Number(d.batsman_runs);

    if (runsPerSeason[season] === undefined) runsPerSeason[season] = 0;
    runsPerSeason[season] += runs;

    // Ball counted only if not wide
    if (wide === 0) {
      if (ballsPerSeason[season] === undefined) ballsPerSeason[season] = 0;
      ballsPerSeason[season] += 1;
    }
  }

  // strike rate = (runs/balls)*100
  const result = {};
  for (const season in runsPerSeason) {
    const balls = ballsPerSeason[season] || 0;
    if (balls === 0) continue;

    const sr = (runsPerSeason[season] / balls) * 100;
    result[season] = Number(sr.toFixed(2));
  }

  return result;
}

module.exports = strikeRateBatsmanPerSeason;
