function highestDismissals(deliveries) {
  const pairCount = {};

  for (let i = 0; i < deliveries.length; i++) {
    const d = deliveries[i];

    if (!d.player_dismissed) continue;
    if (d.player_dismissed === "") continue;

    const kind = d.dismissal_kind;

    // ignore run out and retired hurt (common standard in this project)
    if (kind === "run out" || kind === "retired hurt" || kind === "obstructing the field") {
      continue;
    }

    const bowler = d.bowler;
    const batsmanOut = d.player_dismissed;

    const key = bowler + "->" + batsmanOut;

    if (pairCount[key] === undefined) pairCount[key] = 0;
    pairCount[key]++;
  }

  let maxKey = "";
  let maxCount = 0;

  for (const key in pairCount) {
    if (pairCount[key] > maxCount) {
      maxCount = pairCount[key];
      maxKey = key;
    }
  }

  const parts = maxKey.split("->");

  return {
    bowler: parts[0],
    batsman: parts[1],
    dismissals: maxCount,
  };
}

module.exports = highestDismissals;
