"use client";

import AboutIcon from "./AboutIcon";
import { AboutItem } from "@/types/about";
import { DataFetcherObj } from "@/utils/dataFetcherObj";

const About = () => {
  return (
    <div className="about">
      <DataFetcherObj<AboutItem> url="/api/content/about">
        {(about) => <AboutIcon  about={about}/>}
      </DataFetcherObj>
    </div>
  );
};

export default About;