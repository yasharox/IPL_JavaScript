export default class IPLView {

    // Display the application heading.
    showHeading(title) {
        console.log("\n======================================");
        console.log(`       ${title}`);
        console.log("======================================\n");
    }

    // Display Map data as a formatted console table.
    showMap(title, data, firstColumn, secondColumn) {
        console.log(`\n${title}`);
        console.log("--------------------------------------");

        const rows = [...data.entries()].map(([key, value]) => ({
            [firstColumn]: key,
            [secondColumn]: value
        }));

        console.table(rows);
    }

    // Display the top 10 most economical bowlers.
    showEconomicalBowlers(bowlers) {
        console.log("\n4. Most Economical Bowlers (2015)");
        console.log("--------------------------------------");

        const rows = bowlers.slice(0, 10).map((bowler, index) => ({
            Rank: index + 1,
            Bowler: bowler.bowler,
            Runs: bowler.runs,
            LegalBalls: bowler.balls,
            Overs: bowler.overs.toFixed(1),
            Economy: bowler.economy.toFixed(2)
        }));

        console.table(rows);
    }

    // Display the toss winner analysis.
    showTossWinnerAnalysis(analysis) {
        console.log("\n5. Toss Winner Analysis");
        console.log("--------------------------------------");

        console.table([{
            "Decided Matches": analysis.totalMatches,
            "Toss Winner Also Won": analysis.tossWinnerAlsoWon,
            "Winning Percentage": `${analysis.percentage.toFixed(2)}%`
        }]);
    }

    // Display errors in a readable format.
    showError(error) {
        console.error("\nIPL Application Error:");
        console.error(error.message);
    }
}
