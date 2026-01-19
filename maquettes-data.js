// Données des maquettes avec catégorisation par profil et ordre logique
// L'ordre (order) détermine l'affichage : plus petit = affiché en premier
const maquettes = [
    // ========== PHASE 1: ONBOARDING & PREMIER CONTACT ==========
    { id: 2, name: "Bienvenue sur InfluenceHub", path: "stitch_bienvenue_sur_influencehub/2._bienvenue_sur_influencehub/code.html", profiles: ["commun"], category: "Onboarding", order: 1 },
    { id: 1, name: "Choix du Profil", path: "stitch_bienvenue_sur_influencehub/1._choix_du_profil/code.html", profiles: ["commun"], category: "Onboarding", order: 2 },
    
    // ========== PHASE 2: AUTHENTIFICATION & VÉRIFICATION ==========
    { id: 37, name: "Vérification de Compte", path: "stitch_bienvenue_sur_influencehub/37._vérification_de_compte/code.html", profiles: ["commun"], category: "Vérification", order: 3 },
    { id: 39, name: "Erreur de Connexion", path: "stitch_bienvenue_sur_influencehub/39._erreur_de_connexion/code.html", profiles: ["commun"], category: "Erreurs", order: 4 },
    
    // ========== PHASE 3: CONFIGURATION INITIALE ==========
    { id: 3, name: "Connexion Réseaux Sociaux", path: "stitch_bienvenue_sur_influencehub/3._connexion_réseaux_sociaux/code.html", profiles: ["influenceur"], category: "Configuration", order: 5 },
    { id: "inf3", name: "Intégration Réseaux Sociaux", path: "stitch_bienvenue_sur_influencehub/inf_3._intégration_réseaux/code.html", profiles: ["influenceur"], category: "Intégrations", order: 6 },
    { id: "28b", name: "Profil Entreprise Initial", path: "stitch_bienvenue_sur_influencehub/28._profil_entreprise_initial/code.html", profiles: ["pme"], category: "Profil", order: 7 },
    { id: 40, name: "Onboarding Terminé", path: "stitch_bienvenue_sur_influencehub/40._onboarding_terminé/code.html", profiles: ["commun"], category: "Onboarding", order: 8 },
    
    // ========== PHASE 4: TABLEAUX DE BORD PAR PROFIL ==========
    // Administrateur
    { id: "admin1", name: "Tableau de Bord Administrateur", path: "stitch_bienvenue_sur_influencehub/admin_1._tableau_de_bord_admin/code.html", profiles: ["admin"], category: "Dashboard", order: 10 },
    // PME
    { id: 7, name: "Tableau de Bord PME", path: "stitch_bienvenue_sur_influencehub/7._tableau_de_bord_pme/code.html", profiles: ["pme"], category: "Dashboard", order: 11 },
    // Influenceur
    { id: 4, name: "Tableau de Bord Influenceur", path: "stitch_bienvenue_sur_influencehub/4._tableau_de_bord_influenceur/code.html", profiles: ["influenceur"], category: "Dashboard", order: 12 },
    
    // ========== PHASE 5: FONCTIONNALITÉS INFLUENCEUR ==========
    // Configuration du profil et portfolio
    { id: "inf1", name: "Portfolio Avancé", path: "stitch_bienvenue_sur_influencehub/inf_1._portfolio_avancé/code.html", profiles: ["influenceur"], category: "Portfolio", order: 20 },
    { id: 22, name: "Profil Public Influenceur", path: "stitch_bienvenue_sur_influencehub/22._profil_public_influenceur/code.html", profiles: ["influenceur"], category: "Profil", order: 21 },
    { id: "22b", name: "Portfolio Public Influenceur", path: "stitch_bienvenue_sur_influencehub/portfolio_public_influenceur/code.html", profiles: ["influenceur"], category: "Profil", order: 22 },
    { id: "inf4", name: "Tarifs Personnalisés", path: "stitch_bienvenue_sur_influencehub/inf_4._tarifs_personnalisés/code.html", profiles: ["influenceur"], category: "Tarifs", order: 23 },
    { id: 26, name: "Disponibilité & Planning", path: "stitch_bienvenue_sur_influencehub/26._disponibilité_&_planning/code.html", profiles: ["influenceur"], category: "Planning", order: 24 },
    { id: "inf2", name: "Calendrier de Publications", path: "stitch_bienvenue_sur_influencehub/inf_2._calendrier_publications/code.html", profiles: ["influenceur"], category: "Planning", order: 25 },
    // Exploration et missions
    { id: 5, name: "Explorer les Campagnes", path: "stitch_bienvenue_sur_influencehub/5._explorer_les_campagnes/code.html", profiles: ["influenceur"], category: "Campagnes", order: 26 },
    { id: 6, name: "Détails du Brief Mission", path: "stitch_bienvenue_sur_influencehub/6._détails_du_brief_mission/code.html", profiles: ["influenceur"], category: "Campagnes", order: 27 },
    { id: 31, name: "Mes Missions en Cours", path: "stitch_bienvenue_sur_influencehub/31._mes_missions_en_cours/code.html", profiles: ["influenceur"], category: "Campagnes", order: 28 },
    { id: "inf6", name: "Contrats Récurrents", path: "stitch_bienvenue_sur_influencehub/inf_6._contrats_récurrents/code.html", profiles: ["influenceur"], category: "Contrats", order: 29 },
    // Finances
    { id: 12, name: "Revenus & Paiements", path: "stitch_bienvenue_sur_influencehub/12._revenus_&_paiements/code.html", profiles: ["influenceur"], category: "Finances", order: 30 },
    { id: 30, name: "Demande de Retrait", path: "stitch_bienvenue_sur_influencehub/30._demande_de_retrait/code.html", profiles: ["influenceur"], category: "Finances", order: 31 },
    // Analytics et rapports
    { id: 13, name: "Analytics & Performance", path: "stitch_bienvenue_sur_influencehub/13._analytics_&_performance/code.html", profiles: ["influenceur"], category: "Analytics", order: 32 },
    { id: "inf5", name: "Statistiques par Réseau", path: "stitch_bienvenue_sur_influencehub/inf_5._stats_réseaux/code.html", profiles: ["influenceur"], category: "Analytics", order: 33 },
    { id: 34, name: "Rapport Mensuel Créateur", path: "stitch_bienvenue_sur_influencehub/34._rapport_mensuel_créateur/code.html", profiles: ["influenceur"], category: "Rapports", order: 34 },
    // Organisation et abonnements
    { id: 32, name: "Favoris & Enregistrements", path: "stitch_bienvenue_sur_influencehub/32._favoris_&_enregistrements/code.html", profiles: ["influenceur"], category: "Organisation", order: 35 },
    { id: "15i", name: "Abonnements Influenceurs", path: "stitch_bienvenue_sur_influencehub/abonnements_influenceurs/code.html", profiles: ["influenceur"], category: "Abonnements", order: 36 },
    
    // ========== PHASE 6: FONCTIONNALITÉS PME ==========
    // Configuration du profil PME
    { id: 23, name: "Profil Entreprise PME 1", path: "stitch_bienvenue_sur_influencehub/23._profil_entreprise_pme_1/code.html", profiles: ["pme"], category: "Profil", order: 40 },
    { id: "23b", name: "Profil Entreprise PME 2", path: "stitch_bienvenue_sur_influencehub/23._profil_entreprise_pme_2/code.html", profiles: ["pme"], category: "Profil", order: 41 },
    { id: "22c", name: "Profil Public Créateur", path: "stitch_bienvenue_sur_influencehub/22._profil_public_créateur/code.html", profiles: ["pme"], category: "Profil", order: 42 },
    { id: 36, name: "Gestion de l'Équipe PME", path: "stitch_bienvenue_sur_influencehub/36._gestion_de_l'équipe_pme/code.html", profiles: ["pme"], category: "Équipe", order: 43 },
    // Budgets et planification
    { id: "pme1", name: "Gestion des Budgets", path: "stitch_bienvenue_sur_influencehub/pme_1._gestion_budgets/code.html", profiles: ["pme"], category: "Finances", order: 44 },
    // Découverte et recherche
    { id: 24, name: "Découvrir des Influenceurs", path: "stitch_bienvenue_sur_influencehub/24._découvrir_des_influenceurs/code.html", profiles: ["pme"], category: "Recherche", order: 45 },
    // Création de campagnes
    { id: 8, name: "Créer une Campagne", path: "stitch_bienvenue_sur_influencehub/8._créer_une_campagne/code.html", profiles: ["pme"], category: "Campagnes", order: 46 },
    { id: "8b", name: "Créer une Campagne - Info", path: "stitch_bienvenue_sur_influencehub/créer_une_campagne_-_info/code.html", profiles: ["pme"], category: "Campagnes", order: 47 },
    { id: "8c", name: "Budget et Critères", path: "stitch_bienvenue_sur_influencehub/budget_et_critères/code.html", profiles: ["pme"], category: "Campagnes", order: 48 },
    // Gestion des candidatures et workflow
    { id: "gestion_candidatures", name: "Gestion des Candidatures", path: "stitch_bienvenue_sur_influencehub/gestion_des_candidatures/code.html", profiles: ["pme"], category: "Campagnes", order: 49 },
    { id: "pme6", name: "Workflow d'Approbation", path: "stitch_bienvenue_sur_influencehub/pme_6._workflow_approbation/code.html", profiles: ["pme"], category: "Workflow", order: 50 },
    // Contrats et suivi
    { id: 10, name: "Gestion des Contrats", path: "stitch_bienvenue_sur_influencehub/10._gestion_des_contrats/code.html", profiles: ["pme"], category: "Contrats", order: 51 },
    { id: 11, name: "Suivi & Livrables", path: "stitch_bienvenue_sur_influencehub/11._suivi_&_livrables/code.html", profiles: ["pme"], category: "Suivi", order: 52 },
    // Finances
    { id: 20, name: "Facturation & Historique", path: "stitch_bienvenue_sur_influencehub/20._facturation_&_historique/code.html", profiles: ["pme"], category: "Finances", order: 53 },
    { id: "pme5", name: "Factures Récurrentes", path: "stitch_bienvenue_sur_influencehub/pme_5._factures_récurrentes/code.html", profiles: ["pme"], category: "Finances", order: 54 },
    // Analytics et rapports
    { id: "13p", name: "Analytics & Performance PME", path: "stitch_bienvenue_sur_influencehub/analytics_&_performance_pme/code.html", profiles: ["pme"], category: "Analytics", order: 55 },
    { id: "pme2", name: "Rapports d'Analyse Avancés", path: "stitch_bienvenue_sur_influencehub/pme_2._rapports_analyse/code.html", profiles: ["pme"], category: "Rapports", order: 56 },
    { id: "pme3", name: "Export de Données", path: "stitch_bienvenue_sur_influencehub/pme_3._export_données/code.html", profiles: ["pme"], category: "Export", order: 57 },
    // Intégrations et abonnements
    { id: "pme4", name: "Intégrations API", path: "stitch_bienvenue_sur_influencehub/pme_4._intégrations_api/code.html", profiles: ["pme"], category: "Intégrations", order: 58 },
    { id: "15p", name: "Abonnements PME", path: "stitch_bienvenue_sur_influencehub/abonnements_pme/code.html", profiles: ["pme"], category: "Abonnements", order: 59 },
    
    // ========== PHASE 7: FONCTIONNALITÉS ADMINISTRATEUR ==========
    // Gestion des utilisateurs et rôles
    { id: "admin9", name: "Rôles & Permissions", path: "stitch_bienvenue_sur_influencehub/admin_9._rôles_permissions/code.html", profiles: ["admin"], category: "Gestion", order: 60 },
    { id: "admin2", name: "Gestion des Utilisateurs", path: "stitch_bienvenue_sur_influencehub/admin_2._gestion_des_utilisateurs/code.html", profiles: ["admin"], category: "Gestion", order: 61 },
    // Modération
    { id: "admin4", name: "Gestion des Signalements", path: "stitch_bienvenue_sur_influencehub/admin_4._gestion_signalements/code.html", profiles: ["admin"], category: "Modération", order: 62 },
    { id: "admin3", name: "Modération des Contenus", path: "stitch_bienvenue_sur_influencehub/admin_3._modération_contenus/code.html", profiles: ["admin"], category: "Modération", order: 63 },
    // Analytics et gestion
    { id: "admin5", name: "Statistiques Globales", path: "stitch_bienvenue_sur_influencehub/admin_5._statistiques_globales/code.html", profiles: ["admin"], category: "Analytics", order: 64 },
    { id: "admin6", name: "Gestion des Abonnements", path: "stitch_bienvenue_sur_influencehub/admin_6._gestion_abonnements/code.html", profiles: ["admin"], category: "Gestion", order: 65 },
    // Configuration et sécurité
    { id: "admin7", name: "Configuration Système", path: "stitch_bienvenue_sur_influencehub/admin_7._configuration_système/code.html", profiles: ["admin"], category: "Configuration", order: 66 },
    { id: "admin8", name: "Logs & Audit Trail", path: "stitch_bienvenue_sur_influencehub/admin_8._logs_audit/code.html", profiles: ["admin"], category: "Sécurité", order: 67 },
    // Support
    { id: "admin10", name: "Support Client Avancé", path: "stitch_bienvenue_sur_influencehub/admin_10._support_client/code.html", profiles: ["admin"], category: "Support", order: 68 },
    
    // ========== PHASE 8: FONCTIONNALITÉS COMMUNES ==========
    // Communication
    { id: 9, name: "Messagerie & Collaboration", path: "stitch_bienvenue_sur_influencehub/9._messagerie_&_collaboration/code.html", profiles: ["commun"], category: "Communication", order: 70 },
    // Évaluations (après les livrables)
    { id: 14, name: "Évaluation & Avis", path: "stitch_bienvenue_sur_influencehub/14._évaluation_&_avis/code.html", profiles: ["commun"], category: "Évaluation", order: 71 },
    { id: "14b", name: "Avis et Réputation", path: "stitch_bienvenue_sur_influencehub/avis_et_réputation/code.html", profiles: ["commun"], category: "Évaluation", order: 72 },
    { id: "14c", name: "Évaluation de la Collaboration", path: "stitch_bienvenue_sur_influencehub/évaluation_de_la_collaboration/code.html", profiles: ["commun"], category: "Évaluation", order: 73 },
    // Abonnements et marketing
    { id: 15, name: "Plans & Abonnements", path: "stitch_bienvenue_sur_influencehub/15._plans_&_abonnements/code.html", profiles: ["commun"], category: "Abonnements", order: 74 },
    { id: 17, name: "Parrainage & Croissance", path: "stitch_bienvenue_sur_influencehub/17._parrainage_&_croissance/code.html", profiles: ["commun"], category: "Marketing", order: 75 },
    { id: "29b", name: "Récompenses Parrainage", path: "stitch_bienvenue_sur_influencehub/29._récompenses_parrainage/code.html", profiles: ["commun"], category: "Marketing", order: 76 },
    // Paiements et confirmations
    { id: 21, name: "Confirmation de Paiement", path: "stitch_bienvenue_sur_influencehub/21._confirmation_de_paiement/code.html", profiles: ["commun"], category: "Paiements", order: 77 },
    { id: "21b", name: "Succès & Confirmation", path: "stitch_bienvenue_sur_influencehub/21._succès_&_confirmation/code.html", profiles: ["commun"], category: "Confirmation", order: 78 },
    
    // ========== PHASE 9: PARAMÈTRES & CONFIGURATION ==========
    { id: 28, name: "Paramètres du Compte", path: "stitch_bienvenue_sur_influencehub/28._paramètres_du_compte/code.html", profiles: ["commun"], category: "Paramètres", order: 80 },
    { id: 19, name: "Paramètres de Notifications", path: "stitch_bienvenue_sur_influencehub/19._paramètres_de_notifications/code.html", profiles: ["commun"], category: "Paramètres", order: 81 },
    { id: "27b", name: "Notifications Récentes", path: "stitch_bienvenue_sur_influencehub/27._notifications_récentes/code.html", profiles: ["commun"], category: "Notifications", order: 82 },
    { id: 16, name: "Sécurité & 2FA", path: "stitch_bienvenue_sur_influencehub/16._sécurité_&_2fa/code.html", profiles: ["commun"], category: "Sécurité", order: 83 },
    { id: "30b", name: "Déconnexion & Session", path: "stitch_bienvenue_sur_influencehub/30._déconnexion_&_session/code.html", profiles: ["commun"], category: "Sécurité", order: 84 },
    { id: 33, name: "Confidentialité & Données", path: "stitch_bienvenue_sur_influencehub/33._confidentialité_&_données/code.html", profiles: ["commun"], category: "Confidentialité", order: 85 },
    { id: 38, name: "Langue & Région", path: "stitch_bienvenue_sur_influencehub/38._langue_&_région/code.html", profiles: ["commun"], category: "Paramètres", order: 86 },
    
    // ========== PHASE 10: SUPPORT & AIDE ==========
    { id: 18, name: "Centre d'Aide & Support", path: "stitch_bienvenue_sur_influencehub/18._centre_d'aide_&_support/code.html", profiles: ["commun"], category: "Support", order: 90 },
    { id: "18b", name: "Centre d'Aide & FAQ", path: "stitch_bienvenue_sur_influencehub/centre_d'aide_&_faq/code.html", profiles: ["commun"], category: "Support", order: 91 },
    { id: "26b", name: "Chat Support & Tickets", path: "stitch_bienvenue_sur_influencehub/26._chat_support_&_tickets/code.html", profiles: ["commun"], category: "Support", order: 92 },
    { id: 29, name: "Chat Support Direct", path: "stitch_bienvenue_sur_influencehub/29._chat_support_direct/code.html", profiles: ["commun"], category: "Support", order: 93 },
    { id: "tickets", name: "Mes Tickets de Support", path: "stitch_bienvenue_sur_influencehub/mes_tickets_de_support/code.html", profiles: ["commun"], category: "Support", order: 94 },
    { id: 35, name: "Académie & Conseils", path: "stitch_bienvenue_sur_influencehub/35._académie_&_conseils/code.html", profiles: ["commun"], category: "Formation", order: 95 },
    
    // ========== PHASE 11: INFORMATIONS & LÉGAL ==========
    { id: "24a", name: "À Propos de Nous", path: "stitch_bienvenue_sur_influencehub/24._à_propos_de_nous/code.html", profiles: ["commun"], category: "Informations", order: 100 },
    { id: "27a", name: "À Propos de Nous (2)", path: "stitch_bienvenue_sur_influencehub/27._à_propos_de_nous/code.html", profiles: ["commun"], category: "Informations", order: 101 },
    { id: 25, name: "Documents Légaux", path: "stitch_bienvenue_sur_influencehub/25._documents_légaux/code.html", profiles: ["commun"], category: "Légal", order: 102 },
    { id: "25b", name: "Documents Légaux & RGPD", path: "stitch_bienvenue_sur_influencehub/25._documents_légaux_&_rgpd/code.html", profiles: ["commun"], category: "Légal", order: 103 },
];

// Fonction pour obtenir les profils d'une maquette
function getMaquetteProfiles(maquette) {
    return maquette.profiles || ["commun"];
}

// Fonction pour obtenir toutes les maquettes d'un profil
function getMaquettesByProfile(profile) {
    if (profile === "all") {
        return maquettes.sort((a, b) => (a.order || 999) - (b.order || 999));
    }
    return maquettes.filter(m => m.profiles.includes(profile)).sort((a, b) => (a.order || 999) - (b.order || 999));
}
