"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { Card, Categories, projects, ProjectsDialog } from "@/components";
import Image from "next/image";
import type { CategoryKey } from "@/types";

const Projects = () => {
  const t = useTranslations("projects");
  const [activeCategory, setActiveCategory] = useState<CategoryKey>("all");
  const [selectedProject, setSelectedProject] = useState<
    (typeof projects)[0] | null
  >(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "all") return projects;
    return projects.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  const openModal = (project: (typeof projects)[number]) => {
    setSelectedProject(project);
  };

  return (
    <article>
      <p>{"// SELECTED WORK"}</p>
      <h2>{t("title")}</h2>
      <Categories
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />
      <div>
        {filteredProjects.map((item) => (
          <Card
            key={item.id}
            variant="project"
            title="View More"
            onClick={() => openModal(item)}
          >
            <div>
              <Image
                src={item.img}
                alt={t(`items.${item.key}.title`)}
                width={1200}
                height={750}
              />
              <div>
                <span>
                  {item.project}
                </span>
                <span>
                  {t(`items.${item.key}.category`)}
                </span>
              </div>
            </div>
            <div>
              <h3>
                {t(`items.${item.key}.title`)}
              </h3>
              <p>
                {t(`items.${item.key}.description`)}
              </p>
              <div>
                {item.technologies.map((tech) => (
                  <span key={tech}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {selectedProject && (
        <ProjectsDialog
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </article>
  );
};

export default Projects;
