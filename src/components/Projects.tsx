import { Construction, Github, ExternalLink } from "lucide-react";


const projects = [
    /*
  {
    id: 1,
    title: "Projeto Exemplo",
    description: "Projeto fictício apenas para visualizar o layout dos cards.",
    repo: "https://github.com/",
    demo: "https://vercel.com/",
  },
  */
];

const Projects = () => {
  return (
    <section id="projects" className="py-24">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-12">
          Projetos
        </h2>

        {/* Se não houver projetos, mostra o aviso */}
        {projects.length === 0 ? (
          <div className="flex flex-col items-center gap-4 py-16 text-muted-foreground">
            <Construction size={48} className="text-primary/60" />
            <p className="text-lg">Novos projetos em breve... 🚧</p>
          </div>
        ) : (
          /* Grid de projetos */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <div
                key={project.id}
                className="p-6 border border-border rounded-xl bg-background text-left flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-xl font-semibold mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-6">
                    {project.description}
                  </p>
                </div>

                {/* Botões aparecem só se existir link */}
                <div className="flex gap-3 mt-auto">
                  {project.repo && (
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 text-sm px-4 py-2 rounded-lg border border-border hover:bg-muted transition"
                    >
                      <Github size={16} />
                      Repositório
                    </a>
                  )}

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 text-sm px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition"
                    >
                      <ExternalLink size={16} />
                      Ver site
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
