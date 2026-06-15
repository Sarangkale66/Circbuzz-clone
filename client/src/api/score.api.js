import api from "../lib/axios";

export const getScoreByMatchId = (match_id) => api.get(`/score/match/${match_id}`);