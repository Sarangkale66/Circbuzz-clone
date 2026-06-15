import { useQuery } from "@tanstack/react-query"
import { getPlayer } from "../../api/player.api.js"
import { useEffect } from "react";
import PlayerCard from "../../components/PlayerCard.jsx";

const Player = () => {
  const { data } = useQuery({
    queryKey:["player"],
    queryFn: getPlayer
  });
  
  useEffect(() => {
    console.log(data);
  },[data]);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-10">
      {data?.data?.data?.map((player) => (
        <PlayerCard
          key={player._id}
          player={player}
        />
      ))}
    </div>
  )
}

export default Player
