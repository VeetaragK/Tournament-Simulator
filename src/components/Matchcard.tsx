import type { Team } from "../types/team";
import ReactCountryFlag from "react-country-flag";
import type { Match } from "../types/match";
type MatchCardProps = {
    match: Match;
    onSelectWinner: (matchId: string, winner: Team) => void;
};

function MatchCard({ match, onSelectWinner }: MatchCardProps) {
  return (
    
    <div className="match-card">
      <p className="match-title">{match.id}</p>

      <div
        className={`team-slot ${
          match.winner
            ? match.winner.name === match.home?.name
              ? "winner"
              : "eliminated"
            : ""
        }`}
        onClick={() => match.home && onSelectWinner(match.id, match.home)}
      >
        {match.home ? (
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <ReactCountryFlag
              countryCode={match.home.flag.toUpperCase()}
              svg
              style={{
                width: "24px",
                height: "24px",
              }}
            />
            <span>{match.home.name}</span>
          </div>
        ) : (
          "Awaiting Team"
        )}
      </div>

      <div
        className={`team-slot ${
          match.winner
            ? match.winner.name === match.away?.name
              ? "winner"
              : "eliminated"
            : ""
        }`}
        onClick={() => match.away && onSelectWinner(match.id, match.away)}
      >
        {match.away ? (
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <ReactCountryFlag
              countryCode={match.away.flag.toUpperCase()}
              svg
              style={{
                width: "24px",
                height: "24px",
              }}
            />
            <span>{match.away.name}</span>
          </div>
        ) : (
          "Awaiting Team"
        )}
      </div>
    </div>
  );
}

export default MatchCard;