export type ProjectItem = {
  id: string;
  name: string;
  description: string;
  image: string;
  github?: string;
};

export type ProjectsData = {
  githubIcon: string;
  projects: ProjectItem[];
};
