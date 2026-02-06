// French translations for SonaTrack
export const translations = {
  // Navigation
  dashboard: "Tableau de bord",
  projects: "Projets",
  materials: "Matériaux",
  financials: "Finances",
  workers: "Personnel",
  
  // Common
  save: "Enregistrer",
  cancel: "Annuler",
  delete: "Supprimer",
  edit: "Modifier",
  create: "Créer",
  search: "Rechercher",
  filter: "Filtrer",
  actions: "Actions",
  status: "Statut",
  date: "Date",
  amount: "Montant",
  total: "Total",
  
  // Projects
  project: "Projet",
  projects: "Projets",
  newProject: "Nouveau projet",
  projectTitle: "Titre du projet",
  projectObject: "Objet du projet",
  siteLocation: "Emplacement du site",
  duration: "Durée (mois)",
  plannedStartDate: "Date de début prévue",
  officialStartDate: "Date de début officielle",
  estimatedPrice: "Prix estimé",
  
  // Status
  draft: "Brouillon",
  active: "Actif",
  completed: "Terminé",
  pending: "En attente",
  signed: "Signé",
  finished: "Terminé",
  
  // Workers
  worker: "Travailleur",
  workers: "Travailleurs",
  firstName: "Prénom",
  lastName: "Nom",
  position: "Poste",
  phone: "Téléphone",
  email: "Email",
  dailyRate: "Taux journalier",
  shiftPattern: "Modèle de rotation",
  startDate: "Date de début",
  endDate: "Date de fin",
  attendance: "Présence",
  present: "Présent",
  absent: "Absent",
  rest: "Repos",
  travel: "Voyage",
  
  // Salary
  salary: "Salaire",
  salaryCalculation: "Calcul du salaire",
  daysPresent: "Jours présents",
  calculatedAmount: "Montant calculé",
  markAsPaid: "Marquer comme payé",
  paymentMethod: "Méthode de paiement",
  paymentReference: "Référence de paiement",
  paymentDate: "Date de paiement",
  paid: "Payé",
  
  // Financials
  receipt: "Reçu",
  receipts: "Reçus",
  payment: "Paiement",
  payments: "Paiements",
  billing: "Facturation",
  certified: "Certifié",
  settled: "Réglé",
  outstanding: "En attente",
  
  // Materials
  material: "Matériel",
  materials: "Matériaux",
  delivery: "Livraison",
  quantity: "Quantité",
  unit: "Unité",
  delivered: "Livré",
  
  // Dashboard
  managedAssets: "Actifs gérés",
  activeNodes: "Nœuds actifs",
  committedCapital: "Capital engagé",
  certifiedBillings: "Facturations certifiées",
  workforce: "Main-d'œuvre",
  registeredWorkforce: "Main-d'œuvre enregistrée",
  activeAssignments: "Affectations actives",
  presenceRate: "Taux de présence",
  
  // Login
  login: "Connexion",
  username: "Nom d'utilisateur",
  password: "Mot de passe",
  loginButton: "Se connecter",
  
  // General
  loading: "Chargement...",
  noData: "Aucune donnée",
  error: "Erreur",
  success: "Succès",
  confirm: "Confirmer",
  close: "Fermer",
} as const;

export type TranslationKey = keyof typeof translations;

export function t(key: TranslationKey): string {
  return translations[key] || key;
}
