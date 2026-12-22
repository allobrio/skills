---
name: allobrio-integration
description: >-
  Intégrer Allobrio (api.snap.tel) dans une application, un CRM ou un SaaS.
  Use for Allobrio REST v1, call history sync, recordings, voicemail, WebRTC
  webphone, signed webhooks and troubleshooting an existing integration.
---

# Intégrer Allobrio

Réponds dans la langue de l’utilisateur. Repère dans son projet le serveur, la session, les droits et le rattachement à une entreprise. Adapte les exemples à sa pile. Pour une demande de code, implémente le parcours demandé et teste-le avec des réponses simulées. Pour une question, indique la route, le droit et le résultat attendu.

**Tests et actions réelles.** Une demande d’intégration autorise à écrire et tester du code avec des données fictives. Pour toute écriture ou tout appel téléphonique réel, indique d’abord l’entreprise, la cible et l’effet attendu, puis attends une confirmation explicite pour cette action. Ne demande jamais de clé dans la conversation.

Consulte au besoin le [guide développeur](https://snap.tel/developers) et le [contrat OpenAPI public](https://snap.tel/developers/openapi.json) sans envoyer de clé. Vérifie les paramètres, schémas et droits (`x-scope`) de l’opération concernée. Si une fonction manque, dis-le. La v1 ne propose ni campagnes, ni rappels automatiques, ni création de compte, ni appel sortant par REST. Pour appeler depuis le navigateur, utilise le SDK.

## Choisir les droits et la route

Utilise la base `https://api.snap.tel/v1` et les chemins relatifs ci-dessous. La console permet de créer les clés dans **Clés API**. Demande uniquement les droits utiles.

| Opération | Droit | Usage |
| --- | --- | --- |
| `GET /extensions` | `telephony:read` | Postes, numéro `exten`, état `active`, option `webphone` et lignes `lines` |
| `GET /groups` | `telephony:read` | Groupes et membres |
| `GET /numbers` | `telephony:read` | Numéros et libellés |
| `GET /deployment` | `deployment:read` | Compteurs de configuration, sans test d’appel ni preuve de connexion SIP |
| `POST /extensions` | `extensions:create` | Création d’un poste WebRTC |
| `GET /cdr` | `cdr:read` | Journal paginé des appels |
| `GET /cdr/{cdrId}` | `cdr:read` | Détail par `id` du journal |
| `GET /cdr/{cdrId}/recording/info` | `recordings:read` | Disponibilité du fichier |
| `GET /cdr/{cdrId}/recording` | `recordings:read` | Flux WAV ou MP3 |
| `GET /mailboxes` | `voicemail:read` | Boîtes et compteurs |
| `GET /mailboxes/{mailboxId}/messages` | `voicemail:read` | Messages de la boîte |
| `GET /mailboxes/{mailboxId}/messages/{messageId}/audio` | `voicemail:read` | Flux MP3 |
| `PATCH /mailboxes/{mailboxId}/messages/{messageId}` | `voicemail:write` | Statut d’écoute |
| `POST /webphone/configuration` | `webphone:credentials` | Configuration du poste lié à la clé |
| `POST /webphone/events` | `webphone:credentials` | Relais serveur des événements du SDK |

### Accès côté serveur

- Envoie `Authorization: Bearer <clé>` depuis le serveur. Conserve les secrets dans son gestionnaire de secrets, jamais dans le navigateur, les journaux, le dépôt ou une conversation. Les noms `ALLOBRIO_API_KEY` et `ALLOBRIO_WEBPHONE_KEY` sont des exemples de variables serveur.
- La clé détermine l’entreprise. En mode multi-entreprises, résous la clé depuis la session autorisée ou le contexte vérifié du traitement. Ne relaie aucun identifiant de compte, en-tête d’autorisation ou poste choisi librement par le navigateur. Isole aussi les données, tâches et identifiants par entreprise.
- Si un membre invité ne peut pas créer la clé, vérifie ses droits de gestion des clés et d’accès à la ressource. Pour les appels, il doit pouvoir exporter le journal pour `cdr:read` ou télécharger les enregistrements pour `recordings:read`. Le webphone exige l’accès aux identifiants du poste.
- Pour valider une clé `telephony:read`, une lecture de `GET /extensions?page=1&perPage=1` suffit. Avec une clé dédiée à l’historique, teste directement `GET /cdr?page=1&perPage=1`. Une liste vide avec HTTP 200 est valide.
- Pour toute liste, lis `data`, `meta` et `links`. Commence à `page=1`, avec `perPage` de 1 à 100 (20 par défaut). Pour une synchronisation complète, suis `links.next` jusqu’à `null`. Vérifie l’origine et le chemin avant de renvoyer la clé. Refuse les redirections.

## Synchroniser un CRM

Filtre sur le début d’appel avec `from` inclus et `to` exclu en ISO 8601. Une date seule désigne minuit UTC. Pour une journée locale, convertis ses deux bornes dans le fuseau de l’entreprise. Les filtres sont `direction` (`incoming`, `outgoing`, `internal`), `dialStatus`, `caller`, `destination`, `number` (SDA) et `q`. Le tri `sort` accepte `startedAt`, `duration`, `holdtime`, `caller` et `destination`, avec `-` pour décroissant.

Exemple Node.js côté serveur pour parcourir les appels entrants d’une période. Passe une clé résolue pour l’entreprise et deux bornes ISO.

```js
async function* incomingCalls(key, from, to) {
  const endpoint = new URL("https://api.snap.tel/v1/cdr")
  const query = new URLSearchParams({
    from, to, direction: "incoming", page: "1", perPage: "100"
  })
  let next = endpoint.href + "?" + query
  let page = 1
  while (next !== null) {
    const url = new URL(next)
    query.set("page", String(page))
    if (url.origin !== endpoint.origin || url.pathname !== endpoint.pathname ||
        url.searchParams.size !== query.size ||
        [...query].some(([name, value]) => url.searchParams.get(name) !== value)) {
      throw new Error("Invalid pagination link")
    }
    const response = await fetch(url, {
      headers: { Authorization: `Bearer ${key}` },
      redirect: "error", cache: "no-store", signal: AbortSignal.timeout(10000)
    })
    if (!response.ok) throw new Error(`Allobrio HTTP ${response.status}`)
    const { data, meta, links } = await response.json()
    if (!Array.isArray(data) || meta?.page !== page ||
        !(links?.next === null || typeof links?.next === "string")) {
      throw new Error("Invalid call history page")
    }
    yield* data
    next = links.next
    page++
  }
}
```

Consomme les appels avec `for await`. Insère ou mets à jour chaque fiche par couple (entreprise, `id` de l’appel). N’avance le point de reprise qu’après la dernière page traitée. Garde les numéros en chaînes. `duration` et `holdtime` sont en secondes.

Pour un entrant, cherche le contact avec `caller` dans l’entreprise concernée. `number` désigne la ligne appelée (SDA, parfois `null`) et `destination` la destination. Si l’appelant est masqué ou si plusieurs contacts correspondent, garde l’appel à rapprocher. Date l’activité avec `startedAt` et lis le résultat dans `dialStatus`.

Pour créer des tâches de rappel, précise si le métier veut uniquement `NOANSWER` ou inclut aussi `BUSY`, `CANCEL` ou `VOICEMAIL`. Utilise une contrainte unique (entreprise, `id` CDR, type de tâche). Elle garantit une tâche par fiche CDR. Le contrat ne précise pas le regroupement des appels distribués à plusieurs postes, ni le délai d’apparition des données. Prévois une relecture sur une période de chevauchement.

### Écouter les enregistrements et les messages

- Distingue l’accès au journal du droit d’écouter ou télécharger. Si `hasRecording` vaut `true`, consulte `recording/info` et attends `available: true` avant de télécharger. Traite `404 RECORDING_NOT_AVAILABLE` comme une absence de fichier. Transmets le flux via un serveur autorisé avec `Cache-Control: private, no-store`. Pour la lecture partielle, relaie `Range`, `If-None-Match`, les statuts 206, 304, 416 et les en-têtes de plage et d’ETag.
- Pour la messagerie vocale, utilise les `id` renvoyés par les listes de boîtes puis de messages. Le PATCH accepte exactement `{"listened":true}` ou `{"listened":false}` en JSON. Mets à jour l’interface après confirmation.

## Ajouter un téléphone au navigateur

1. Utilise un poste WebRTC actif. Pour intégrer la création de poste, simule `POST /extensions` avec le seul champ JSON `{"name":"Accueil"}` (nom non vide, 64 caractères maximum). HTTP 201 renvoie directement le poste et son `exten` automatique. En production, cette opération ajoute un poste à l’entreprise. Affiche l’entreprise et le nom du poste et exige une confirmation distincte avant la création. Les lignes et le routage se règlent dans la console. **Ne relance jamais automatiquement une création.** Après une coupure ou `CREATION_UNCONFIRMED`, vérifie toutes les pages des postes avec `telephony:read` ou dans la console avant tout nouvel essai. Un nom seul ne garantit pas l’identité du poste.
2. Utilise une clé dédiée à ce seul poste, avec uniquement `webphone:credentials`. Expose dans l’application une route de session authentifiée, protégée contre les requêtes intersites. Résous la clé du poste autorisé côté serveur. Appelle `POST /webphone/configuration` sans corps, paramètres ni en-tête `Origin`.
3. Rends uniquement `uri`, `username`, `password`, `transportUrl` au navigateur autorisé, avec `Cache-Control: private, no-store`. Ces identifiants SIP persistants sont visibles de cet utilisateur. Garde-les uniquement en mémoire. Révoquer la clé REST laisse les identifiants SIP valides. À la fin de l’accès, retire la clé et désactive le poste ou renouvelle ses identifiants.
4. Utilise [l’archive du SDK 0.2.0](https://snap.tel/sdk/allobrio-webphone-0.2.0.tgz) avec `npm install ./allobrio-webphone-0.2.0.tgz` ou l’équivalent du projet. Importe `createWebphone` depuis `@allobrio/webphone`. En HTTPS, fournis un élément `<audio autoplay>`, l’accès au micro et `createWebphone({ ...config, audio, onState, onEvent })`. `onEvent` est facultatif.
5. Attends `phone.connect()`. Active `phone.call(number)` en état `ready`, `answer()` et `reject()` en état `incoming`. En communication, utilise `hangup()`, `mute(boolean)`, `hold(boolean)`, `dtmf(digit)` ou `transfer(number)`. Ferme avec `disconnect()`. Vérifie l’audio dans les deux sens lors d’une recette autorisée.

## Recevoir des événements

**Du navigateur à Allobrio.** Pour les appels observés par le SDK, relaie `onEvent` via le serveur de l’application après validation de la session, du poste et de la protection CSRF. Envoie à `POST /webphone/events` la clé dédiée sans `Origin` et exactement cinq champs JSON. Conserve `id` et `callId` (UUID v4), `at` (UTC avec millisecondes et Z), `direction` (`incoming` ou `outgoing`) et `type` (`call.started`, `call.answered`, `call.missed` pour un entrant seulement, `call.ended`). En cas de reprise, conserve le même `id`. HTTP 200 confirme la réception par l’API. La livraison au destinataire est asynchrone.

**D’Allobrio au serveur destinataire.** Configure un webhook HTTPS public sur le port 443 dans la console. Le test émet `webhook.test`. La création de poste via REST émet `extension.created`. Pour chaque livraison, procède ainsi.

1. Résous le secret de signature associé à cette destination. Lis `X-Snaptel-Timestamp` en secondes Unix. Rejette les valeurs absentes, invalides ou trop éloignées de l’heure courante dans les deux sens (par exemple cinq minutes de tolérance).
2. Calcule HMAC-SHA256 avec ce secret sur le timestamp tel que reçu, un point ASCII puis les octets bruts du corps, avant tout décodage JSON. Compare `sha256=` suivi du résultat hexadécimal à `X-Snaptel-Signature` à longueur égale et en temps constant.
3. Valide ensuite le JSON et le type. Déduplique durablement par entreprise et `id`, y compris lors des relances depuis la console. Acquitte par HTTP 2xx après prise en charge durable ou si le doublon est déjà traité. L’ordre d’arrivée peut varier.

Le serveur destinataire reçoit un objet JSON à plat. Tous les événements ont `id`, `type`, `at` et `source`. Sélectionne l’entreprise à partir de la destination vérifiée, car le corps ne porte aucun identifiant d’entreprise.

| Événement reçu | `source` | Champs supplémentaires |
| --- | --- | --- |
| `webhook.test` | `console` | Aucun |
| `extension.created` | `api` | `extension` (numéro de poste entier) |
| `call.started`, `call.answered`, `call.missed`, `call.ended` | `webphone` | `extension` (entier), `direction`, `callId` |

Le webhook d’appel ne contient ni numéro d’appelant ni identifiant CDR. Le `callId` du navigateur est local au SDK. Ne l’utilise pas comme `cdrId`. Un appel manqué peut émettre `call.missed` puis `call.ended`. Pour rattacher une tâche à un contact, couvrir les autres terminaux SIP ou rattraper une fermeture du navigateur, synchronise le journal CDR. Crée la tâche depuis une seule source pour éviter les doublons entre webhook et journal.

## Diagnostiquer et vérifier

Lis le statut et le champ JSON `error` si présent. Conserve `X-Request-Id` s’il est disponible, sans clé, audio, identifiant SIP ni numéro de téléphone dans les logs. Corrige les paramètres en 400, la clé en 401, les droits, l’entreprise ou le poste lié en 403, le chemin ou l’identifiant en 404 et la capacité en 409. Pour les lectures en 429, 502 ou 503, limite les reprises et espace-les progressivement. Signale toute erreur persistante.

Teste les branches concernées avec deux entreprises isolées, une deuxième page, une réponse vide, un refus d’accès, une création incertaine, un audio absent ou un webhook modifié, périmé et rejoué. Donne les droits requis et les étapes de recette restantes. Distingue les tests locaux des vérifications réelles. N’émets un appel ou une écriture réelle qu’avec l’autorisation correspondante.
