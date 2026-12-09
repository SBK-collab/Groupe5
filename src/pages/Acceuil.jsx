import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import {
  ShoppingCart,
  Car,
  Wifi,
  BookOpen,
  Zap,
  Pill,
  Smartphone,
  Wallet,
  Receipt,
  Ellipsis,
  ChevronDown, ChevronUp
} from "lucide-react";
import { Button } from "../component/Button";

  export function choisirIcone(libelle) {
    switch (libelle) {
      case "courses":
        return <ShoppingCart />;

      case "transport":
        return <Car />;

      case "factures internet":
        return <Wifi />;

      case "fournitures scolaires":
        return <BookOpen />;

      case "électricité":
        return <Zap />;

      case "pharmatie":
        return <Pill />;

      case "recharge téléphonique":
        return <Smartphone />;
      
      case "factures":
        return <Receipt />;

      case "étiquette":
        return <Ellipsis />;

      default:
        return <Wallet />;
    }
  }

function Accueil() {
  const navigate = useNavigate()

  // Stocker les dépenses
  const [depenses, setDepenses] = useState([]);
  const [detailsDepense, setDetailsDepense] = useState(null);

  //  Gérer le chargement du stockage
  const [chargement, setChargement] = useState(true);
  // 3. Gérer les erreurs
  const [erreur, setErreur] = useState("");

  function afficherDetails(id) {
    if (detailsDepense === id) {
      setDetailsDepense(null);
    } else {
      setDetailsDepense(id);
    }
  }


  // 4. Récupérer les données depuis db.json
  useEffect(() => {
    fetch("http://localhost:3000/depenses")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Impossible de récupérer les dépenses");
        }
        return response.json();
      })
      .then((data) => {
        setDepenses(data);
        setChargement(false);
      })
      .catch((error) => {
        setErreur(error.message);
        setChargement(false);
      });
  }, []);

  // 5. Calculer le total
  const total = depenses.reduce(
    (somme, depense) => somme + Number(depense.montant),
    0
  );

  // 6. Afficher le chargement
  if (chargement) {
    return <p className="text-center text-blue-700 mt-10">Chargement des dépenses...</p>;
  }

  // 7. Afficher les erreurs
  if (erreur) {
    return <p>Erreur : {erreur}</p>;
  }

  // 8. Afficher la page
  return (
    <div className="accueil">

      <h1 className="text-center text-blue-700 font-bold text-3xl mb-2">Mes dépenses</h1>
      <p>Gérez facilement vos dépenses personnelles.</p>

      <div className="flex flex-col items-center justify-center bg-blue-600 text-white rounded-2xl p-4 mb-3 gap-3 ">
        <h2 className="text-lg">Total des dépenses</h2>
        <h3 className="text-4xl font-bold mt-2">
          {total.toLocaleString("fr-FR")} FC
        </h3>
      </div>

      <h2 className="text-xl font-bold text-gray-800 mb-4">Liste de mes dépenses :</h2>

      <div className="liste-depenses">

        {depenses.map((depense) => (
          <div
            key={depense.id}

            className="bg-white border border-gray-200 rounded-xl p-4 mb-3 shadow-sm">


            <h3 onClick={() => afficherDetails(depense.id)}
              className="flex justify-between items-center cursor-pointer font-semibold"
            >
              <span className="flex items-center gap-3">
                <span className="text-blue-600 bg-blue-50 p-2 rounded-lg">
                  {choisirIcone(depense.etiquette)}
                </span>

                {depense.libelle}
              </span>

              {detailsDepense === depense.id ? (
                <ChevronUp className="text-blue-600" />) : (
                <ChevronDown className="text-blue-600" />
              )}
            </h3>
            {detailsDepense === depense.id && (
              <div className="bg-gray-50 rounded-lg p-4 mt-3">
                <p className="text-blue-600 font-bold">Montant : {depense.montant.toLocaleString("fr-FR")} FC</p>
                <p className="text-gray-600">Date : {depense.date}</p>
                <p className="text-gray-600">Description : {depense.description}</p>
              </div>
            )}

          </div>


        ))}
        <div className="flex justify-center font-medium mt-8" onClick={() => navigate('ajouter')}>
          <Button valueText="+ Ajouter une dépense" />
        </div>

      </div>

    </div >
  );
}

export default Accueil;