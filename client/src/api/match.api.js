import api from "../lib/axios.js";

export const getMatchesBySeriesId = (series_id) => api.get(`/match/series/${series_id}`);
export const getMatches = () => api.get(`/match`);
export const getMatchById = (match_id) => api.get(`/match/${match_id}`);