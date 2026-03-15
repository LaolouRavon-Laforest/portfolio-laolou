export type ProjectItem = {
  id: string;
  name: string;
  description: string;
  image: string;
  github?: string;
  technologie?: [string];
};

export type ProjectsData = {
  githubIcon: string;
  projects: ProjectItem[];
};
