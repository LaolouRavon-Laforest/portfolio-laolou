"use client";

import Image from "next/image";
import CvButtons from "./CvButtons";
import AboutText from "./AboutText";
import { AboutItem } from "@/types/about";
import { DataFetcherObj } from "@/utils/dataFetcherObj";

const About = () => {
  return (
    <div className="about">
      <DataFetcherObj<AboutItem> url="/api/content/about">
        {(about) => (
          <>
            <h1>{about.title}</h1>

            <div className="about-content">
              <Image
                src={about.photo}
                alt={about.title}
                width={250}
                height={250}
              />

              <div className="about-text">
                <AboutText description={about.description} />
                <CvButtons cv={about.cv} />
              </div>
            </div>
          </>
        )}
      </DataFetcherObj>
    </div>
  );
};

export default About;