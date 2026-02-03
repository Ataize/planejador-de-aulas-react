import React from "react";
import "./App.css";

function App() {
  const [tema, setTema] = React.useState("");
  const [objetivo, setObjetivo] = React.useState("");
  const [atividades, setAtividades] = React.useState("");
  // Criar lista de plano
  const [planos, setPlanos] = React.useState<
    { tema: string; objetivo: string; atividades: string }[]
  >([]);
  function handleSubmit(event: React.SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    const novoPlano = {
      tema,
      objetivo,
      atividades,
    };

    setPlanos((prevPlanos) => [...prevPlanos, novoPlano]);
    setTema("");
    setObjetivo("");
    setAtividades("");
  }

  return (
    <>
      <h1>Planejador de Aulas</h1>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          border: "1px solid #ccc",
          padding: "10px",
          marginTop: "10px",
        }}
      >
        <label htmlFor="tema">Tema da aula</label>
        <input
          type="text"
          id="tema"
          value={tema}
          onChange={(e) => setTema(e.target.value)}
        />

        <label htmlFor="objetivo">Objetivo</label>
        <textarea
          id="objetivo"
          value={objetivo}
          onChange={(e) => setObjetivo(e.target.value)}
        />

        <label htmlFor="atividades">Atividades</label>
        <textarea
          name="atividades"
          id="atividades"
          value={atividades}
          onChange={(e) => setAtividades(e.target.value)}
        ></textarea>

        <button type="submit">Salvar Plano</button>
      </form>

      <section>
        <h2>Planos Salvos</h2>
        {planos.map((plano, index) => (
          <div
            key={index}
            className="plano"
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              marginTop: "10px",
            }}
          >
            <h3>{plano.tema}</h3>
            <p>
              <strong>Objetivo:</strong> {plano.objetivo}
            </p>
            <p>
              <strong>Atividades:</strong> {plano.atividades}
            </p>
          </div>
        ))}
      </section>
    </>
  );
}

export default App;
