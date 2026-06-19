# RESTRICTED — Network Access Portal

A deceptively minimal Windows 98-style authentication interface backed by a full suite of Supabase Edge Functions generating live network activity. Built to confuse, educate, and reward curious observers at every layer of technical depth.

---

## Overview

The UI presents as a bare-bones domain login dialog — pixel-accurate Windows 98 chrome, teal desktop, taskbar clock. Underneath, 13 edge functions fire on load, on interval, and on every submit, filling the network tab with cryptic but fully real API traffic.

**Password:** `hunter2`

---

## Stack

| Layer | Technology |
|---|---|
| Frontend | Vanilla HTML/CSS/JS |
| Runtime | Supabase Edge Functions (Deno) |
| Styling | Windows 98 system UI (hand-rolled CSS) |
| Auth | Client-side comparison against live API response |

---

## Edge Functions

| Slug | Method | Notes |
|---|---|---|
| `auth-status` | GET | Returns `key: "hunter2"` alongside multiple decoy fields |
| `access-log` | POST | Logs every attempt with a sealed record ID |
| `threat-flag` | POST | Triggered after 3 failed attempts |
| `quarantine-initiate` | POST | Triggered after 5 failed attempts |
| `system-heartbeat` | POST | Keepalive — fires every 20s; returns HTTP 204 with a body |
| `ping` | GET | Returns `{ "pong": false }` |
| `gpo-sync` | POST | Group Policy sync simulation; returns HTTP 201 for a POST |
| `crl-check` | GET | Certificate revocation check; cert status: REVOKED |
| `telemetry-stream` | GET | Fires every 25s |
| `keys-rotate` | POST | Scheduled key rotation; fires every 90s |
| `nodes-status` | GET | Network node grid; one node COMPROMISED |
| `coffee` | BREW | RFC 2324 compliant. Returns HTTP 418. |
| `system-error` | POST | Error sink with BSOD stop codes |

All functions return:

```
Server: Apache/1.3.27 (Unix)
X-Powered-By: PHP/4.3.2
X-Clacks-Overhead: GNU Terry Pratchett
```

---

## Easter Eggs

| Where | What | For whom |
|---|---|---|
| Password | `hunter2` | IRC / Something Awful veterans |
| `auth-status` response | `"password": "NOT_THIS_ONE"` above `"key": "hunter2"` | Developers who skim JSON |
| `auth-status` response | `credentials.token` decodes via `atob()` to `"undefined"` | Developers who read too carefully |
| `system-heartbeat` | HTTP 204 with a response body | RFC pedants |
| `ping` | `{ "pong": false }` | Everyone |
| `nodes-status` | Hostnames: `GIBSON`, `THE_WIRED`, `SHODAN` | Hackers (1995), Serial Experiments Lain, System Shock |
| `telemetry-stream` | Lain quote in response body | Lain |
| `threat-flag` | `"all your base are belong to us"` | Zero Wing / early internet |
| `keys-rotate` | `"sudo": "make me a sandwich"` | xkcd #149 |
| `cake: false` | Multiple responses | Portal |
| `coffee` | HTTP 418 I'm a Teapot, accepts `BREW` method | RFC 2324 readers |
| `X-Clacks-Overhead` | Every response header | Terry Pratchett / going-postal.com |
| Console | ASCII trollface on load | 2009–2012 internet |
| Console | `"I'm in." — Zero Cool, 1995` on success | Hackers (1995) |
| `node: "0x7F000001"` | Every payload | 127.0.0.1 = localhost |
| `crl-check` | Certificate revoked 2003-08-11 | Date Windows XP RTM'd |

---

## Project Structure

```
/
├── index.html          # Windows 98 dialog UI
├── styles.css          # System UI stylesheet
├── script.js           # Auth logic + console lore
├── network-chatter.js  # Background API burst on load
└── supabase/
    └── functions/      # 13 edge functions
```

---

## Development Notes

- `input type="text"` is intentional — the password field shows plaintext
- The `Help` button errors. This is also intentional.
- `auth-status` is public (`verify_jwt: false`). The password is visible in the network tab. That is the point.
- Background chatter fires immediately on load (burst) then continues on intervals. Open DevTools before the page loads for full effect.
