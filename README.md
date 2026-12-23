# CIN & LLPIN Checker

Paste a list of CINs and LLPINs to see what each one means.

**Live:** [https://file-sure-pi.vercel.app/]

## Run locally
    npm install
    npm run dev

## CIN format (21 characters)
| Position | Meaning |
|---|---|
| 1 | Listed (L) or unlisted (U) |
| 2–6 | Industry code |
| 7–8 | State |
| 9–12 | Year of incorporation |
| 13–15 | Company type |
| 16–21 | Registration number |

An LLPIN (AAA-1234) doesn't encode state, year, type or listing.

## Limitations
- Checks format only, not whether the entity exists.
- State and type codes come from third-party sources, not an official MCA specification.

## Sources
- (add the links you actually checked)
