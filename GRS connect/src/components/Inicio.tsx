import { Link } from "react-router";
import { FaCut, FaCalendarAlt } from "react-icons/fa";

function Inicio() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16 lg:py-24">

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

        <Link
          to="/servicos"
          className="flex flex-col items-center gap-5 rounded-xl border border-[#7F1D1D] bg-[#1C1C1C] p-10 transition hover:-translate-y-1 hover:bg-[#7F1D1D]"
        >
          <FaCut className="text-5xl" />

          <h2 className="font-serif text-2xl">
            Nossos serviços
          </h2>
        </Link>

        <Link
          to="/horarios"
          className="flex flex-col items-center gap-5 rounded-xl border border-[#7F1D1D] bg-[#1C1C1C] p-10 transition hover:-translate-y-1 hover:bg-[#7F1D1D]"
        >
          <FaCalendarAlt className="text-5xl" />

          <h2 className="font-serif text-2xl">
            Agendar horário
          </h2>
        </Link>

      </div>

      <p className="mt-16 text-center text-xs tracking-widest text-gray-500">
        Desenvolvido por GRS Connect - 2026
      </p>

    </main>
  );
}

export default Inicio;