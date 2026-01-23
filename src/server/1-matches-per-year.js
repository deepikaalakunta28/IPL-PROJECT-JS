function matchesPerYear(matches) {
  const result = {};

  for (let i = 0; i < matches.length; i++) {
    const match = matches[i];
    const year = new Date(match.date).getFullYear();

    if (result[year] === undefined) {
      result[year] = 1;
    } else {
      result[year]++;
    }
  }

  return result;
}

module.exports = matchesPerYear;
