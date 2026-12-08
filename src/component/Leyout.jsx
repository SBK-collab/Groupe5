import { Header } from './Header'
import { Outlet } from "react-router";

export const Leyout = () => {
  return (
    <div>
        <Header />
        <main className="contenu">
            <Outlet />
        </main>
    </div>
  )
}
