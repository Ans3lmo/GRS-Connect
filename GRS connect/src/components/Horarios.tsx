import { useEffect, useState } from "react";
import Swal from "sweetalert2";

type Horario = {
  id: string;
  data: string;
  hora: string;
  disponivel: boolean;
  cliente?: string | null;
  servicoId?: string | null;
  duracao?: number | null;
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
  const [meusAgendamentos, setMeusAgendamentos] = useState<string[]>(() => {
    const agendamentosSalvos = localStorage.getItem("agendamentosGRS");

    return agendamentosSalvos ? JSON.parse(agendamentosSalvos) : [];
  });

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

  useEffect(() => {
    if (meusAgendamentos.length === 0) {
      localStorage.removeItem("agendamentosGRS");
    } else {
      localStorage.setItem("agendamentosGRS", JSON.stringify(meusAgendamentos));
    }
  }, [meusAgendamentos]);

  function converterMinutos(hora: string): number {
    const [horas, minutos] = hora.split(":").map(Number);

    return (horas ?? 0) * 60 + (minutos ?? 0);
  }

  function verificarConflito(horario: Horario, duracao: number): boolean {
    const inicio = converterMinutos(horario.hora);
    const fim = inicio + duracao;

    return horarios.some((item) => {
      if (item.disponivel || item.data !== horario.data) {
        return false;
      }

      const inicioOcupado = converterMinutos(item.hora);

      const duracaoOcupada =
        item.duracao ??
        servicos.find((servico) => servico.id === item.servicoId)?.duracao ??
        45;

      const fimOcupado = inicioOcupado + duracaoOcupada;

      return inicio < fimOcupado && fim > inicioOcupado;
    });
  }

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

    if (verificarConflito(horario, servico.duracao)) {
      Swal.fire({
        title: "Horário indisponível!",
        text: "A duração deste serviço interfere em outro agendamento. Escolha outro horário.",
        icon: "warning",
        background: "#111111",
        color: "#FFFFFF",
        confirmButtonColor: "#7F1D1D",
      });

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
            duracao: servico.duracao,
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
      setMeusAgendamentos((anteriores) => [...anteriores, horario.id]);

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

  async function cancelarHorario(horario: Horario) {
    if (!meusAgendamentos.includes(horario.id) || horario.disponivel) {
      return;
    }

    const confirmacao = await Swal.fire({
      title: "Cancelar agendamento?",
      text: `Deseja cancelar seu horário das ${horario.hora}?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sim, cancelar",
      cancelButtonText: "Voltar",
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
            disponivel: true,
            cliente: null,
            servicoId: null,
            duracao: null,
          }),
        },
      );

      if (!resposta.ok) {
        throw new Error("Erro no cancelamento");
      }

      const horarioAtualizado = await resposta.json();

      setHorarios((anteriores) =>
        anteriores.map((item) =>
          item.id === horario.id ? horarioAtualizado : item,
        ),
      );

      setMeusAgendamentos((anteriores) =>
        anteriores.filter((id) => id !== horario.id),
      );

      Swal.fire({
        title: "Agendamento cancelado!",
        text: "O horário foi liberado novamente.",
        icon: "success",
        background: "#111111",
        color: "#FFFFFF",
        confirmButtonColor: "#7F1D1D",
      });
    } catch {
      Swal.fire({
        title: "Erro no cancelamento!",
        text: "Não foi possível cancelar o agendamento.",
        icon: "error",
        background: "#111111",
        color: "#FFFFFF",
        confirmButtonColor: "#7F1D1D",
      });
    }
  }

  const agendamentosCliente = horarios.filter(
    (horario) => meusAgendamentos.includes(horario.id) && !horario.disponivel,
  );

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
              key={horario.id}
              onClick={() => agendarHorario(horario)}
              disabled={!horario.disponivel}
              className={`rounded-xl border p-5 transition ${
                horario.disponivel
                  ? "cursor-pointer border-[#7F1D1D] bg-[#1C1C1C] hover:bg-[#7F1D1D]"
                  : "cursor-not-allowed border-gray-800 bg-[#1C1C1C] opacity-40"
              }`}
            >
              <p className="text-2xl font-bold">{horario.hora}</p>

              <p className="mt-2 text-sm">
                {horario.disponivel ? "Agendar horário" : "Ocupado"}
              </p>
            </button>
          ))}
        </div>
        
        <div className="mt-12 border-t border-[#7F1D1D]/50 pt-8">
          <h2 className="mb-6 text-center font-serif text-2xl lg:text-3xl">
            Meus agendamentos
          </h2>

          {agendamentosCliente.length === 0 && (
            <p className="text-center text-gray-400">
              Você ainda não possui agendamentos.
            </p>
          )}

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {agendamentosCliente.map((horario) => (
              <div
                key={horario.id}
                className="rounded-xl border border-[#7F1D1D] bg-[#1C1C1C] p-5"
              >
                <h3 className="mb-3 font-serif text-xl">
                  {servicos.find((servico) => servico.id === horario.servicoId)
                    ?.nome ?? "Serviço agendado"}
                </h3>

                <p className="mb-2 text-gray-300">Cliente: {horario.cliente}</p>

                <p className="mb-2 text-gray-300">
                  Data: {horario.data.split("-").reverse().join("/")}
                </p>

                <p className="mb-4 text-gray-300">Horário: {horario.hora}</p>

                <button
                  onClick={() => cancelarHorario(horario)}
                  className="w-full cursor-pointer rounded-lg bg-[#7F1D1D] py-2 text-sm font-semibold transition hover:bg-red-800"
                >
                  Cancelar agendamento
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Horarios;
