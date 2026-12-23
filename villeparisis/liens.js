// SEUL FICHIER À MODIFIER.
// url vide ("") = affiché « Lien à ajouter ». Page publique : ne mettez ici
// aucun mot de passe, et protégez l'accès aux documents internes.
const PORTAIL = {
  annonce: { texte: "", url: "" }, // bandeau masqué si texte vide

  // Exemple : { date: "2027-01-16", titre: "Sainte-Barbe", lieu: "Remise" }
  // Les dates passées disparaissent toutes seules.
  agenda: [],

  rubriques: [
    { nom: "Ma garde", liens: [
      { nom: "Vérifications des engins", aide: "Inventaires et contrôles du jour", icone: "liste", url: "" },
      { nom: "Contrôle de mes EPI", aide: "Tenue, casque, gants", icone: "casque", url: "" },
      { nom: "Heures à récupérer", aide: "Déclarer ou consulter", icone: "horloge", url: "" },
      { nom: "Planning de sport", aide: "Séances EAP", icone: "sport", url: "" },
    ]},
    { nom: "Intervenir", liens: [
      { nom: "Plans des grands ensembles", aide: "Accès, colonnes sèches, hydrants", icone: "carte", url: "" },
      { nom: "Vérifications des spécialités", aide: "Matériel spécialisé", icone: "loupe", url: "" },
      { nom: "Risques chimiques et biologiques", aide: "Ressources de l'unité", icone: "alerte", url: "" },
    ]},
    { nom: "Se former", liens: [
      { nom: "Manœuvres des chefs d'équipe", aide: "Thèmes et supports", icone: "tableau", url: "" },
      { nom: "Recueil de formation", aide: "Cours et fiches", icone: "livre", url: "" },
      { nom: "Suivi de formation", aide: "Mes acquis, mes manques", icone: "courbe", url: "" },
      { nom: "Offre de formation", aide: "Stages et inscriptions (GEEF)", icone: "diplome", url: "" },
    ]},
    { nom: "Le centre et le SDIS", liens: [
      { nom: "Annuaire du centre", aide: "Accès réservé conseillé", icone: "personne", url: "" },
      { nom: "Organigramme", aide: "Qui fait quoi", icone: "equipe", url: "" },
      { nom: "Intranet SDIS", icone: "ecran", url: "" },
      { nom: "SDISPLACE", aide: "Espace de discussion", icone: "bulle", url: "" },
      { nom: "AGENDIS", aide: "Gestion du temps", icone: "calendrier", url: "" },
      { nom: "Règlement intérieur", icone: "livre", url: "" },
      { nom: "APIS", icone: "lien", url: "" },
      { nom: "À l'échelle des pompiers", icone: "lien", url: "" },
    ]},
  ],
};
