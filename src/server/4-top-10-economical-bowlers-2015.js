function top10EconomicalBowlers2015(matches, deliveries) {
  const matchIds2015 = {};

  // collect match ids from 2015
  for (let i = 0; i < matches.length; i++) {
    const match = matches[i];
    const year = new Date(match.date).getFullYear();
    if (year === 2015) matchIds2015[match.id] = true;
  }

  const runsConceded = {};
  const ballsBowled = {};

  for (let i = 0; i < deliveries.length; i++) {
    const d = deliveries[i];

    if (!matchIds2015[d.match_id]) continue;

    const bowler = d.bowler;

    const wide = Number(d.wide_runs);
    const noball = Number(d.noball_runs);
    const bye = Number(d.bye_runs);
    const legbye = Number(d.legbye_runs);
    const penalty = Number(d.penalty_runs);

    // legal ball => not wide and not no-ball
    const isLegalBall = (wide === 0 && noball === 0);

    // runs conceded by bowler: total_runs - bye - legbye - penalty
    const runs = Number(d.total_runs) - bye - legbye - penalty;

    if (runsConceded[bowler] === undefined) runsConceded[bowler] = 0;
    runsConceded[bowler] += runs;

    if (isLegalBall) {
      if (ballsBowled[bowler] === undefined) ballsBowled[bowler] = 0;
      ballsBowled[bowler] += 1;
    }
  }

  // compute economy
  const economyArray = [];
  for (const bowler in runsConceded) {
    const balls = ballsBowled[bowler] || 0;
    if (balls === 0) continue;

    const overs = balls / 6;
    const economy = runsConceded[bowler] / overs;

    economyArray.push({ bowler: bowler, economy: Number(economy.toFixed(2)) });
  }

  // sort by economy asc (using loop sorting)
  for (let i = 0; i < economyArray.length; i++) {
    for (let j = i + 1; j < economyArray.length; j++) {
      if (economyArray[j].economy < economyArray[i].economy) {
        const temp = economyArray[i];
        economyArray[i] = economyArray[j];
        economyArray[j] = temp;
      }
    }
  }

  // take top 10
  const result = [];
  for (let i = 0; i < 10 && i < economyArray.length; i++) {
    result.push(economyArray[i]);
  }

  return result;
}

module.exports = top10EconomicalBowlers2015;
