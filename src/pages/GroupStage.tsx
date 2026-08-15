import { useState } from "react";
import GroupCards from "../components/groupCard";
import Header from "../components/Header";
import { groups } from "../data/groups";
import ThirdPlaceCard from "../components/ThirdPlaceCard";
import type { Team } from "../types/team";
import { useNavigate } from "react-router-dom";

function GroupStage() {
  const navigate = useNavigate();

  const [groupData, setGroupData] = useState(groups);

  const [thirdPlacedTeams, setThirdPlacedTeams] = useState(
    groups.map(group => group.teams[2])
  );

  const handleReorder = (groupId: string, newTeams: Team[]) => {
    const updatedGroups = groupData.map(group =>
      group.id === groupId
        ? { ...group, teams: newTeams }
        : group
    );

    setGroupData(updatedGroups);

    setThirdPlacedTeams(
      updatedGroups.map(group => group.teams[2])
    );
  };

  const handleThirdPlaceReorder = (teams: Team[]) => {
    setThirdPlacedTeams(teams);
  };

  return (
    <div>
      <Header />

      <div className="groups-container">
        {groupData.map(group => (
          <GroupCards
            key={group.id}
            id={group.id}
            groupName={group.groupName}
            teams={group.teams}
            onReorder={handleReorder}
          />
        ))}
      </div>

      <ThirdPlaceCard
        teams={thirdPlacedTeams}
        onReorder={handleThirdPlaceReorder}
      />

      <button
        className="generate-btn"
        onClick={() => navigate("/knockout", {
          state: {
            groupData,
            thirdPlacedTeams,
          },
        })}
      >
        Generate Round of 32 →
      </button>
    </div>
  );
}

export default GroupStage;