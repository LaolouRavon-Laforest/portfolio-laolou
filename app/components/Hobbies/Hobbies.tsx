import { HobbiesItem } from "@/types/hobbies";
import { useFetch } from "@/utils/useFetch";
import Spinner from "@/components/ui/Spinner";
import HobbyItem from "./HobbyItem";

const Hobbies = () => {
  const { data: hobbies, loading, error } =
    useFetch<HobbiesItem[]>("/api/content/hobbies");

  if (loading) {
    return (
      <div className="hobbies-loading">
        <Spinner />
        <p>Chargement des hobbies...</p>
      </div>
    );
  }

  if (error) {
    return <p className="hobbies-error">Erreur : {error}</p>;
  }

  if (!hobbies) return null;

  return (
    <div className="hobbies-section">
      <h2>Mes Hobbies</h2>
      <div className="hobbies-divider"></div>

      <div className="hobbies-grid">
        {hobbies.map((hobby, index) => (
          <HobbyItem key={index} hobby={hobby} />
        ))}
      </div>
    </div>
  );
};

export default Hobbies;