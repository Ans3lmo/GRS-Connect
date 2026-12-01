import { useEffect, useState } from "react";
import Swal from "sweetalert2";

type Horario = {
  id: string;
  data: string;
  hora: string;
  disponivel: boolean;
};

type Servico = {
  id: string;
  nome: string;
  preco: number;
  duracao: number;
};

function Horarios() {
  const [horarios, setHorarios] = useState<Horario[]>([]);
  const [servicos, setServicos] = useState<Servico[]>([]);
  const [servicoSelecionado, setServicoSelecionado] = useState("");
  const [cliente, setCliente] = useState("");

  useEffect(() => {
    fetch("http://localhost:3000/horarios")
      .then((resposta) => resposta.json())
      .then((dados) => setHorarios(dados));
  }, []);

  useEffect(() => {
    fetch("http://localhost:3000/servicos")
      .then((resposta) => resposta.json())
      .then((dados) => setServicos(dados));
  }, []);

  async function agendarHorario(horario: Horario) {
    const servico = servicos.find(
      (servico) => servico.id === servicoSelecionado,
    );

    if (!cliente.trim() || !servico) {
      Swal.fire({
        title: "Atenção!",
        text: "Informe seu nome e selecione um serviço.",
        icon: "warning",
        background: "#111111",
        color: "#FFFFFF",
        confirmButtonColor: "#7F1D1D",
      });

      return;
    }

    if (!horario.disponivel) {
      return;
    }

    const confirmacao = await Swal.fire({
      title: "Confirmar agendamento?",
      text: `${cliente} - ${servico.nome} às ${horario.hora} do dia ${horario.data.split("-").reverse().join("/")}.`,
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Confirmar",
      cancelButtonText: "Cancelar",
      background: "#111111",
      color: "#FFFFFF",
      confirmButtonColor: "#7F1D1D",
    });

    if (!confirmacao.isConfirmed) {
      return;
    }

    try {
      const resposta = await fetch(
        `http://localhost:3000/horarios/${horario.id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            disponivel: false,
            cliente: cliente.trim(),
            servicoId: servico.id,
          }),
        },
      );

      if (!resposta.ok) {
        throw new Error("Erro no agendamento");
      }

      const horarioAtualizado = await resposta.json();

      setHorarios((anteriores) =>
        anteriores.map((item) =>
          item.id === horario.id ? horarioAtualizado : item,
        ),
      );

      setCliente("");
      setServicoSelecionado("");

      Swal.fire({
        title: "Horário agendado!",
        text: "Seu agendamento foi realizado com sucesso.",
        icon: "success",
        background: "#111111",
        color: "#FFFFFF",
        confirmButtonColor: "#7F1D1D",
      });
    } catch {
      Swal.fire({
        title: "Erro no agendamento!",
        text: "Não foi possível reservar o horário.",
        icon: "error",
        background: "#111111",
        color: "#FFFFFF",
        confirmButtonColor: "#7F1D1D",
      });
    }
  }

  return (
    <div className="min-h-screen bg-[#111111] px-6 py-10 text-white">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-3 text-center font-serif text-3xl lg:text-4xl">
          Agende seu horário
        </h1>

        <p className="mb-8 text-center text-gray-400">
          Confira nossos horários disponíveis.
        </p>

        <div className="mx-auto mb-8 max-w-md">
          <label className="mb-2 block font-serif text-lg">Seu nome:</label>

          <input
            type="text"
            value={cliente}
            onChange={(evento) => setCliente(evento.target.value)}
            placeholder="Informe seu nome"
            className="mb-4 w-full rounded-lg border border-[#7F1D1D] bg-[#1C1C1C] p-3 text-white outline-none"
          />

          <label className="mb-2 px-2 block font-serif text-lg">
            Selecione o serviço:
          </label>

          <select
            value={servicoSelecionado}
            onChange={(evento) => setServicoSelecionado(evento.target.value)}
            className="w-full rounded-lg border border-[#7F1D1D] bg-[#1C1C1C] p-3 text-white outline-none"
          >
            <option value="">Escolha um serviço</option>

            {servicos.map((servico) => (
              <option key={servico.id} value={servico.id}>
                {servico.nome} - R$ {servico.preco.toFixed(2)}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {horarios.map((horario) => (
            
            <button
              disabled={!horario.disponivel}
              className={`rounded-xl border p-5 transitgit addion ${
                horario.disponivel
                  ? "cursor-pointer border-[#7F1D1D] bg-[#1C1C1C] hover:bg-[#7F1D1D]"
                  : "cursor-not-allowed border-gray-800 bg-[#1C1C1C] opacity-40"
              }`}
            >
              <p className="text-2xl font-bold">{horario.hora}</p>

              <p className="mt-2 text-sm">
                {horario.disponivel ? "Disponível" : "Ocupado"}
              </p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Horarios;
