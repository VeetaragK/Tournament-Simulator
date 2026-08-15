import {
  DndContext,
  closestCenter
} from "@dnd-kit/core";

import {
  SortableContext,
  verticalListSortingStrategy
} from "@dnd-kit/sortable";

import DraggableTeam from "./DraggableTeam";
import { arrayMove } from "@dnd-kit/sortable";
import type { DragEndEvent } from "@dnd-kit/core";

type Team = {
    name: string;
    flag: string;
};

type GroupCardsProps = {
    id: string;
    groupName: string;
    teams: Team[];
    onReorder?: (groupId: string, teams: Team[]) => void;
};

function GroupCards({ id, groupName, teams, onReorder }: GroupCardsProps){
    const handleDragEnd = (event: DragEndEvent) => {
        console.log("DRAG END", event);

        const { active, over } = event;

        if (!over || active.id === over.id) {
            return;
        }

        const oldIndex = teams.findIndex(
            team => team.name === active.id
        );

        const newIndex = teams.findIndex(
            team => team.name === over.id
        );
        const newTeams = arrayMove(teams, oldIndex, newIndex);

        onReorder?.(id, newTeams);
    };
    return (
        <div className="group-card">
            <div>
                <h2>{groupName}</h2>

                <DndContext
                    onDragStart={() => console.log("DRAG START")}
                    collisionDetection={closestCenter}
                    onDragEnd={handleDragEnd}
                >
                    <SortableContext
                        items={teams.map(team => team.name)}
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
        </div>
    );
}

export default GroupCards;