import { NavLink } from "react-router";

function Header() {
  return (
    <header className="border-b-2 border-[#7F1D1D] bg-black text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-3 md:flex-row">
        <div className="flex flex-col items-center">
          <NavLink to="/">
            <img
              src="/img/logo.vaz.jpg"
              alt="Logo Vaz Barber"
              className="h-24 w-auto object-contain lg:h-28"
            />
          </NavLink>
        </div>

        <nav className="flex items-center gap-6 text-sm font-semibold md:text-base lg:gap-10">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? "text-red-500" : "transition hover:text-red-500"
            }
          >
            Início
          </NavLink>

          <NavLink
            to="/servicos"
            className={({ isActive }) =>
              isActive ? "text-red-500" : "transition hover:text-red-500"
            }
          >
            Serviços
          </NavLink>

          <NavLink
            to="/horarios"
            className={({ isActive }) =>
              isActive ? "text-red-500" : "transition hover:text-red-500"
            }
          >
            Horários
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Header;
