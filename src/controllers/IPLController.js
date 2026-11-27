// IPLController.js
// Controller connects the Service (logic) with the View (output).

export default class IPLController {

    // Constructor receives service and view objects.
    constructor(service, view) {
        this.service = service;
        this.view = view;
    }

    // Main function that executes all IPL analyses.
    async runAnalysis() {
        try {

            this.view.showHeading("IPL DATA ANALYSIS");

            // 1. Matches played in each season
            const matchesPerSeason =
                await this.service.getMatchesPerSeason();

            this.view.showMap(
                "1. Matches Played Per Season",
                matchesPerSeason,
                "Season",
                "Matches"
            );

            // 2. Matches won by each team
            const winsByTeam =
                await this.service.getWinsByTeam();

            this.view.showMap(
                "2. Matches Won By Each Team",
                winsByTeam,
                "Team",
                "Wins"
            );

            // 3. Extra runs conceded by teams in 2016
            const extraRuns =
                await this.service.getExtraRunsByTeam2016();

            this.view.showMap(
                "3. Extra Runs Conceded By Each Team (2016)",
                extraRuns,
                "Team",
                "Extra Runs"
            );

            // 4. Most economical bowlers in 2015
            const economicalBowlers =
                await this.service.getEconomicalBowlers2015();

            this.view.showEconomicalBowlers(economicalBowlers);

            // 5. Analysis: Did the toss winner also win the match?
            const tossAnalysis =
                await this.service.getTossWinnerAnalysis();

            this.view.showTossWinnerAnalysis(tossAnalysis);

        } catch (error) {

            // If an error occurs anywhere in the analysis,
            // the View displays the error.
            this.view.showError(error);
        }
    }
}