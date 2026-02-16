import { Github, Linkedin } from "lucide-react";
import profilePhoto from "@/assets/profile-photo.jpg";

const techStack = [
  {
    name: "HTML",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  },
  {
    name: "CSS",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  },
  {
    name: "JavaScript",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  },
  {
    name: "TypeScript",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
  },
  {
    name: "React",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },
  {
    name: "Java",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
  },
  {
    name: "Spring",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg",
  },
  {
    name: "SQL",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
  },
  {
    name: "Git",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  }
];

const Hero = () => {
    return (
        <section id="home" className="min-h-screen flex items-center pt-16">
            <div className="max-w-6xl mx-auto px-6 w-full">
                <div className="flex flex-col-reverse md:flex-row items-center gap-12 md:gap-16">
                    <div className="flex-1 text-center md:text-left">
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4">
                            Full-Stack{" "}
                            <span className="text-primary">Java</span> ☕
                        </h1>
                        <p className="text-muted-foreground text-lg max-w-lg mb-6">
                            Olá, sou{" "}
                            <span className="text-foreground font-semibold">
                                Lucas Araújo
                            </span>
                            , um desenvolvedor Full-Stack Java em formação,
                            apaixonado por tecnologia.
                        </p>

                        <div className="flex items-center gap-4 mb-8 justify-center md:justify-start">
                            <a
                                href="https://www.linkedin.com/in/lucas-araujo-santos"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-muted-foreground hover:text-primary transition-colors"
                                aria-label="LinkedIn"
                            >
                                <Linkedin size={22} />
                            </a>
                            <a
                                href="https://github.com/Luc4s-Araujo"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-muted-foreground hover:text-primary transition-colors"
                                aria-label="GitHub"
                            >
                                <Github size={22} />
                            </a>
                        </div>
                        <div>
                            <p className="text-xs uppercase tracking-widest text-muted-foreground mb-3">
                                Tech Stack
                            </p>
                            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                                {techStack.map((tech) => (
                                    <div
                                        key={tech.name}
                                        className="flex flex-col items-center gap-1 group"
                                    >
                                        <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center group-hover:bg-border transition-colors">
                                            <img
                                                src={tech.icon}
                                                alt={tech.name}
                                                className="w-6 h-6"
                                            />
                                        </div>
                                        <span className="text-[10px] text-muted-foreground">
                                            {tech.name}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Foto */}
                    <div className="flex-shrink-0">
                        <div className="w-56 h-56 sm:w-64 sm:h-64 lg:w-72 lg:h-72 animate-blob overflow-hidden ring-4 ring-primary/30 shadow-2xl shadow-primary/10">
                            <img
                                src={profilePhoto}
                                alt="Lucas Araújo"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
