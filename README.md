# Cyber-Guardian 🛡️

**Cyber-Guardian** is a modern web application designed to detect security risks on public Wi-Fi networks. It features a high-performance React frontend and an Express 5 API server that performs real-time security telemetry.

---

## 🎯 Features

- **Real-time Security Score**: A visual gauge (0-100) indicating the safety level of your current connection.
- **Deep Heuristic Analysis**:
  - **Encryption Check**: Detects Open, WEP, WPA, WPA2, and WPA3 protocols.
  - **ARP Spoofing Detection**: Scans the local ARP table for duplicate MAC addresses (Man-in-the-Middle protection).
  - **DNS Health Check**: Verifies domain resolution against known safe IP ranges.
- **Actionable Directives**: Context-aware recommendations based on detected vulnerabilities.
- **Futuristic UI**: A dark-mode, cinematic dashboard built with Framer Motion and Tailwind CSS 4.

---

## 🚀 Getting Started

### Prerequisites

- **Node.js**: v20 or higher (v24 recommended).
- **pnpm**: Fast, disk space efficient package manager.
  ```bash
  npm install -g pnpm
  ```

### 1. Installation

Clone the directory and install dependencies from the root:

```bash
pnpm install
```

### 2. Running the API Server (Backend)

The backend server performs the actual network analysis. It requires a `PORT` and a `DATABASE_URL` (even a dummy one for local scanning).

1. Navigate to the API server directory:
   ```bash
   cd artifacts/api-server
   ```
2. Run the server:
   ```bash
   # Linux/macOS
   PORT=5000 DATABASE_URL=postgres://localhost/dummy pnpm dev

   # Windows (PowerShell)
   $env:PORT=5000; $env:DATABASE_URL="postgres://localhost/dummy"; pnpm dev
   ```

The server will be live at `http://localhost:5000`.

### 3. Running the Frontend (UI)

The frontend provides the interactive dashboard. It includes a proxy to communicate with the backend.

1. Open a new terminal and navigate to the UI directory:
   ```bash
   cd artifacts/cyber-guardian
   ```
2. Run the development server:
   ```bash
   # Linux/macOS
   PORT=3000 BASE_PATH=/ pnpm dev

   # Windows (PowerShell)
   $env:PORT=3000; $env:BASE_PATH="/"; pnpm dev
   ```

The dashboard will be available at [http://localhost:3000](http://localhost:3000).

---

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite, Tailwind CSS 4, Framer Motion, Lucide Icons.
- **Backend**: Express 5, TypeScript, Zod.
- **Monorepo Manager**: pnpm Workspaces.
- **API Spec**: OpenAPI 3.1 with Orval for type-safe React Query hooks.

---

## 🛡️ Security Note

This tool is designed for **diagnostic purposes**. While it provides highly accurate detection for common public Wi-Fi vulnerabilities (like ARP Spoofing), it is not a substitute for a robust VPN. Always prioritize encrypted tunnels when handling sensitive data.
