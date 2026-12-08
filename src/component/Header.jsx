import { NavLink } from "react-router"

export const Header = () => {
  return (
    <>
        <header className="bg-blue-800 h-15 pl-10 pr-10 flex items-center gap-4">
            <div className="bg-amber-300 h-9 w-12 rounded-xl flex justify-end items-center">
              <div className="bg-amber-100 h-3 w-5 rounded-xl flex items-center pl-1">
                <div className="bg-gray-500 h-1 w-1 rounded-xs"></div>
              </div>
            </div>

            <span className="text-xl text-white"><b>Gestion des Dépenses</b></span>

            <nav className="ml-auto gap-4 text-white">
              <NavLink to="/" end>Acceuil</NavLink>
              <NavLink to="/ajouter">Ajouter</NavLink>
              <NavLink to="/a-propos">À propos</NavLink>
            </nav>
        </header>
    </>
  )
}
