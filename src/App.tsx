/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  ShoppingBag, 
  Truck, 
  Clock, 
  Headphones, 
  CheckCircle, 
  MessageCircle, 
  Star,
  Users,
  ChevronRight,
  Instagram,
  Phone,
  MapPin
} from "lucide-react";

const WHATSAPP_LINK = "https://wa.me/5531999999999"; // Placeholder conforme solicitado

const stats = [
  { value: "+50", label: "Revendedores ativos", icon: Users },
  { value: "5x", label: "Entrega por semana", icon: Truck },
  { value: "+3", label: "Anos no mercado", icon: Clock },
];

const products = [
  {
    name: "Pão de Queijo Premium",
    description: "Receita tradicional mineira, com queijo canastra real e casca crocante.",
    color: "from-amber-200 to-amber-300"
  },
  {
    name: "Sonho Recheado (Creme/Doce de Leite)",
    description: "Massa leve e aerada com recheio artesanal cremoso e generoso.",
    color: "from-amber-300 to-orange-300"
  },
  {
    name: "Rosca Doce Especial",
    description: "Trançada à mão com leite condensado e coco ralado de verdade.",
    color: "from-amber-400 to-yellow-500"
  },
  {
    name: "Pão de Mel Gourmet",
    description: "Cobertura de chocolate nobre e recheio de doce de leite caseiro.",
    color: "from-orange-400 to-amber-800"
  }
];

const benefits = [
  {
    title: "Preço de Atacado",
    description: "Margens de lucro excelentes para o seu negócio crescer.",
    icon: ShoppingBag
  },
  {
    title: "Entrega Pontual",
    description: "Logística própria em BH e região para você nunca ficar sem estoque.",
    icon: Truck
  },
  {
    title: "Produto Fresco Diário",
    description: "Pães assados e entregues no mesmo dia para máxima qualidade.",
    icon: Clock
  },
  {
    title: "Suporte Dedicado",
    description: "Canal direto no WhatsApp para ajustes de pedidos e suporte rápido.",
    icon: Headphones
  }
];

const steps = [
  {
    title: "Entre em contato",
    description: "Fale conosco pelo WhatsApp e receba nossa tabela de preços atualizada."
  },
  {
    title: "Defina seu pedido",
    description: "Escolha as quantidades e a frequência de entrega ideal para o seu ponto."
  },
  {
    title: "Receba fresquinho",
    description: "Seja abastecido com produtos artesanais que seus clientes vão amar."
  }
];

const testimonials = [
  {
    name: "Ricardo Santos",
    business: "Dono de Mercearia - Savassi",
    text: "O movimento aumentou 30% desde que comecei a vender as roscas da Dulce Vale. O cheiro de pão fresco atrai os clientes da rua!"
  },
  {
    name: "Maria Oliveira",
    business: "Padaria do Bairro - Barreiro",
    text: "Parei de produzir pães doces internamente para focar no pão francês e comecei a revender Dulce Vale. Melhor decisão que tomei, custo-benefício imbatível."
  },
  {
    name: "Antônio Ferreira",
    business: "Lanchonete - Venda Nova",
    text: "A entrega é sempre no horário. Meus clientes pedem o sonho recheado por nome agora. É um diferencial enorme para meu comércio."
  }
];

export default function App() {
  return (
    <div className="min-h-screen bg-[#FFF8F0] font-['Inter'] text-[#3E1F00] selection:bg-[#F5A623] selection:text-white">
      {/* Floating WhatsApp Button */}
      <a 
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#128C7E] text-white p-4 rounded-full shadow-2xl transition-all hover:scale-110 flex items-center justify-center group"
        aria-label="Fale conosco no WhatsApp"
      >
        <MessageCircle className="w-6 h-6 fill-current" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 px-0 group-hover:pl-2 whitespace-nowrap font-semibold">
          Fale conosco
        </span>
      </a>

      {/* 1. Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#F5A623]/10 to-transparent -z-10" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#F5A623]/5 rounded-full blur-3xl -z-10" />
        
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="z-10"
          >
            <span className="inline-block px-4 py-1 rounded-full bg-[#F5A623]/20 text-[#F5A623] font-bold text-sm mb-6 uppercase tracking-wider">
              Padaria B2B em Belo Horizonte
            </span>
            <h1 className="text-5xl md:text-7xl font-['Playfair_Display'] font-black leading-tight mb-6">
              Pães doces frescos que enchem sua <span className="text-[#F5A623]">gôndola</span> e o seu <span className="text-[#F5A623]">caixa</span>.
            </h1>
            <p className="text-xl text-[#3E1F00]/80 mb-10 max-w-lg leading-relaxed">
              Fornecemos o frescor artesanal que seu comércio precisa com a pontualidade e o preço que seu negócio exige. Entregamos em BH e toda região metropolitana.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href={WHATSAPP_LINK}
                className="bg-[#25D366] hover:bg-[#128C7E] text-white px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 shadow-lg shadow-[#25D366]/20 transition-all hover:scale-105"
              >
                <MessageCircle size={24} />
                Quero ser revendedor 🥐
              </a>
              <a 
                href="#produtos"
                className="bg-white border-2 border-[#3E1F00]/10 hover:border-[#F5A623] px-8 py-4 rounded-xl font-bold text-lg text-[#3E1F00] transition-all flex items-center justify-center gap-2"
              >
                Conhecer catálogo
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="aspect-square rounded-3xl overflow-hidden bg-gradient-to-br from-[#F5A623] to-[#3E1F00] shadow-2xl relative">
              {/* Fake Realist Placeholder with CSS */}
              <div className="absolute inset-0 flex items-center justify-center text-white/20">
                <ShoppingBag size={200} strokeWidth={0.5} />
              </div>
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=1200')] bg-cover bg-center mix-blend-overlay opacity-60" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#3E1F00]/60 via-transparent to-transparent" />
              
              {/* Badge overlay */}
              <div className="absolute bottom-8 left-8 right-8 bg-white/90 backdrop-blur p-6 rounded-2xl shadow-xl">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#F5A623] rounded-full flex items-center justify-center text-white">
                    <Star fill="currentColor" size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-[#3E1F00]">Produção Diária</p>
                    <p className="text-sm text-[#3E1F00]/60">Saindo do forno direto para você</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Prova Social / Números */}
      <section className="bg-white py-12 border-y border-[#3E1F00]/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, idx) => (
              <motion.div 
                key={idx}
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 20 }}
                viewport={{ once: true }}
                className="flex flex-col items-center text-center p-6"
              >
                <div className="w-16 h-16 bg-[#F5A623]/10 rounded-full flex items-center justify-center text-[#F5A623] mb-4">
                  <stat.icon size={32} />
                </div>
                <h3 className="text-4xl font-['Playfair_Display'] font-black text-[#3E1F00] mb-2">{stat.value}</h3>
                <p className="text-[#3E1F00]/60 font-medium uppercase tracking-widest text-xs">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Seção de Produtos */}
      <section id="produtos" className="py-24 bg-[#FFF8F0]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-['Playfair_Display'] font-black mb-4">Nossas Especialidades</h2>
            <p className="text-[#3E1F00]/60 text-lg max-w-2xl mx-auto">Produtos feitos com ingredientes selecionados para garantir a recompra no seu balcão.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                className="group bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all border border-[#3E1F00]/5"
              >
                <div className={`h-48 bg-gradient-to-br ${product.color} relative overflow-hidden flex items-center justify-center`}>
                  <ShoppingBag className="text-white/30 w-16 h-16 transform group-hover:scale-110 transition-transform" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/20 via-transparent to-transparent opacity-50" />
                </div>
                <div className="p-6">
                  <h4 className="text-xl font-bold mb-2 group-hover:text-[#F5A623] transition-colors">{product.name}</h4>
                  <p className="text-[#3E1F00]/60 text-sm leading-relaxed mb-4">{product.description}</p>
                  <div className="flex items-center text-[#F5A623] font-bold text-sm">
                    Preço sob consulta <ChevronRight size={16} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Por que nos escolher */}
      <section className="py-24 bg-[#3E1F00] text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-['Playfair_Display'] font-black mb-8">A parceria que seu negócio merece.</h2>
              <p className="text-white/70 text-lg mb-12 leading-relaxed">
                Entendemos as dores do pequeno e médio empresário. Por isso, nosso modelo B2B é desenhado para ser sem burocracia e focado na sua lucratividade.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {benefits.map((benefit, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="shrink-0 w-12 h-12 bg-[#F5A623] rounded-lg flex items-center justify-center text-white">
                      <benefit.icon size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">{benefit.title}</h4>
                      <p className="text-white/60 text-sm">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1544650039-2287f3299767?auto=format&fit=crop&q=80&w=1200')] bg-cover bg-center" />
                <div className="absolute inset-0 bg-[#F5A623]/20 mix-blend-overlay" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3E1F00] via-transparent to-transparent" />
              </div>
              {/* Floating label */}
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-2xl text-[#3E1F00]">
                <p className="text-3xl font-black font-['Playfair_Display'] mb-1">98%</p>
                <p className="text-xs uppercase tracking-widest font-bold opacity-60">Satisfação dos Revendedores</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Como funciona */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-['Playfair_Display'] font-black mb-4">Comece a revender hoje</h2>
            <p className="text-[#3E1F00]/60 text-lg">Um processo simples para você focar no que importa: vender.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {steps.map((step, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="relative text-center group"
              >
                {idx < steps.length - 1 && (
                  <div className="hidden md:block absolute top-10 left-[70%] w-full border-t-2 border-dashed border-[#F5A623]/30 z-0" />
                )}
                <div className="w-20 h-20 bg-[#FFF8F0] border-2 border-[#F5A623] text-[#F5A623] rounded-full flex items-center justify-center text-3xl font-black mx-auto mb-6 relative z-10 group-hover:bg-[#F5A623] group-hover:text-white transition-all">
                  {idx + 1}
                </div>
                <h4 className="text-xl font-bold mb-4">{step.title}</h4>
                <p className="text-[#3E1F00]/60">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Depoimentos */}
      <section className="py-24 bg-[#FFF8F0]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-['Playfair_Display'] font-black mb-4">Quem já revende, recomenda</h2>
            <div className="flex justify-center gap-1 text-[#F5A623] mb-4">
              {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" size={20} />)}
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ scale: 1.02 }}
                className="bg-white p-8 rounded-3xl shadow-lg border border-[#3E1F00]/5"
              >
                <div className="mb-6 opacity-30">
                  <MessageCircle size={40} className="fill-[#F5A623] text-[#F5A623]" />
                </div>
                <p className="text-[#3E1F00]/80 italic mb-8 leading-relaxed">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#F5A623] to-[#3E1F00] rounded-full shrink-0" />
                  <div>
                    <p className="font-bold">{t.name}</p>
                    <p className="text-[#3E1F00]/60 text-xs uppercase tracking-tighter">{t.business}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CTA Final */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto bg-gradient-to-br from-[#3E1F00] to-[#5c2e00] rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#F5A623]/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-[#25D366]/5 rounded-full blur-3xl" />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <span className="inline-block text-[#F5A623] font-bold text-sm mb-6 uppercase tracking-[0.2em]">Oportunidade de expansão</span>
            <h2 className="text-4xl md:text-6xl font-['Playfair_Display'] font-black text-white mb-8">Vagas limitadas para novos revendedores em BH.</h2>
            <p className="text-white/70 text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
              Mantemos nosso padrão de qualidade artesanal de forma controlada. Entre em contato agora para garantir o fornecimento para o seu bairro.
            </p>
            <a 
              href={WHATSAPP_LINK}
              className="bg-[#25D366] hover:bg-[#128C7E] text-white px-10 py-5 rounded-2xl font-black text-xl flex items-center justify-center gap-3 shadow-xl inline-flex transition-all hover:scale-105 active:scale-95"
            >
              <MessageCircle size={28} />
              GARANTIR MINHA VAGA 🚀
            </a>
            <p className="mt-8 text-white/40 text-sm flex items-center justify-center gap-2">
              <CheckCircle size={16} /> Sem taxas de adesão ou contratos abusivos.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 8. Footer */}
      <footer className="bg-white border-t border-[#3E1F00]/5 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="md:col-span-2">
              <h2 className="text-3xl font-['Playfair_Display'] font-black mb-6">Dulce Vale<span className="text-[#F5A623]">.</span></h2>
              <p className="text-[#3E1F00]/60 max-w-sm mb-8 leading-relaxed">
                Elevando o nível dos produtos doces no comércio de Belo Horizonte desde 2021. Qualidade artesanal com escala comercial.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-[#FFF8F0] border border-[#3E1F00]/5 flex items-center justify-center text-[#F5A623] hover:bg-[#F5A623] hover:text-white transition-all">
                  <Instagram size={20} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-[#FFF8F0] border border-[#3E1F00]/5 flex items-center justify-center text-[#F5A623] hover:bg-[#F5A623] hover:text-white transition-all">
                  <Phone size={20} />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-6">Contato</h4>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-[#3E1F00]/60 italic">
                  <Phone size={18} className="text-[#F5A623]" /> (31) 99999-9999
                </li>
                <li className="flex items-center gap-3 text-[#3E1F00]/60 italic">
                  <MessageCircle size={18} className="text-[#F5A623]" /> WhatsApp Comercial
                </li>
                <li className="flex items-center gap-3 text-[#3E1F00]/60 italic">
                  <Instagram size={18} className="text-[#F5A623]" /> @dulcevale_b2b
                </li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-6">Localização</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-[#3E1F00]/60 italic">
                  <MapPin size={18} className="text-[#F5A623] shrink-0 mt-1" />
                  Atendemos toda BH e Região Metropolitana
                </li>
                <li className="pt-2 text-xs font-bold text-[#F5A623] uppercase tracking-widest">
                  Centro de Distribuição
                </li>
                <li className="text-[#3E1F00]/40 text-sm">
                  Distrito Industrial, Contagem - MG
                </li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-[#3E1F00]/5 flex flex-col md:row items-center justify-between gap-4 text-xs font-medium text-[#3E1F00]/40 uppercase tracking-widest">
            <p>© 2024 Dulce Vale Padaria B2B. Todos os direitos reservados.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-[#F5A623] transition-colors">Termos</a>
              <a href="#" className="hover:text-[#F5A623] transition-colors">Privacidade</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
