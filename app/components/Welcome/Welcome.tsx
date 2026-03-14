"use client";

import { WelcomeItem } from "@/types/welcome";
import { DataFetcherObj } from "@/utils/dataFetcherObj";
import WelcomeIcon from "./WelcomeItem";

const Welcome = () => (
  <DataFetcherObj<WelcomeItem> url="/api/content/welcome">
    {(welcome) => <WelcomeIcon welcome={welcome} />}
  </DataFetcherObj>
);

export default Welcome;
