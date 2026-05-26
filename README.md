# Password Threat Checker

A modern cybersecurity web app for checking password strength, estimating crack difficulty, generating strong passwords, and checking breach exposure with the Have I Been Pwned Pwned Passwords range API.

## Features

- Real-time password strength analysis
- Entropy score and estimated offline crack time
- Strength labels from Very Weak to Very Strong
- Practical improvement suggestions
- Password generator with configurable length and character sets
- Copy and use generated passwords
- Privacy-preserving breach check with loading and error states
- Responsive dark cybersecurity dashboard UI

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Built-in `fetch`
- Node `crypto`
- No database
- No authentication
- No analytics or tracking

## Security Notes

This app is designed not to store passwords. It does not use `localStorage`, `sessionStorage`, cookies, analytics, or a database for passwords. It also avoids logging passwords.

The breach check sends the password only to this app's server route, where it is hashed in memory and checked against Have I Been Pwned using k-anonymity. The raw password is never sent to Have I Been Pwned.

This is a privacy-preserving breach check, not a guarantee that a password is safe. Avoid entering real passwords into sites you do not trust.

## How HIBP K-Anonymity Works

1. The server hashes the password with SHA-1.
2. The hash is uppercased.
3. Only the first 5 characters of the hash are sent to:

```text
https://api.pwnedpasswords.com/range/{prefix}
```

4. HIBP returns matching hash suffixes and breach counts.
5. This app compares the returned suffixes locally.
6. If the suffix exists, the response includes the breach count.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

On Windows PowerShell, use `npm.cmd` if script execution policy blocks `npm`:

```bash
npm.cmd install
npm.cmd run dev
```

## Build

```bash
npm run build
```

## Deploy on Vercel

1. Push the project to GitHub.
2. Import the repository in Vercel.
3. Use the default Next.js settings.
4. Deploy.

No environment variables are required for the MVP.
