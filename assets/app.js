/* Portfolio – Ahmed Sahtout
   Le contenu éditable est regroupé en haut de ce fichier : UI, DOMAINS, SKILLS, PROJECTS, EXPERIENCE, EDUCATION, CERTS, STAGES, LOGS.
   Chaque texte existe en français (fr) et en anglais (en). */
(function () {
  "use strict";

  var EMAIL = ["ahmedsahtout", "outlook.fr"].join("@");

  var UI = {
    fr: {
      skip: "Aller au contenu",
      nav_incident: "Incident", nav_path: "Parcours", nav_skills: "Compétences", nav_projects: "Projets", nav_certs: "Certifications", nav_contact: "Contact",
      avail_short: "Disponible dès janvier 2027 · fin de contrat le 24 septembre 2027",
      hero_l1: "Je sécurise les réseaux,", hero_l2: "je surveille les alertes,", hero_l3: "je documente tout.",
      role: "Alternant cybersécurité et réseaux",
      hero_lead: "Alternant en cybersécurité chez Groupe IRCEM depuis septembre 2024, en Mastère Infrastructures et Cybersécurité au CESI. Je travaille sur Active Directory, les pare-feu, les accès (MFA, moindre privilège) et la supervision des alertes, et je documente chaque procédure pour qu'elle serve à l'équipe. Rythme de 3 semaines en entreprise pour 1 semaine à l'école : je prends mes sujets en main, je les mène de bout en bout en autonomie et je rends compte clairement.",
      cta_incident: "Voir un incident de bout en bout", cta_cv: "Télécharger mon CV",
      facts: "Certifié Stormshield CSNA et Fortinet NSE 1, 2 et 3. Je cherche une alternance en cybersécurité, réseaux et gestion du parc, disponible dès janvier 2027, avec fin de contrat le 24 septembre 2027, rythme de 3 semaines en entreprise pour 1 semaine école, dans la métropole lilloise, avec présence sur site. Autonome, je peux prendre un sujet en charge dès les premières semaines.",
      globe_label: "Globe 3D animé : attaques fictives interceptées vers Lille. Faites glisser pour le faire tourner.",
      legend: function () { return '<b class="a">Arc ambre</b> : attaque simulée. <b class="c">Anneau cyan</b> : interception. Trafic fictif, globe orientable à la souris.'; },
      hub: "Lille",
      pipe_h: "Du signal au rapport",
      pipe_sub: "Les six étapes de mes playbooks de réponse à incident. Cliquez sur une étape ou laissez défiler.",
      pipe_label: "Étapes d'un incident",
      auto_on: "Lecture automatique : activée", auto_off: "Lecture automatique : en pause",
      console: "Journal d'événements fictif",
      stage_word: "Étape", tools: "Outils : ",
      path_h: "Parcours", path_sub: "Cliquez sur une ligne pour voir le détail.", exp_h: "Expérience", edu_h: "Formation",
      skills_h: "Compétences",
      skills_sub: "Chaque point est une compétence, regroupée par domaine. Sélectionnez-en une pour voir les projets où je l'ai mise en pratique.",
      graph_label: "Graphe des compétences par domaine",
      skill_idle: "Aucune compétence sélectionnée.",
      skill_none: "Compétence travaillée en formation (Mastère) et au quotidien en alternance.",
      skill_used: function (n) { return n > 1 ? "Mise en pratique dans " + n + " projets :" : "Mise en pratique dans 1 projet :"; },
      projects_h: "Projets", projects_sub: "Ce que j'ai construit, audité ou rédigé. Les détails internes à mon employeur restent volontairement généraux.",
      see_detail: "Voir le détail", close: "Fermer", skills_label: "Compétences",
      certs_h: "Certifications",
      contact_h: "Échangeons",
      contact_lead: "Je cherche une alternance en cybersécurité et réseaux disponible dès janvier 2027 (fin de contrat le 24 septembre 2027), dans la métropole lilloise. Un message suffit, je réponds vite. Mon CV est en téléchargement ci-dessous.",
      copy_mail: "Copier l'adresse e-mail", write: "Écrire un e-mail", copied: "Adresse copiée : ",
      cv_fr: "CV (FR)", cv_en: "CV (EN)",
      footer: "Page statique : pas de cookies, pas de traceurs, polices hébergées avec le site. Données du globe et journal d'événements fictifs. Mise à jour en décembre 2026.",
      title: "Ahmed Sahtout – Alternance cybersécurité et réseaux, janvier 2027",
      desc: "Portfolio d'Ahmed Sahtout, alternant en cybersécurité (Mastère CESI, Groupe IRCEM). Réseaux, Active Directory, pare-feu, documentation, projets et home lab. Recherche une alternance à partir de janvier 2027, métropole lilloise."
    },
    en: {
      skip: "Skip to content",
      nav_incident: "Incident", nav_path: "Experience", nav_skills: "Skills", nav_projects: "Projects", nav_certs: "Certifications", nav_contact: "Contact",
      avail_short: "Available from January 2027 · contract ends 24 September 2027",
      hero_l1: "I secure networks,", hero_l2: "I monitor alerts,", hero_l3: "I document everything.",
      role: "Cybersecurity and network work-study student",
      hero_lead: "Work-study cybersecurity role at Groupe IRCEM since September 2024, alongside a Master's in Infrastructure and Cybersecurity at CESI. I work on Active Directory, firewalls, access control (MFA, least privilege) and alert monitoring, and I document every procedure so the team can reuse it. My schedule is 3 weeks at the company and 1 week at school: I take ownership of my tasks, carry them through on my own and report back clearly.",
      cta_incident: "Follow an incident end to end", cta_cv: "Download my resume",
      facts: "Stormshield CSNA and Fortinet NSE 1, 2 and 3 certified. I am looking for a work-study position in cybersecurity, networks and device management, available from January 2027, with the contract ending on 24 September 2027, on a 3 weeks company / 1 week school schedule, in the Lille area, on site. Autonomous, I can own a topic from the first weeks.",
      globe_label: "Animated 3D globe: fictional attacks intercepted towards Lille. Drag to rotate it.",
      legend: function () { return '<b class="a">Amber arc</b>: simulated attack. <b class="c">Cyan ring</b>: interception. Fictional traffic, drag the globe to rotate it.'; },
      hub: "Lille",
      pipe_h: "From signal to report",
      pipe_sub: "The six steps of my incident response playbooks. Click a step or let it run.",
      pipe_label: "Incident steps",
      auto_on: "Autoplay: on", auto_off: "Autoplay: paused",
      console: "Fictional event log",
      stage_word: "Step", tools: "Tools: ",
      path_h: "Experience", path_sub: "Click a row to see the details.", exp_h: "Work", edu_h: "Education",
      skills_h: "Skills",
      skills_sub: "Each dot is a skill, grouped by domain. Select one to see the projects where I have put it into practice.",
      graph_label: "Skills graph by domain",
      skill_idle: "No skill selected.",
      skill_none: "Skill built through my Master's and day-to-day work-study role.",
      skill_used: function (n) { return n > 1 ? "Put into practice in " + n + " projects:" : "Put into practice in 1 project:"; },
      projects_h: "Projects", projects_sub: "What I built, audited or wrote. Internal details of my employer are kept deliberately general.",
      see_detail: "See details", close: "Close", skills_label: "Skills",
      certs_h: "Certifications",
      contact_h: "Let's talk",
      contact_lead: "I am looking for a work-study position in cybersecurity and networks available from January 2027 (contract ending 24 September 2027), in the Lille area. A message is enough, and I reply quickly. My resume is available below.",
      copy_mail: "Copy email address", write: "Send an email", copied: "Address copied: ",
      cv_fr: "CV (FR)", cv_en: "Resume (EN)",
      footer: "Static page: no cookies, no trackers, fonts hosted with the site. Globe data and event log are fictional. Updated December 2026.",
      title: "Ahmed Sahtout – Work-study in cybersecurity and networks, January 2027",
      desc: "Portfolio of Ahmed Sahtout, cybersecurity work-study student (CESI Master's, Groupe IRCEM). Networks, Active Directory, firewalls, documentation, projects and home lab. Looking for a work-study position from January 2027, Lille area."
    }
  };

  var DOMAINS = [
    { id: "gov", fr: "Gouvernance et conformité", en: "Governance and compliance" },
    { id: "det", fr: "Détection et réponse", en: "Detection and response" },
    { id: "infra", fr: "Infrastructures et réseaux", en: "Infrastructure and networks" },
    { id: "dev", fr: "Scripts et méthodes", en: "Scripting and methods" }
  ];

  var SKILLS = [
    { id: "iso", d: "gov", fr: "ISO 27001", en: "ISO 27001" },
    { id: "pssi", d: "gov", fr: "PSSI", en: "Security policy (PSSI)" },
    { id: "rgpd", d: "gov", fr: "RGPD", en: "GDPR" },
    { id: "aipd", d: "gov", fr: "AIPD", en: "DPIA" },
    { id: "sbd", d: "gov", fr: "Security by Design", en: "Security by Design" },
    { id: "risk", d: "gov", fr: "Analyse de risques", en: "Risk analysis" },
    { id: "audit", d: "gov", fr: "Audits et contrôles", en: "Audits and controls" },
    { id: "docs", d: "gov", fr: "Politiques et procédures", en: "Policies and procedures" },

    { id: "siem", d: "det", fr: "SIEM", en: "SIEM" },
    { id: "edr", d: "det", fr: "EDR", en: "EDR" },
    { id: "ndr", d: "det", fr: "NDR", en: "NDR" },
    { id: "ir", d: "det", fr: "Gestion d'incidents N1–N3", en: "Incident management L1–L3" },
    { id: "ti", d: "det", fr: "Threat Intelligence / IOC", en: "Threat Intelligence / IOC" },
    { id: "attack", d: "det", fr: "MITRE ATT&CK", en: "MITRE ATT&CK" },
    { id: "playbooks", d: "det", fr: "Playbooks", en: "Playbooks" },
    { id: "pentest", d: "det", fr: "Tests d'intrusion", en: "Penetration testing" },
    { id: "vuln", d: "det", fr: "Gestion des vulnérabilités", en: "Vulnerability management" },

    { id: "ad", d: "infra", fr: "Active Directory", en: "Active Directory" },
    { id: "win", d: "infra", fr: "Windows", en: "Windows" },
    { id: "linux", d: "infra", fr: "Linux", en: "Linux" },
    { id: "proxmox", d: "infra", fr: "Proxmox", en: "Proxmox" },
    { id: "cloud", d: "infra", fr: "Sécurité du cloud", en: "Cloud security" },
    { id: "fw", d: "infra", fr: "Pare-feu (Stormshield, Fortinet, nftables)", en: "Firewalls (Stormshield, Fortinet, nftables)" },
    { id: "iam", d: "infra", fr: "Identités et accès (IAM, MFA)", en: "Identity and access (IAM, MFA)" },
    { id: "network", d: "infra", fr: "Segmentation réseau (VLAN)", en: "Network segmentation (VLAN)" },

    { id: "powershell", d: "dev", fr: "PowerShell", en: "PowerShell" },
    { id: "python", d: "dev", fr: "Python", en: "Python" },
    { id: "bash", d: "dev", fr: "Bash", en: "Bash" },
    { id: "agile", d: "dev", fr: "Méthodes agiles", en: "Agile methods" }
  ];

  var PROJECTS = [
    {
      id: "soc",
      tags: ["siem", "edr", "ndr", "ir", "ti"],
      fr: {
        t: "Supervision SOC et réponse à incident",
        one: "Analyse d'alertes SIEM, EDR et NDR, incidents de niveau 3, de la qualification au rapport post-incident.",
        b: [
          "Analyse et qualification des alertes, investigation, corrélation d'événements, analyse de cause racine, remédiation.",
          "Gestion d'un incident de phishing et de vishing, de la qualification jusqu'au rapport post-incident, sans compromission de données.",
          "Traitement des signalements de phishing remontés par les collaborateurs et actions de sensibilisation."
        ]
      },
      en: {
        t: "SOC monitoring and incident response",
        one: "SIEM, EDR and NDR alert analysis, Level-3 incidents, from triage to post-incident report.",
        b: [
          "Alert analysis and triage, investigation, event correlation, root-cause analysis, remediation.",
          "Handled a phishing and vishing incident from triage to the post-incident report, with no data compromised.",
          "Processed employee-reported phishing and ran awareness actions."
        ]
      }
    },
    {
      id: "pb",
      tags: ["playbooks", "attack", "ir", "docs"],
      fr: {
        t: "Playbooks de réponse à incident",
        one: "Trois scénarios (ransomware, compromission de compte AD, exfiltration de données) alignés sur MITRE ATT&CK.",
        b: [
          "Rédaction de playbooks adaptés aux outils de l'organisation, avec étapes de détection, confinement, éradication et reprise.",
          "Cartographie de chaque scénario sur les techniques MITRE ATT&CK pour relier détection et réponse."
        ]
      },
      en: {
        t: "Incident response playbooks",
        one: "Three scenarios (ransomware, AD account compromise, data exfiltration) mapped to MITRE ATT&CK.",
        b: [
          "Wrote playbooks tailored to the organization's tooling, covering detection, containment, eradication and recovery steps.",
          "Mapped each scenario to MITRE ATT&CK techniques to link detection and response."
        ]
      }
    },
    {
      id: "audit",
      tags: ["audit", "pentest", "ad", "vuln", "pssi"],
      fr: {
        t: "Audits internes et tests d'intrusion",
        one: "Revue des comptes, des mots de passe et de la configuration Active Directory, avec plans d'action suivis.",
        b: [
          "Audits de sécurité internes : comptes à privilèges, mots de passe, configuration Active Directory.",
          "Tests d'intrusion internes pour mesurer la résistance du système d'information face à des scénarios d'attaque réalistes.",
          "Recommandations concrètes et suivi des plans d'action jusqu'à leur clôture."
        ]
      },
      en: {
        t: "Internal audits and penetration tests",
        one: "Review of accounts, passwords and Active Directory configuration, with tracked action plans.",
        b: [
          "Internal security audits: privileged accounts, passwords, Active Directory configuration.",
          "Internal penetration tests to measure the information system's resistance to realistic attack scenarios.",
          "Concrete recommendations and action-plan follow-up through to closure."
        ]
      }
    },
    {
      id: "grc",
      tags: ["iso", "pssi", "rgpd", "aipd", "sbd", "risk", "docs"],
      fr: {
        t: "Gouvernance, conformité et analyse de risques",
        one: "Security by Design, AIPD avec le DPO, déploiement de CISO Assistant, rédaction de procédures.",
        b: [
          "Intégration d'une démarche Security by Design et d'analyse de risques (AIPD) dans les projets IT, avec le DPO.",
          "Déploiement de CISO Assistant, un outil de gouvernance, risques et conformité.",
          "Contribution à la documentation des politiques et procédures de sécurité, et évaluation technique d'appels d'offres cybersécurité."
        ]
      },
      en: {
        t: "Governance, compliance and risk analysis",
        one: "Security by Design, DPIA with the DPO, CISO Assistant deployment, procedure writing.",
        b: [
          "Embedded Security by Design and risk analysis (DPIA) in IT projects, together with the DPO.",
          "Deployed CISO Assistant, a governance, risk and compliance tool.",
          "Contributed to security policy and procedure documentation, and to the technical evaluation of cybersecurity tenders."
        ]
      }
    },
    {
      id: "lab",
      tags: ["proxmox", "ti", "linux"],
      fr: {
        t: "Laboratoire d'analyse de menaces",
        one: "Un hyperviseur Proxmox pour étudier des comportements malveillants et collecter des indicateurs de compromission.",
        b: [
          "Conception et administration d'un environnement de virtualisation dédié à la threat intelligence.",
          "Déploiement de machines virtuelles isolées pour observer des comportements malveillants et en extraire des IOC."
        ]
      },
      en: {
        t: "Threat analysis lab",
        one: "A Proxmox hypervisor to study malicious behavior and collect indicators of compromise.",
        b: [
          "Designed and administered a virtualization environment dedicated to threat intelligence.",
          "Deployed isolated virtual machines to observe malicious behavior and extract IOCs."
        ]
      }
    },
    {
      id: "infra",
      tags: ["proxmox", "network", "fw", "iam", "linux", "bash"],
      fr: {
        t: "Infrastructure virtualisée sécurisée",
        one: "Segmentation par VLAN, règles nftables, audit des accès IAM et SDN.",
        b: [
          "Segmentation des machines virtuelles par pools et par VLAN.",
          "Durcissement par règles de pare-feu nftables, avec un script bash de gestion.",
          "Audit IAM et SDN : correction des ACL mal configurées et alignement des droits par groupe, pool et stockage."
        ]
      },
      en: {
        t: "Secured virtualized infrastructure",
        one: "VLAN segmentation, nftables rules, IAM and SDN access audit.",
        b: [
          "Segmented virtual machines by pool and VLAN.",
          "Hardened the environment with nftables firewall rules and a bash management script.",
          "IAM and SDN audit: fixed misconfigured ACLs and aligned permissions across groups, pools and storage."
        ]
      }
    },
    {
      id: "home",
      tags: ["network", "linux", "proxmox"],
      fr: {
        t: "Homelab : accès distant sans exposition Internet",
        one: "Services personnels sur un serveur Proxmox distant, joignables uniquement via un réseau privé Tailscale.",
        b: [
          "Reverse proxy Nginx et DNS interne (split DNS) limité au réseau privé.",
          "Principe retenu : ne pas exposer de service sur Internet quand l'accès distant peut passer par un réseau privé.",
          "Connexion SSH root désactivée, accès par compte nominatif."
        ]
      },
      en: {
        t: "Homelab: remote access without Internet exposure",
        one: "Personal services on a remote Proxmox server, reachable only through a private Tailscale network.",
        b: [
          "Nginx reverse proxy and internal DNS (split DNS) limited to the private network.",
          "Design principle: expose no service to the Internet when remote access can go through a private network.",
          "Root SSH login disabled, access through a named account."
        ]
      }
    }
  ];

  var EXPERIENCE = [
    {
      id: "ircem", open: true,
      fr: { date: "Depuis sept. 2024", t: "Administrateur Cybersécurité / SOC Analyst", org: "Groupe IRCEM, Roubaix (alternance)",
        b: [
          "Security by Design et analyse de risques (AIPD) des projets IT, avec le DPO ; déploiement de CISO Assistant.",
          "Audits de sécurité internes et tests d'intrusion, avec recommandations et suivi des plans d'action.",
          "Contribution à la documentation des politiques et procédures de sécurité ; évaluations techniques d'appels d'offres cybersécurité.",
          "Analyse d'alertes SIEM, EDR et NDR ; gestion d'incidents de niveau 3.",
          "Playbooks de réponse à incident alignés sur MITRE ATT&CK ; rapport post-incident d'une attaque de phishing et de vishing.",
          "Hyperviseur Proxmox pour l'analyse de menaces et la collecte d'IOC."
        ] },
      en: { date: "Since Sep 2024", t: "Cybersecurity Administrator / SOC Analyst", org: "Groupe IRCEM, Roubaix (work-study)",
        b: [
          "Security by Design and risk analysis (DPIA) in IT projects, with the DPO; deployed CISO Assistant.",
          "Internal security audits and penetration tests, with recommendations and action-plan follow-up.",
          "Contributed to security policy and procedure documentation; technical evaluations for cybersecurity tenders.",
          "SIEM, EDR and NDR alert analysis; Level-3 incident handling.",
          "Incident response playbooks mapped to MITRE ATT&CK; post-incident report for a phishing and vishing attack.",
          "Proxmox hypervisor for threat analysis and IOC collection."
        ] }
    },
    {
      id: "ircem-temp",
      fr: { date: "Août – sept. 2023", t: "Chargé administratif (intérim)", org: "Groupe IRCEM, Roubaix",
        b: ["Mise en conformité RGPD de données clients, vérification et suivi de dossiers."] },
      en: { date: "Aug – Sep 2023", t: "Administrative Officer (temporary)", org: "Groupe IRCEM, Roubaix",
        b: ["Ensured GDPR-compliant client data records; case verification and follow-up."] }
    },
    {
      id: "dari",
      fr: { date: "Mai – juil. 2023", t: "Technicien informatique (stage)", org: "DARI IT, Villeneuve-d'Ascq",
        b: ["Configuration d'infrastructures (Ivanti), migration de données, support technique."] },
      en: { date: "May – Jul 2023", t: "IT Technician (internship)", org: "DARI IT, Villeneuve-d'Ascq",
        b: ["Configured infrastructure (Ivanti), managed data migration, provided technical support."] }
    },
    {
      id: "lidl",
      fr: { date: "Mars – sept. 2024", t: "Équipier polyvalent étudiant", org: "Lidl France, Wattignies",
        b: ["Service client, gestion des stocks et de la caisse."] },
      en: { date: "Mar – Sep 2024", t: "Multi-purpose store assistant (student job)", org: "Lidl France, Wattignies",
        b: ["Customer service, stock and till management."] }
    }
  ];

  var EDUCATION = [
    {
      id: "cesi", open: true,
      fr: { date: "2025 – 2027", t: "Mastère Manager Infrastructures et Cybersécurité des SI", org: "CESI (RNCP niveau 7)",
        b: ["Infrastructures réseaux et cloud, sécurisation des SI, audit et conformité, gouvernance, management de projets et d'équipes."] },
      en: { date: "2025 – 2027", t: "Master's, Infrastructure and Cybersecurity Manager", org: "CESI (French RNCP Level 7)",
        b: ["Network and cloud infrastructure, IS security, audit and compliance, governance, project and team management."] }
    },
    {
      id: "junia",
      fr: { date: "2024 – 2025", t: "Bachelor Administrateur d'Infrastructures Sécurisées, Cybersécurité", org: "Junia Ingénieurs, Lille", b: ["Diplôme obtenu."] },
      en: { date: "2024 – 2025", t: "Bachelor's, Secure Infrastructure Administration and Cybersecurity", org: "Junia Engineering School, Lille", b: ["Degree completed."] }
    },
    {
      id: "bts",
      fr: { date: "2022 – 2024", t: "BTS Systèmes Numériques, Électronique et Communication", org: "Lycée Gustave Eiffel, Armentières", b: ["Diplôme obtenu."] },
      en: { date: "2022 – 2024", t: "BTS Digital Systems, Electronics and Communications", org: "Lycée Gustave Eiffel, Armentières", b: ["Diploma completed."] }
    },
    {
      id: "bac",
      fr: { date: "2019 – 2022", t: "Baccalauréat général, mathématiques et sciences de l'ingénieur", org: "Lycée Jean Prouvé, Lomme", b: ["Diplôme obtenu."] },
      en: { date: "2019 – 2022", t: "Baccalauréat, Mathematics and Engineering Sciences", org: "Lycée Jean Prouvé, Lomme", b: ["Diploma completed."] }
    }
  ];

  var CERTS = [
    { n: "Stormshield Certified Network Administrator (CSNA)", i: "Stormshield", done: true },
    { n: "Fortinet NSE 1, NSE 2, NSE 3", i: "Fortinet (Network Security Associate)", done: true },
    { n: "CCNA (Cisco Certified Network Associate)", i: "Cisco", done: false },
    { n: "TOEIC", i: "ETS", done: false }
  ];
  var CERT_STATUS = {
    fr: { done: "Obtenue", wip: "En cours" },
    en: { done: "Earned", wip: "In progress" }
  };


  /* Étapes d'un incident et journal fictif (adresses IP de la plage de documentation 203.0.113.0/24). */
  var STAGES = [
    { id: "detect",
      fr: { t: "Détecter", d: "Je lis les alertes SIEM, EDR et NDR et j'écarte le bruit pour ne garder que les signaux utiles.", b: ["Analyse des alertes remontées par les outils de détection", "Traitement des signalements de phishing des collaborateurs"], tools: "SIEM, EDR, NDR" },
      en: { t: "Detect", d: "I read SIEM, EDR and NDR alerts and filter out the noise to keep only the useful signals.", b: ["Analysis of alerts raised by detection tools", "Handling of employee-reported phishing"], tools: "SIEM, EDR, NDR" } },
    { id: "qualify",
      fr: { t: "Qualifier", d: "Vrai incident ou faux positif ? Je corrèle les événements et je fixe la sévérité.", b: ["Corrélation d'événements entre plusieurs sources", "Contexte : utilisateur, poste, réputation des indicateurs"], tools: "SIEM, Threat Intelligence" },
      en: { t: "Qualify", d: "Real incident or false positive? I correlate events and set the severity.", b: ["Event correlation across several sources", "Context: user, host, indicator reputation"], tools: "SIEM, Threat Intelligence" } },
    { id: "contain",
      fr: { t: "Contenir", d: "Je coupe la propagation sans détruire les preuves.", b: ["Isolation du poste, blocage du domaine ou de l'IP", "Révocation des sessions et réinitialisation des comptes exposés"], tools: "EDR, proxy, IAM" },
      en: { t: "Contain", d: "I stop the spread without destroying evidence.", b: ["Host isolation, domain or IP blocking", "Session revocation and reset of exposed accounts"], tools: "EDR, proxy, IAM" } },
    { id: "eradicate",
      fr: { t: "Éradiquer", d: "Je cherche la cause racine et tout ce qui pourrait permettre un retour.", b: ["Analyse de cause racine", "Recherche d'IOC sur le parc et de mécanismes de persistance"], tools: "EDR, Active Directory, IOC" },
      en: { t: "Eradicate", d: "I look for the root cause and anything that could let the attacker back in.", b: ["Root-cause analysis", "IOC hunting across the fleet and persistence checks"], tools: "EDR, Active Directory, IOC" } },
    { id: "recover",
      fr: { t: "Rétablir", d: "Remise en service contrôlée, puis surveillance renforcée.", b: ["Levée d'isolation après nettoyage validé", "Surveillance renforcée sur la période suivante"], tools: "EDR, SIEM" },
      en: { t: "Recover", d: "Controlled return to service, then heightened monitoring.", b: ["Isolation lifted after validated cleanup", "Heightened monitoring over the following period"], tools: "EDR, SIEM" } },
    { id: "document",
      fr: { t: "Documenter", d: "L'incident n'est clos qu'une fois le rapport écrit et les procédures à jour.", b: ["Chronologie et rapport post-incident", "Mise à jour des playbooks, procédures et règles de détection"], tools: "Playbooks, MITRE ATT&CK" },
      en: { t: "Document", d: "An incident is only closed once the report is written and procedures are up to date.", b: ["Timeline and post-incident report", "Update of playbooks, procedures and detection rules"], tools: "Playbooks, MITRE ATT&CK" } }
  ];

  var LOGS = {
    detect: [
      { k: "alert", ts: "03:11:07", tag: "siem", fr: "corrélation : 3 sources, 1 règle déclenchée", en: "correlation: 3 sources, 1 rule triggered" },
      { k: "alert", ts: "03:11:09", tag: "edr", fr: "powershell -enc …  parent=winword.exe  [T1059.001]", en: "powershell -enc …  parent=winword.exe  [T1059.001]" },
      { k: "alert", ts: "03:11:12", tag: "ndr", fr: "sortie vers 203.0.113.45:443, destination rare", en: "outbound to 203.0.113.45:443, rare destination" }
    ],
    qualify: [
      { k: "info", ts: "03:12:40", tag: "triage", fr: "poste bureautique, utilisateur non administrateur", en: "office workstation, non-admin user" },
      { k: "info", ts: "03:12:55", tag: "ti", fr: "hash inconnu, réputation : malveillant", en: "unknown hash, reputation: malicious" },
      { k: "alert", ts: "03:13:02", tag: "triage", fr: "verdict : vrai positif, sévérité élevée", en: "verdict: true positive, high severity" }
    ],
    contain: [
      { k: "act", ts: "03:13:20", tag: "edr", fr: "isolation du poste WKS-0412", en: "host WKS-0412 isolated" },
      { k: "act", ts: "03:13:48", tag: "proxy", fr: "domaine et IP bloqués", en: "domain and IP blocked" },
      { k: "act", ts: "03:14:05", tag: "iam", fr: "sessions révoquées, mot de passe réinitialisé", en: "sessions revoked, password reset" }
    ],
    eradicate: [
      { k: "info", ts: "03:41:10", tag: "hunt", fr: "recherche d'IOC sur le parc : aucun autre poste touché", en: "IOC hunt across the fleet: no other host affected" },
      { k: "info", ts: "03:52:33", tag: "ad", fr: "persistance : aucune règle ni tâche suspecte", en: "persistence: no suspicious rule or task" },
      { k: "info", ts: "04:05:12", tag: "root", fr: "cause racine : document piégé reçu par e-mail", en: "root cause: booby-trapped document received by email" }
    ],
    recover: [
      { k: "ok", ts: "04:30:00", tag: "edr", fr: "isolation levée après nettoyage validé", en: "isolation lifted after validated cleanup" },
      { k: "ok", ts: "04:30:20", tag: "siem", fr: "surveillance renforcée pendant 72 h", en: "heightened monitoring for 72 h" }
    ],
    document: [
      { k: "ok", ts: "09:10:00", tag: "doc", fr: "chronologie consolidée", en: "timeline consolidated" },
      { k: "ok", ts: "09:25:41", tag: "doc", fr: "rapport post-incident rédigé", en: "post-incident report written" },
      { k: "ok", ts: "09:40:12", tag: "doc", fr: "playbook et règle de détection mis à jour", en: "playbook and detection rule updated" }
    ]
  };

  /* ------------------------------------------------------------------ Outils */

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  var reduced = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia && matchMedia("(hover: hover) and (pointer: fine)").matches;

  function el(tag, attrs, children) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "class") n.className = attrs[k];
      else if (k === "text") n.textContent = attrs[k];
      else if (k.slice(0, 2) === "on") n.addEventListener(k.slice(2), attrs[k]);
      else if (attrs[k] !== false && attrs[k] != null) n.setAttribute(k, attrs[k] === true ? "" : attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) n.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return n;
  }
  var NS = "http://www.w3.org/2000/svg";
  function svg(tag, attrs, children) {
    var n = document.createElementNS(NS, tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "text") n.textContent = attrs[k];
      else if (k.slice(0, 2) === "on") n.addEventListener(k.slice(2), attrs[k]);
      else n.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }

  var state = {
    lang: document.documentElement.getAttribute("lang") === "en" ? "en" : "fr",
    skill: null,
    stage: 0,
    auto: !reduced,
    open: { ircem: true, cesi: true }
  };
  var T = function () { return UI[state.lang]; };
  var L = function (o) { return o[state.lang]; };

  /* ------------------------------------------------------------------ Langue */

  function applyStatic() {
    var t = T();
    document.documentElement.setAttribute("lang", state.lang);
    document.title = t.title;
    var d = $('meta[name="description"]'); if (d) d.setAttribute("content", t.desc);
    $$("[data-i18n]").forEach(function (n) {
      var v = t[n.getAttribute("data-i18n")];
      if (typeof v === "string") n.textContent = v;
    });
    $$("[data-i18n-label]").forEach(function (n) { n.setAttribute("aria-label", t[n.getAttribute("data-i18n-label")]); });
    $$("[data-lang]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === state.lang)); });
    $("#legend").innerHTML = t.legend();
    $("#mailto").setAttribute("href", "mailto:" + EMAIL + "?subject=" + encodeURIComponent("Alternance Cyber - Ahmed SAHTOUT"));
  }
  function setLang(l) { state.lang = l; store.set("lang", l); applyStatic(); renderAll(); }

  /* ------------------------------------------------------------------ Globe 3D (canvas, sans bibliothèque) */

  var Globe = (function () {
    var canvas = $("#globe"), ctx = canvas.getContext("2d");
    var HUB = [50.63, 3.06];
    var land = (window.LAND_DATA || "").split(";").filter(Boolean).map(function (s) {
      var p = s.split(","); return ll2v(+p[0], +p[1]);
    });
    var TILT = 0.38, rot = -HUB[1] * Math.PI / 180, spin = 1, dragging = false, lastX = 0, resumeAt = 0;
    var arcs = [], rings = [], nextSpawn = 0, W = 0, H = 0, dpr = 1, R = 0, running = false, visible = true, last = 0;
    var hubV = ll2v(HUB[0], HUB[1]);

    function ll2v(lat, lon) {
      var a = lat * Math.PI / 180, b = lon * Math.PI / 180;
      return [Math.cos(a) * Math.sin(b), Math.sin(a), Math.cos(a) * Math.cos(b)];
    }
    function rotate(v, r) {
      var c = Math.cos(r), s = Math.sin(r);
      var x1 = v[0] * c + v[2] * s, z1 = -v[0] * s + v[2] * c, y1 = v[1];
      var ct = Math.cos(TILT), st = Math.sin(TILT);
      return [x1, y1 * ct - z1 * st, y1 * st + z1 * ct];
    }
    function proj(p, lift) {
      var k = lift || 1;
      return [W / 2 + p[0] * R * k, H / 2 - p[1] * R * k];
    }
    function hidden(p) { return p[2] < 0 && p[0] * p[0] + p[1] * p[1] < 1; }

    function resize() {
      var rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = Math.round(rect.width * dpr); H = Math.round(rect.height * dpr);
      canvas.width = W; canvas.height = H;
      R = Math.min(W, H) * 0.355;
    }

    function slerp(a, b, t) {
      var d = Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
      var om = Math.acos(d), so = Math.sin(om);
      if (so < 1e-4) return a;
      var k1 = Math.sin((1 - t) * om) / so, k2 = Math.sin(t * om) / so;
      return [a[0] * k1 + b[0] * k2, a[1] * k1 + b[1] * k2, a[2] * k1 + b[2] * k2];
    }

    function spawn(now) {
      var hv = rotate(hubV, rot);
      if (hv[2] < 0.25 || !land.length) return;
      for (var tries = 0; tries < 30; tries++) {
        var s = land[(Math.random() * land.length) | 0], sv = rotate(s, rot);
        var ang = Math.acos(Math.max(-1, Math.min(1, s[0] * hubV[0] + s[1] * hubV[1] + s[2] * hubV[2])));
        if (sv[2] > 0.15 && ang > 0.55 && ang < 2.2) { arcs.push({ a: s, t0: now, dur: 2300 + Math.random() * 900 }); return; }
      }
    }

    function ring(now) { rings.push({ t0: now, dur: 1400 }); }

    function circleOnSphere(center, ang, n) {
      var u = Math.abs(center[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
      var w = [center[1] * u[2] - center[2] * u[1], center[2] * u[0] - center[0] * u[2], center[0] * u[1] - center[1] * u[0]];
      var wl = Math.hypot(w[0], w[1], w[2]); w = [w[0] / wl, w[1] / wl, w[2] / wl];
      var u2 = [w[1] * center[2] - w[2] * center[1], w[2] * center[0] - w[0] * center[2], w[0] * center[1] - w[1] * center[0]];
      var pts = [], ca = Math.cos(ang), sa = Math.sin(ang);
      for (var i = 0; i <= n; i++) {
        var th = i / n * Math.PI * 2, c = Math.cos(th), s = Math.sin(th);
        pts.push([center[0] * ca + (u2[0] * c + w[0] * s) * sa, center[1] * ca + (u2[1] * c + w[1] * s) * sa, center[2] * ca + (u2[2] * c + w[2] * s) * sa]);
      }
      return pts;
    }

    function draw(now) {
      ctx.clearRect(0, 0, W, H);
      var cx = W / 2, cy = H / 2;
      // halo
      var g = ctx.createRadialGradient(cx, cy, R * 0.8, cx, cy, R * 1.35);
      g.addColorStop(0, "rgba(70,220,255,0.16)"); g.addColorStop(1, "rgba(70,220,255,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R * 1.35, 0, 7); ctx.fill();
      // disque
      var g2 = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.35, R * 0.1, cx, cy, R);
      g2.addColorStop(0, "#0e2038"); g2.addColorStop(1, "#050a14");
      ctx.fillStyle = g2; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill();
      ctx.lineWidth = 1.2 * dpr; ctx.strokeStyle = "rgba(70,220,255,0.55)"; ctx.stroke();

      // parallèles et méridiens (repères)
      ctx.lineWidth = 0.6 * dpr; ctx.strokeStyle = "rgba(70,220,255,0.10)";
      for (var la = -60; la <= 60; la += 30) {
        ctx.beginPath(); var started = false;
        for (var lo = -180; lo <= 180; lo += 6) {
          var p = rotate(ll2v(la, lo), rot);
          if (p[2] < 0) { started = false; continue; }
          var q = proj(p); if (!started) { ctx.moveTo(q[0], q[1]); started = true; } else ctx.lineTo(q[0], q[1]);
        }
        ctx.stroke();
      }

      // terres : points
      var ds = 1.5 * dpr;
      for (var i = 0; i < land.length; i++) {
        var pv = rotate(land[i], rot);
        if (pv[2] < 0) continue;
        var pq = proj(pv), a = 0.25 + pv[2] * 0.7;
        ctx.fillStyle = "rgba(120,200,235," + a.toFixed(2) + ")";
        ctx.fillRect(pq[0] - ds / 2, pq[1] - ds / 2, ds, ds);
      }

      // arcs
      for (var k = arcs.length - 1; k >= 0; k--) {
        var ar = arcs[k], t = (now - ar.t0) / ar.dur;
        if (t >= 1.25) { arcs.splice(k, 1); continue; }
        if (t >= 1 && !ar.hit) { ar.hit = true; ring(now); }
        var head = Math.min(t, 1), tail = Math.max(0, head - 0.5), steps = 36, prev = null;
        for (var s = 0; s <= steps; s++) {
          var u = tail + (head - tail) * s / steps;
          var v = slerp(ar.a, hubV, u), lift = 1 + 0.22 * Math.sin(Math.PI * u);
          var pr = rotate([v[0] * lift, v[1] * lift, v[2] * lift], rot);
          var o = proj(pr);
          if (prev && !hidden(pr) && !prev.h) {
            var al = (s / steps) * (t > 1 ? Math.max(0, 1 - (t - 1) * 4) : 1);
            ctx.strokeStyle = "rgba(255,178,36," + (al * 0.95).toFixed(2) + ")";
            ctx.lineWidth = (1 + 1.4 * s / steps) * dpr;
            ctx.beginPath(); ctx.moveTo(prev.x, prev.y); ctx.lineTo(o[0], o[1]); ctx.stroke();
          }
          prev = { x: o[0], y: o[1], h: hidden(pr) };
          if (s === steps && t < 1 && !prev.h) {
            ctx.fillStyle = "#ffd27a"; ctx.beginPath(); ctx.arc(o[0], o[1], 2.2 * dpr, 0, 7); ctx.fill();
          }
        }
      }

      // hub + anneaux d'interception
      var hv = rotate(hubV, rot);
      if (hv[2] > 0) {
        var hp = proj(hv);
        for (var r = rings.length - 1; r >= 0; r--) {
          var rg = rings[r], rt = (now - rg.t0) / rg.dur;
          if (rt >= 1) { rings.splice(r, 1); continue; }
          var pts = circleOnSphere(hubV, 0.04 + rt * 0.3, 48);
          ctx.strokeStyle = "rgba(70,220,255," + (0.9 * (1 - rt)).toFixed(2) + ")"; ctx.lineWidth = 1.6 * dpr;
          ctx.beginPath();
          pts.forEach(function (p3, idx) { var pp = proj(rotate(p3, rot)); idx ? ctx.lineTo(pp[0], pp[1]) : ctx.moveTo(pp[0], pp[1]); });
          ctx.stroke();
        }
        ctx.fillStyle = "#46dcff"; ctx.shadowColor = "#46dcff"; ctx.shadowBlur = 14 * dpr;
        ctx.beginPath(); ctx.arc(hp[0], hp[1], 4 * dpr, 0, 7); ctx.fill(); ctx.shadowBlur = 0;
        ctx.font = "600 " + (13 * dpr) + "px 'Chakra Petch', sans-serif"; ctx.fillStyle = "#dfe9ff";
        ctx.lineJoin = "round"; ctx.lineWidth = 4 * dpr; ctx.strokeStyle = "#050a14";
        ctx.strokeText(T().hub, hp[0] + 10 * dpr, hp[1] - 9 * dpr);
        ctx.fillText(T().hub, hp[0] + 10 * dpr, hp[1] - 9 * dpr);
      }
    }

    function frame(ts) {
      if (!running) return;
      var dt = Math.min(0.05, (ts - (last || ts)) / 1000); last = ts;
      if (!dragging && ts > resumeAt) {
        var hv = rotate(hubV, rot);
        var speed = hv[2] > 0.2 ? 0.05 : 0.3;                 // lent quand Lille est visible
        rot += speed * dt * spin;
      }
      if (ts > nextSpawn) { spawn(ts); nextSpawn = ts + 700 + Math.random() * 700; }
      draw(ts);
      requestAnimationFrame(frame);
    }
    function start() { if (running || reduced) return; running = true; last = 0; requestAnimationFrame(frame); }
    function stop() { running = false; }

    function staticFrame() {
      var now = 1000;
      arcs = [];
      [[10, -75], [-22, -48], [35, 112]].forEach(function (ll, i) { arcs.push({ a: ll2v(ll[0], ll[1]), t0: now - 2000 + i * 120, dur: 2600 }); });
      rings = [{ t0: now - 500, dur: 1400 }];
      draw(now);
    }

    canvas.addEventListener("pointerdown", function (e) { dragging = true; lastX = e.clientX; canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      rot += (e.clientX - lastX) * 0.007; lastX = e.clientX;
      if (reduced) draw(1000);
    });
    function release(e) { dragging = false; resumeAt = performance.now() + 2500; }
    canvas.addEventListener("pointerup", release); canvas.addEventListener("pointercancel", release);

    resize();
    window.addEventListener("resize", function () { resize(); if (reduced) draw(1000); });
    if (window.IntersectionObserver) {
      new IntersectionObserver(function (es) { visible = es[0].isIntersecting; visible && !document.hidden ? start() : stop(); }).observe(canvas);
    }
    document.addEventListener("visibilitychange", function () { document.hidden ? stop() : (visible && start()); });
    if (reduced) { staticFrame(); } else { start(); }
    return { redraw: function () { if (reduced) draw(1000); } };
  })();

  /* ------------------------------------------------------------------ Du signal au rapport */

  var pipeTimers = [], autoTimer = null, inView = false;

  function stageLines(i) {
    var out = [];
    for (var s = 0; s <= i; s++) (LOGS[STAGES[s].id] || []).forEach(function (l) { out.push({ l: l, stage: s }); });
    return out;
  }

  function lineEl(l, cur) {
    return el("div", { class: "ln " + l.k + (cur ? " cur" : "") }, [
      el("span", { class: "ts", text: l.ts }), el("span", { class: "tag", text: l.tag }), el("span", { class: "tx", text: l[state.lang] })
    ]);
  }

  function renderStageUI() {
    var t = T(), pipe = $("#pipe");
    pipe.innerHTML = "";
    pipe.style.setProperty("--p-ratio", String(state.stage / (STAGES.length - 1)));
    STAGES.forEach(function (s, i) {
      var b = el("button", {
        type: "button", class: "stage" + (i < state.stage ? " done" : ""), "aria-current": i === state.stage ? "step" : false,
        onclick: function () { state.auto = false; updateAuto(); setStage(i, false); }
      }, [el("span", { class: "node", "aria-hidden": "true" }), el("span", { class: "name", text: L(s).t })]);
      pipe.appendChild(b);
    });
    var s = STAGES[state.stage], c = L(s);
    var card = $("#stage-card"); card.innerHTML = "";
    card.appendChild(el("h3", { text: t.stage_word + " " + (state.stage + 1) + " / " + STAGES.length + " : " + c.t }));
    card.appendChild(el("p", { text: c.d }));
    card.appendChild(el("ul", {}, c.b.map(function (x) { return el("li", { text: x }); })));
    card.appendChild(el("p", { class: "tools", text: t.tools + c.tools }));
    $("#console-stage").textContent = c.t;
  }

  function renderLog(animate) {
    var log = $("#log"); log.innerHTML = "";
    pipeTimers.forEach(clearTimeout); pipeTimers = [];
    var lines = stageLines(state.stage);
    var newFrom = animate ? lines.filter(function (x) { return x.stage === state.stage; }) : [];
    lines.forEach(function (x) {
      if (animate && x.stage === state.stage) return;
      log.appendChild(lineEl(x.l));
    });
    log.scrollTop = log.scrollHeight;
    newFrom.forEach(function (x, i) {
      pipeTimers.push(setTimeout(function () {
        $$(".ln.cur", log).forEach(function (n) { n.classList.remove("cur"); });
        log.appendChild(lineEl(x.l, true));
        log.scrollTop = log.scrollHeight;
      }, 450 + i * 750));
    });
  }

  function setStage(i, animate) {
    state.stage = i; renderStageUI(); renderLog(animate && !reduced);
  }

  function updateAuto() {
    var b = $("#auto"), t = T();
    b.textContent = state.auto ? t.auto_on : t.auto_off;
    b.setAttribute("aria-pressed", String(state.auto));
    clearInterval(autoTimer);
    if (state.auto) autoTimer = setInterval(function () {
      if (!inView || document.hidden) return;
      setStage((state.stage + 1) % STAGES.length, true);
    }, 4200);
  }

  /* ------------------------------------------------------------------ Parcours */

  function renderTimeline(host, items) {
    host.innerHTML = "";
    items.forEach(function (it) {
      var c = L(it);
      var d = el("details", { class: "tl-item", open: !!state.open[it.id] }, [
        el("summary", {}, [
          el("span", { class: "tl-date", text: c.date }),
          el("h3", {}, [c.t, el("span", { class: "tl-org", text: c.org })]),
          el("span", { class: "chev", "aria-hidden": "true" })
        ]),
        el("div", { class: "tl-body" }, [el("ul", {}, c.b.map(function (b) { return el("li", { text: b }); }))])
      ]);
      d.addEventListener("toggle", function () { state.open[it.id] = d.open; });
      host.appendChild(el("li", {}, [d]));
    });
  }

  /* ------------------------------------------------------------------ Compétences : graphe */

  function projectsFor(id) { return PROJECTS.filter(function (p) { return p.tags.indexOf(id) !== -1; }); }
  function skillObj(id) { return SKILLS.filter(function (s) { return s.id === id; })[0]; }
  function skillLabel(id) { var s = skillObj(id); return s ? L(s) : id; }

  function selectSkill(id) {
    state.skill = state.skill === id ? null : id;
    renderGraph(); renderSkillList(); renderSkillPanel();
  }

  var POS = {   // position des domaines dans le viewBox du graphe, et côté où s'ouvre leur colonne de compétences
    gov: { x: 340, y: 130, side: -1 }, det: { x: 660, y: 130, side: 1 },
    dev: { x: 340, y: 445, side: -1 }, infra: { x: 660, y: 445, side: 1 }
  };
  var CENTER = { x: 500, y: 288 };

  function renderGraph() {
    var g = $("#graph"); g.innerHTML = "";
    var edges = svg("g"), nodes = svg("g");
    DOMAINS.forEach(function (d) {
      var p = POS[d.id];
      edges.appendChild(svg("line", { class: "edge hub", x1: CENTER.x, y1: CENTER.y, x2: p.x, y2: p.y }));
      var sk = SKILLS.filter(function (s) { return s.d === d.id; }), step = 32;
      sk.forEach(function (s, i) {
        var x = p.x + p.side * 150, y = p.y + (i - (sk.length - 1) / 2) * step;
        var on = state.skill === s.id, dx = p.side * 70;
        edges.appendChild(svg("path", { class: "edge" + (on ? " on" : ""), fill: "none",
          d: "M" + p.x + " " + p.y + " C" + (p.x + dx) + " " + p.y + " " + (x - dx) + " " + y + " " + x + " " + y }));
        nodes.appendChild(svg("g", {
          class: "skill", role: "button", tabindex: "0", "aria-pressed": String(on), "aria-label": L(s),
          onclick: function () { selectSkill(s.id); },
          onkeydown: function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); selectSkill(s.id); } }
        }, [
          svg("circle", { cx: x, cy: y, r: 6 }),
          svg("text", { x: x + p.side * 14, y: y + 4.5, "text-anchor": p.side > 0 ? "start" : "end", text: L(s) })
        ]));
      });
      var top = p.y < CENTER.y;
      nodes.appendChild(svg("g", { class: "domain" }, [
        svg("circle", { cx: p.x, cy: p.y, r: 15 }),
        svg("text", { class: "d-label", x: p.x, y: p.y + (top ? 40 : -28), text: L(d) })
      ]));
    });
    nodes.appendChild(svg("g", { class: "center" }, [
      svg("circle", { cx: CENTER.x, cy: CENTER.y, r: 30 }),
      svg("text", { x: CENTER.x, y: CENTER.y + 4.5, text: "Ahmed" })
    ]));
    g.appendChild(edges); g.appendChild(nodes);
  }

  function renderSkillList() {
    var host = $("#skill-list"); host.innerHTML = "";
    DOMAINS.forEach(function (d) {
      host.appendChild(el("h3", { text: L(d) }));
      host.appendChild(el("ul", {}, SKILLS.filter(function (s) { return s.d === d.id; }).map(function (s) {
        return el("li", {}, [el("button", { type: "button", "aria-pressed": String(state.skill === s.id), onclick: function () { selectSkill(s.id); }, text: L(s) })]);
      })));
    });
  }

  function renderSkillPanel() {
    var box = $("#skill-panel"), t = T(); box.innerHTML = "";
    box.classList.toggle("idle", !state.skill);
    if (!state.skill) { box.textContent = t.skill_idle; return; }
    box.appendChild(el("p", { class: "s-name", text: skillLabel(state.skill) }));
    var ps = projectsFor(state.skill);
    if (!ps.length) { box.appendChild(document.createTextNode(t.skill_none)); return; }
    box.appendChild(el("span", { text: t.skill_used(ps.length) }));
    box.appendChild(el("div", { class: "links" }, ps.map(function (p) {
      return el("button", { type: "button", class: "linkchip", text: L(p).t, onclick: function () { openProject(p.id); } });
    })));
  }

  /* ------------------------------------------------------------------ Projets : cartes et fenêtre de détail */

  function renderCards() {
    var host = $("#cards"), t = T(); host.innerHTML = "";
    PROJECTS.forEach(function (p) {
      var c = L(p);
      var card = el("button", { type: "button", class: "card", onclick: function () { openProject(p.id); } }, [
        el("h3", { text: c.t }),
        el("p", { class: "one", text: c.one }),
        el("ul", { class: "tagline", "aria-hidden": "true" }, p.tags.slice(0, 4).map(function (id) { return el("li", { text: skillLabel(id) }); })),
        el("span", { class: "more", text: t.see_detail })
      ]);
      if (fine && !reduced) {
        card.addEventListener("pointermove", function (e) {
          var r = card.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
          card.style.setProperty("--ry", ((px - 0.5) * 9).toFixed(2) + "deg");
          card.style.setProperty("--rx", ((0.5 - py) * 7).toFixed(2) + "deg");
          card.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
          card.style.setProperty("--my", (py * 100).toFixed(1) + "%");
        });
        card.addEventListener("pointerleave", function () { card.style.setProperty("--rx", "0deg"); card.style.setProperty("--ry", "0deg"); });
      }
      host.appendChild(card);
    });
  }

  var dlg = $("#dlg"), openId = null, opener = null;
  function openProject(id) {
    var p = PROJECTS.filter(function (x) { return x.id === id; })[0]; if (!p) return;
    openId = id; opener = document.activeElement;
    renderDialog();
    if (typeof dlg.showModal === "function") { if (!dlg.open) dlg.showModal(); } else { dlg.setAttribute("open", ""); }
  }
  function renderDialog() {
    if (!openId) return;
    var p = PROJECTS.filter(function (x) { return x.id === openId; })[0], c = L(p), t = T(), box = $("#dlg-in");
    box.innerHTML = "";
    box.appendChild(el("button", { type: "button", class: "x", "aria-label": t.close, text: "×", onclick: function () { dlg.close(); } }));
    box.appendChild(el("h3", { id: "dlg-title", text: c.t }));
    box.appendChild(el("p", { class: "one", text: c.one }));
    box.appendChild(el("ul", { class: "what" }, c.b.map(function (b) { return el("li", { text: b }); })));
    box.appendChild(el("ul", { class: "tagline", "aria-label": t.skills_label }, p.tags.map(function (id) { return el("li", { text: skillLabel(id) }); })));
  }
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener("close", function () { openId = null; if (opener && opener.focus) opener.focus(); });

  /* ------------------------------------------------------------------ Certifications */

  function renderCerts() {
    var host = $("#certs"), st = CERT_STATUS[state.lang]; host.innerHTML = "";
    CERTS.forEach(function (c) {
      host.appendChild(el("li", { class: "cert " + (c.done ? "done" : "wip") }, [
        el("span", { class: "c-n", text: c.n }), el("span", { class: "c-i", text: c.i }),
        el("span", { class: "status " + (c.done ? "done" : "wip"), text: c.done ? st.done : st.wip })
      ]));
    });
  }

  /* ------------------------------------------------------------------ Contact, navigation */

  function setupMail() {
    $("#copy-mail").addEventListener("click", function () {
      var line = $("#mail-line"), t = T();
      var ok = function () { line.textContent = t.copied + EMAIL; };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(EMAIL).then(ok, function () { line.textContent = EMAIL; });
      else line.textContent = EMAIL;
    });
  }

  function setupNav() {
    var bar = $("#bar");
    var onScroll = function () { bar.classList.toggle("scrolled", window.scrollY > 12); };
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
    var links = $$(".nav a"), map = {};
    links.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    if (!("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          links.forEach(function (a) { a.removeAttribute("aria-current"); });
          var a = map[e.target.id]; if (a) a.setAttribute("aria-current", "true");
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) io.observe(s); });
    var pipeSec = $("#incident");
    new IntersectionObserver(function (es) { inView = es[0].isIntersecting; }, { threshold: 0.35 }).observe(pipeSec);
  }

  /* ------------------------------------------------------------------ Démarrage */

  function renderAll() {
    renderStageUI(); renderLog(false); updateAuto();
    renderTimeline($("#exp"), EXPERIENCE); renderTimeline($("#edu"), EDUCATION);
    renderGraph(); renderSkillList(); renderSkillPanel();
    renderCards(); renderCerts(); renderDialog();
    Globe.redraw();
  }

  $$("[data-lang]").forEach(function (b) { b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); }); });
  $("#auto").addEventListener("click", function () { state.auto = !state.auto; updateAuto(); });
  setupMail(); setupNav(); applyStatic(); renderAll();
})();
