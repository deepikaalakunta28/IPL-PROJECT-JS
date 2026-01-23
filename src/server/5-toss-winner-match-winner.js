function tossWinnerMatchWinner(matches) {
  const result = {};

  for (let i = 0; i < matches.length; i++) {
    const match = matches[i];

    if (!match.toss_winner || !match.winner) continue;

    if (match.toss_winner === match.winner) {
      const team = match.winner;

      if (result[team] === undefined) result[team] = 0;
      result[team]++;
    }
  }

  return result;
}

module.exports = tossWinnerMatchWinner;
