import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Phone, 
  MapPin, 
  Award, 
  Star, 
  Compass, 
  ShieldCheck, 
  ChevronDown, 
  Menu, 
  X, 
  ArrowUpRight, 
  Clock, 
  Layers, 
  Eye 
} from 'lucide-react';

// Interfaces for FAQ items
interface FaqItem {
  question: string;
  answer: string;
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [activeFaq, setActiveFaq] = React.useState<number | null>(null);

  const phoneRaw = "11988308067";
  const whatsAppLink = `https://wa.me/55${phoneRaw}`;

  const faqData: FaqItem[] = [
    {
      question: "Como funciona o processo de criação de um projeto?",
      answer: "Nosso processo é dividido em 4 etapas exclusivas: Briefing Sensorial (para compreender seu estilo de vida e preferências), Projeto Conceitual em 3D Realista, Curadoria Fina de Acabamentos e Detalhamento Executivo Completo para a execução perfeita de cada detalhe da obra."
    },
    {
      question: "Vocês realizam o gerenciamento completo da obra?",
      answer: "Sim. Oferecemos o serviço de Gestão Integrada Turnkey. Cuidamos do cronograma, controle financeiro, alinhamento de fornecedores (marcenaria, marmoraria, iluminação) e visitas técnicas semanais, garantindo que o resultado final seja idêntico ao projeto aprovado."
    },
    {
      question: "Qual o prazo médio de entrega de um projeto completo?",
      answer: "O prazo varia de acordo com a metragem e complexidade do imóvel, mas geralmente oscila entre 30 e 60 dias úteis para a entrega do projeto executivo completo pronto para início de obras."
    },
    {
      question: "Atendem apenas na região dos Jardins e São Paulo capital?",
      answer: "Nossa base operacional fica no coração dos Jardins, em São Paulo, onde concentramos a maior parte dos nossos projetos residenciais de alto padrão. No entanto, também realizamos projetos em Alphaville, Grande ABC e no litoral paulista sob consulta especial."
    }
  ];

  const portfolioProjects = [
    {
      title: "Living Integrado Alameda Lorena",
      type: "Residencial de Alto Padrão",
      image: "/images/img_1.jpg",
      tag: "Jardins, SP"
    },
    {
      title: "Cozinha Minimalista e Gourmet",
      type: "Curadoria de Mármores Raros",
      image: "/images/img_2.jpg",
      tag: "Itaim Bibi, SP"
    },
    {
      title: "Suíte Master e Spa Privativo",
      type: "Conceito Minimalista Quente",
      image: "/images/img_3.png",
      tag: "Moema, SP"
    },
    {
      title: "Home Office e Biblioteca de Luxo",
      type: "Iluminação Cênica Personalizada",
      image: "/images/img_4.jpg",
      tag: "Jardins, SP"
    }
  ];

  return (
    <div className="min-h-screen bg-luxury-dark text-luxury-cream overflow-x-hidden selection:bg-luxury-champagne selection:text-luxury-dark font-outfit relative">
      
      {/* Background Decorative Mesh Glow */}
      <div className="absolute inset-0 glow-mesh pointer-events-none z-0"></div>

      {/* HEADER / NAVBAR */}
      <header className="fixed top-0 left-0 w-full z-50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <nav className="flex items-center justify-between px-6 py-3 rounded-full bg-luxury-darker/60 backdrop-blur-md border border-luxury-champagne/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] reflective-border">
            
            {/* Logo */}
            <a href="#" className="flex items-center gap-2 group">
              <Compass className="h-6 w-6 text-luxury-champagne group-hover:rotate-45 transition-transform duration-300" />
              <div className="flex flex-col">
                <span className="font-syne font-bold text-lg tracking-wider text-luxury-cream">
                  PAMELLA MAELI
                </span>
                <span className="text-[9px] tracking-[0.25em] text-luxury-champagne uppercase -mt-1">
                  Arquitetura de Interiores
                </span>
              </div>
            </a>

            {/* Desktop Navigation links */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#diferenciais" className="text-xs font-semibold uppercase tracking-widest text-luxury-gray hover:text-luxury-champagne transition-colors">Diferenciais</a>
              <a href="#portfolio" className="text-xs font-semibold uppercase tracking-widest text-luxury-gray hover:text-luxury-champagne transition-colors">Portfólio</a>
              <a href="#processo" className="text-xs font-semibold uppercase tracking-widest text-luxury-gray hover:text-luxury-champagne transition-colors">Método</a>
              <a href="#faq" className="text-xs font-semibold uppercase tracking-widest text-luxury-gray hover:text-luxury-champagne transition-colors">Dúvidas</a>
            </div>

            {/* CTA Button */}
            <div className="hidden md:block">
              <a 
                href={whatsAppLink} 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-luxury-champagne to-luxury-gold text-luxury-dark text-xs font-bold tracking-widest uppercase hover:brightness-110 shadow-lg shadow-luxury-champagne/10 transition-all hover:scale-105 active:scale-95"
              >
                <span>Consultoria</span>
                <ArrowUpRight className="h-4.5 w-4.5" />
              </a>
            </div>

            {/* Mobile Menu Toggle */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-1 text-luxury-cream hover:text-luxury-champagne transition-colors"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>

          </nav>
        </div>
      </header>

      {/* MOBILE DRAWER */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-luxury-darker/95 backdrop-blur-lg flex flex-col justify-center px-8"
          >
            <div className="flex flex-col gap-6 text-center">
              <a 
                href="#diferenciais" 
                onClick={() => setMobileMenuOpen(false)}
                className="font-syne text-2xl text-luxury-cream hover:text-luxury-champagne transition-colors"
              >
                Diferenciais
              </a>
              <a 
                href="#portfolio" 
                onClick={() => setMobileMenuOpen(false)}
                className="font-syne text-2xl text-luxury-cream hover:text-luxury-champagne transition-colors"
              >
                Portfólio
              </a>
              <a 
                href="#processo" 
                onClick={() => setMobileMenuOpen(false)}
                className="font-syne text-2xl text-luxury-cream hover:text-luxury-champagne transition-colors"
              >
                Método Executivo
              </a>
              <a 
                href="#faq" 
                onClick={() => setMobileMenuOpen(false)}
                className="font-syne text-2xl text-luxury-cream hover:text-luxury-champagne transition-colors"
              >
                FAQ
              </a>
              
              <div className="mt-8">
                <a 
                  href={whatsAppLink} 
                  target="_blank" 
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-luxury-champagne text-luxury-dark font-bold tracking-widest uppercase hover:bg-luxury-gold transition-all"
                >
                  <Phone className="h-4.5 w-4.5" />
                  <span>Falar no WhatsApp</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO SECTION - COMPACT (max-h-screen/h-screen) */}
      <section className="h-screen w-full relative flex items-center justify-center pt-20 px-6 z-10 select-none max-h-[850px] md:max-h-screen">
        <div className="max-w-7xl mx-auto w-full h-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center py-4">
          
          {/* Left Text Column */}
          <div className="flex flex-col justify-center text-left space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-luxury-champagne/10 border border-luxury-champagne/20 w-fit">
              <span className="text-luxury-champagne text-[10px] uppercase tracking-[0.2em] font-bold">
                Arquitetura de Alta Costura
              </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl leading-tight font-extrabold tracking-tight text-luxury-cream max-w-xl">
              A Única Arquiteta de Interiores dos <span className="text-transparent bg-clip-text bg-gradient-to-r from-luxury-champagne to-luxury-gold font-syne">Jardins</span> que entrega Padrão Europeu em <span className="text-transparent bg-clip-text bg-gradient-to-r from-luxury-champagne to-luxury-gold font-syne">São Paulo</span>
            </h1>

            <p className="text-sm md:text-base text-luxury-gray max-w-lg leading-relaxed font-light">
              Projetos de alta costura arquitetônica que traduzem a sua identidade e estilo de vida em ambientes sofisticados, funcionais e executados com precisão milimétrica.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a 
                href={whatsAppLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-3 px-8 py-3.5 rounded-full bg-gradient-to-r from-luxury-champagne to-luxury-gold text-luxury-dark font-bold text-xs tracking-widest uppercase hover:brightness-110 shadow-xl shadow-luxury-champagne/15 hover:scale-[1.03] transition-all"
              >
                <Phone className="h-4.5 w-4.5" />
                <span>Agendar Consultoria Exclusiva</span>
              </a>
              <a 
                href="#portfolio"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-transparent hover:bg-white/5 text-luxury-cream border border-luxury-champagne/30 text-xs font-bold tracking-widest uppercase transition-all"
              >
                <span>Conhecer Projetos</span>
              </a>
            </div>

            <div className="flex items-center gap-4 text-xs text-luxury-gray pt-2">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="h-4.5 w-4.5 text-luxury-champagne" />
                <span>Garantia de Entrega</span>
              </div>
              <span className="text-luxury-champagne">•</span>
              <div className="flex items-center gap-1.5">
                <Award className="h-4.5 w-4.5 text-luxury-champagne" />
                <span>Parceiros Exclusivos</span>
              </div>
            </div>
          </div>

          {/* Right Media Column with Glassmorphic Card Overlay */}
          <div className="relative h-[280px] sm:h-[400px] md:h-[80%] w-full rounded-3xl overflow-hidden group shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
            <img 
              src="/images/img_1.jpg" 
              alt="Sala de Estar de Alto Padrão nos Jardins"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            
            {/* Dark gradient vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-luxury-darker/60 to-transparent"></div>

            {/* MANDATORY FATOR UAU: APPLE GLASSMORPHISM REVIEW CARD */}
            <div className="absolute bottom-6 left-6 right-6">
              <div className="liquid-glass p-4 sm:p-5 rounded-2xl flex items-center justify-between gap-4 border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.37)] animate-pulse-subtle">
                <div className="flex items-center gap-3">
                  <div className="bg-luxury-champagne/20 p-2.5 rounded-xl border border-luxury-champagne/30">
                    <Star className="h-5 w-5 text-luxury-gold fill-luxury-gold" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1">
                      <span className="font-bold text-sm tracking-wide text-luxury-cream">Avaliação Perfeita</span>
                      <span className="bg-luxury-champagne/25 text-[9px] text-luxury-cream px-1.5 py-0.5 rounded font-bold uppercase">Google</span>
                    </div>
                    {/* Exact data from briefing: rating 5, contagem 21 */}
                    <p className="text-xs text-luxury-gray mt-0.5">
                      ⭐⭐⭐⭐⭐ <strong className="text-luxury-cream">5.0</strong> (Baseado em 21 avaliações no Google)
                    </p>
                  </div>
                </div>
                
                <a 
                  href={whatsAppLink} 
                  target="_blank" 
                  rel="noreferrer"
                  className="hidden sm:inline-flex items-center justify-center p-2.5 rounded-full bg-luxury-champagne text-luxury-dark hover:bg-luxury-gold transition-colors"
                  aria-label="Ver no Maps"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* BENTO BOX OF LOCAL DOMINANCE & GOOGLE MAPS */}
      <section id="diferenciais" className="py-24 bg-luxury-cream text-luxury-dark relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="max-w-xl mb-16">
            <span className="text-xs font-bold text-luxury-champagne uppercase tracking-[0.25em] block mb-2">Dominância Local</span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-luxury-dark leading-tight">
              Por que a Pamella Maeli domina o mercado em São Paulo
            </h2>
            <p className="text-sm md:text-base text-luxury-gray mt-4 font-light">
              Nossa marca é sinônimo de excelência na região dos Jardins, entregando projetos luxuosos que cumprem com os mais rigorosos padrões estéticos e prazos executivos do mercado nacional.
            </p>
          </div>

          {/* Bento Box Layout */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Grid Item 1: The Interactive Google Maps (takes 2 columns in desktop) */}
            <div className="md:col-span-2 rounded-3xl overflow-hidden shadow-2xl border border-luxury-champagne/20 min-h-[350px] relative bg-luxury-sand">
              <iframe 
                className="w-full h-full rounded-3xl border-0 min-h-[350px]" 
                loading="lazy" 
                allowFullScreen
                src="https://maps.google.com/maps?q=-23.561582,-46.662013&z=15&output=embed"
                title="Localização do Escritório nos Jardins - São Paulo"
              ></iframe>
            </div>

            {/* Grid Item 2: Sales text (takes 1 column in desktop) */}
            <div className="rounded-3xl p-8 bg-luxury-dark text-luxury-cream flex flex-col justify-between border border-luxury-champagne/10 shadow-xl min-h-[350px]">
              <div>
                <span className="text-[9px] font-bold text-luxury-champagne tracking-[0.3em] uppercase block mb-3">Atendimento Exclusivo</span>
                <h3 className="text-2xl font-bold font-syne tracking-tight text-luxury-cream mb-4">
                  Experiência Premium no Seu Bairro
                </h3>
                <p className="text-xs text-luxury-gray leading-relaxed mb-6 font-light">
                  Nossos clientes contam com visitas presenciais personalizadas e fornecedores locais homologados de altíssimo nível, o que garante a redução de custos de logística e máxima agilidade na entrega.
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3 border-t border-white/5 pt-4">
                  <MapPin className="h-5 w-5 text-luxury-champagne" />
                  <div>
                    <p className="text-xs font-bold text-luxury-cream">Base Operacional</p>
                    <p className="text-[10px] text-luxury-gray">Jardins, São Paulo - SP</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Grid Item 3: Satisfaction / Success Rate */}
            <div className="rounded-3xl p-8 bg-luxury-sand text-luxury-dark border border-luxury-champagne/20 flex flex-col justify-between min-h-[250px]">
              <div className="flex justify-between items-start">
                <div className="bg-luxury-dark/5 p-3 rounded-2xl">
                  <Star className="h-6 w-6 text-luxury-gold fill-luxury-gold" />
                </div>
                <span className="text-[11px] font-bold tracking-wider text-luxury-champagne bg-luxury-dark/5 px-2.5 py-1 rounded-full">Score Máximo</span>
              </div>
              <div className="mt-8">
                <h4 className="text-4xl font-extrabold font-syne text-luxury-dark">5.0 Estrelas</h4>
                <p className="text-xs text-luxury-gray mt-2 font-medium">
                  21 avaliações públicas auditadas no Google Maps. A preferência absoluta da alta sociedade paulistana.
                </p>
              </div>
            </div>

            {/* Grid Item 4: Delivery commitment */}
            <div className="rounded-3xl p-8 bg-luxury-sand text-luxury-dark border border-luxury-champagne/20 flex flex-col justify-between min-h-[250px]">
              <div className="flex justify-between items-start">
                <div className="bg-luxury-dark/5 p-3 rounded-2xl">
                  <Clock className="h-6 w-6 text-luxury-champagne" />
                </div>
                <span className="text-[11px] font-bold tracking-wider text-luxury-champagne bg-luxury-dark/5 px-2.5 py-1 rounded-full">Compromisso</span>
              </div>
              <div className="mt-8">
                <h4 className="text-4xl font-extrabold font-syne text-luxury-dark">100% no Prazo</h4>
                <p className="text-xs text-luxury-gray mt-2 font-medium">
                  Projetos desenvolvidos e acompanhados sob metodologia ágil, com atualizações semanais via painel do cliente.
                </p>
              </div>
            </div>

            {/* Grid Item 5: Raw luxury customization */}
            <div className="rounded-3xl p-8 bg-luxury-sand text-luxury-dark border border-luxury-champagne/20 flex flex-col justify-between min-h-[250px]">
              <div className="flex justify-between items-start">
                <div className="bg-luxury-dark/5 p-3 rounded-2xl">
                  <Layers className="h-6 w-6 text-luxury-champagne" />
                </div>
                <span className="text-[11px] font-bold tracking-wider text-luxury-champagne bg-luxury-dark/5 px-2.5 py-1 rounded-full">Exclusividade</span>
              </div>
              <div className="mt-8">
                <h4 className="text-4xl font-extrabold font-syne text-luxury-dark">Padrão Europeu</h4>
                <p className="text-xs text-luxury-gray mt-2 font-medium">
                  Trabalhamos com curadoria de marcas internacionais de automação, louças e mobiliário importado.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* PORTFOLIO / GALLERY */}
      <section id="portfolio" className="py-24 bg-luxury-dark text-luxury-cream relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-4">
            <div>
              <span className="text-xs font-bold text-luxury-champagne uppercase tracking-[0.25em] block mb-2">Curadoria Exclusiva</span>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-luxury-cream leading-tight font-syne">
                Espaços Assinados com Alma
              </h2>
            </div>
            <p className="text-sm text-luxury-gray max-w-md font-light leading-relaxed">
              Cada ambiente é desenhado para contar uma história. Explore alguns dos projetos residenciais mais emblemáticos assinados por Pamella Maeli nos bairros mais nobres de São Paulo.
            </p>
          </div>

          {/* Grid dynamic projects */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {portfolioProjects.map((project, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative h-[350px] sm:h-[450px] rounded-3xl overflow-hidden shadow-2xl border border-white/5 cursor-pointer"
              >
                {/* Real high quality image */}
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-darker/90 via-luxury-darker/35 to-transparent"></div>

                {/* Floating Content */}
                <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end">
                  <div className="space-y-1">
                    <span className="text-[9px] font-bold text-luxury-champagne tracking-[0.2em] uppercase">
                      {project.type}
                    </span>
                    <h3 className="text-xl font-bold font-syne text-luxury-cream">
                      {project.title}
                    </h3>
                  </div>
                  <div className="flex items-center gap-2 bg-luxury-champagne/10 backdrop-blur-md px-3 py-1 rounded-full border border-luxury-champagne/30">
                    <MapPin className="h-3 w-3 text-luxury-champagne" />
                    <span className="text-[10px] font-bold text-luxury-cream uppercase tracking-wider">{project.tag}</span>
                  </div>
                </div>

                {/* Overlay visual reveal on hover */}
                <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="p-3 bg-luxury-cream/10 backdrop-blur-md rounded-full border border-white/10">
                    <Eye className="h-4.5 w-4.5 text-luxury-cream" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Centralized Portfolio CTA */}
          <div className="text-center mt-16">
            <a 
              href={whatsAppLink} 
              target="_blank" 
              rel="noreferrer"
              className="inline-flex items-center gap-3 px-10 py-4 rounded-full bg-gradient-to-r from-luxury-champagne to-luxury-gold text-luxury-dark font-bold text-xs tracking-widest uppercase hover:brightness-110 shadow-xl transition-all"
            >
              <span>Solicitar Orçamento Personalizado</span>
              <ArrowUpRight className="h-4.5 w-4.5" />
            </a>
          </div>

        </div>
      </section>

      {/* METODO / PROCESSO EXECUTIVO */}
      <section id="processo" className="py-24 bg-luxury-sand text-luxury-dark relative z-10 border-t border-luxury-champagne/10">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="max-w-xl mb-16 text-left">
            <span className="text-xs font-bold text-luxury-champagne uppercase tracking-[0.25em] block mb-2">Metodologia</span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-luxury-dark leading-tight font-syne">
              Alta Costura da Concepção à Chave na Mão
            </h2>
            <p className="text-sm text-luxury-gray mt-4 font-light">
              Nossa abordagem une o rigor técnico de engenharia com a sensibilidade da alta marcenaria e curadoria artística de móveis e decorações.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            
            {/* Step 1 */}
            <div className="relative group">
              <div className="absolute -top-6 left-0 font-syne text-6xl font-black text-luxury-champagne/20 group-hover:text-luxury-champagne/40 transition-colors">01</div>
              <div className="pt-8">
                <h3 className="text-lg font-bold font-syne text-luxury-dark mb-2">Briefing Sensorial</h3>
                <p className="text-xs text-luxury-gray leading-relaxed font-light">
                  Mapeamos as suas aspirações, rotina doméstica, estilo visual preferido e orçamento base para formatar um conceito inicial único.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="relative group">
              <div className="absolute -top-6 left-0 font-syne text-6xl font-black text-luxury-champagne/20 group-hover:text-luxury-champagne/40 transition-colors">02</div>
              <div className="pt-8">
                <h3 className="text-lg font-bold font-syne text-luxury-dark mb-2">Conceito e Modelagem 3D</h3>
                <p className="text-xs text-luxury-gray leading-relaxed font-light">
                  Desenvolvemos simulações tridimensionais fotorealistas de alta fidelidade para que você visualize cada textura e luminária antes de construir.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="relative group">
              <div className="absolute -top-6 left-0 font-syne text-6xl font-black text-luxury-champagne/20 group-hover:text-luxury-champagne/40 transition-colors">03</div>
              <div className="pt-8">
                <h3 className="text-lg font-bold font-syne text-luxury-dark mb-2">Curadoria e Especificação</h3>
                <p className="text-xs text-luxury-gray leading-relaxed font-light">
                  Visitamos pessoalmente showrooms parceiros para selecionar as pedras ornamentais, madeiras nobres, couros, tecidos e paleta cromática real.
                </p>
              </div>
            </div>

            {/* Step 4 */}
            <div className="relative group">
              <div className="absolute -top-6 left-0 font-syne text-6xl font-black text-luxury-champagne/20 group-hover:text-luxury-champagne/40 transition-colors">04</div>
              <div className="pt-8">
                <h3 className="text-lg font-bold font-syne text-luxury-dark mb-2">Entrega Chave na Mão</h3>
                <p className="text-xs text-luxury-gray leading-relaxed font-light">
                  Supervisionamos a instalação, marcenaria sob medida e fazemos a produção final com adornos para entregar o imóvel inteiramente pronto para morar.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="py-24 bg-luxury-dark text-luxury-cream relative z-10">
        <div className="max-w-4xl mx-auto px-6">
          
          <div className="text-center mb-16">
            <span className="text-xs font-bold text-luxury-champagne uppercase tracking-[0.25em] block mb-2">Suporte & Informação</span>
            <h2 className="text-3xl font-extrabold tracking-tight font-syne text-luxury-cream">
              Perguntas Frequentes
            </h2>
            <p className="text-xs text-luxury-gray mt-2 font-light">
              Entenda os detalhes burocráticos e práticos para iniciar o seu projeto de interiores de luxo.
            </p>
          </div>

          <div className="space-y-4">
            {faqData.map((faq, index) => {
              const isOpen = activeFaq === index;
              return (
                <div 
                  key={index}
                  className="rounded-2xl border border-white/5 bg-white/5 backdrop-blur-sm overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : index)}
                    className="w-full flex items-center justify-between p-6 text-left hover:bg-white/5 transition-colors focus:outline-none"
                  >
                    <span className="font-bold text-sm md:text-base text-luxury-cream font-syne">
                      {faq.question}
                    </span>
                    <ChevronDown 
                      className={`h-5 w-5 text-luxury-champagne transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} 
                    />
                  </button>
                  
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="px-6 pb-6 pt-2 text-xs md:text-sm text-luxury-gray leading-relaxed border-t border-white/5 font-light">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* FINAL HIGH-TICKET CTA SECTION */}
      <section className="py-20 bg-gradient-to-b from-luxury-dark to-luxury-darker relative z-10 border-t border-white/5 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <Compass className="h-10 w-10 text-luxury-champagne mx-auto mb-6 animate-spin-slow" />
          <h2 className="text-3xl md:text-4xl font-extrabold font-syne tracking-tight text-luxury-cream mb-4">
            Vamos Transformar o Seu Imóvel?
          </h2>
          <p className="text-sm text-luxury-gray max-w-lg mx-auto mb-8 font-light leading-relaxed">
            Seja nos Jardins ou em qualquer região nobre de São Paulo, agende uma conversa com a arquiteta Pamella Maeli e dê o primeiro passo rumo ao seu novo padrão de viver.
          </p>
          <a 
            href={whatsAppLink} 
            target="_blank" 
            rel="noreferrer"
            className="inline-flex items-center gap-3 px-10 py-4.5 rounded-full bg-gradient-to-r from-luxury-champagne to-luxury-gold text-luxury-dark font-bold text-xs tracking-widest uppercase hover:brightness-110 shadow-2xl shadow-luxury-champagne/20 transition-all hover:scale-105"
          >
            <Phone className="h-4.5 w-4.5" />
            <span>Falar no WhatsApp Especializado</span>
          </a>
          <p className="text-[10px] text-luxury-gray mt-4">
            Telefone / WhatsApp Comercial: +55 (11) 98830-8067
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 bg-luxury-darker text-luxury-gray border-t border-white/5 relative z-10 text-xs">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          
          <div className="flex items-center gap-3">
            <Compass className="h-5 w-5 text-luxury-champagne" />
            <div>
              <span className="font-syne font-bold text-sm tracking-wide text-luxury-cream">PAMELLA MAELI</span>
              <span className="text-[9px] uppercase tracking-widest text-luxury-champagne block -mt-1">ARQUITETURA DE INTERIORES</span>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-8 text-[11px] font-medium">
            <a href="#diferenciais" className="hover:text-luxury-cream transition-colors">Diferenciais</a>
            <a href="#portfolio" className="hover:text-luxury-cream transition-colors">Portfólio</a>
            <a href="#processo" className="hover:text-luxury-cream transition-colors">Método</a>
            <a href="#faq" className="hover:text-luxury-cream transition-colors">FAQ</a>
          </div>

          <div className="text-center md:text-right">
            <p>&copy; {new Date().getFullYear()} Pamella Maeli. Todos os direitos reservados.</p>
            <p className="text-[10px] text-white/20 mt-1">Design de Luxo & Execução de Alta Costura Arquitetônica</p>
          </div>

        </div>
      </footer>

      {/* Floating CTA Buttons on bottom right */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
        <a 
          href={whatsAppLink} 
          target="_blank" 
          rel="noreferrer"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl hover:scale-110 active:scale-95 transition-all"
          aria-label="Fale Conosco via WhatsApp"
        >
          <Phone className="h-6 w-6 fill-white text-[#25D366]" />
        </a>
      </div>

    </div>
  );
}
