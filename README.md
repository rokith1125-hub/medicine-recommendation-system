# Medicine Recommendation System

An AI-powered medicine recommendation system that predicts possible diseases based on user-provided symptoms and provides relevant medicine recommendations.

The project includes a modern web interface, symptom-based prediction, user authentication, prediction history, and a responsive UI.

## Features

* 🩺 Symptom-based disease prediction
* 💊 Medicine recommendations based on predicted disease
* 🔐 User authentication with Supabase
* 📋 Prediction history
* 🧠 Machine-learning-based prediction
* 🎨 Modern responsive web interface
* 🧬 Interactive medical-themed UI
* 📱 Mobile-friendly design

## Tech Stack

### Frontend

* React
* TypeScript
* TanStack Start
* Tailwind CSS
* Vite

### Backend & Services

* Supabase
* Supabase Authentication
* Supabase Database

### Machine Learning

* Python
* Machine Learning model
* JSON-based trained model integration

## Project Structure

```text
medicine-recommendation-system/
│
├── public/
│
├── src/
│   ├── components/
│   ├── data/
│   ├── hooks/
│   ├── integrations/
│   ├── lib/
│   └── routes/
│
├── supabase/
│   └── migrations/
│
├── package.json
├── vite.config.ts
├── tsconfig.json
└── README.md
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/rokith1125-hub/medicine-recommendation-system.git
cd medicine-recommendation-system
```

### 2. Install dependencies

Using npm:

```bash
npm install
```

Or using Bun:

```bash
bun install
```

### 3. Configure environment variables

Create a `.env` file in the project root and add your own Supabase credentials.

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
SUPABASE_URL=your_supabase_url
SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

**Never commit your `.env` file or expose your Supabase service role key.**

### 4. Start the development server

Using npm:

```bash
npm run dev
```

Or using Bun:

```bash
bun run dev
```

The application will be available at the local development URL shown in the terminal.

## Available Scripts

| Command           | Description                       |
| ----------------- | --------------------------------- |
| `npm run dev`     | Start the development server      |
| `npm run build`   | Create a production build         |
| `npm run preview` | Preview the production build      |
| `npm run lint`    | Run ESLint                        |
| `npm run format`  | Format the project using Prettier |

## Disclaimer

This project is developed for educational and demonstration purposes. The predictions and medicine recommendations should not be considered a substitute for professional medical advice, diagnosis, or treatment.

## Author

**Rokith M**

GitHub: https://github.com/rokith1125-hub

---

⭐ If you find this project useful, consider giving the repository a star.
