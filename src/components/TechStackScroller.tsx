import { useState } from "react";

interface TechItem {
  name: string;
  icon: string;
  invertInDark?: boolean;
}

const techStack: TechItem[] = [
  { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
  { name: "PyTorch", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg" },
  { name: "TensorFlow", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg" },
  { name: "Scikit-learn", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scikitlearn/scikitlearn-original.svg" },
  { name: "OpenCV", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg" },
  { name: "FastAPI", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg" },
  { name: "Flask", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg", invertInDark: true },
  { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg", invertInDark: true },
  { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
  { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
  { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
  { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
  { name: "Google Cloud", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg" },
  { name: "Firebase", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg" },
  { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
];

const TechBadgeItem = ({ tech }: { tech: TechItem }) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="flex items-center shrink-0 group px-2">
      {!imgFailed ? (
        <img
          src={tech.icon}
          alt={`${tech.name} logo`}
          decoding="async"
          width={20}
          height={20}
          onError={() => setImgFailed(true)}
          className={`w-5 h-5 mr-2.5 object-contain opacity-90 transition-transform duration-200 group-hover:scale-110 ${
            tech.invertInDark ? "dark:invert" : ""
          }`}
        />
      ) : (
        <span className="w-5 h-5 mr-2.5 rounded bg-accent/15 text-accent text-[10px] font-bold flex items-center justify-center">
          {tech.name.slice(0, 2)}
        </span>
      )}
      <span className="text-sm sm:text-base font-semibold text-foreground/85 whitespace-nowrap group-hover:text-foreground transition-colors">
        {tech.name}
      </span>
      <span className="ml-8 text-muted-foreground/40 select-none">•</span>
    </div>
  );
};

const TechStackScroller = () => {
  const looped = [...techStack, ...techStack];

  return (
    <section
      aria-label="Core engineering technologies"
      className="py-5 sm:py-6 border-y border-border/80 bg-card/70 dark:bg-card/40 backdrop-blur-md relative z-10 overflow-hidden"
    >
      <div className="max-w-full overflow-hidden relative">
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-background via-background/80 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-background via-background/80 to-transparent z-10 pointer-events-none" />

        <div className="flex items-center animate-scroll">
          {looped.map((tech, index) => (
            <TechBadgeItem key={`${tech.name}-${index}`} tech={tech} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStackScroller;
