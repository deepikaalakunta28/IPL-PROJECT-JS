function matchesWonPerTeamPerYear(matches) {
  const result = {};

  for (let i = 0; i < matches.length; i++) {
    const match = matches[i];
    const winner = match.winner;

    if (!winner) continue;

    const year = new Date(match.date).getFullYear();

    if (result[year] === undefined) {
      result[year] = {};
    }

    if (result[year][winner] === undefined) {
      result[year][winner] = 1;
    } else {
      result[year][winner]++;
    }
  }

  return result;
}

module.exports = matchesWonPerTeamPerYear;
