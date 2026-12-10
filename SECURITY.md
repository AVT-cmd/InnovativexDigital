# Security Policy — Innovate X Digital

## Supported Deployment

Only the latest production deployment on `main` (`https://innovatexdigital.com` / `https://innovativex-digital.vercel.app`) is actively supported with security updates.

| Branch / Version | Supported |
| ---------------- | --------- |
| `main` (Latest)  | Yes       |
| Older commits    | No        |

## Reporting a Vulnerability

We take the security of our website, client data, and digital infrastructure seriously. If you discover a security vulnerability, please report it responsibly:

- **Primary Security Contact**: [innovativexdigital@gmail.com](mailto:innovativexdigital@gmail.com)
- **RFC 9116 Disclosure File**: `https://innovatexdigital.com/.well-known/security.txt`
- **Public Policy Page**: `https://innovatexdigital.com/security-policy`

Please include:
1. A clear description of the issue and affected URL or endpoint.
2. Steps to reproduce (proof-of-concept without destructive impact).
3. Potential impact assessment.

**Response Targets**:
- Initial acknowledgement within **48 hours**.
- Triage and remediation timeline within **5 business days**.

Please do **not** run automated destructive scanners, denial-of-service attacks, spam floods against contact endpoints, or social engineering against staff or clients.

## Implemented Security Controls

- **Transport & Framing**: HSTS (`max-age=63072000; includeSubDomains; preload`), `X-Frame-Options: DENY`, `frame-ancestors 'none'`.
- **Content Security Policy (CSP)**: Strict origin allowlists for scripts, styles, fonts, media, frames, and form actions (`object-src 'none'`, `base-uri 'self'`, `upgrade-insecure-requests`).
- **MIME & Cross-Origin Isolation**: `X-Content-Type-Options: nosniff`, `Cross-Origin-Opener-Policy: same-origin`, `X-Permitted-Cross-Domain-Policies: none`, `Referrer-Policy: strict-origin-when-cross-origin`, and locked-down `Permissions-Policy`.
- **Edge & API Hardening**:
  - Exploit path blocking in Edge Middleware (`/.env`, `/.git`, `/wp-admin`, etc.).
  - Same-origin CSRF verification, strict `application/json` content-type validation, and payload size caps on all mutating `/api/*` endpoints.
  - Per-IP sliding-window rate limiting with bounded memory, honeypot bot traps, control-character/HTML tag sanitization, and `Cache-Control: no-store` on API responses.
