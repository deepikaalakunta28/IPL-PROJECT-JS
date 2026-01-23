function bestEconomySuperOvers(deliveries) {
  const runsConceded = {};
  const balls = {};

  for (let i = 0; i < deliveries.length; i++) {
    const d = deliveries[i];

    if (Number(d.is_super_over) !== 1) continue;

    const bowler = d.bowler;

    const wide = Number(d.wide_runs);
    const noball = Number(d.noball_runs);
    const bye = Number(d.bye_runs);
    const legbye = Number(d.legbye_runs);
    const penalty = Number(d.penalty_runs);

    const isLegalBall = (wide === 0 && noball === 0);

    const runs = Number(d.total_runs) - bye - legbye - penalty;

    if (runsConceded[bowler] === undefined) runsConceded[bowler] = 0;
    runsConceded[bowler] += runs;

    if (isLegalBall) {
      if (balls[bowler] === undefined) balls[bowler] = 0;
      balls[bowler] += 1;
    }
  }

  let bestBowler = "";
  let bestEconomy = Infinity;

  for (const bowler in runsConceded) {
    const b = balls[bowler] || 0;
    if (b === 0) continue;

    const economy = runsConceded[bowler] / (b / 6);

    if (economy < bestEconomy) {
      bestEconomy = economy;
      bestBowler = bowler;
    }
  }

  return {
    bowler: bestBowler,
    economy: Number(bestEconomy.toFixed(2)),
  };
}

module.exports = bestEconomySuperOvers;
