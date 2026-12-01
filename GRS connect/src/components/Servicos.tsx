import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { FaStar } from "react-icons/fa";

type Servico = {
  id: string;
  nome: string;
  descricao: string;
  grupo: string;
  preco: number;
  duracao: number;
  imagem: string;
};

type Interacao = {
  id: string;
  servicoId: string;
  cliente: string;
  comentario: string;
  avaliacao: number;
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
  const [interacoes, setInteracoes] = useState<Interacao[]>([]);
  const [servicoSelecionado, setServicoSelecionado] = useState<string | null>(
    null,
  );
  const [cliente, setCliente] = useState("");
  const [comentario, setComentario] = useState("");
  const [avaliacao, setAvaliacao] = useState(0);

  const [favoritos, setFavoritos] = useState<string[]>(() => {
    const favoritosSalvos = localStorage.getItem("favoritosGRS");
    return favoritosSalvos ? JSON.parse(favoritosSalvos) : [];
  });

  useEffect(() => {
    fetch("http://localhost:3000/servicos")
      .then((resposta) => resposta.json())
      .then((dados) => setServicos(dados));
  }, []);

  useEffect(() => {
    fetch("http://localhost:3000/interacoes")
      .then((resposta) => resposta.json())
      .then((dados) => setInteracoes(dados));
  }, []);

  useEffect(() => {
    localStorage.setItem("favoritosGRS", JSON.stringify(favoritos));
  }, [favoritos]);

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

  function alternarFavorito(id: string) {
    if (favoritos.includes(id)) {
      setFavoritos(favoritos.filter((favorito) => favorito !== id));
    } else {
      setFavoritos([...favoritos, id]);
    }
  }

  const servicosFiltrados = servicos
    .filter(
      (servico) =>
        servico.nome.toLowerCase().includes(pesquisa.toLowerCase()) ||
        servico.grupo.toLowerCase().includes(pesquisa.toLowerCase()) ||
        servico.descricao.toLowerCase().includes(pesquisa.toLowerCase()),
    )
    .sort(
      (a, b) =>
        Number(favoritos.includes(b.id)) - Number(favoritos.includes(a.id)),
    );

  async function cadastrarInteracao(servicoId: string) {
    if (
      !cliente.trim() ||
      !comentario.trim() ||
      avaliacao < 1 ||
      avaliacao > 5
    ) {
      Swal.fire({
        title: "Campos obrigatórios!",
        text: "Informe seu nome, comentário e avaliação.",
        icon: "warning",
        background: "#111111",
        color: "#FFFFFF",
        confirmButtonColor: "#7F1D1D",
      });

      return;
    }

    const novaInteracao = {
      servicoId: servicoId,
      cliente: cliente.trim(),
      comentario: comentario.trim(),
      avaliacao: avaliacao,
    };

    try {
      const resposta = await fetch("http://localhost:3000/interacoes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(novaInteracao),
      });

      if (!resposta.ok) {
        throw new Error("Erro ao cadastrar avaliação");
      }

      const interacaoCadastrada = await resposta.json();

      setInteracoes((anteriores) => [...anteriores, interacaoCadastrada]);

      setCliente("");
      setComentario("");
      setAvaliacao(0);

      Swal.fire({
        title: "Avaliação enviada!",
        text: "Obrigado por compartilhar sua experiência.",
        icon: "success",
        background: "#111111",
        color: "#FFFFFF",
        confirmButtonColor: "#7F1D1D",
      });
    } catch {
      Swal.fire({
        title: "Erro ao enviar!",
        text: "Não foi possível registrar sua avaliação.",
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
        <h1 className="text-3xl mb-5 font-serif text-center lg:text-4xl">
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
          {servicosFiltrados.map((servico) => (
            <div
              key={servico.id}
              className="relative overflow-hidden rounded-xl border border-[#7F1D1D]/60 bg-[#1C1C1C] transition hover:-translate-y-1"
            >
              <FaStar
                title="Favoritar serviço"
                onClick={() => alternarFavorito(servico.id)}
                className={`absolute right-3 top-3 z-10 cursor-pointer text-2xl transition hover:scale-110 ${
                  favoritos.includes(servico.id)
                    ? "text-yellow-500"
                    : "text-gray-100"
                }`}
              />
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

                <button
                  onClick={() => {
                    setServicoSelecionado(
                      servicoSelecionado === servico.id ? null : servico.id,
                    );
                    setCliente("");
                    setComentario("");
                    setAvaliacao(0);
                  }}
                  className="mt-4 w-full rounded-lg bg-[#7F1D1D] py-2 text-sm font-semibold text-white transition hover:bg-red-800"
                >
                  {servicoSelecionado === servico.id
                    ? "Fechar avaliações"
                    : "Ver avaliações"}
                </button>
                {servicoSelecionado === servico.id && (
                  <div className="mt-4 border-t border-[#7F1D1D]/50 pt-4">
                    <h3 className="mb-4 text-center font-serif text-lg">
                      Avaliações dos clientes
                    </h3>

                    {!interacoes.some(
                      (interacao) => interacao.servicoId === servico.id,
                    ) && (
                      <p className="mb-4 text-center text-sm text-gray-400">
                        Este serviço ainda não possui avaliações.
                      </p>
                    )}

                    {interacoes
                      .filter((interacao) => interacao.servicoId === servico.id)
                      .map((interacao) => (
                        <div
                          key={interacao.id}
                          className="mb-3 rounded-lg bg-[#111111] p-3"
                        >
                          <p className="font-semibold">{interacao.cliente}</p>

                          <div className="my-2 flex gap-1">
                            {[1, 2, 3, 4, 5].map((estrela) => (
                              <FaStar
                                key={estrela}
                                className={
                                  estrela <= interacao.avaliacao
                                    ? "text-yellow-400"
                                    : "text-gray-600"
                                }
                              />
                            ))}
                          </div>

                          <p className="text-sm text-gray-300">
                            {interacao.comentario}
                          </p>
                        </div>
                      ))}
                    <div className="mt-4 border-t border-[#7F1D1D]/50 pt-4">
                      <h3 className="mb-4 text-center font-serif text-lg">
                        Deixe sua avaliação
                      </h3>

                      <input
                        type="text"
                        value={cliente}
                        onChange={(evento) => setCliente(evento.target.value)}
                        placeholder="Seu nome"
                        className="mb-3 w-full rounded-lg border border-[#7F1D1D]/60 bg-[#111111] p-2 text-sm outline-none"
                      />

                      <div className="mb-3 flex justify-center gap-2">
                        {[1, 2, 3, 4, 5].map((estrela) => (
                          <FaStar
                            key={estrela}
                            onClick={() => setAvaliacao(estrela)}
                            className={`cursor-pointer text-2xl transition hover:scale-110 ${
                              estrela <= avaliacao
                                ? "text-yellow-400"
                                : "text-gray-500"
                            }`}
                          />
                        ))}
                      </div>

                      <textarea
                        value={comentario}
                        onChange={(evento) =>
                          setComentario(evento.target.value)
                        }
                        placeholder="Conte como foi sua experiência..."
                        rows={3}
                        className="w-full rounded-lg border border-[#7F1D1D]/60 bg-[#111111] p-2 text-sm outline-none"
                      />
                      <button
                        onClick={() => cadastrarInteracao(servico.id)}
                        className="mt-3 w-full rounded-lg bg-[#7F1D1D] py-2 font-semibold text-white transition hover:bg-red-800"
                      >
                        Enviar avaliação
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {servicosFiltrados.length === 0 && (
          <div className="py-10 text-center">
            <p className="text-lg text-gray-400">Nenhum serviço encontrado.</p>
            <p className="mt-2 text-sm text-gray-500">
              Tente pesquisar por outro nome ou grupo.
            </p>
          </div>
        )}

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
