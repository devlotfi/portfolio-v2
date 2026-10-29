import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Skeleton } from "@heroui/react";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { faGlobe } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { ProjectType } from "../types/project";

interface Props {
  project: ProjectType;
}

export default function Project({ project }: Props) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [thumbnailLoaded, setThumbnailLoaded] = useState(false);

  // Runs on mount and whenever the source changes. Also covers cached
  // images that finished loading before React attached onLoad.
  useEffect(() => {
    const img = imgRef.current;
    setThumbnailLoaded(!!img && img.complete && img.naturalWidth > 0);
  }, [project.thumbnail]);

  return (
    <motion.div
      initial={{
        y: 50,
        opacity: 0,
      }}
      whileInView={{
        y: 0,
        opacity: 1,
      }}
      transition={{
        duration: 0.7,
        ease: "easeInOut",
      }}
      className="flex flex-col gap-1 w-full max-w-screen-md p-[1rem] rounded-lg bg-background-light-100 dark:bg-background-dark-100 card-outline-light dark:card-outline-dark"
    >
      <div className="flex flex-col">
        <div className="flex h-[3rem] gap-3 items-center">
          <img className="h-[1.5rem]" src={project.logo} alt="project-logo" />
          <div className="flex !font-['Roboto_Serif'] text-[14pt] font-bold">
            {project.title}
          </div>
        </div>
      </div>

      <div className={`relative ${thumbnailLoaded ? "" : "min-h-[10rem]"}`}>
        {!thumbnailLoaded && (
          <Skeleton className="absolute inset-0 rounded-md" />
        )}
        <img
          ref={imgRef}
          className={`flex w-full rounded-md border border-divider hover:mask-none transition-opacity duration-500 ${
            thumbnailLoaded ? "opacity-100" : "opacity-0"
          }`}
          style={{
            maskImage: "linear-gradient(to bottom, #fff, transparent)",
          }}
          src={project.thumbnail}
          alt="thumbnail"
          onLoad={() => setThumbnailLoaded(true)}
        />
      </div>

      <div className="flex flex-1 text-[9pt]">{project.description}</div>

      <div className="flex gap-3 justify-between items-center">
        <div className="flex gap-3">
          <a href={project.repository} target="_blank">
            <FontAwesomeIcon
              className="text-[20pt] text-foreground hover:text-accent duration-300 transition-[color] cursor-pointer"
              icon={faGithub}
            ></FontAwesomeIcon>
          </a>
          {project.website ? (
            <a href={project.website} target="_blank">
              <FontAwesomeIcon
                className="text-[20pt] text-foreground hover:text-accent duration-300 transition-[color] cursor-pointer"
                icon={faGlobe}
              ></FontAwesomeIcon>
            </a>
          ) : null}
        </div>
      </div>
    </motion.div>
  );
}
