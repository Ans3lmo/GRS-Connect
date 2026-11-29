import { useEffect, useState } from "react";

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

  useEffect(() => {
    fetch("http://localhost:3000/servicos")
      .then((resposta) => resposta.json())
      .then((dados) => setServicos(dados));
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-8">Nossos Serviços</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {servicos.map((servico) => (
          <div
            key={servico.id}
            className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-lg transition-shadow"
          >
            <img
              src={servico.imagem}
              alt={servico.nome}
              className="w-full h-48 object-cover rounded-lg"
            />

            <span className="text-sm font-semibold text-blue-600 block mt-4">
              {servico.grupo}
            </span>

            <h2 className="text-xl font-bold mt-2 mb-3">{servico.nome}</h2>

            <p className="text-gray-600 mb-5">{servico.descricao}</p>

            <div className="flex justify-between items-center border-t pt-4">
              <span className="text-lg font-bold text-green-700">
                R$ {servico.preco.toFixed(2)}
              </span>

              <span className="text-sm text-gray-500">
                {servico.duracao} min
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Servicos;
