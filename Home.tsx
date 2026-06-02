import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Leaf, Cpu, Globe2, ShieldCheck, TrendingUp, Droplet } from "lucide-react";
import { useRef } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress: heroScrollY } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  const heroY = useTransform(heroScrollY, [0, 1], ["0%", "40%"]);
  const heroOpacity = useTransform(heroScrollY, [0, 1], [1, 0]);

  return (
    <div className="flex flex-col min-h-screen bg-background w-full overflow-hidden font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 md:px-12 md:py-6 flex justify-between items-center mix-blend-difference text-white">
        <div className="text-2xl md:text-3xl font-serif font-bold tracking-tight">Agro Forte</div>
        <div className="hidden md:flex gap-8 text-sm font-medium tracking-wide uppercase">
          <a href="#visao" className="hover:text-secondary transition-colors">Visão</a>
          <a href="#inovacao" className="hover:text-secondary transition-colors">Inovação</a>
          <a href="#impacto" className="hover:text-secondary transition-colors">Impacto</a>
        </div>
        <button className="bg-secondary text-primary font-bold py-3 px-6 rounded-none text-sm uppercase tracking-widest hover:bg-white transition-colors duration-300">
          Junte-se a nós
        </button>
      </nav>

      {/* Hero Section */}
      <section ref={heroRef} className="relative h-[100dvh] w-full flex items-center justify-center overflow-hidden">
        <motion.div 
          style={{ y: heroY, opacity: heroOpacity }}
          className="absolute inset-0 w-full h-full"
        >
          <div className="absolute inset-0 bg-black/40 z-10 mix-blend-multiply" />
          <img 
            src="/hero-bg.png" 
            alt="Vast Brazilian plantation at sunset" 
            className="w-full h-full object-cover"
          />
        </motion.div>
        
        <div className="relative z-20 container mx-auto px-6 text-center text-white mt-20">
          <motion.h1 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-5xl md:text-8xl font-serif font-bold mb-6 leading-[1.1]"
          >
            O Futuro é<br/><span className="text-secondary italic font-normal">Sustentável</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-lg md:text-2xl font-light max-w-2xl mx-auto opacity-90"
          >
            Onde a força do agro brasileiro encontra a mais avançada tecnologia verde. Produzimos mais, preservando tudo.
          </motion.p>
        </div>
        
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-white flex flex-col items-center opacity-70 animate-pulse">
          <span className="text-xs uppercase tracking-widest mb-2 font-medium">Descubra</span>
          <ArrowRight className="w-5 h-5 rotate-90" />
        </div>
      </section>

      {/* Visão Section */}
      <section id="visao" className="py-24 md:py-40 px-6 bg-background relative z-30">
        <div className="container mx-auto max-w-5xl">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center"
          >
            <motion.div variants={fadeUp}>
              <h2 className="text-4xl md:text-6xl font-serif font-bold text-foreground mb-8 leading-tight">
                Agricultura forte, <br/>
                <span className="text-primary">futuro verde.</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Acreditamos que a tecnologia é a ponte entre a produtividade e a preservação. Na Agro Forte, desenvolvemos soluções que permitem ao produtor rural maximizar seus resultados enquanto regenera o meio ambiente.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Não é sobre escolher entre lucro e natureza. É sobre entender que, a longo prazo, um não existe sem o outro.
              </p>
            </motion.div>
            <motion.div variants={fadeUp} className="relative aspect-square">
              <div className="absolute inset-0 bg-primary translate-x-4 translate-y-4" />
              <img 
                src="/soil-sprout.png" 
                alt="Fertile soil with a green sprout" 
                className="relative z-10 w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Inovação Section */}
      <section id="inovacao" className="py-24 md:py-40 bg-primary text-primary-foreground">
        <div className="container mx-auto px-6">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center max-w-3xl mx-auto mb-20"
          >
            <span className="text-secondary font-bold uppercase tracking-widest text-sm mb-4 block">Tecnologia a serviço do campo</span>
            <h2 className="text-4xl md:text-6xl font-serif font-bold mb-6">Inovação para um agro mais inteligente</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Cpu className="w-10 h-10 mb-6 text-secondary" />,
                title: "Agricultura de Precisão",
                desc: "Sensores IoT e IA analisando cada centímetro do seu solo em tempo real."
              },
              {
                icon: <Droplet className="w-10 h-10 mb-6 text-secondary" />,
                title: "Gestão Hídrica",
                desc: "Redução de até 40% no uso de água com nossos sistemas de irrigação inteligente."
              },
              {
                icon: <ShieldCheck className="w-10 h-10 mb-6 text-secondary" />,
                title: "Defesa Biológica",
                desc: "Controle de pragas focado em soluções biológicas que não agridem o solo."
              }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="bg-white/5 border border-white/10 p-10 hover:bg-white/10 transition-colors duration-300"
              >
                {feature.icon}
                <h3 className="text-2xl font-serif font-bold mb-4">{feature.title}</h3>
                <p className="text-white/70 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Break */}
      <section className="h-[70vh] relative overflow-hidden">
        <div className="absolute inset-0 bg-foreground/30 z-10" />
        <img 
          src="/tech-agro.png" 
          alt="Modern precision agriculture" 
          className="w-full h-full object-cover fixed-attachment" 
          style={{ objectPosition: 'center 20%' }}
        />
        <div className="relative z-20 h-full flex items-center justify-center text-center px-6">
          <h2 className="text-4xl md:text-7xl font-serif font-bold text-white max-w-4xl leading-tight">
            A tecnologia não substitui a intuição do produtor.<br/> <span className="text-secondary italic font-normal">Ela a potencializa.</span>
          </h2>
        </div>
      </section>

      {/* Impacto / Stats */}
      <section id="impacto" className="py-24 md:py-32 bg-background border-y border-border">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-center divide-y md:divide-y-0 md:divide-x divide-border">
            {[
              { num: "2M+", label: "Hectares Monitorados" },
              { num: "30%", label: "Redução de Insumos" },
              { num: "15k+", label: "Produtores Parceiros" },
              { num: "0", label: "Emissão de Carbono (Escopo 1)" }
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="pt-8 md:pt-0"
              >
                <div className="text-5xl md:text-6xl font-serif font-bold text-primary mb-2">{stat.num}</div>
                <div className="text-sm uppercase tracking-widest font-medium text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Preservação */}
      <section className="py-24 md:py-40 bg-foreground text-white overflow-hidden relative">
        <div className="container mx-auto px-6 relative z-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <img 
                src="/forest-farm.png" 
                alt="Forest meets farm" 
                className="w-full h-auto aspect-[4/5] object-cover"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-secondary font-bold uppercase tracking-widest text-sm mb-4 block">Preservação Ambiental</span>
              <h2 className="text-4xl md:text-6xl font-serif font-bold mb-8">A natureza não é um obstáculo. É o maior ativo.</h2>
              <p className="text-xl text-white/70 leading-relaxed mb-8 font-light">
                O modelo tradicional esgotava a terra. O nosso modelo regenera. 
                Utilizamos técnicas avançadas para garantir que cada hectare cultivado hoje esteja ainda mais fértil amanhã.
              </p>
              <ul className="space-y-4 mb-10">
                {[
                  "Integração Lavoura-Pecuária-Floresta (ILPF)",
                  "Recuperação de nascentes e matas ciliares",
                  "Certificação de origem sustentável"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-4 text-lg">
                    <Leaf className="text-secondary w-6 h-6 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <button className="group flex items-center gap-4 text-secondary font-bold uppercase tracking-widest text-sm hover:text-white transition-colors">
                <span>Conheça nossas práticas</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 bg-secondary text-foreground text-center px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-5xl md:text-7xl font-serif font-bold mb-8 leading-tight">Faça parte da evolução do campo.</h2>
          <p className="text-xl md:text-2xl mb-12 opacity-90 font-medium">Sustentabilidade que gera resultado. Junte-se aos líderes do agronegócio do amanhã.</p>
          <button className="bg-foreground text-white px-10 py-5 text-lg font-bold uppercase tracking-widest hover:bg-primary transition-colors duration-300">
            Fale com um Especialista
          </button>
        </motion.div>
      </section>
      
      {/* Footer */}
      <footer className="bg-foreground border-t border-white/10 text-white/50 py-16 px-6">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <div className="text-3xl font-serif font-bold text-white mb-6">Agro Forte</div>
            <p className="max-w-sm text-sm leading-relaxed">
              Construindo um futuro sustentável através da união entre a força do campo e a inovação tecnológica.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Plataforma</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-secondary transition-colors">Soluções</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Tecnologia</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Resultados</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Impacto ESG</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Contato</h4>
            <ul className="space-y-3 text-sm">
              <li>contato@agroforte.com.br</li>
              <li>+55 (11) 9999-9999</li>
              <li>São Paulo, SP - Brasil</li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p>&copy; {new Date().getFullYear()} Agro Forte. Todos os direitos reservados.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
            <a href="#" className="hover:text-white transition-colors">Privacidade</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
