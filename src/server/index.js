const fs = require("fs");
const path = require("path");
const csv = require("csv-parser");

const matchesPath = path.join(__dirname, "../data/matches.csv");
const deliveriesPath = path.join(__dirname, "../data/deliveries.csv");
const outputDir = path.join(__dirname, "../public/output");

// import functions
const matchesPerYear = require("./1-matches-per-year");
const matchesWonPerTeamPerYear = require("./2-matches-won-per-team-per-year");
const extraRunsConceded2016 = require("./3-extra-runs-conceded-2016");
const top10EconomicalBowlers2015 = require("./4-top-10-economical-bowlers-2015");
const tossWinnerMatchWinner = require("./5-toss-winner-match-winner");
const playerOfMatchPerSeason = require("./6-player-of-match-per-season");
const strikeRateBatsmanPerSeason = require("./7-strike-rate-batsman-per-season");
const highestDismissals = require("./8-highest-dismissals");
const bestEconomySuperOvers = require("./9-best-economy-super-overs");

// later you will import other functions too...

function readCSV(filePath) {
    return new Promise((resolve, reject) => {
        const results = [];
        fs.createReadStream(filePath)
            .pipe(csv())
            .on("data", (data) => results.push(data))
            .on("end", () => resolve(results))
            .on("error", (err) => reject(err));
    });
}

async function main() {
    if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir, { recursive: true });

    const matches = await readCSV(matchesPath);
    const deliveries = await readCSV(deliveriesPath);

    // 1
    const result1 = matchesPerYear(matches);
    fs.writeFileSync(
        path.join(outputDir, "matchesPerYear.json"),
        JSON.stringify(result1, null, 2)
    );

    // 2
    const result2 = matchesWonPerTeamPerYear(matches);
    fs.writeFileSync(
        path.join(outputDir, "matchesWonPerTeamPerYear.json"),
        JSON.stringify(result2, null, 2)
    );

    // 3
    const result3 = extraRunsConceded2016(matches, deliveries);
    fs.writeFileSync(
        path.join(outputDir, "extraRunsConceded2016.json"),
        JSON.stringify(result3, null, 2)
    );
    // 4
    const result4 = top10EconomicalBowlers2015(matches, deliveries);
    fs.writeFileSync(
        path.join(outputDir, "top10EconomicalBowlers2015.json"),
        JSON.stringify(result4, null, 2)
    );

    // 5
    const result5 = tossWinnerMatchWinner(matches);
    fs.writeFileSync(
        path.join(outputDir, "tossWinnerMatchWinner.json"),
        JSON.stringify(result5, null, 2)
    );

    // 6
    const result6 = playerOfMatchPerSeason(matches);
    fs.writeFileSync(
        path.join(outputDir, "playerOfMatchPerSeason.json"),
        JSON.stringify(result6, null, 2)
    );

    // 7 (Example batsman: V Kohli)
    const result7 = strikeRateBatsmanPerSeason(matches, deliveries, "V Kohli");
    fs.writeFileSync(
        path.join(outputDir, "strikeRateVkohliPerSeason.json"),
        JSON.stringify(result7, null, 2)
    );

    // 8
    const result8 = highestDismissals(deliveries);
    fs.writeFileSync(
        path.join(outputDir, "highestDismissals.json"),
        JSON.stringify(result8, null, 2)
    );

    // 9
    const result9 = bestEconomySuperOvers(deliveries);
    fs.writeFileSync(
        path.join(outputDir, "bestEconomySuperOvers.json"),
        JSON.stringify(result9, null, 2)
    );


    console.log("All JSON files generated in src/public/output ✅");
}

main();
