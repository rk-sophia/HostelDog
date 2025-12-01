import React, { useState } from "react";
import "./App.css";
import logo from "./assets/Logo.png";



function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const [mostrarSobreDev, setMostrarSobreDev] = useState(false);

  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [data, setData] = useState("");
  const [porte, setPorte] = useState("");
  const [preco, setPreco] = useState(null);


  const calcularPreco = () => {
    let valor = 0;

    if (porte === "pequeno") valor = 60;
    else if (porte === "médio") valor = 90;
    else if (porte === "grande") valor = 120;

    setPreco(valor);
  };
  const [expandedIndex, setExpandedIndex] = useState(null);
  const handleExpand = (index) => {
    setExpandedIndex(prev => (prev === index ? null : index));
  };
  const services = [
    {
      icon: "🐶",
      title: "Creche Diária",
      desc: "Dia inteiro de diversão, segurança e cuidado.",
      details:
        "Na creche, seu pet participa de atividades recreativas, socialização supervisionada, descanso controlado e enriquecimento ambiental."
    },
    {
      icon: "🏨",
      title: "Hospedagem",
      desc: "Conforto e segurança para pernoite.",
      details:
        "Nossa hospedagem oferece suítes aconchegantes, supervisão 24h, alimentação conforme rotina e monitoramento constante."
    },
    {
      icon: "🏠",
      title: "Atendimento Residencial",
      desc: "Cuiaddo com seu bichano no conforto do seu lar.",
      details:
        "Fazemos atendimento residencial para felinos, aves e roedores."
    },
        {
      icon: "🥎",
      title: "Rotina",
      desc: "Compromisso com horário é muito valorizado",
      details:
          "Horário de Entrada: 07:00-10:00. Alimentação: 11hr. Descanso e banho de Sol e muita brincadeira. Horário de Saída: 17:00-19:00"
    }
  ];


  return (
    <div className="app">
      {/* Navbar */}
        <nav className="navbar">

          {/* LOGO */}
          <a href="#hero">
            <img src={logo} alt="Logo" className="logo-img" />
          </a>

          {/* Botão Hamburguer (aparece só no mobile) */}
          <button 
            className="menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "✖" : "☰"}
          </button>

          {/* Links Desktop */}
          <ul className="nav-links">
            <li><a href="#sobre">Sobre</a></li>
            <li><a href="#servicos">Serviços</a></li>
            <li><a href="#avaliacoes">Avaliações</a></li>
            <li><a href="#contato">Contato</a></li>
          </ul>

          {/* Menu Mobile */}
          {menuOpen && (
            <ul className="nav-mobile">
              <li><a href="#sobre" onClick={() => setMenuOpen(false)}>Sobre</a></li>
              <li><a href="#servicos" onClick={() => setMenuOpen(false)}>Serviços</a></li>
              <li><a href="#avaliacoes" onClick={() => setMenuOpen(false)}>Avaliações</a></li>
              <li><a href="#contato" onClick={() => setMenuOpen(false)}>Contato</a></li>
            </ul>
          )}
        </nav>

      {/* Hero */}
      <section className="hero" id="hero">
        <div className="hero-overlay">
          <h2 className="hero-title">O lugar perfeito para o seu melhor amigo!</h2>
          <a href="#contato" className="hero-button">
            Agende uma visita
          </a>
        </div>
      </section>

      {/* Seção 1 - Sobre */}
      <section id="sobre" className="secao laranja">
        <h2>🐾Sobre Nós🐾</h2>
        <p>
          No <strong>Hostel Dog</strong>, o seu pet é tratado com todo amor e cuidado!
          Oferecemos hospedagem, recreação e acompanhamento personalizado para cada hóspede 🐕
        </p>
        <p>
          💛Atendimento em âmbito familiar, sem estresse e sem mudanças de rotina.
           Zelamos por impacto positivo tanto na creche quando na hospedagem. Temos adestramento positivo e passivo tudo com a necessidade e particularidades de cada cãozinho. Fazemos atendimento residencial para felinos, aves e roedores.
           Estamos no mercado desde 2020.
        </p>
                <div className="socials">
          <a href="https://instagram.com" target="_blank" rel="noreferrer">
            <i className="fa-brands fa-instagram"></i>
          </a>

          <a href="https://wa.me/5511910835866" target="_blank" rel="noreferrer">
            <i className="fa-brands fa-whatsapp"></i>
          </a>
        </div>
        <div className="about-video">
          <iframe
            width="100%"
            height="515"
            src="https://www.youtube.com/embed/rXj0x1xEKyk?si=pMxIn5xBdVkpKDu1"
            title="Vídeo sobre o Hostel Dog"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </section>

      {/* Serviços */}
      <section id="servicos" className="services-section">
        <h3 className="services-title">Nossos Serviços</h3>

        <div className="services-grid">
          {services.map((servico, i) => (
            <div 
              key={i}
              className={`service-card ${expandedIndex === i ? "expanded" : ""}`}
              onClick={() => handleExpand(i)}
            >
              <div className="service-header">
                <span className="service-icon">{servico.icon}</span>
                <div>
                  <h4 className="service-title">{servico.title}</h4>
                  <p className="service-desc">{servico.desc}</p>
                </div>
              </div>

              <div
                className="service-details-wrapper"
                style={{
                  maxHeight: expandedIndex === i ? "200px" : "0px",
                  opacity: expandedIndex === i ? 1 : 0,
                }}
              >
                <p className="service-details">{servico.details}</p>
              </div>
            </div>
          ))}
        </div>
      </section>




      {/* Seção 3 - Avaliações */}
      <section id="avaliacoes" className="secao roxo">
        <h2>O que nossos clientes dizem</h2>
        <p>
          As avaliações reais do Hostel Dog estão disponíveis no nosso{" "}
          <a
            href="https://www.google.com/search?sca_esv=5288266b91241921&rlz=1C1GCEU_pt-PTBR1161BR1161&biw=1303&bih=722&sxsrf=AE3TifPvd072uIkWqREm8NwtCw8PO-jsdA:1763413127580&si=AMgyJEtREmoPL4P1I5IDCfuA8gybfVI2d5Uj7QMwYCZHKDZ-E39IAvCHETpc1mpOerb-rhsimAPe92owSXyBk3uRFabB9Wp7549MjReZx13gdtJgOAXnUQund-uSx55pTVGr659c7X4eHxSX3Y4W2cqhwhJBghOf_fvnz7L8uO3E21iczwz7yAE%3D&q=Hostel+Dog+-+Daycare+e+Hospedagem+Canina+Coment%C3%A1rios&sa=X&ved=2ahUKEwjl8L7oifqQAxX0ILkGHRjzO_sQ0bkNegQIJhAE"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google Maps
          </a>
          💬  
        </p>
        <div className="comentarios">
          <blockquote>"Sempre que viajo a Kiara fica em excelentes mãos! Fico super tranquilo em deixá-la nas mãos da Tati, e sempre me manda videos para matar a saudades da minha doguinha"</blockquote>
          <blockquote>"A Tia Tati é incrível! Meus dois filhos pet ficam com ela na creche, diariamente, há quase um ano. E eles amam! Muita interação, muita alegria e preço justo. Podem confiar!"</blockquote>
          <blockquote>"Meu neném ama demais a creche dele!! As tias tratam eles muito bem, mandam vídeos e fotos durante o dia, meu dog gasta bastaaante energia!!Sempre feliz na creche!"</blockquote>
        </div>
      </section>

      {/* Contato e Agendamento */}
      <section id="contato" className="contato-section">
        <h3 className="contato-title">Agende sua Visita</h3>
        <div className="horario">
        <h4>
          Horário de Funcionamento:
        </h4>
          <blockquote>Segunda à Sexta das 07:00-19:00</blockquote>
          <blockquote>Sábado das 09:00-18:00</blockquote>
          <blockquote>Domingo e Feriado <strong>Fechado</strong></blockquote>
        </div>
        <p className="contato-desc">
          Preencha o formulário abaixo para agendar uma visita e calcular o preço conforme o porte do seu cãozinho.
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            alert(
              `Visita agendada para ${nome} em ${data || "a definir"}. Valor estimado: R$${preco}`
            );
          }}
          className="contato-form"
        >
          <input
            type="text"
            placeholder="Nome do seu pet"
            required
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />

          <input
            type="tel"
            placeholder="Telefone (11) 99999-9999"
            required
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
          />

          <input
            type="date"
            required
            value={data}
            onChange={(e) => setData(e.target.value)}
          />

          <select
            value={porte}
            onChange={(e) => {
              setPorte(e.target.value);
              calcularPreco(e.target.value);
            }}
          >
            <option value="">Selecione o porte</option>
            <option value="pequeno">Pequeno</option>
            <option value="médio">Médio</option>
            <option value="grande">Grande</option>
          </select>

          <button type="submit" className="btn-agendar">
            Agendar Visita
          </button>
        </form>

        {preco !== null && (
          <p className="preco-resultado">
            💰 Valor estimado para {nome || "seu pet"}: <strong>R$ {preco}</strong>
          </p>
        )}

        <div className="contato-info">
          <a href="https://wa.me/5511910835866" className="contato-btn">
            📞 (11) 91083-5866
          </a>
          <a
            href="https://maps.app.goo.gl/idME5ZXmKLAbm2Fy8"
            target="_blank"
            rel="noopener noreferrer"
            className="contato-btn"
          >
            📍 R. Solar dos Pinheiros, 72 - SP
          </a>
          {mostrarSobreDev && (
            <div className="dev-modal-overlay" onClick={() => setMostrarSobreDev(false)}>
              <div className="dev-modal" onClick={(e) => e.stopPropagation()}>
                <h2 className="dev-title">Sobre a Desenvolvedora</h2>

                <p className="dev-text">
                  Olá! Meu nome é <strong>Sophia</strong> e sou responsável pelo desenvolvimento deste site.
                  Atualmente estudo Análise e Desenvolvimento de Sistemas e sou apaixonada por 
                  desenvolvimento web, especialmente front-end. E juntamente com amor pelos cãezinhos, decidi doar este projeto para Tatiane, dona da creche e hospedagem canina onde tive oportunidade de trabalhar por quase 2 meses e recomendo muito os serviços que oferecem lá.
                </p>

                <p className="dev-text">
                  Este projeto foi criado especialmente para apresentar o Hostel Dog, demonstrando
                  habilidades como React, responsividade, design e boas práticas de UI.
                </p>

                <h3 className="dev-subtitle">Contato e Redes</h3>

                <div className="dev-social">
                  <a href="https://www.instagram.com/r_k_sophia?igsh=N2lkcXg1bmR0aWxp" target="_blank" rel="noopener noreferrer">
                    <i className="fa-brands fa-instagram"></i>
                  </a>
                  <a href="https://github.com/rk-sophia" target="_blank" rel="noopener noreferrer">
                    <i className="fa-brands fa-github"></i>
                  </a>
                  <a href="mailto:soph62217@gmail.com">
                    <i className="fa-solid fa-envelope"></i>
                  </a>
                </div>

                <button className="dev-close-btn" onClick={() => setMostrarSobreDev(false)}>
                  Fechar
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      <footer className="footer">
         © {new Date().getFullYear()} Hostel Dog & CIA — Creche e Hospedagem Canina 🐾

        <a className="dev-link" onClick={() => setMostrarSobreDev(true)}>
          Saiba mais sobre o desenvolvedor
        </a>
      </footer>

    </div>
  );
}

export default App;
