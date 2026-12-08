import { Routes, Route} from 'react-router';
import { Leyout } from './component/Leyout';
import { Ajouter } from './pages/Ajouter';
import { DetailsDepense } from './pages/DetailsDepense';
import { Acceuil } from './pages/Acceuil';
import { APropos } from './pages/APropos';

function App() {
  return (
    <Routes>
      <Route element={<Leyout />}>
        <Route index element={<Acceuil />} />
        <Route path='ajouter' element={<Ajouter />} />
        <Route path='detail' element={<DetailsDepense />} />
        <Route path='a-propos' element={<APropos />} />
      </Route>
    </Routes>
  )
}

export default App
