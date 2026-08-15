import { useState } from "react";
import BracketColumn from "../components/BracketColumn";
import { useLocation } from "react-router-dom";
import { generateRoundOf32 } from "../utils/generateRoundOf32";
import { advanceWinner } from "../utils/advanceWinner";
import type { Match } from "../types/match";
import type { Team } from "../types/team";

function KnockoutStage() {
  const { state } = useLocation();

  const { groupData, thirdPlacedTeams } = state;

  const [roundOf32Matches, setRoundOf32Matches] = useState<Match[]>(
    generateRoundOf32(groupData, thirdPlacedTeams)
  );

  const [roundOf16Matches, setRoundOf16Matches] = useState<Match[]>(
    Array.from({ length: 8 }, (_, index) => ({
      id: `R16-${index + 1}`,
      home: null,
      away: null,
      winner: null,
    }))
  );

  const [quarterfinalMatches, setQuarterfinalMatches] = useState<Match[]>(
    Array.from({ length: 4 }, (_, index) => ({
      id: `QF-${index + 1}`,
      home: null,
      away: null,
      winner: null,
    }))
  );

  const [semifinalMatches, setSemifinalMatches] = useState<Match[]>(
    Array.from({ length: 2 }, (_, index) => ({
      id: `SF-${index + 1}`,
      home: null,
      away: null,
      winner: null,
    }))
  );

  const [finalMatches, setFinalMatches] = useState<Match[]>([
    {
      id: "FINAL",
      home: null,
      away: null,
      winner: null,
    },
  ]);

  const [bronzeMatches, setBronzeMatches] = useState<Match[]>([
    {
      id: "BRONZE",
      home: null,
      away: null,
      winner: null,
    },
  ]);

  function handleWinnerSelect(matchId: string, winner: Team) {
    // ─────────────────────────────
    // Round of 32
    // ─────────────────────────────
    if (matchId.startsWith("M")) {
      setRoundOf32Matches((prev) =>
        prev.map((match) =>
          match.id === matchId
            ? { ...match, winner }
            : match
        )
      );

      setRoundOf16Matches((prev) =>
        advanceWinner(prev, matchId, winner)
      );

      return;
    }

    // ─────────────────────────────
    // Round of 16
    // ─────────────────────────────
    if (matchId.startsWith("R16-")) {
      setRoundOf16Matches((prev) =>
        prev.map((match) =>
          match.id === matchId
            ? { ...match, winner }
            : match
        )
      );

      setQuarterfinalMatches((prev) =>
        advanceWinner(prev, matchId, winner)
      );

      return;
    }

    // ─────────────────────────────
    // Quarterfinals
    // ─────────────────────────────
    if (matchId.startsWith("QF-")) {
      setQuarterfinalMatches((prev) =>
        prev.map((match) =>
          match.id === matchId
            ? { ...match, winner }
            : match
        )
      );

      setSemifinalMatches((prev) =>
        advanceWinner(prev, matchId, winner)
      );

      return;
    }

    // ─────────────────────────────
    // Semifinals
    // ─────────────────────────────
    if (matchId.startsWith("SF-")) {
      setSemifinalMatches((prev) => {
        const updated = prev.map((match) =>
          match.id === matchId
            ? { ...match, winner }
            : match
        );

        const selectedMatch = updated.find(
          (match) => match.id === matchId
        );

        if (selectedMatch) {
          const loser =
            selectedMatch.home?.name === winner.name
              ? selectedMatch.away
              : selectedMatch.home;

          if (loser) {
            setBronzeMatches((prevBronze) => {
              const bronze = [...prevBronze];

              if (matchId === "SF-1") {
                bronze[0] = {
                  ...bronze[0],
                  home: loser,
                };
              } else if (matchId === "SF-2") {
                bronze[0] = {
                  ...bronze[0],
                  away: loser,
                };
              }

              return bronze;
            });
          }
        }

        return updated;
      });

      setFinalMatches((prev) =>
        advanceWinner(prev, matchId, winner)
      );

      return;
    }

    // ─────────────────────────────
    // Final
    // ─────────────────────────────
    if (matchId === "FINAL") {
      setFinalMatches((prev) =>
        prev.map((match) =>
          match.id === matchId
            ? { ...match, winner }
            : match
        )
      );

      return;
    }

    // ─────────────────────────────
    // Bronze Final
    // ─────────────────────────────
    if (matchId === "BRONZE") {
      setBronzeMatches((prev) =>
        prev.map((match) =>
          match.id === matchId
            ? { ...match, winner }
            : match
        )
      );

      return;
    }
  }

  return (
    <div className="knockout-page">

      {/* ═══════════════════════════════
          LEFT HALF
          R32 → R16 → QF → SF
          ═══════════════════════════════ */}

      <BracketColumn
        title="Round of 32"
        matches={roundOf32Matches.slice(0, 8)}
        onSelectWinner={handleWinnerSelect}
        round="round-r32"
      />

      <BracketColumn
        title="Round of 16"
        matches={roundOf16Matches.slice(0, 4)}
        onSelectWinner={handleWinnerSelect}
        round="round-r16"
      />

      <BracketColumn
        title="Quarterfinals"
        matches={quarterfinalMatches.slice(0, 2)}
        onSelectWinner={handleWinnerSelect}
        round="round-qf"
      />

      <BracketColumn
        title="Semifinals"
        matches={semifinalMatches.slice(0, 1)}
        onSelectWinner={handleWinnerSelect}
        round="round-sf"
      />

      {/* ═══════════════════════════════
          CENTER
          FINAL + BRONZE
          ═══════════════════════════════ */}

      <div className="center-section">

        <BracketColumn
          title="Final"
          matches={finalMatches}
          onSelectWinner={handleWinnerSelect}
          round="round-final"
        />

        <BracketColumn
          title="Bronze"
          matches={bronzeMatches}
          onSelectWinner={handleWinnerSelect}
          round="round-bronze"
        />

      </div>

      {/* ═══════════════════════════════
          RIGHT HALF
          SF → QF → R16 → R32
          ═══════════════════════════════ */}

      <BracketColumn
        title="Semifinals"
        matches={semifinalMatches.slice(1, 2)}
        onSelectWinner={handleWinnerSelect}
        round="round-sf"
      />

      <BracketColumn
        title="Quarterfinals"
        matches={quarterfinalMatches.slice(2, 4)}
        onSelectWinner={handleWinnerSelect}
        round="round-qf"
      />

      <BracketColumn
        title="Round of 16"
        matches={roundOf16Matches.slice(4, 8)}
        onSelectWinner={handleWinnerSelect}
        round="round-r16"
      />

      <BracketColumn
        title="Round of 32"
        matches={roundOf32Matches.slice(8, 16)}
        onSelectWinner={handleWinnerSelect}
        round="round-r32"
      />

    </div>
  );
}

export default KnockoutStage;