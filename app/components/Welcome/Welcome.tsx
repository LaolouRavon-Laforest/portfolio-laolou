import { WelcomeItem } from "@/types/welcome";
import { DataFetcherObj } from "@/utils/dataFetcherObj";

const Welcome = () => (
  <DataFetcherObj<WelcomeItem> url="/api/content/welcome">
    {(welcome) => (
      <div className="welcome">
        <h1>{welcome.name}</h1>
        <hr />
        <h2>{welcome.title}</h2>
        <img src={welcome.photo} alt={welcome.name} />
      </div>
    )}
  </DataFetcherObj>
);

export default Welcome;
