import setupPhoto from "@/assets/setup-photo.jpg";

const About = () => {
    return (
        <section id="about" className="py-24 bg-secondary/30">
            <div className="max-w-6xl mx-auto px-6">
                <div className="flex flex-col md:flex-row items-center gap-12">
                    {/* Imagem */}
                    <div className="flex-1">
                        <div className="rounded-2xl overflow-hidden shadow-xl">
                            <img
                                src={setupPhoto}
                                alt="Setup de trabalho"
                                className="w-full h-72 md:h-96 object-cover"
                            />
                        </div>
                    </div>

                    {/* Texto */}
                    <div className="flex-1">
                        <span className="text-primary text-xs font-bold uppercase tracking-widest">
                            Sobre Mim
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-bold mt-3 mb-6">
                            Desenvolvedor Full Stack Java
                            <br />
                            <span className="text-muted-foreground text-xl">
                                São Paulo, Brasil 📍
                            </span>
                        </h2>
                        <p className="text-muted-foreground leading-relaxed">
                            Desde que iniciei na programação, me encantei pela
                            capacidade de transformar ideias em soluções reais.
                            Atualmente, concentro meus estudos no ecossistema
                            Java com Spring Boot, junto a tecnologias front-end
                            modernas como React e TypeScript. Busco evoluir
                            constantemente e construir aplicações web
                            funcionais, performáticas e bem estruturadas. Vejo a
                            tecnologia como uma ferramenta poderosa para
                            resolver problemas reais do dia a dia.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
