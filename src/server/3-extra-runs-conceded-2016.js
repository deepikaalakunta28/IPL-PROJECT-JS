function extraRunsConceded2016(matches, deliveries) {
  const matchIds2016 = {};
  const result = {};
  // collect match ids from 2016
  for (let i = 0; i < matches.length; i++) {
    const match = matches[i];
    const year = new Date(match.date).getFullYear();
    if (year === 2016) {
      matchIds2016[match.id] = true;
    }
  }
  // sum extra runs per bowling team
  for (let i = 0; i < deliveries.length; i++) {
    const delivery = deliveries[i];
    if (!matchIds2016[delivery.match_id]) continue;
    const team = delivery.bowling_team;
    const extra = Number(delivery.extra_runs);
    if (result[team] === undefined) result[team] = 0;
    result[team] += extra;
  }
  return result;
}
module.exports = extraRunsConceded2016;
