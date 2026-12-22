---
name: allobrio-integration
description: >-
  Integrate Allobrio (api.snap.tel) with an application, CRM or SaaS product.
  Use for Allobrio REST v1, call history sync, recordings, voicemail, the WebRTC
  webphone, signed webhooks and troubleshooting an existing integration.
---

# Integrate Allobrio

Respond in the user’s language. Identify how the project handles server requests, sessions, permissions and company membership. Adapt examples to the project’s stack. For coding requests, implement the requested workflow and test it with simulated responses. For questions, give the endpoint, required scope and expected result.

**Testing and live actions.** An integration request lets you write and test code with simulated data. Before any live write or phone call, identify the company, target and expected effect. Wait for explicit confirmation of that specific action. Never ask the user to paste a key into the conversation.

Consult the [developer guide](https://snap.tel/developers) and [public OpenAPI specification](https://snap.tel/developers/openapi.json) as needed, without sending a key. Check the operation’s parameters, schemas and `x-scope`. Explain any missing capabilities. REST v1 does not support campaigns, automatic callbacks, account creation or outbound dialing. Use the SDK to place calls from a browser.

## Choose an endpoint and scope

Use the base URL `https://api.snap.tel/v1` with the relative paths below. Users can create keys under **API keys** in the console. Request only the scopes the integration needs.

| Operation | Required scope | Purpose |
| --- | --- | --- |
| `GET /extensions` | `telephony:read` | List extensions with their number (`exten`), `active` status, `webphone` setting and `lines` |
| `GET /groups` | `telephony:read` | List ring groups and their members |
| `GET /numbers` | `telephony:read` | List phone numbers and labels |
| `GET /deployment` | `deployment:read` | Read configuration counts. These do not verify SIP registration or test calls. |
| `POST /extensions` | `extensions:create` | Create a WebRTC extension |
| `GET /cdr` | `cdr:read` | List call history records by page |
| `GET /cdr/{cdrId}` | `cdr:read` | Retrieve a call by its call history record `id` |
| `GET /cdr/{cdrId}/recording/info` | `recordings:read` | Check recording availability |
| `GET /cdr/{cdrId}/recording` | `recordings:read` | Stream a WAV or MP3 recording |
| `GET /mailboxes` | `voicemail:read` | List mailboxes and message counts |
| `GET /mailboxes/{mailboxId}/messages` | `voicemail:read` | List messages in a mailbox |
| `GET /mailboxes/{mailboxId}/messages/{messageId}/audio` | `voicemail:read` | Stream an MP3 voicemail |
| `PATCH /mailboxes/{mailboxId}/messages/{messageId}` | `voicemail:write` | Mark a message as heard or unheard |
| `POST /webphone/configuration` | `webphone:credentials` | Retrieve the configuration for the extension bound to the key |
| `POST /webphone/events` | `webphone:credentials` | Forward SDK events through the application server |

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

Consume the records with `for await`. Upsert each record using the company and call record `id` as a composite key. Advance the sync checkpoint only after processing the last page. Keep phone numbers as strings. Both `duration` and `holdtime` are in seconds.

For incoming calls, look up the contact by `caller` within the company. The `number` field identifies the direct dial number and can be `null`. The `destination` field identifies where the call went. If the caller withheld their number or multiple contacts match, flag the record for review. Use `startedAt` as the activity time and `dialStatus` as the outcome.

For callback tasks, clarify whether to include only `NOANSWER` or also `BUSY`, `CANCEL` and `VOICEMAIL`. Enforce a unique constraint on the company, call detail record (CDR) `id` and task type. This guarantees one task of each type per record. The API does not specify how it groups calls routed to multiple extensions or how soon records appear. Re-read an overlapping time window on each sync.

### Play recordings and voicemail

- Call history and recording access require separate permissions. When `hasRecording` is `true`, check `recording/info` and wait for `available: true` before downloading. Treat `404 RECORDING_NOT_AVAILABLE` as a missing file. Stream audio through an authorized server route with `Cache-Control: private, no-store`. For partial playback and conditional requests, forward `Range`, `If-None-Match`, response statuses 206, 304 and 416, range headers and `ETag`.
- For voicemail, use the `id` values from the mailbox and message lists. The PATCH body must be exactly `{"listened":true}` or `{"listened":false}` in JSON. Update the UI after the API confirms the change.

## Add a browser phone

1. Use an active WebRTC extension. To implement extension creation, simulate `POST /extensions` with a single JSON field, for example `{"name":"Reception"}`. The name must contain 1 to 64 characters. HTTP 201 returns the extension directly, including its automatically assigned `exten`. A live request adds an extension to the company. Show the company and extension name and require separate confirmation before creating it. Configure lines and routing in the console. **Never retry creation automatically.** After a connection failure or `CREATION_UNCONFIRMED`, check every page of extensions with `telephony:read` or use the console before trying again. A name alone cannot uniquely identify an extension.
2. Use a dedicated key restricted to that extension with only `webphone:credentials`. Expose a session-authenticated application endpoint with CSRF protection. Resolve the authorized extension’s key on the server. Send `POST /webphone/configuration` without a body, parameters or an `Origin` header.
3. Return only `uri`, `username`, `password` and `transportUrl` to the authorized browser with `Cache-Control: private, no-store`. The user can see these persistent SIP credentials. Keep them in memory only. Revoking the REST key leaves the SIP credentials valid. When access ends, revoke the key and disable the extension or rotate its credentials.
4. Download the [SDK 0.2.0 archive](https://snap.tel/sdk/allobrio-webphone-0.2.0.tgz). Run `npm install ./allobrio-webphone-0.2.0.tgz` or the equivalent for the project. Import `createWebphone` from `@allobrio/webphone`. Serve the app over HTTPS, provide an `<audio autoplay>` element, request microphone access and call `createWebphone({ ...config, audio, onState, onEvent })`. The `onEvent` callback is optional.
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

Configure a public HTTPS endpoint on port 443 in the console. The console test emits `webhook.test`. Creating an extension through REST emits `extension.created`.

1. Resolve the signing secret for the configured destination. Read `X-Snaptel-Timestamp` as Unix seconds. Reject missing or invalid values and timestamps too far in the past or future, for example outside a five-minute window.
2. Before parsing JSON, compute HMAC-SHA256 with that secret over the timestamp as received, an ASCII period and the raw request body bytes, in that order. Prefix the hexadecimal digest with `sha256=`. Check that the expected signature and `X-Snaptel-Signature` have equal lengths, then compare them in constant time.
3. Validate the JSON and event type. Store a durable deduplication key using the company and event `id`, including for retries from the console. Respond with HTTP 2xx once the event is durably accepted or if you already processed it. Events may arrive out of order.

The receiver gets a flat JSON object. Every event includes `id`, `type`, `at` and `source`. Resolve the company from the verified destination because the body contains no company ID.

| Event | `source` | Additional fields |
| --- | --- | --- |
| `webhook.test` | `console` | None |
| `extension.created` | `api` | `extension` (integer extension number) |
| `call.started`, `call.answered`, `call.missed`, `call.ended` | `webphone` | `extension` (integer), `direction`, `callId` |

Call webhooks contain neither the caller’s number nor a CDR ID. The browser’s `callId` is local to the SDK. Never use it as a `cdrId`. A missed call can emit `call.missed` followed by `call.ended`. Sync call history to match tasks to contacts, cover other SIP devices and recover calls missed when the browser closes. Choose a single source for task creation to prevent duplicates across webhooks and call history.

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
