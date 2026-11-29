import { useEffect, useState } from "react";
import Swal from "sweetalert2";

type Servico = {
  id: string;
  nome: string;
  descricao: string;
  grupo: string;
  preco: number;
  duracao: number;
  imagem: string;
};

function Servicos() {
  const [servicos, setServicos] = useState<Servico[]>([]);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [grupo, setGrupo] = useState("");
  const [preco, setPreco] = useState("");
  const [duracao, setDuracao] = useState("");
  const [imagem, setImagem] = useState("");
  const [pesquisa, setPesquisa] = useState("");

  useEffect(() => {
    fetch("http://localhost:3000/servicos")
      .then((resposta) => resposta.json())
      .then((dados) => setServicos(dados));
  }, []);

  async function cadastrarServico() {
    if (
      !nome.trim() ||
      !descricao.trim() ||
      !grupo ||
      !preco ||
      !duracao ||
      !imagem.trim()
    ) {
      Swal.fire({
        title: "Campos obrigatórios!",
        text: "Preencha todos os campos antes de cadastrar.",
        icon: "warning",
        background: "#111111",
        color: "#FFFFFF",
        confirmButtonColor: "#7F1D1D",
        confirmButtonText: "Entendido",
      });

      return;
    }

    if (
      !Number.isFinite(Number(preco)) ||
      Number(preco) <= 0 ||
      !Number.isInteger(Number(duracao)) ||
      Number(duracao) <= 0
    ) {
      Swal.fire({
        title: "Valores inválidos!",
        text: "Informe um preço positivo e uma duração válida em minutos.",
        icon: "warning",
        background: "#111111",
        color: "#FFFFFF",
        confirmButtonColor: "#7F1D1D",
        confirmButtonText: "Entendido",
      });

      return;
    }

    const novoServico = {
      nome: nome,
      descricao: descricao,
      grupo: grupo,
      preco: Number(preco),
      duracao: Number(duracao),
      imagem: imagem,
    };

    const resposta = await fetch("http://localhost:3000/servicos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(novoServico),
    });

    if (resposta.ok) {
      Swal.fire({
        title: "Serviço cadastrado!",
        text: "O novo serviço foi adicionado com sucesso ao catálogo.",
        icon: "success",
        background: "#111111",
        color: "#FFFFFF",
        confirmButtonColor: "#7F1D1D",
        confirmButtonText: "Confirmar",
      });

      const dados = await fetch("http://localhost:3000/servicos");
      const servicosAtualizados = await dados.json();

      setServicos(servicosAtualizados);
      setNome("");
      setDescricao("");
      setGrupo("");
      setPreco("");
      setDuracao("");
      setImagem("");

      setMostrarFormulario(false);
    } else {
      Swal.fire({
        title: "Erro no cadastro!",
        text: "Não foi possível cadastrar o serviço.",
        icon: "error",
        background: "#111111",
        color: "#FFFFFF",
        confirmButtonColor: "#7F1D1D",
        confirmButtonText: "Tentar novamente",
      });
    }
  }

  return (
    <div className="min-h-screen bg-[#111111] px-6 py-10 text-white">
      <div className="mx-auto max-w-6xl">
        <h1 className="tex-3xl mb-5 font-serif text-center lg:text-4xl">
          Nossos Serviços:
        </h1>
        <div className="mb-6 flex justify-end">
          <input
            type="text"
            value={pesquisa}
            onChange={(evento) => setPesquisa(evento.target.value)}
            placeholder="Pesquisar serviço..."
            className="w-56 rounded-lg border border-[#7F1D1D]/60 bg-[#1C1C1C] px-3 py-2 text-sm text-white outline-none focus:border-[#7F1D1D]"
          />
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {servicos.map((servico) => (
            <div
              key={servico.id}
              className="overflow-hidden rounded-xl border border-[#7F1D1D]/60 bg-[#1C1C1C] transition hover:-translate-y-1"
            >
              <img
                src={servico.imagem}
                alt={servico.nome}
                className={`h-48 w-full object-cover ${
                  servico.id === "1"
                    ? "object-[center_30%]"
                    : servico.id === "2"
                      ? "object-[center_45%]"
                      : servico.id === "3"
                        ? "object-[center_62%]"
                        : servico.id === "4"
                          ? "object-[center_45%]"
                          : servico.id === "5"
                            ? "object-[center_43%]"
                            : servico.id === "6"
                              ? "object-[center_48%]"
                              : "object-center"
                }`}
              />

              <div className="p-5">
                <span className="rounded bg-[#7F1D1D] px-3 py-1 text-sm">
                  {servico.grupo}
                </span>

                <h2 className="mb-3 mt-3 text-xl font-serif">{servico.nome}</h2>

                <p className="mb-5 text-gray-300">{servico.descricao}</p>

                <div className="flex items-center justify-between border-t border-[#7F1D1D]/50 pt-4">
                  <span className="text-lg font-bold">
                    R$ {servico.preco.toFixed(2)}
                  </span>

                  <span className="text-sm text-gray-400">
                    {servico.duracao} min
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <button
            onClick={() => setMostrarFormulario(!mostrarFormulario)}
            className="rounded-lg bg-[#7F1D1D] px-6 py-3 font-semibold text-white transition hover:bg-red-800"
          >
            {mostrarFormulario ? "Cancelar" : "+ Adicionar serviço"}
          </button>
        </div>

        {mostrarFormulario && (
          <div className="mt-8 rounded-xl border border-[#7F1D1D]/60 bg-[#1C1C1C] p-6">
            <h2 className="mb-4 text-center text-2xl font-serif text-white">
              Cadastrar novo serviço
            </h2>

            <div className="mb-4">
              <label className="mb-2 px-1 block text-white">
                Nome do serviço
              </label>

              <input
                type="text"
                value={nome}
                onChange={(evento) => setNome(evento.target.value)}
                placeholder="Ex.: Corte tradicional"
                className="w-full rounded-lg border border-[#7F1D1D]/60 bg-[#111111] p-3 text-white outline-none focus:border-[#7F1D1D]"
              />
              <div className="mb-4 mt-2">
                <label className="mb-2 px-1 block text-white">Descrição</label>
                <textarea
                  value={descricao}
                  onChange={(evento) => setDescricao(evento.target.value)}
                  placeholder="Descreva o serviço..."
                  rows={3}
                  className="w-full rounded-lg border border-[#7F1D1D]/60 bg-[#111111] p-3 text-white outline-none focus:border-[#7F1D1D]"
                />
              </div>
              <div className="mb-4">
                <label className="mb-2 px-1 mt-2 block text-white">
                  Grupo do serviço
                </label>
                <select
                  value={grupo}
                  onChange={(evento) => setGrupo(evento.target.value)}
                  className="w-full rounded-lg border border-[#7F1D1D]/60 bg-[#111111] p-3 text-white outline-none focus:border-[#7F1D1D]"
                >
                  <option value="">Selecione um grupo</option>
                  <option value="Cabelo">Cabelo</option>
                  <option value="Barba">Barba</option>
                  <option value="Combo">Combo</option>
                </select>
              </div>
              <div className="mb-4">
                <label className="mb-2 px-1 block text-white">Preço (R$)</label>

                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={preco}
                  onChange={(evento) => setPreco(evento.target.value)}
                  placeholder="Ex.: 40.00"
                  className="w-full rounded-lg border border-[#7F1D1D]/60 bg-[#111111] p-3 text-white outline-none focus:border-[#7F1D1D]"
                />
              </div>
              <div className="mb-4">
                <label className="mb-2 px-1 block text-white">
                  Duração (minutos)
                </label>

                <input
                  type="number"
                  min="1"
                  value={duracao}
                  onChange={(evento) => setDuracao(evento.target.value)}
                  placeholder="Ex.: 45"
                  className="w-full rounded-lg border border-[#7F1D1D]/60 bg-[#111111] p-3 text-white outline-none focus:border-[#7F1D1D]"
                />
              </div>
              <div className="mb-4">
                <label className="mb-2 px-1 block text-white">
                  Imagem (URL ou caminho)
                </label>

                <input
                  type="text"
                  value={imagem}
                  onChange={(evento) => setImagem(evento.target.value)}
                  placeholder="/img/nomedaimagem.jpg"
                  className="w-full rounded-lg border border-[#7F1D1D]/60 bg-[#111111] p-3 text-white outline-none focus:border-[#7F1D1D]"
                />
              </div>
              <div className="mt-6 flex justify-center">
                <button
                  onClick={cadastrarServico}
                  className="rounded-lg bg-[#7F1D1D] px-8 py-3 font-semibold text-white transition hover:bg-red-800"
                >
                  Cadastrar serviço
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Servicos;
