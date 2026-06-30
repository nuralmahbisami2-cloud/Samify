# 🎵 Samify — Apple Music Clone

Samify is a fully functional, sleek web-based music streaming application built using **React**, **TypeScript**, and **Vite**. The UI is meticulously crafted to replicate the premium aesthetic of Apple Music while integrating modern web technologies and automated workflows.

## 🚀 Key Features

- **Apple Music Inspired UI:** Pixel-perfect and responsive design across device components (MiniPlayer, FullPlayerSheet, Search, and Library screens).
- **Automated Music Library:** Features a custom Node.js automation script (`generate_library.cjs`) that syncs and structures audio metadata dynamically.
- **Cloud Integration:** Integrated with **Dropbox API** to fetch and stream music files seamlessly from secure cloud storage.
- **State-of-the-Art Architecture:** Powered by custom React hooks (`useAudioPlayer`) for robust audio control and state management.

## 🛠️ Tech Stack

- **Frontend:** React, TypeScript, Vite
- **Styling:** CSS / Tailwind CSS (with utility tools like `cn.ts`)
- **Backend/Scripting:** Node.js, Axios, Dotenv
- **Storage:** Dropbox Cloud Storage API

## 🔒 Security & Best Practices

- Secure token handling using Environment Variables (`.env`) to prevent unauthorized API access.
- Structured `.gitignore` to maintain clean production repositories and keep sensitive cloud tokens confidential.