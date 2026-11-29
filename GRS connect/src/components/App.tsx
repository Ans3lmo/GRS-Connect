import { useState, useEffect } from "react";

function App() {
  const [horarios, setHorarios] = useState<Horario[]>([]);

  useEffect(() => {
    async function buscaHorarios() {
      try {
        const resposta = await fetch("http://localhost:3000/horarios");
        if (!resposta.ok) throw new Error("Erro ao consultar a agenda");
        const dados = await resposta.json();
        // console.log(dados)
        setHorarios(dados);
      } catch (erro) {
        alert("Erro ao carregar os dados. Verifique start do servidor");
        console.log(`Erro: ${erro.message}`);
      }
    }
    buscaHorarios();
  }, []);
}

export default App;
