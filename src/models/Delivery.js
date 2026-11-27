export default class Delivery {
    constructor(data) {
        this.matchId = Number(data.match_id);
        this.inning = Number(data.inning);
        this.over = Number(data.over);
        this.ball = Number(data.ball);

        this.battingTeam = data.batting_team;
        this.bowlingTeam = data.bowling_team;
        this.batsman = data.batsman;
        this.bowler = data.bowler;

        this.batsmanRuns = Number(data.batsman_runs || 0);
        this.extraRuns = Number(data.extra_runs || 0);
        this.totalRuns = Number(data.total_runs || 0);

        this.wideRuns = Number(data.wide_runs || 0);
        this.noballRuns = Number(data.noball_runs || 0);
        this.byeRuns = Number(data.bye_runs || 0);
        this.legbyeRuns = Number(data.legbye_runs || 0);
        this.penaltyRuns = Number(data.penalty_runs || 0);

        this.playerDismissed = data.player_dismissed;
        this.dismissalKind = data.dismissal_kind;
    }

    // Wides and no-balls are not counted as legal deliveries.
    isLegalDelivery() {
        return this.wideRuns === 0 && this.noballRuns === 0;
    }

    // Exclude byes, leg-byes and penalty runs from bowler's conceded runs.
    getBowlerRuns() {
        return this.totalRuns - this.byeRuns - this.legbyeRuns - this.penaltyRuns;
    }
}
