import { useState } from "react";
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
import { choisirIcone } from "./Acceuil";
import { envoi } from "../../api";
import { Button } from "../component/Button";

const getDate = new Date();
const jour = String(getDate.getDate()).padStart(2, "0");
const mois = String(getDate.getMonth() + 1).padStart(2, "0");
const annee = String(getDate.getFullYear());
const dateActuel = `${annee}-${mois}-${jour}`;

const etiquettes = [
  "étiquette",
  "courses",
  "transport",
  "factures",
  "factures internet",
  "fournitures scolaires",
  "électricité",
  "pharmatie",
  "recharge téléphonique"
]
const DefaultValue = {
  libelle: "",
  montant: "",
  date: dateActuel,
  description: "",
  etiquette: "étiquette"
}


const valider = (valeurs) => {
  const erreurs = {};
  const montantN = Number(valeurs.montant)
  if (Number.isNaN(montantN) || montantN < 0 || montantN == "") erreurs.montant = `Vous devez remplir ce champ avec une valeur numérique positive`

  return erreurs;
}

export const Ajouter = () => {
  const navigate = useNavigate();
  const [valeurs, setValeurs] = useState(DefaultValue);
  const [erreur, setErreur] = useState({});
  const [statuEnvoi, setStatuEnvoi] = useState("En attente");

  const charger = (e) =>{
    const {name, value} = e.target;
    setValeurs({...valeurs, [name]: value})
  }

  async function envoyer(event) {
    event.preventDefault()

    const trouvees = valider(valeurs);
    setErreur(trouvees);
    if (Object.keys(trouvees).length > 0) return;

    setStatuEnvoi("En cours")

    try {
      const nouvelleDepense = envoi({
      libelle: valeurs.libelle,
      montant: valeurs.montant,
      date: valeurs.date,
      description: valeurs.description,
      etiquette: valeurs.etiquette 
      })

      navigate(`/`)
    } catch (error) {
      setEnvoi("Echec")
    }
  }

  const r = "rounded-xl pl-5 pr-5"

  return (
    <>
    <form className="pl-10 pr-10 pt-7 pb-7 rounded-2xl form flex flex-col gap-5" onSubmit={envoyer}>
      <div>
        <span className="text-2xl"><b>Ajouter un dépense</b></span>
      </div>
      <Champ nom="etiquettes" named="Libellé">
        <select id="etiquettes" name="etiquette" value={valeurs.etiquette} onChange={charger} className={{r} + " r"} >
          {etiquettes.map((etiquettes) =>(
            <option key={etiquettes}>{etiquettes}</option>
          ))}
        </select>
      </Champ>
      <Champ nom="libelle" named="Libellé">
        <input required id="libelle" name="libelle" value={valeurs.libelle} onChange={charger} className={{r} + " r"} />
      </Champ>
      <Champ nom="montant" named="Montant (FC)" erreur={erreur.montant}>
        <input required id="montant" name="montant" value={valeurs.montant} onChange={charger} className={{r} + " r"}/>
      </Champ>
      <Champ nom="date" named="Date">
        <input required type="date" id="date" name="date" value={valeurs.date} onChange={charger} className={{r} + " r"}/>
      </Champ>
      <Champ nom="description" named="Déscription">
        <textarea id="description" name="description" value={valeurs.description} onChange={charger} className={{r} + " r"}></textarea>
      </Champ>
      
      <div className="flex gap-8">
        <Button valueText="Enregistrer" textCol="white font-medium" pVal="10" type="submit" disabled={envoi === "En cours"} />
        <Button valueText="Annuler" col="bg-gray-300" textCol="black font-medium" pVal='10' type="button" onClick={() => navigate("/")} />
      </div>
    </form>
    </>
  )
}

function Champ({ nom, named, erreur, children }) {
  return (
    <div className="champ">
      <label htmlFor={nom}>{named}</label>
      {children}
      {erreur && <p className="erreur-champ">{erreur}</p>}
    </div>
  );
}