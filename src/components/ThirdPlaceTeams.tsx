import type { Team } from "../types/team";

type Props = {
  teams: Team[];
};

function ThirdPlaceTeams({ teams }: Props) {
  return (
    <div className="third-place-card">
      <h2>🏅 Best Third-Placed Teams</h2>
      <hr />

        <p>
            <strong>Top 8 qualify for the Round of 32</strong>
        </p>

      <ul>
        {teams.map((team) => (
          <li key={team.name}>
            {team.flag} {team.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ThirdPlaceTeams;