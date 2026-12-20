import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

function App() {
  const [pagina, setPagina] = useState("inicio");
  const [personagens, setPersonagens] = useState(
    JSON.parse(localStorage.getItem("il_personagens") || "[]")
  );
  const [simulacoes, setSimulacoes] = useState(
    JSON.parse(localStorage.getItem("il_simulacoes") || "[]")
  );
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [titulo, setTitulo] = useState("");

  useEffect(() => {
    localStorage.setItem("il_personagens", JSON.stringify(personagens));
  }, [personagens]);

  useEffect(() => {
    localStorage.setItem("il_simulacoes", JSON.stringify(simulacoes));
  }, [simulacoes]);

  function adicionarPersonagem(e) {
    e.preventDefault();
    if (!nome.trim()) return;
    setPersonagens([...personagens, { id: Date.now(), nome, descricao }]);
    setNome("");
    setDescricao("");
  }

  function adicionarSimulacao(e) {
    e.preventDefault();
    if (!titulo.trim()) return;
    setSimulacoes([...simulacoes, {
      id: Date.now(),
      titulo,
      resultado: "Pendente"
    }]);
    setTitulo("");
  }

  function menu(id, texto) {
    return (
      <button
        className={pagina === id ? "menu ativo" : "menu"}
        onClick={() => setPagina(id)}
      >
        {texto}
      </button>
    );
  }

  return (
    <div className="app">
      <header>
        <div className="marca">IDENTITY<span> LAB</span></div>
        <small>LABORATÓRIO DE IDENTIDADE DIGITAL</small>
      </header>

      <nav>
        {menu("inicio", "Painel")}
        {menu("personagens", "Personagens")}
        {menu("simulacoes", "Simulações")}
        {menu("analise", "Análises")}
      </nav>

      <main>
        {pagina === "inicio" && (
          <>
            <p className="etiqueta">AMBIENTE ACADÊMICO</p>
            <h1>Identidade digital sob análise.</h1>
            <p className="sub">
              Estude engenharia social, reconhecimento de fraudes
              e prevenção de golpes em um ambiente controlado.
            </p>

            <section className="indicadores">
              <article>
                <strong>{personagens.length}</strong>
                <span>Personagens</span>
              </article>
              <article>
                <strong>{simulacoes.length}</strong>
                <span>Simulações</span>
              </article>
            </section>

            <h2>Área de trabalho</h2>
            <div className="atalhos">
              <button onClick={() => setPagina("personagens")}>
                + Cadastrar personagem
              </button>
              <button onClick={() => setPagina("simulacoes")}>
                + Nova simulação
              </button>
            </div>
          </>
        )}

        {pagina === "personagens" && (
          <>
            <p className="etiqueta">CADASTRO</p>
            <h1>Personagens</h1>
            <p className="sub">Utilize somente personagens fictícios ou autorizados.</p>

            <form onSubmit={adicionarPersonagem}>
              <label>Nome do personagem</label>
              <input value={nome} onChange={e => setNome(e.target.value)}
                placeholder="Ex.: Personagem A" required />
              <label>Descrição</label>
              <textarea value={descricao}
                onChange={e => setDescricao(e.target.value)}
                placeholder="Informações do personagem" />
              <button type="submit">Cadastrar personagem</button>
            </form>

            {personagens.map(p => (
              <article className="item" key={p.id}>
                <strong>{p.nome}</strong>
                <p>{p.descricao}</p>
                <button onClick={() => setPersonagens(personagens.filter(x => x.id !== p.id))}>
                  Excluir
                </button>
              </article>
            ))}
          </>
        )}

        {pagina === "simulacoes" && (
          <>
            <p className="etiqueta">EXPERIMENTOS CONTROLADOS</p>
            <h1>Simulações</h1>
            <p className="sub">
              Registre exercícios autorizados de conscientização e prevenção.
            </p>

            <form onSubmit={adicionarSimulacao}>
              <label>Nome da simulação</label>
              <input value={titulo}
                onChange={e => setTitulo(e.target.value)}
                placeholder="Ex.: Verificação de identidade" required />
              <button type="submit">Criar simulação</button>
            </form>

            {simulacoes.map(s => (
              <article className="item" key={s.id}>
                <strong>{s.titulo}</strong>
                <p>Status: {s.resultado}</p>
                <button onClick={() => setSimulacoes(simulacoes.filter(x => x.id !== s.id))}>
                  Excluir
                </button>
              </article>
            ))}
          </>
        )}

        {pagina === "analise" && (
          <>
            <p className="etiqueta">RESULTADOS</p>
            <h1>Painel de análise</h1>
            <section className="indicadores">
              <article>
                <strong>{personagens.length}</strong>
                <span>Personagens cadastrados</span>
              </article>
              <article>
                <strong>{simulacoes.length}</strong>
                <span>Simulações registradas</span>
              </article>
            </section>
            <p className="sub">
              Registre os resultados dos exercícios e avalie os
              aprendizados sobre verificação de identidade.
            </p>
            <button onClick={() => {
              const dados = { personagens, simulacoes };
              const arquivo = new Blob(
                [JSON.stringify(dados, null, 2)],
                { type: "application/json" }
              );
              const url = URL.createObjectURL(arquivo);
              const link = document.createElement("a");
              link.href = url;
              link.download = "relatorio-identity-lab.json";
              link.click();
              URL.revokeObjectURL(url);
            }}>
              Exportar relatório
            </button>
          </>
        )}
      </main>

      <footer>
        IDENTITY LAB · PROJETO ACADÊMICO · 2026
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
