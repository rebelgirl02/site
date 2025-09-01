import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Mail, Phone, Scale, Heart, Lightbulb, Users, Target, Leaf, Handshake, Star, BookOpen, RotateCcw, MessageCircle, Rainbow } from 'lucide-react'
import './App.css'

function App() {
  const [activeSection, setActiveSection] = useState('inicio')

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId)
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50">
      {/* Header */}
      <header className="fixed top-0 w-full bg-white/90 backdrop-blur-md shadow-sm z-50">
        <nav className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
                <Scale className="w-6 h-6 text-white" />
              </div>
              <span className="font-bold text-xl text-gray-800">Yasmin Piovezan</span>
            </div>
            
            <div className="hidden md:flex space-x-6">
              {[
                { id: 'inicio', label: 'Início' },
                { id: 'sobre', label: 'Sobre' },
                { id: 'missao', label: 'Missão' },
                { id: 'servicos', label: 'Serviços' },
                { id: 'portfolio', label: 'Portfólio' },
                { id: 'contato', label: 'Contato' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`px-4 py-2 rounded-full transition-all ${
                    activeSection === item.id
                      ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white'
                      : 'text-gray-600 hover:text-pink-600'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <Button className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700">
              Fale Comigo
            </Button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="inicio" className="pt-24 pb-16 px-4">
        <div className="container mx-auto text-center">
          <div className="mb-8">
            <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-r from-pink-500 via-purple-500 to-orange-500 rounded-full flex items-center justify-center shadow-2xl">
              <Scale className="w-16 h-16 text-white" />
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
              Yasmin
            </span>{' '}
            <span className="text-gray-800">Piovezan</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-4xl mx-auto leading-relaxed">
            Facilito o cumprimento de burocracias e agilizo o acesso a verbas públicas e privadas destinadas à cultura.
          </p>
          
          <p className="text-lg text-gray-700 mb-12 max-w-3xl mx-auto">
            Advogada e Gestora Cultural especializada em projetos culturais incentivados. Mais de 8 anos de experiência unindo expertise jurídica à gestão estratégica para transformar visões criativas em realidade com segurança e excelência.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-lg px-8 py-4"
              onClick={() => scrollToSection('contato')}
            >
              Vamos trabalhar juntos? →
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-2 border-purple-300 text-purple-600 hover:bg-purple-50 text-lg px-8 py-4"
            >
              📁 Ver Portfólio
            </Button>
          </div>
          
          {/* Contact Info */}
          <div className="flex flex-col sm:flex-row gap-8 justify-center items-center">
            <div className="flex items-center space-x-3 bg-white/70 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg">
              <Mail className="w-5 h-5 text-blue-500" />
              <div>
                <p className="text-sm text-gray-500">E-mail</p>
                <p className="font-medium text-gray-800">falecomtalhe@gmail.com</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 bg-white/70 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg">
              <Phone className="w-5 h-5 text-pink-500" />
              <div>
                <p className="text-sm text-gray-500">Telefone</p>
                <p className="font-medium text-gray-800">(27) 99835-6603</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">Sobre Yasmin</h2>
            <h3 className="text-2xl text-purple-600 mb-8">Jurisdição Criativa e Identidade Capixaba</h3>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Uma profissional que une a paixão pela arte com o rigor da lei, criando pontes entre a criatividade e a conformidade legal.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h4 className="text-2xl font-bold text-gray-800 mb-6">Transformando Visões em Realidade</h4>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Com mais de 8 anos de experiência na intersecção entre direito e cultura, Yasmin Piovezan se destaca como uma especialista única no mercado brasileiro. Sua trajetória inclui a gestão de mais de 60 projetos culturais aprovados na Secretaria de Estado da Cultura do ES.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Formada em Direito pela FAESA e especializada em Advocacia Cível pela FMP, Yasmin possui certificação em Gestão de Projetos pelo Google Career Certificates. Sua expertise abrange desde a elaboração de contratos até a gestão completa de projetos culturais incentivados.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Sua abordagem única combina o rigor técnico do universo jurídico com a sensibilidade artística necessária para compreender e potencializar projetos culturais, sempre com foco na transparência e na geração de impacto social positivo.
              </p>
            </div>
            
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-pink-50 to-purple-50 p-6 rounded-2xl">
                <h5 className="font-bold text-gray-800 mb-4">Minhas Paixões</h5>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <Leaf className="w-5 h-5 text-green-500" />
                    <span className="text-gray-700">Observar brotinhos nas minhas plantas</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-lg">☕</span>
                    <span className="text-gray-700">Cafézinho coado na hora</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Heart className="w-5 h-5 text-pink-500" />
                    <span className="text-gray-700">Meus pets: Lua e Joca</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-lg">🎶</span>
                    <span className="text-gray-700">Poesia, Rita Lee e assistir bons shows</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-lg">✊</span>
                    <span className="text-gray-700">Cultura Capixaba e Justiça Social</span>
                  </div>
                </div>
              </div>
              
              <div className="text-center">
                <div className="text-4xl font-bold text-purple-600 mb-2">100%</div>
                <p className="text-gray-600">Compromisso com Resultados</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section id="missao" className="py-16 bg-gradient-to-r from-purple-50 to-pink-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-8">Minha Missão</h2>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl">
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Minha missão é <strong className="text-purple-600">empoderar e desmistificar o acesso a recursos</strong> para os agentes culturais capixabas. Através da "Jurisdição Criativa", uma abordagem que une minha expertise jurídica e em gestão cultural, facilito a elaboração e gestão de projetos incentivados, transformando a burocracia em um caminho claro para o fomento cultural no Espírito Santo.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Com a experiência direta na regulamentação e análise da Lei de Incentivo à Cultura Capixaba (LICC) na Secult, além da minha atuação como advogada, meu propósito é <strong className="text-purple-600">multiplicar esse conhecimento, democratizando o acesso a verbas públicas e privadas</strong>. Acredito que a cultura é um pilar fundamental para a transformação social, fortalecendo a identidade, o pertencimento, o senso de comunidade e a democracia na nossa sociedade.
            </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section id="servicos" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-8">Valores que Guiam Minha Atuação</h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Star className="w-8 h-8" />,
                title: "Excelência",
                description: "Compromisso com a alta qualidade em todos os serviços prestados e resultados entregues.",
                color: "from-yellow-400 to-orange-500"
              },
              {
                icon: <Handshake className="w-8 h-8" />,
                title: "Colaboração",
                description: "Fomento a parcerias e ao trabalho em rede para alcançar objetivos comuns.",
                color: "from-blue-400 to-purple-500"
              },
              {
                icon: <Lightbulb className="w-8 h-8" />,
                title: "Inovação",
                description: "Busca contínua por novas abordagens e soluções criativas para os desafios do setor.",
                color: "from-green-400 to-blue-500"
              },
              {
                icon: <Heart className="w-8 h-8" />,
                title: "Impacto Social",
                description: "Contribuição para o desenvolvimento da arte e da cultura, gerando valor para a sociedade.",
                color: "from-pink-400 to-red-500"
              }
            ].map((value, index) => (
              <div key={index} className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <div className={`w-16 h-16 bg-gradient-to-r ${value.color} rounded-2xl flex items-center justify-center text-white mb-4 mx-auto`}>
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3 text-center">{value.title}</h3>
                <p className="text-gray-600 text-center leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Competencies Section */}
      <section id="portfolio" className="py-16 bg-gradient-to-r from-pink-50 to-purple-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-8">Minhas Competências Essenciais</h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Lightbulb className="w-6 h-6" />,
                title: "Visão (Inovação)",
                description: "Criação do Festival Resisto.ES (pandemia) e oficinas para produtores.",
                color: "from-yellow-400 to-orange-500"
              },
              {
                icon: <BookOpen className="w-6 h-6" />,
                title: "Aprendizado Contínuo",
                description: "Certificações: Google Project Management, MROSC (ENAP), Parecerista Cultural.",
                color: "from-blue-400 to-purple-500"
              },
              {
                icon: <RotateCcw className="w-6 h-6" />,
                title: "Flexibilidade",
                description: "Transição Direito → Gestão Cultural; atuação diversificada no setor.",
                color: "from-green-400 to-blue-500"
              },
              {
                icon: <Target className="w-6 h-6" />,
                title: "Foco no Cliente",
                description: "Linguagem acessível para produtores (traduzir juridiquês para capixabês).",
                color: "from-pink-400 to-red-500"
              },
              {
                icon: <MessageCircle className="w-6 h-6" />,
                title: "Comunicação",
                description: "Preferência por mensagens simples, objetivas e positivas.",
                color: "from-purple-400 to-pink-500"
              },
              {
                icon: <Rainbow className="w-6 h-6" />,
                title: "Respeito à Diversidade",
                description: "Fundação do Coletivo Resisto.ES e curadoria inclusiva.",
                color: "from-indigo-400 to-purple-500"
              }
            ].map((competency, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
                <div className={`w-12 h-12 bg-gradient-to-r ${competency.color} rounded-xl flex items-center justify-center text-white mb-4`}>
                  {competency.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-3">{competency.title}</h3>
                <p className="text-gray-600 leading-relaxed">{competency.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contato" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-8">Vamos Conversar?</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Pronta para transformar sua visão criativa em realidade com segurança jurídica e excelência.
            </p>
          </div>
          
          <div className="max-w-2xl mx-auto">
            <div className="bg-gradient-to-r from-pink-50 to-purple-50 p-8 rounded-3xl shadow-xl">
              <div className="space-y-6">
                <div className="flex items-center space-x-4 p-4 bg-white rounded-2xl shadow-sm">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full flex items-center justify-center">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-medium">E-mail</p>
                    <p className="text-lg font-bold text-gray-800">falecomtalhe@gmail.com</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4 p-4 bg-white rounded-2xl shadow-sm">
                  <div className="w-12 h-12 bg-gradient-to-r from-pink-400 to-pink-600 rounded-full flex items-center justify-center">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-medium">Telefone</p>
                    <p className="text-lg font-bold text-gray-800">(27) 99835-6603</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 text-center">
                <Button 
                  size="lg" 
                  className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-lg px-12 py-4"
                >
                  Fale Comigo Agora
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
              <Scale className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl">Yasmin Piovezan</span>
          </div>
          <p className="text-gray-400 mb-4">Jurisdição Criativa - Transformando visões em realidade</p>
          <p className="text-sm text-gray-500">© 2024 Yasmin Piovezan. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  )
}

export default App

