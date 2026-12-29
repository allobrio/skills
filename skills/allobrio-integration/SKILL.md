---
name: allobrio-integration
description: >-
  Integrate Allobrio (api.allobrio.com) with an application, CRM or SaaS product.
  Use for publisher onboarding, channel allocation, customer keys, client PBX configuration, REST v1, call history sync, recordings, voicemail, the WebRTC
  webphone, signed webhooks and troubleshooting an existing integration.
---

# Integrate Allobrio

Respond in the user’s language. Identify how the project handles server requests, sessions, permissions and company membership. Adapt examples to the project’s stack. For coding requests, implement the requested workflow and test it with simulated responses. For questions, give the endpoint, required scope and expected result.

**Testing and live actions.** An integration request lets you write and test code with simulated data. Before any live write or phone call, identify the company, target and expected effect. Wait for explicit confirmation of that specific action. Never ask the user to paste a key into the conversation.

Consult the [developer guide](https://allobrio.com/developers) and [public OpenAPI specification](https://allobrio.com/developers/openapi.json) as needed, without sending a key. Check the operation’s parameters, schemas and `x-scope`. Explain any missing capabilities. REST v1 does not support campaigns, automatic callbacks or outbound dialing. Use the SDK to place calls from a browser.

## Pick a worked example

Use the bundled specification for the contract. These public walkthroughs help the team reproduce one integration scenario and check the result.

- Connect a custom CRM, from a contact record to a call log — [English](https://allobrio.com/en/guides/integrate-telephony-into-an-internal-crm) · [Français](https://allobrio.com/fr/guides/integrer-la-telephonie-dans-un-crm-interne)
- Add a JavaScript click-to-call button with the webphone SDK — [English](https://allobrio.com/en/tutorials/build-a-javascript-click-to-call-button) · [Français](https://allobrio.com/fr/tutoriels/ajouter-un-bouton-d-appel-en-javascript)
- Sync call records in Node.js without duplicate activities — [English](https://allobrio.com/en/tutorials/sync-call-records-without-duplicates-in-node-js) · [Français](https://allobrio.com/fr/tutoriels/synchroniser-les-appels-sans-doublons-avec-node-js)
- Keep customers separate when embedding telephony in a SaaS product — [English](https://allobrio.com/en/guides/add-embedded-telephony-to-a-saas-product) · [Français](https://allobrio.com/fr/guides/ajouter-la-telephonie-a-un-logiciel-saas)
- Size a shared channel pool with a local CSV calculation and sample intervals — [English](https://allobrio.com/en/blog/how-many-call-channels-does-my-team-need) · [Français](https://allobrio.com/fr/blog/combien-de-canaux-pour-mon-equipe)

## Start with the deployment and role

Read [the bundled contract](references/openapi.json) for the selected method and path, including parameters, requestBody, responses, security and x-scope. With a single-file install use https://allobrio.com/skills/allobrio-integration/references/openapi.json. Before targeting production compare with https://allobrio.com/developers/openapi.json without credentials. Live schemas and permissions take precedence. For a missing operation implement against mocks behind a disabled feature flag, identify the gap and never claim live support. Refresh stale installations with `npx skills update allobrio-integration`.

Load only the relevant reference for a task. Each entry contains the exact OpenAPI operation, including accepted fields and response schemas.

[extensions](references/extensions.md) · [groups](references/groups.md) · [numbers](references/numbers.md) · [mailboxes](references/mailboxes.md) · [deployment](references/deployment.md) · [webphone](references/webphone.md) · [cdr](references/cdr.md) · [operators](references/operators.md) · [gateways](references/gateways.md) · [blocked-callers](references/blocked-callers.md) · [schedules](references/schedules.md) · [incoming-rules](references/incoming-rules.md) · [outgoing-rules](references/outgoing-rules.md) · [audio-messages](references/audio-messages.md) · [security-profiles](references/security-profiles.md) · [storage](references/storage.md) · [timezones](references/timezones.md) · [account](references/account.md) · [publisher](references/publisher.md) · [webhooks](references/webhooks.md)

- Publisher (éditeur): resolve the publisher grant, provision one company per tenant, then delegate. Never use a publisher token to run customer jobs.
- Direct customer (client): skip provisioning. Start with a company key and the user's authorized extension. A publisher integrating telephony for a customer follows this same path after delegation.
- For both, keep a server-side mapping from internal tenant to customer ID, vault reference, scopes and key ID. Check tenant membership and role again for each request. Clear cached data and disconnect the phone on company change.

## Choose an endpoint and scope

Use the base URL `https://api.allobrio.com/v1` with the relative paths below. Users can create keys under **API keys** in the console. Request only the scopes the integration needs.

| Operation | Required scope | Purpose |
| --- | --- | --- |
| `GET /extensions` | `telephony:read` | Lister les postes et leurs lignes configurées. |
| `POST /extensions` | `extensions:create` | Créer un poste WebRTC actif avec un numéro attribué automatiquement. En cas de résultat incertain, vérifier la liste des postes avant tout nouvel essai. |
| `GET /groups` | `telephony:read` | Lister les groupes et leurs postes. |
| `POST /groups` | `groups:write` | Créer · groupe |
| `GET /numbers` | `telephony:read` | Lister les numéros de l’entreprise. |
| `POST /numbers` | `numbers:write` | Créer · numéro |
| `GET /mailboxes` | `voicemail:read` | Lister les boîtes vocales de poste ou de groupe. |
| `POST /mailboxes` | `mailboxes:write` | Créer · boîte vocale |
| `GET /mailboxes/{mailboxId}/messages` | `voicemail:read` | Lister les messages d’une boîte vocale. |
| `GET /mailboxes/{mailboxId}/messages/{messageId}/audio` | `voicemail:read` | Lire l’audio d’un message vocal. |
| `PATCH /mailboxes/{mailboxId}/messages/{messageId}` | `voicemail:write` | Marquer un message comme écouté ou non écouté. |
| `GET /deployment` | `deployment:read` | Compter les raccordements actifs, les webphones, les numéros, ceux avec règle entrante et raccordement actif, et les règles sortantes. Ce contrôle de configuration ne teste pas les appels. |
| `POST /webphone/configuration` | `webphone:credentials` | Obtenir les identifiants SIP persistants du seul poste lié à la clé. Requête serveur sans corps. Ne jamais les journaliser ni les mettre en cache. |
| `GET /cdr` | `cdr:read` | Lister les appels entrants, sortants et internes. Filtrez par période, sens, résultat ou numéro. |
| `GET /cdr/{cdrId}` | `cdr:read` | Consulter un appel à partir de son identifiant dans le journal. Les durées sont en secondes. |
| `GET /cdr/{cdrId}/recording/info` | `recordings:read` | Vérifier la présence du fichier et obtenir son format et sa taille en octets. |
| `GET /cdr/{cdrId}/recording` | `recordings:read` | Récupérer le flux audio WAV ou MP3. Accepte Range et If-None-Match. En l’absence de fichier, la réponse est 404 RECORDING_NOT_AVAILABLE. |
| `POST /webphone/events` | `webphone:credentials` | Relayer depuis votre serveur un événement du SDK pour le poste associé à la clé. Le statut 200 confirme la prise en charge, sans garantir la livraison. |
| `GET /extensions/{exten}` | `extensions:read` | Consulter · poste |
| `PATCH /extensions/{exten}` | `extensions:write` | Modifier · poste |
| `DELETE /extensions/{exten}` | `extensions:delete` | Supprimer · poste |
| `GET /groups/{exten}` | `groups:read` | Consulter · groupe |
| `PATCH /groups/{exten}` | `groups:write` | Modifier · groupe |
| `DELETE /groups/{exten}` | `groups:delete` | Supprimer · groupe |
| `GET /numbers/{numberId}` | `numbers:read` | Consulter · numéro |
| `PATCH /numbers/{numberId}` | `numbers:write` | Modifier · numéro |
| `DELETE /numbers/{numberId}` | `numbers:delete` | Supprimer · numéro |
| `GET /operators` | `trunks:read` | Liste · opérateur SIP |
| `POST /operators` | `trunks:write` | Créer · opérateur SIP |
| `GET /operators/{operatorId}` | `trunks:read` | Consulter · opérateur SIP |
| `PATCH /operators/{operatorId}` | `trunks:write` | Modifier · opérateur SIP |
| `DELETE /operators/{operatorId}` | `trunks:delete` | Supprimer · opérateur SIP |
| `GET /gateways` | `trunks:read` | Liste · passerelle |
| `POST /gateways` | `trunks:write` | Créer · passerelle |
| `GET /gateways/{gatewayId}` | `trunks:read` | Consulter · passerelle |
| `PATCH /gateways/{gatewayId}` | `trunks:write` | Modifier · passerelle |
| `DELETE /gateways/{gatewayId}` | `trunks:delete` | Supprimer · passerelle |
| `GET /blocked-callers` | `blocks:read` | Liste · appelant bloqué |
| `POST /blocked-callers` | `blocks:write` | Créer · appelant bloqué |
| `GET /blocked-callers/{blockedCallerId}` | `blocks:read` | Consulter · appelant bloqué |
| `PATCH /blocked-callers/{blockedCallerId}` | `blocks:write` | Modifier · appelant bloqué |
| `DELETE /blocked-callers/{blockedCallerId}` | `blocks:delete` | Supprimer · appelant bloqué |
| `GET /schedules` | `schedules:read` | Liste · horaire |
| `POST /schedules` | `schedules:write` | Créer · horaire |
| `GET /schedules/{scheduleId}` | `schedules:read` | Consulter · horaire |
| `PATCH /schedules/{scheduleId}` | `schedules:write` | Modifier · horaire |
| `DELETE /schedules/{scheduleId}` | `schedules:delete` | Supprimer · horaire |
| `GET /incoming-rules` | `routing:read` | Liste · règle entrante |
| `POST /incoming-rules` | `routing:write` | Créer · règle entrante |
| `GET /incoming-rules/{ruleId}` | `routing:read` | Consulter · règle entrante |
| `PATCH /incoming-rules/{ruleId}` | `routing:write` | Modifier · règle entrante |
| `DELETE /incoming-rules/{ruleId}` | `routing:delete` | Supprimer · règle entrante |
| `GET /outgoing-rules` | `routing:read` | Liste · règle sortante |
| `POST /outgoing-rules` | `routing:write` | Créer · règle sortante |
| `GET /outgoing-rules/{ruleId}` | `routing:read` | Consulter · règle sortante |
| `PATCH /outgoing-rules/{ruleId}` | `routing:write` | Modifier · règle sortante |
| `DELETE /outgoing-rules/{ruleId}` | `routing:delete` | Supprimer · règle sortante |
| `GET /audio-messages` | `audio:read` | Liste · message audio |
| `POST /audio-messages` | `audio:write` | Créer · message audio |
| `GET /audio-messages/{audioId}` | `audio:read` | Consulter · message audio |
| `PATCH /audio-messages/{audioId}` | `audio:write` | Modifier · message audio |
| `DELETE /audio-messages/{audioId}` | `audio:delete` | Supprimer · message audio |
| `GET /mailboxes/{mailboxId}` | `mailboxes:read` | Consulter · boîte vocale |
| `PATCH /mailboxes/{mailboxId}` | `mailboxes:write` | Modifier · boîte vocale |
| `DELETE /mailboxes/{mailboxId}` | `mailboxes:delete` | Supprimer · boîte vocale |
| `GET /security-profiles` | `security:read` | Liste · profil de sécurité |
| `POST /security-profiles` | `security:write` | Créer · profil de sécurité |
| `GET /security-profiles/{profileId}` | `security:read` | Consulter · profil de sécurité |
| `PATCH /security-profiles/{profileId}` | `security:write` | Modifier · profil de sécurité |
| `DELETE /security-profiles/{profileId}` | `security:delete` | Supprimer · profil de sécurité |
| `GET /storage/destinations` | `storage:read` | Liste · destination de stockage |
| `POST /storage/destinations` | `storage:write` | Créer · destination de stockage |
| `GET /storage/destinations/{destinationId}` | `storage:read` | Consulter · destination de stockage |
| `PATCH /storage/destinations/{destinationId}` | `storage:write` | Modifier · destination de stockage |
| `DELETE /storage/destinations/{destinationId}` | `storage:delete` | Supprimer · destination de stockage |
| `POST /numbers/batch` | `numbers:write` | Ajouter plusieurs numéros |
| `GET /timezones` | `schedules:read` | Fuseaux horaires |
| `GET /outgoing-rules/priority` | `routing:read` | Priorité des règles sortantes |
| `PUT /outgoing-rules/priority` | `routing:write` | Remplacer la priorité des règles |
| `GET /storage/policy` | `storage:read` | Politique de stockage |
| `PUT /storage/policy` | `storage:write` | Remplacer la politique de stockage |
| `PUT /groups/{exten}/members` | `groups:write` | Remplacer les membres du groupe |
| `PUT /schedules/{scheduleId}/exceptions` | `schedules:write` | Remplacer les exceptions horaires |
| `PUT /schedules/{scheduleId}/assignments` | `schedules:write` | Remplacer les affectations de l’horaire |
| `PUT /security-profiles/{profileId}/assignments` | `security:write` | Remplacer les affectations du profil |
| `PUT /incoming-rules/{ruleId}/assignments` | `routing:write` | Remplacer les destinations par numéro |
| `POST /audio-messages/uploads` | `audio:write` | Importer un fichier WAV ou MP3 |
| `GET /audio-messages/{audioId}/content` | `audio:read` | Écouter le message |
| `PUT /audio-messages/{audioId}/content` | `audio:write` | Remplacer le fichier audio |
| `GET /account` | `account:read` | Consulter les paramètres du compte |
| `PATCH /account` | `account:write` | Modifier le fuseau horaire du compte |
| `POST /extensions/{exten}/credentials/rotate` | `extensions:rotate` | Renouveler les accès SIP du poste |
| `PATCH /publisher/customers/{customerId}` | `publisher:manage` | Modifier les canaux attribués avec prorata Stripe |
| `GET /publisher/customers/{customerId}` | `publisher:manage` | Consulter une entreprise |
| `GET /publisher/customers` | `publisher:manage` | Entreprises gérées |
| `POST /publisher/customers` | `publisher:manage` | Créer une entreprise avec sa référence CRM |
| `GET /publisher/customers/{customerId}/keys` | `publisher:manage` | Liste · clés de l’entreprise |
| `POST /publisher/customers/{customerId}/keys` | `publisher:manage` | Création · clés de l’entreprise |
| `DELETE /publisher/customers/{customerId}/keys/{keyId}` | `publisher:manage` | Révocation · clés de l’entreprise |
| `GET /webphone/keys` | `webphone:manage` | Liste · clés par poste |
| `POST /webphone/keys` | `webphone:manage` | Création · clés par poste |
| `DELETE /webphone/keys/{keyId}` | `webphone:manage` | Révocation · clés par poste |
| `GET /webhooks` | `webhooks:manage` | Liste · webhooks |
| `POST /webhooks` | `webhooks:manage` | Création · webhooks |
| `DELETE /webhooks/{keyId}` | `webhooks:manage` | Révocation · webhooks |

### Provision a managed customer

Only enabled publishers use a dedicated `publisher:manage` key. Create the company with `POST /publisher/customers` and a JSON object containing `name` and a stable `externalId`. Store the returned customer ID. A replay returns the same company when both values match. An ambiguous provisioning error needs reconciliation. Never switch the external ID to force a retry. Use `POST /publisher/customers/{customerId}/keys` with `name` and an array of `scopes`. The response contains a one-time `token` for the customer server. Keep it secret. Derive the customer from the authenticated session on the server. Direct customers start with their own server key.

Use an immutable externalId (1–100 ASCII letters, digits, dot, underscore or hyphen). Specify channels (0–65535, default 4). Subscribe in Billing first. Stripe bills the aggregate assigned count (standard €159/month including 10 channels). Resize with PATCH /publisher/customers/{customerId} and {"expectedChannels":4,"channels":6}. Send absolute counts, 0–65535. Zero blocks calls. Increases are prorated before activation and reductions credited after confirmation. A 402 requires subscription or payment. On 409 STALE_ALLOCATION read the customer again.

Example sequence using a server-only JSON helper that rejects redirects and non-2xx responses. Bind the tenant and publisher from a trusted session. Run key issuance only once under a tenant lock after persisting the company mapping.

```ts
const customer = await api(publisherKey, "POST", "/publisher/customers",
  {externalId: "crm-42", name: "Atelier 42", channels: 2})
// 201 on creation or 200 on replay. Check externalId and persist customer.id.
const keysPath = "/publisher/customers/" + encodeURIComponent(customer.id) + "/keys"
const issued = await api(publisherKey, "POST", keysPath,
  {name: "CRM sync", scopes: ["telephony:read", "cdr:read"]})
await vault.store(customer.id, issued.id, issued.token)
await api(issued.token, "GET", "/extensions?page=1&perPage=1")
```

- 409 CHANNEL_LIMIT_REACHED: check the optional publisher cap and 65535 technical maximum. ALLOCATION_PENDING: reconcile the pending allocation. EXTERNAL_ID_CONFLICT: compare the stored name and reference before proceeding. On 502 ACCOUNT_PROVISIONING_UNCONFIRMED or timeout, reconcile via the paginated customer list and support before retrying.
- Never delegate publisher:manage or webphone:credentials through customer key creation. For rotation issue a replacement, verify a scoped read, switch the vault pointer, then revoke the old key by ID. If the response is lost, list keys and reconcile before reissuing. Tokens cannot be retrieved again.
- Test two tenants with identical extension numbers. Deny cross-tenant key listing, audio reads and webhook routing. Simulate a lost creation response and vault failure. Confirm no duplicate company or untracked active key remains.

### Configure a customer system

1. Inventory extensions, groups, numbers and existing assignments. Use exten, not a local database ID. Respect account numbering rules. Create an available extension, read it back, then link it to an authorized application user. Never persist SIP passwords in the user profile.
2. For group edits read GET /groups/{exten}, preserve its ETag, then PUT /groups/{exten}/members with the complete JSON set, e.g. {"members":[101,102]}. Read back before displaying success. Review dependencies before deletion.
3. For inbound calls inventory numbers, greetings, mailboxes and schedules before creating rules. Configure exceptions and assignments separately. Test open, closed and unanswered cases. For outbound calls verify operators, gateways, security profiles and blocked callers before changing rule priority. Preserve unrelated rules.
4. For audio content use the declared media type and size constraints. Stream binary responses. Review storage policy effects before replacement. Treat credential rotation as disruptive and renew invalidated grants.
5. For each write derive the allowlist from the selected operation, omit read-only fields, preserve null vs omission, validate enums and required fields. Never replay a GET object as a PATCH. Test validation failure, permission denial and stale writes with mocks.

Use `extensions:write` as an alternative to `extensions:create` for POST /extensions with the full schema. For full replacements such as group members, read the parent first, merge the complete set and send the returned ETag as If-Match. On 412 read again and reconcile changes. An empty array removes the corresponding assignments. Only send fields intended to change in PATCH requests. Use `POST /webphone/keys` with `name` and numeric `exten` for a dedicated WebRTC key. Use separate credential stores per company.

### Authenticate on the server

- Send `Authorization: Bearer <key>` from the server. Keep API keys in a server-side secret manager. Never expose them in browsers, logs, repositories or conversations. Example server environment variables include `ALLOBRIO_API_KEY` and `ALLOBRIO_WEBPHONE_KEY`.
- The key determines the company. In a multi-tenant app, resolve the key from an authorized session or verified job context. Never forward a browser-supplied account ID, authorization header or arbitrary extension. Isolate records, jobs and credentials by company.
- If an invited member cannot create a key, check their permissions to manage keys and access the resource. They need permission to export call history for `cdr:read` or download recordings for `recordings:read`. The webphone requires access to the extension’s credentials.
- To validate a `telephony:read` key, request `GET /extensions?page=1&perPage=1`. For a dedicated call history key, use `GET /cdr?page=1&perPage=1`. An empty list with HTTP 200 is a valid result.
- Read `data`, `meta` and `links` on every list response. Start at `page=1`. Set `perPage` between 1 and 100 (default 20). For a full sync, follow `links.next` until it is `null`. Verify the origin and path before sending the key again. Reject redirects.

## Sync call history with a CRM

Filter by call start time using an inclusive `from` and exclusive `to` in ISO 8601 format. A date alone means midnight UTC. For a local calendar day, calculate both boundaries in the company’s time zone.

Available filters include `direction` (`incoming`, `outgoing`, `internal`), `dialStatus`, `caller`, `destination`, `number` (direct dial number) and `q`. Set `sort` to `startedAt`, `duration`, `holdtime`, `caller` or `destination`. Prefix the field with `-` for descending order.

This server-side Node.js example reads every page of incoming calls for a time range. Pass the key resolved for the company and two ISO timestamps.

```js
async function* incomingCalls(key, from, to) {
  const endpoint = new URL("https://api.allobrio.com/v1/cdr")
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

Consume the records with `for await`. Upsert each record using the company and call record `id` as a composite key. Advance the sync checkpoint only after processing the last page. Keep phone numbers as strings. Both `duration` and `holdtime` are in seconds.

For incoming calls, look up the contact by `caller` within the company. The `number` field identifies the direct dial number and can be `null`. The `destination` field identifies where the call went. If the caller withheld their number or multiple contacts match, flag the record for review. Use `startedAt` as the activity time and `dialStatus` as the outcome.

For callback tasks, clarify whether to include only `NOANSWER` or also `BUSY`, `CANCEL` and `VOICEMAIL`. Enforce a unique constraint on the company, call detail record (CDR) `id` and task type. This guarantees one task of each type per record. The API does not specify how it groups calls routed to multiple extensions or how soon records appear. Re-read an overlapping time window on each sync.

### Play recordings and voicemail

- Call history and recording access require separate permissions. When `hasRecording` is `true`, check `recording/info` and wait for `available: true` before downloading. Treat `404 RECORDING_NOT_AVAILABLE` as a missing file. Stream audio through an authorized server route with `Cache-Control: private, no-store`. For partial playback and conditional requests, forward `Range`, `If-None-Match`, response statuses 206, 304 and 416, range headers and `ETag`.
- For voicemail, use the `id` values from the mailbox and message lists. The PATCH body must be exactly `{"listened":true}` or `{"listened":false}` in JSON. Update the UI after the API confirms the change.

## Add a browser phone

1. Use an active WebRTC extension. To implement extension creation, simulate `POST /extensions` with a single JSON field, for example `{"name":"Reception"}`. The name must contain 1 to 64 characters. HTTP 201 returns the extension directly, including its automatically assigned `exten`. A live request adds an extension to the company. Show the company and extension name and require separate confirmation before creating it. Use extensions:write for full configuration and routing:write to set up routing. **Never retry creation automatically.** After a connection failure or `CREATION_UNCONFIRMED`, check every page of extensions with `telephony:read` or use the console before trying again. A name alone cannot uniquely identify an extension.
2. Use a dedicated key restricted to that extension with only `webphone:credentials`. Expose a session-authenticated application endpoint with CSRF protection. Resolve the authorized extension’s key on the server. Send `POST /webphone/configuration` without a body, parameters or an `Origin` header.
3. Return only `uri`, `username`, `password` and `transportUrl` to the authorized browser with `Cache-Control: private, no-store`. The user can see these persistent SIP credentials. Keep them in memory only. Revoking the REST key leaves the SIP credentials valid. When access ends, revoke the key and disable the extension or rotate its credentials.
4. Download the [SDK 0.2.0 archive](https://allobrio.com/sdk/allobrio-webphone-0.2.0.tgz). Run `npm install ./allobrio-webphone-0.2.0.tgz` or the equivalent for the project. Import `createWebphone` from `@allobrio/webphone`. Serve the app over HTTPS, provide an `<audio autoplay>` element, request microphone access and call `createWebphone({ ...config, audio, onState, onEvent })`. The `onEvent` callback is optional.
5. Await `phone.connect()`. Enable `phone.call(number)` in the `ready` state and `answer()` and `reject()` in the `incoming` state. During a call, use `hangup()`, `mute(boolean)`, `hold(boolean)`, `dtmf(digit)` or `transfer(number)`. Close the connection with `disconnect()`. Check two-way audio during an authorized live test.

## Handle events

### Forward SDK events to Allobrio

For calls observed by the SDK, relay `onEvent` through the application server after verifying the session, extension and CSRF protection. Send `POST /webphone/events` with the dedicated key and no `Origin` header. The JSON body must contain exactly five fields.

| Field | Value |
| --- | --- |
| `id` | Event UUID v4. Reuse it for retries. |
| `callId` | Call UUID v4 |
| `at` | UTC timestamp with milliseconds and a trailing `Z` |
| `direction` | `incoming` or `outgoing` |
| `type` | `call.started`, `call.answered`, `call.missed` (incoming only) or `call.ended` |

HTTP 200 confirms that the API received the event. Webhook delivery happens asynchronously.

### Verify incoming webhooks

Configure a public HTTPS endpoint on port 443 in the console or via POST /webhooks with name, url, events and secret. The console test emits `webhook.test`. Creating an extension through REST emits `extension.created`.

1. Resolve the signing secret for the configured destination. Read `X-Snaptel-Timestamp` as Unix seconds. Reject missing or invalid values and timestamps too far in the past or future, for example outside a five-minute window.
2. Before parsing JSON, compute HMAC-SHA256 with that secret over the timestamp as received, an ASCII period and the raw request body bytes, in that order. Prefix the hexadecimal digest with `sha256=`. Check that the expected signature and `X-Snaptel-Signature` have equal lengths, then compare them in constant time.
3. Validate the JSON and event type. Store a durable deduplication key using the company and event `id`, including for retries from the console. Respond with HTTP 2xx once the event is durably accepted or if you already processed it. Events may arrive out of order.

The receiver gets a flat JSON object. Every event includes `id`, `type`, `at` and `source`. Resolve the company from the verified destination because the body contains no company ID.

| Event | `source` | Additional fields |
| --- | --- | --- |
| `webhook.test` | `console` | None |
| `cdr.created` | `cdr` | `cdrId` for a completed call. Requires cdr:read, webhooks:manage and the server sync job. |
| `extension.created` | `api` | `extension` (integer extension number) |
| `call.started`, `call.answered`, `call.missed`, `call.ended` | `webphone` | `extension` (integer), `direction`, `callId` |

SDK call webhooks contain neither the caller’s number nor a CDR ID. The browser’s `callId` is local to the SDK. Never use it as a `cdrId`. A missed call can emit `call.missed` followed by `call.ended`. Sync call history to match tasks to contacts, cover other SIP devices and recover calls missed when the browser closes. Choose a single source for task creation to prevent duplicates across webhooks and call history.

## Troubleshoot and test

Check the HTTP status and the JSON `error` field when present. Record `X-Request-Id` if available. Keep keys, audio, SIP credentials and phone numbers out of logs.

| Status | What to check |
| --- | --- |
| 400 | Request parameters and body |
| 401 | API key |
| 403 | Scopes, company and bound extension |
| 404 | Endpoint path and resource ID |
| 409 | Available capacity |
| 429, 502, 503 | For reads, limit retries and increase the delay between attempts |

Report persistent errors. Test the relevant cases with simulated data, including two isolated companies, a second page, an empty response, denied access, an uncertain creation result, missing audio and tampered, expired or replayed webhooks. List the required scopes and remaining acceptance checks. Distinguish simulated tests from live checks. Obtain explicit authorization before any live write or phone call.
