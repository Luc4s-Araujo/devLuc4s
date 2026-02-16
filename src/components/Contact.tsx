import { Github, Linkedin, Mail, MapPin } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-secondary/30">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <span className="text-primary text-xs font-bold uppercase tracking-widest">
          Contact
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold mt-3 mb-12">
          Sinta-se à vontade para entrar em contato 👋
        </h2>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-8 mb-12">
          <div className="flex items-center gap-3 text-muted-foreground">
            <MapPin size={20} className="text-primary" />
            <span>Ferraz de Vasconcelos, SP</span>
          </div>
          <a
            href="mailto:Luc4s_araujo.s@protonmail.com"
            className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
          >
            <Mail size={20} className="text-primary" />
            <span>Luc4s_araujo.s@protonmail.com</span>
          </a>
        </div>

        <div className="flex items-center justify-center gap-6">
          <a
            href="https://github.com/Luc4s-Araujo"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-border transition-colors"
            aria-label="GitHub"
          >
            <Github size={22} />
          </a>
          <a
            href="https://www.linkedin.com/in/lucas-araujo-santos"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-border transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin size={22} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
