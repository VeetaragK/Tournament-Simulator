import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import ReactCountryFlag from "react-country-flag";

type Team = {
    name: string;
    flag: string;
};

type DraggableTeamProps = {
    team: Team;
    position: number;
};  

function DraggableTeam({ team, position }: DraggableTeamProps){
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({
      id: team.name,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <li
      ref={setNodeRef}
      style={style}
      className={`team-item rank-${position}`}
      {...attributes}
      {...listeners}
    >
      <div className="team-content">
        <span className="position">{position}.</span>

        <ReactCountryFlag
          countryCode={team.flag}
          svg
          style={{
            width: "24px",
            height: "24px",
          }}
        />

        <span className="team-name">{team.name}</span>
      </div>

      <span className="drag-handle">⋮⋮</span>
    </li>
  );
}

export default DraggableTeam;