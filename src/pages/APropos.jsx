const membres = [
  {
    nom: "Samuel BOBENGA KIKAVUANGA",
    role: "Mise en place de la structure de base du projet ,miise en place de la navigations entre les pages"
  },
  {
    nom: "Esther NGANDU MAOMBI",
    role: "Réalisation de la page Accuei"
  },
  {
    nom: "Exaucé MISONGO ",
    role: "Contributions non renseignée"
  },
  {
    nom: "Pistis  KUYENGA",
    role: "Contributions non renseignée"
  }
];
function APropos() {
  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="max-w-4xl mx-auto">
        {/* Présentation de l'application */}
        <section className="bg-white rounded-xl shadow-md p-8 mb-8">
          <h1 className="text-3xl font-bold text-blue-700 mb-6">
            À propos de notre application
          </h1>
          <p className="text-gray-600 leading-7 mb-5">
            Bienvenue sur notre application de gestion des dépenses
            personnelles. Elle a été conçue pour aider les utilisateurs
            à mieux organiser et suivre leurs dépenses quotidiennes.
          </p>
          <h2 className="text-xl font-semibold mb-3">
            Notre objectif
          </h2>
          <p className="text-gray-600 leading-7 mb-5">
            Faciliter la gestion du budget personnel en permettant
            aux utilisateurs d'enregistrer leurs dépenses, de consulter
            leur historique et de suivre le montant total dépensé.
          </p>
          <h2 className="text-xl font-semibold mb-3">
            Nos fonctionnalités
          </h2>
          <ul className="list-disc pl-6 text-gray-600 space-y-2">
            <li>Ajouter une dépense.</li>
            <li>Consulter la liste des dépenses.</li>
            <li>Voir les détails d'une dépense.</li>
            <li>Calculer automatiquement le total des dépenses.</li>
          </ul>
        </section>
        {/* Présentation de l'équipe */}
        <section className="bg-white rounded-xl shadow-md p-8">
          <h2 className="text-2xl font-bold text-blue-700 mb-3">
            Notre équipe
          </h2>
          <p className="text-gray-600 mb-6">
            Nous sommes une équipe de quatre membres réunis autour
            de la réalisation de ce projet.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {membres.map((membre, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-lg p-5 text-center"
              >
                <div className="w-16 h-16 bg-blue-100 text-blue-700
                  rounded-full flex items-center justify-center
                  text-2xl font-bold mx-auto mb-3">
                  {membre.nom.charAt(0)}
                </div>
                <h3 className="font-semibold text-gray-800">
                  {membre.nom}
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  {membre.role}
                </p>
              </div>
            ))}
          </div>
        </section>
        <p className="text-center text-sm text-gray-400 mt-8">
          Groupe 5 — Projet réalisé avec React.
        </p>
      </div>
    </div>
  );
}
export default APropos;