# Security TODO

## Current state
- IP rate limiting (1 req/sec per IP) via SQLite
- Origin allowlist (github.io, localhost, local file)
- Dynamic CORS (no wildcard)

**Val.ts has been updated locally but NOT yet deployed to Val.town.**

## Next steps (if needed)
- **Signed page tokens** — embed a short-lived HMAC token in the HTML that must accompany every POST. Stops raw API abuse even if origin is spoofed. Highest value for lowest effort.
- **Proof of Work** — require client to solve a small hash puzzle before POST is accepted. Makes scripted abuse computationally expensive. Cool but probably overkill.

## Not needed
- CAPTCHAs, bot detection, client fingerprinting — overkill for a bloke who says "gary!"
