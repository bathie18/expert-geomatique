// ─────────────────────────────────────────────────────────────
//  Mentions légales, confidentialité et CGV.
//  Informations de la CAE Bourgogne : caebourgogne.fr/mentions-legales
//  et conditions générales de vente figurant sur les factures.
// ─────────────────────────────────────────────────────────────

// Jeton Cloudflare Web Analytics (vide = statistiques désactivées).
export const cloudflareToken = ''

export const cae = {
  name: 'CAE Bourgogne',
  full: 'CAE Bourgogne — Coopérative d’Activités et d’Emploi',
  form: 'SCIC ARL à capital variable',
  address: '2 rue Mably, 21000 Dijon, France',
  siret: '480 211 192 00038',
  rcs: 'RCS Dijon 480 211 192',
  ape: '7022Z',
  tva: 'FR64480211192',
  phone: '03 80 73 11 81',
  email: 'contact@caebourgogne.fr',
  director: 'Naïma Da Costa Kohler, directrice',
  nda: '262 10228121',
  web: 'https://caebourgogne.fr',
}

export const legalSections = [
  {
    title: 'Éditeur du site',
    paragraphs: [
      'Le site expert-geomatique.fr présente l’activité « Expert Géomatique Conseils » (EGC), exercée par Bathie Ndiaye au sein de la CAE Bourgogne, coopérative d’activités et d’emploi qui porte juridiquement cette activité.',
      `${cae.full} — ${cae.form} — Siège social : ${cae.address} — SIRET : ${cae.siret} — ${cae.rcs} — Code APE : ${cae.ape} — TVA intracommunautaire : ${cae.tva} — Tél. : ${cae.phone} — ${cae.email}`,
      `Directrice de la publication : ${cae.director}. Responsable du contenu : Bathie Ndiaye, Expert Géomatique Conseils — contact@expert-geomatique.fr.`,
    ],
  },
  {
    title: 'Activité de formation',
    paragraphs: [
      `Les formations sont dispensées dans le cadre de la CAE Bourgogne, organisme de formation enregistré sous le numéro de déclaration d’activité ${cae.nda} auprès du préfet de région Bourgogne-Franche-Comté. Cet enregistrement ne vaut pas agrément de l’État.`,
      'La CAE Bourgogne est certifiée Qualiopi au titre des catégories d’actions suivantes : actions de formation et bilans de compétences.',
    ],
  },
  {
    title: 'Hébergement',
    paragraphs: [
      'Site hébergé par GitHub Pages — GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis — pages.github.com.',
      'Nom de domaine et messagerie : OVH SAS, 2 rue Kellermann, 59100 Roubaix, France — ovhcloud.com.',
    ],
  },
  {
    title: 'Propriété intellectuelle',
    paragraphs: [
      'Les textes, photographies, logos et cartes de ce site sont la propriété d’Expert Géomatique Conseils ou de leurs auteurs respectifs. Toute reproduction ou réutilisation, totale ou partielle, sans autorisation écrite préalable est interdite.',
      'Les logos présentés dans la rubrique « Ils m’ont fait confiance » appartiennent à leurs titulaires et illustrent des collaborations passées. Fonds de carte : © les contributeurs d’OpenStreetMap. Données d’adresses : Base Adresse Nationale (Géoplateforme IGN).',
    ],
  },
]

export const privacySections = [
  {
    title: 'Données collectées par le formulaire de contact',
    paragraphs: [
      'Le formulaire recueille vos nom, prénom, adresse e-mail, l’objet et le contenu de votre message. Ces données servent uniquement à répondre à votre demande et, le cas échéant, à établir un devis. Elles ne sont ni vendues, ni louées, ni cédées.',
      'Les messages sont transmis par le service Web3Forms puis reçus dans la messagerie professionnelle d’Expert Géomatique Conseils. Ils sont conservés le temps nécessaire au traitement de la demande et de la relation commerciale qui peut en découler, puis supprimés au plus tard trois ans après le dernier contact.',
    ],
  },
  {
    title: 'Mesure d’audience et cookies',
    paragraphs: [
      'Ce site ne dépose aucun cookie publicitaire ni de traçage. La mesure d’audience, si elle est active, utilise Cloudflare Web Analytics, un outil sans cookie qui produit des statistiques globales et anonymes (pages vues, provenance, type d’appareil).',
      'Le choix du thème clair ou sombre est mémorisé dans votre navigateur ; cette information ne quitte pas votre appareil.',
    ],
  },
  {
    title: 'Services tiers utilisés par les démonstrateurs',
    paragraphs: [
      'Les démonstrateurs interrogent des services publics : Géoplateforme IGN (Base Adresse Nationale), Nominatim et serveurs OSRM et Valhalla de FOSSGIS (OpenStreetMap). Les adresses ou points saisis leur sont envoyés pour obtenir le résultat ; ne saisissez pas d’informations personnelles sensibles.',
    ],
  },
  {
    title: 'Vos droits',
    paragraphs: [
      'Conformément au règlement (UE) 2016/679 (RGPD) et à la loi Informatique et Libertés modifiée, vous disposez d’un droit d’accès, de rectification, d’effacement, de limitation, de portabilité et d’opposition. Pour l’exercer, écrivez à contact@expert-geomatique.fr. Vous pouvez également introduire une réclamation auprès de la CNIL (cnil.fr).',
    ],
  },
]

export const cgvIntro = 'Conditions générales de vente de la CAE Bourgogne, applicables aux prestations d’Expert Géomatique Conseils (conseil, réalisations et formations).'

export const cgv = [
  { title: 'Préambule : lien entre la CAE Bourgogne et l’entrepreneur-salarié', text: 'La Coopérative d’Activité et d’Emploi CAE BOURGOGNE a pour mission d’apporter un appui à la création et au développement d’activités économiques individuelles. Elle apporte un accompagnement personnalisé et des moyens mutualisés dans l’objectif de rémunérer l’entrepreneur avec un contrat de travail. La coopérative porte donc juridiquement l’activité de l’entrepreneur et celui-ci bénéficiera du statut d’entrepreneur-salarié après une période de test de son activité préalablement effectuée avec la signature d’un Contrat d’Appui au Projet d’Entreprise (CAPE). La coopérative n’a pas vocation à effectuer la prestation à la place de l’intervenant.' },
  { title: 'Généralités', text: 'Les conditions générales de vente décrites ci-après détaillent les droits et obligations de CAE BOURGOGNE et de son client et s’appliquent à toute offre et vente de biens ou de services. Toute prestation accomplie par CAE BOURGOGNE implique donc l’adhésion sans réserve de l’acheteur aux présentes conditions générales de vente. Si l’une des clauses des présentes conditions générales de vente se trouvait nulle ou annulée, les autres clauses n’en seraient pas pour autant annulées. Le fait que CAE BOURGOGNE ne fasse pas application à un moment donné d’un quelconque article des présentes conditions ne peut être interprété comme valant renonciation à se prévaloir ultérieurement desdites conditions générales de vente.' },
  { title: '1 — Devis, commande', text: 'Toute commande, y compris celle passée par téléphone, doit faire l’objet d’une confirmation écrite. La commande pourra s’effectuer en retournant le devis de CAE BOURGOGNE, dûment revêtu du cachet commercial dans le cadre d’une personne morale, signé et revêtu de la mention manuscrite « bon pour accord », ou en adressant un document mentionnant notamment : la nature du service, la quantité, le prix convenu, les conditions de paiement, le lieu de la prestation ainsi que le lieu de facturation pour une prestation ; la quantité, la marque, le type, les références, le prix convenu, les conditions de paiement, le lieu et la date de livraison ou de l’enlèvement s’il est autre que le lieu de facturation, pour une marchandise. Pour être réputé valable, tout additif ou modification de la commande ne lie CAE BOURGOGNE que si elle l’a accepté par écrit. Si, lors d’une précédente commande, l’acheteur s’est soustrait à l’une de ses obligations (défaut ou retard de paiement, par exemple), un refus de vente pourra lui être opposé, à moins que cet acheteur ne fournisse des garanties satisfaisantes ou un paiement à la commande. Aucun escompte pour paiement anticipé ne lui sera alors accordé.' },
  { title: '2 — Prix', text: 'Les prix sont ceux en vigueur au jour de la prise de commande. Ils sont libellés en euros et calculés hors taxes. Par voie de conséquence, ils seront majorés du taux de TVA et des frais de transport applicables au jour de la commande si une livraison est requise. CAE BOURGOGNE s’accorde le droit de modifier ses tarifs à tout moment. Toutefois, elle s’engage à facturer les marchandises/prestations commandées aux prix indiqués lors de l’enregistrement de la commande.' },
  { title: '3 — Escompte', text: 'Aucun escompte ne sera consenti en cas de paiement anticipé.' },
  { title: '4 — Modalités de paiement', text: 'Le règlement des commandes s’effectue à l’ordre de CAE BOURGOGNE par chèque, espèces ou virement bancaire. Le cas échéant, d’autres moyens de paiement peuvent être précisés dans le devis ou le contrat. Un acompte peut être prévu lors de la signature du devis ou du contrat et mentionné sur lesdits documents.' },
  { title: '5 — Délais de paiement', text: 'En l’absence de dispositions particulières prévues au devis ou dans le contrat, le paiement se fait à réception de facture. Dans tous les cas, les délais de paiement se font dans le cadre de la loi, à savoir : le délai convenu entre entreprises pour régler les sommes dues ne peut dépasser 45 jours fin de mois ou 60 jours à compter de la date d’émission de la facture ; en cas de facture périodique (récapitulative), le délai de paiement ne peut dépasser 45 jours à compter de la date d’émission de la facture.' },
  { title: '6 — Retard de paiement', text: 'En cas de défaut de paiement total ou partiel à la date prévue lors de la commande, l’acheteur doit verser à CAE BOURGOGNE une pénalité de retard égale à dix fois le taux de l’intérêt légal. Le taux de l’intérêt légal retenu est celui en vigueur au jour de la livraison des marchandises ou au jour de réalisation de la prestation. Cette pénalité est calculée sur le montant TTC de la somme restant due, et court à compter de la date d’échéance du prix sans qu’aucune mise en demeure préalable ne soit nécessaire. En sus des indemnités de retard, toute somme, y compris l’acompte, non payée à sa date d’exigibilité produira de plein droit le paiement d’une indemnité forfaitaire de 40 euros due au titre des frais de recouvrement.' },
  { title: '7 — Clause résolutoire', text: 'Si dans les quinze jours qui suivent la mise en œuvre de la clause « Retard de paiement », l’acheteur ne s’est pas acquitté des sommes restant dues, la vente sera résolue de plein droit et pourra ouvrir droit à l’allocation de dommages et intérêts au profit de CAE BOURGOGNE.' },
  { title: '8 — Clause de réserve de propriété, transfert des risques', text: 'Les biens resteront la propriété de CAE BOURGOGNE jusqu’au paiement effectif de l’intégralité du prix en principal et accessoires. Le non-paiement, même partiel, d’une quelconque échéance pourra entraîner la revendication des biens. Le droit de revendication s’exerce même dans le cas de redressement judiciaire ou de liquidation judiciaire de l’acheteur. En cas de revendication, la vente sera résiliée de plein droit. Par dérogation à l’article 1583 du Code civil, la livraison des biens opère transfert des risques à la charge de l’acheteur, tant pour les dommages subis par les biens que ceux causés aux tiers. En cas de mise en œuvre de la clause de réserve de propriété, les acomptes versés à CAE BOURGOGNE lui resteront acquis à titre de dommages et intérêts.' },
  { title: '9 — Livraison', text: 'La livraison est prévue selon les conditions fixées lors de la commande et mentionnées au devis ou dans le contrat. Le délai de livraison indiqué lors de l’enregistrement de la commande n’est donné qu’à titre indicatif et n’est aucunement garanti. Par voie de conséquence, tout retard raisonnable dans la livraison des produits ne pourra pas donner lieu au profit de l’acheteur à l’allocation de dommages et intérêts et à l’annulation de la commande. En cas de marchandises manquantes ou détériorées lors du transport, l’acheteur devra formuler toutes les réserves nécessaires sur le bon de commande à réception desdites marchandises. Ces réserves devront être, en outre, confirmées par écrit dans les cinq jours suivant la livraison, par courrier recommandé AR au transporteur.' },
  { title: '10 — Clause exonératoire', text: 'En aucune circonstance CAE BOURGOGNE ne sera tenue d’indemniser les dommages immatériels tels que notamment : les pertes d’exploitation, de profit, le préjudice commercial…' },
  { title: '11 — Force majeure', text: 'La responsabilité de CAE BOURGOGNE ne pourra pas être mise en œuvre si la non-exécution ou le retard dans l’exécution de l’une de ses obligations décrites dans les présentes conditions générales de vente découle d’un cas de force majeure. À ce titre, la force majeure s’entend de tout événement extérieur, imprévisible et irrésistible au sens de l’article 1148 du Code civil.' },
  { title: '12 — Droit à l’image', text: 'Les photographies prises à l’occasion de la réalisation de la prestation peuvent être utilisées pour promouvoir le savoir-faire et l’image de CAE BOURGOGNE, notamment pour les documents commerciaux, site internet ou réponses aux appels d’offres. À la signature du devis et à tout moment, le client a faculté de révoquer cette autorisation par simple écrit de sa part.' },
  { title: '13 — Collecte des données personnelles', text: 'Les informations personnelles collectées par l’entreprise via le devis (nom, prénom, adresse, téléphone, adresse électronique) sont enregistrées dans son fichier de clients et principalement utilisées pour la bonne gestion des relations avec le client, le traitement des commandes, la facturation et éventuellement les informations strictement nécessaires dans le cadre de récurrence de vente/prestation. L’accès aux données personnelles est strictement limité aux employés et préposés de l’entreprise, habilités à les traiter en raison de leurs fonctions. Les informations recueillies pourront éventuellement être communiquées à des tiers liés à l’entreprise par contrat pour l’exécution de tâches sous-traitées nécessaires à la gestion de la commande, sans qu’une autorisation du client ne soit nécessaire. Il est précisé que, dans le cadre de l’exécution de leurs prestations, les tiers n’ont qu’un accès limité aux données et ont une obligation contractuelle de les utiliser en conformité avec les dispositions de la législation applicable en matière de protection des données personnelles. En dehors des cas énoncés ci-dessus, l’entreprise s’engage à ne pas vendre, louer, céder ou donner accès à des tiers aux données sans consentement préalable du client, à moins d’y être contrainte en raison d’un motif légitime (obligation légale, lutte contre la fraude ou l’abus, exercice des droits de la défense, etc.). Conformément aux dispositions légales et règlementaires applicables, en particulier la loi n° 78-17 du 6 janvier 1978 modifiée relative à l’informatique, aux fichiers et aux libertés et du règlement européen n° 2016/679/UE du 27 avril 2016 (applicable dès le 25 mai 2018), le client bénéficie d’un droit d’accès, de rectification, de portabilité et d’effacement de ses données ou encore de limitation du traitement. Il peut également, pour des motifs légitimes, s’opposer au traitement des données le concernant.' },
  { title: '14 — Tribunal compétent', text: 'Tout litige relatif à l’interprétation et à l’exécution des présentes conditions générales de vente est soumis au droit français et, à défaut d’accord amiable, de la compétence exclusive du Tribunal de commerce de Dijon.' },
  { title: '15 — Litiges avec des particuliers', text: 'En cas de litige entre le professionnel et le consommateur, ceux-ci s’efforceront de trouver une solution amiable. À défaut d’accord amiable, le consommateur a la possibilité de saisir gratuitement le médiateur de la consommation dont relève le professionnel, à savoir l’Association des Médiateurs Européens (AME CONSO), dans un délai d’un an à compter de la réclamation écrite adressée au professionnel. La saisine du médiateur de la consommation devra s’effectuer soit en complétant le formulaire prévu sur le site www.mediationconso-ame.com, soit par courrier adressé à l’AME CONSO, 197 boulevard Saint-Germain, 75007 Paris.' },
]
