import {
  DndContext,
  closestCenter,
  type DragEndEvent,
} from "@dnd-kit/core";

import {
  SortableContext,
  verticalListSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable";

import DraggableTeam from "./DraggableTeam";
import type { Team } from "../types/team";

type Props = {
  teams: Team[];
  onReorder: (teams: Team[]) => void;
};

function ThirdPlaceCard({ teams, onReorder }: Props) {
  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over || active.id === over.id) return;

    const oldIndex = teams.findIndex(
      (team) => team.name === active.id
    );

    const newIndex = teams.findIndex(
      (team) => team.name === over.id
    );

    const newTeams = arrayMove(teams, oldIndex, newIndex);

    onReorder(newTeams);
  };

  return (
    <div className="third-place-card">
      <h2>🏅 Best Third-Placed Teams</h2>

      <DndContext
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={teams.map((team) => team.name)}
          strategy={verticalListSortingStrategy}
        >
          <ul>
            {teams.map((team, index) => (
              <DraggableTeam
                key={team.name}
                team={team}
                position={index + 1}
              />
            ))}
          </ul>
        </SortableContext>
      </DndContext>
    </div>
  );
}

export default ThirdPlaceCard;