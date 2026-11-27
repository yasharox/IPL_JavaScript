export default class IPLService {

    constructor(repository) {
        this.repository = repository;
    }

    // 1. Count the number of matches played in each season.
    async getMatchesPerSeason() {
        const matches = await this.repository.getMatches();

        return matches.reduce((counts, match) => {
            const season = match.season;
            counts.set(season, (counts.get(season) || 0) + 1);
            return counts;
        }, new Map());
    }

    // 2. Count the number of matches won by each team.
    async getWinsByTeam() {
        const matches = await this.repository.getMatches();

        return matches.reduce((wins, match) => {
            if (!match.winner) return wins;

            wins.set(
                match.winner,
                (wins.get(match.winner) || 0) + 1
            );

            return wins;
        }, new Map());
    }

    // 3. Calculate extra runs conceded by each bowling team in 2016.
    async getExtraRunsByTeam2016() {
        const matches = await this.repository.getMatches();

        const matchIds2016 = new Set(
            matches
                .filter(match => match.season === 2016)
                .map(match => match.id)
        );

        const extraRunsByTeam = new Map();

        for await (const delivery of this.repository.getDeliveries()) {
            if (!matchIds2016.has(delivery.matchId)) continue;

            const team = delivery.bowlingTeam;

            extraRunsByTeam.set(
                team,
                (extraRunsByTeam.get(team) || 0) + delivery.extraRuns
            );
        }

        return extraRunsByTeam;
    }

    // 4. Calculate the economy rate of bowlers in the 2015 season.
    async getEconomicalBowlers2015(minimumBalls = 60) {
        const matches = await this.repository.getMatches();

        const matchIds2015 = new Set(
            matches
                .filter(match => match.season === 2015)
                .map(match => match.id)
        );

        const bowlerStats = new Map();

        for await (const delivery of this.repository.getDeliveries()) {
            if (!matchIds2015.has(delivery.matchId)) continue;

            const bowler = delivery.bowler;

            if (!bowlerStats.has(bowler)) {
                bowlerStats.set(bowler, {
                    bowler,
                    runs: 0,
                    balls: 0
                });
            }

            const stats = bowlerStats.get(bowler);

            stats.runs += delivery.getBowlerRuns();

            if (delivery.isLegalDelivery()) {
                stats.balls++;
            }
        }

        return [...bowlerStats.values()]
            .filter(stats => stats.balls >= minimumBalls)
            .map(stats => ({
                ...stats,
                overs: stats.balls / 6,
                economy: stats.runs / (stats.balls / 6)
            }))
            .sort((a, b) => a.economy - b.economy);
    }

    // 5. Calculate how often the toss winner also won the match.
    async getTossWinnerAnalysis() {
        const matches = await this.repository.getMatches();

        const analysis = {
            totalMatches: 0,
            tossWinnerAlsoWon: 0,
            percentage: 0
        };

        for (const match of matches) {
            if (!match.tossWinner || !match.winner) continue;

            analysis.totalMatches++;

            if (match.tossWinner === match.winner) {
                analysis.tossWinnerAlsoWon++;
            }
        }

        analysis.percentage = analysis.totalMatches === 0
            ? 0
            : (analysis.tossWinnerAlsoWon / analysis.totalMatches) * 100;

        return analysis;
    }
}
