import type { ProjectType } from "../type";
import { ProjectPanel } from "./projects-panel";

export const ProjectsLoop = ({ projects }: { projects: ProjectType[] }) => (
  <div className="w-full text-left text-white">
    {projects.map((item, i) => (
      <ProjectPanel key={item.id} item={item} index={i} />
    ))}
  </div>
);
