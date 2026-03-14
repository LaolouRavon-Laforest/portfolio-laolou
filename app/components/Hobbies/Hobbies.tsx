"use client";

import { HobbiesItem } from "@/types/hobbies";
import HobbyItem from "./HobbyItem";
import { DataFetcherTab } from "@/utils/dataFetcherTab";

const Hobbies = () => {
  return (
    <div className="hobbies-section">
      <h2>Mes Hobbies</h2>
      <div className="hobbies-divider"></div>

      <div className="hobbies-grid">
        <DataFetcherTab<HobbiesItem> url="/api/content/hobbies">
          {(hobbies) => (
            hobbies.map((hobby) => (
              <HobbyItem
                key={hobby.id}
                hobby={hobby}
              />
            ))
          )}
        </DataFetcherTab>
      </div>
    </div>
  );
};

export default Hobbies;