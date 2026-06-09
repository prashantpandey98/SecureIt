# SecureIt — Secure Vault Application

A frontend-only password manager that encrypts all secrets using the Web Crypto API before storing them in localStorage. No backend, no third-party crypto libraries.

## Setup

```bash
npm install
npm run dev
```

## Architecture

```
src/
├── utils/
│   ├── crypto.js      # Web Crypto API: key derivation (PBKDF2), AES-GCM encrypt/decrypt
│   ├── storage.js     # localStorage read/write for encrypted vault data
│   └── helpers.js     # Password generator, clipboard copy with auto-clear, ID generation
├── components/
│   ├── LockScreen.jsx # Master password entry (create / unlock)
│   ├── VaultView.jsx  # Main vault UI: list, search, add/delete secrets
│   ├── SecretForm.jsx # Form to create a new secret
│   └── SecretItem.jsx # Individual secret display with show/copy actions
└── App.jsx            # Root: lock/unlock state, vault CRUD orchestration
```

## Security Decisions

| Decision | Rationale |
|----------|-----------|
| PBKDF2 with 600,000 iterations | OWASP-recommended iteration count for key derivation |
| AES-256-GCM | Authenticated encryption — prevents tampering |
| Random 16-byte salt (stored in localStorage) | Unique per vault, prevents rainbow table attacks |
| Random 12-byte IV per encryption | Ensures ciphertext uniqueness even for same plaintext |
| Verifier token pattern | Validates master password without storing it |
| Key marked non-extractable | CryptoKey cannot be exported from memory |
| Vault auto-locks on refresh | Key lives only in React state (memory) |
| Clipboard auto-clear (10s) | Prevents password leakage via clipboard history |

## Assumptions

- Browser supports Web Crypto API (all modern browsers)
- localStorage is the sole persistence layer (no sync across devices)
- Master password is never stored or transmitted anywhere
- Plaintext secrets exist only in component state while vault is unlocked

## Bonus Features

- Password generator (cryptographically random)
- Clipboard copy with 10-second auto-clear
- Search/filter secrets (decrypted in memory only)
