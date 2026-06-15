import { useQuery } from "@tanstack/react-query";
import { getMatches, getMatchesBySeriesId } from "../../api/match.api.js";
import { useParams } from "react-router";
import MatchCard from "../../components/MatchCard.jsx";

const Matches = () => {
  const { seriesId } = useParams();

  const { data } = useQuery({
    queryKey: ["series_matches", seriesId],
    queryFn: () => (seriesId) ? getMatchesBySeriesId(seriesId) : getMatches(),
    retry: true,
  });

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-10">
     {data?.data?.data?.map((match) => (
       <MatchCard
         key={match._id}
         match={match}
       />
     ))}
    </div>
  );
};

export default Matches;