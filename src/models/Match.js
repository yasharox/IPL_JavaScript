export default class Match {
    constructor(data) {
        this.id = Number(data.id);
        this.season = Number(data.season);

        this.city = data.city;
        this.date = data.date;
        this.matchType = data.match_type;

        this.team1 = data.team1;
        this.team2 = data.team2;

        this.tossWinner = data.toss_winner;
        this.tossDecision = data.toss_decision;
        this.winner = data.winner;

        this.result = data.result;
        this.resultMargin = data.result_margin;
        this.playerOfMatch = data.player_of_match;
        this.venue = data.venue;

        this.umpire1 = data.umpire1;
        this.umpire2 = data.umpire2;
    }

    hasWinner() {
        return Boolean(this.winner);
    }

    hasTeam(teamName) {
        return this.team1 === teamName || this.team2 === teamName;
    }
}
