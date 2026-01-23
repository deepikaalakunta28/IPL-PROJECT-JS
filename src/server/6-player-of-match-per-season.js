function playerOfMatchPerSeason(matches) {
  const seasonPlayerCount = {};

  // count awards per season
  for (let i = 0; i < matches.length; i++) {
    const match = matches[i];
    const season = match.season;
    const player = match.player_of_match;

    if (!season || !player) continue;

    if (seasonPlayerCount[season] === undefined) {
      seasonPlayerCount[season] = {};
    }

    if (seasonPlayerCount[season][player] === undefined) {
      seasonPlayerCount[season][player] = 0;
    }

    seasonPlayerCount[season][player]++;
  }

  // find max per season
  const result = {};
  for (const season in seasonPlayerCount) {
    let maxPlayer = "";
    let maxCount = 0;

    for (const player in seasonPlayerCount[season]) {
      const count = seasonPlayerCount[season][player];
      if (count > maxCount) {
        maxCount = count;
        maxPlayer = player;
      }
    }

    result[season] = { player: maxPlayer, awards: maxCount };
  }

  return result;
}

module.exports = playerOfMatchPerSeason;
