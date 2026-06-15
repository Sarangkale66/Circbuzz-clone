import { getSeries } from "../../api/series.api.js";
import { useQuery } from "@tanstack/react-query"
import SeriesCard from "../../components/SeriesCard.jsx";

const Home = () => {
  const { data } = useQuery({ 
    queryKey: ['series'],  
    queryFn: getSeries,
    retry: false
  });
  
  return (
    <div className="p-10">
      { data && data?.data && data?.data?.data && data?.data?.data.map((data)=> <SeriesCard series={data} />) }
    </div>
  )
}

export default Home
