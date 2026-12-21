# Allobrio integration skill

Connect a CRM or SaaS application to the [Allobrio REST API](https://snap.tel/developers) and WebRTC webphone. The [`allobrio-integration` skill](skills/allobrio-integration/SKILL.md) helps your coding assistant choose permissions, implement a server-side integration and test it with simulated data. It responds in your language.

[Installation en français](#installation-en-français) · [API reference](https://snap.tel/developers#api-reference) · [OpenAPI](https://snap.tel/developers/openapi.json)

## Install

From your project directory, with Node.js 22.20 or later, run the [Skills CLI](https://skills.sh/docs/cli).

```sh
npx skills add allobrio/skills
```

Choose your assistant, then start a new session. Installation needs no Allobrio API key. To inspect the available skills first, run `npx skills add allobrio/skills --list`.

## Try it

> Use allobrio-integration to import yesterday’s incoming calls into my CRM. Use the company’s time zone, process every page and prevent duplicates per company. Test with simulated responses only.

| Goal | What to ask your assistant |
| --- | --- |
| Missed calls | Create one follow-up task per missed call record. Include desk phones and avoid duplicate tasks on re-import. |
| Recordings | Check availability and stream audio through an authorized server route. Test a missing recording. |
| Voicemail | List messages and update the listened status only after the API confirms the change. |
| Webphone | Add browser calling with a dedicated extension key. Disconnect when the user changes company. |
| Webhooks | Verify the signature on the raw request body and test duplicate, stale and altered deliveries. |

## Before going live

- Store API keys on your server. Resolve the company and extension from an authorized session. Never paste secrets into a prompt, source file or issue.
- Grant only the permissions needed. Call history (`cdr:read`) and recording downloads (`recordings:read`) are separate. A webphone key must be restricted to one extension with only `webphone:credentials`.
- Use the call history to cover desk phones. Browser events contain no caller number and their `callId` cannot be used as a call history ID.
- Review generated code and test with simulated responses before making real calls or writes.

## Installation en français

À la racine du projet, avec Node.js 22.20 ou une version ultérieure, exécutez la commande suivante.

```sh
npx skills add allobrio/skills
```

Choisissez votre assistant, puis ouvrez une nouvelle session. Vous pouvez commencer sans clé API.

> Utilise allobrio-integration pour importer dans mon CRM les appels entrants d’hier, selon le fuseau horaire de chaque entreprise. Parcours toutes les pages et évite les doublons. Teste avec des données simulées, sans appeler l’API réelle.

Conservez les clés sur votre serveur. Accordez uniquement les droits nécessaires à chaque entreprise et utilisez une clé dédiée par poste WebRTC. Pour retrouver les appels des téléphones physiques, consultez le journal d’appels. Les événements du navigateur couvrent uniquement les appels observés par le SDK.

[Guide développeur](https://snap.tel/developers) · [Instructions du skill](skills/allobrio-integration/SKILL.md)
