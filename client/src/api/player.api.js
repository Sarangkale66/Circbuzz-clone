import api from "../lib/axios";

export const getPlayer = () => api.get("/player");
export const getPlayerByTeamId =(team_id)=> api.get(`/player/${team_id}`);