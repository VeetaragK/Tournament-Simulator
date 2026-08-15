import type { Team } from "./team";

export type Match = {
  id: string;
  home: Team | null;
  away: Team | null;
  winner: Team | null;
};