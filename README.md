# Allobrio integration skill

Use the [Allobrio integration skill](https://skills.sh/allobrio/skills/allobrio-integration) to connect a CRM or SaaS application to the Allobrio REST API and WebRTC webphone. It helps your coding assistant choose the right permissions, write server-side code and test with simulated responses. The instructions are in English. Your assistant can reply in your language.

[Skill instructions](skills/allobrio-integration/SKILL.md) · [API reference](https://allobrio.com/developers#api-reference) · [OpenAPI](https://allobrio.com/developers/openapi.json)

## Install

From your project directory, run the [Skills CLI](https://skills.sh/docs/cli) with Node.js 22.20 or later.

```sh
npx skills add allobrio/skills
```

Choose your assistant, then start a new session. Installation requires no Allobrio API key. To inspect the available skills first, run `npx skills add allobrio/skills --list`.

To update an existing installation, run the following command from the same directory.

```sh
npx skills update allobrio-integration
```

## Try it

> Use allobrio-integration to import yesterday’s incoming calls into my CRM. Use the company’s time zone, process every page and prevent duplicate records within each company. Test with simulated responses only.

| Goal | What to ask your assistant |
| --- | --- |
| Missed calls | Create one follow-up task per missed call record. Include desk phones and avoid duplicate tasks on re-import. |
| Recordings | Check availability and stream audio through an authorized server route. Test how the app handles a missing recording. |
| Voicemail | List messages and update the displayed playback status only after the API confirms the change. |
| Webphone | Add browser calling with a dedicated extension key. Disconnect when the user switches companies. |
| Webhooks | Verify the signature on the raw request body and test duplicate, stale and altered deliveries. |

## Before going live

- Store API keys on your server. Resolve the company and extension from an authorized session. Never paste secrets into a prompt, source file or issue.
- Grant only the permissions you need. Call history (`cdr:read`) and recording downloads (`recordings:read`) require separate scopes. Restrict each webphone key to one extension with only `webphone:credentials`.
- Use call history to include desk phones. Browser call webhooks omit the caller’s number. Their `callId` is separate from the call history record ID.
- Review generated code and test with simulated responses. Confirm the company, target and expected effect before any live write or phone call.

## Publisher and customer workflows

For a publisher, ask the assistant to provision one customer per CRM tenant, reconcile channel allocations and issue scoped customer keys. For a direct customer, start with the company key. Test extension and group configuration, routing, recordings, voicemail, signed events and the WebRTC phone with simulated responses.

[Browse operations by resource](skills/allobrio-integration/references) · [Bundled OpenAPI](skills/allobrio-integration/references/openapi.json)

The site generates these references on build. GitHub Actions checks the deployed manifest twice an hour and verifies the bundled schemas against the production contract before updating this repository. Update existing installations with the command above.
