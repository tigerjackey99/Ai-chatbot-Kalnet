# KALNET AI — Study Topic Explainer

An AI-powered web application that explains any study topic in simple, student-friendly language using **Groq LLMs**.

## 🚀 Live Demo

[https://your-project.vercel.app](https://your-project.vercel.app)

---

## 📖 Project Description

Students often struggle when they encounter a topic they don't understand. Instead of searching across multiple websites, **KALNET AI** instantly provides a simple, clear explanation of any study topic.

Enter a topic like _"Photosynthesis"_, _"Newton's Laws"_, or _"Binary Search"_ and the AI generates a student-friendly explanation in under 3 seconds.

---

## 🤖 How AI API Was Used

This project uses **Groq’s Llama 3.3 70B** model via the `groq-sdk` package.

**Flow:**
1. User enters a study topic on the frontend.
2. The frontend sends a `POST` request to `/api/explain` with `{ topic: "..." }`.
3. The Next.js API route calls `explainTopic()` from `lib/aiClient.ts`.
4. `aiClient.ts` uses the Groq SDK to send a carefully crafted, pointwise prompt:
   - Instructs the model to act as a friendly teacher
   - Requests a structured explanation (definition → why important → key ideas → real-world example → study tip)
   - Limits output to concise, student-friendly language
5. The explanation is returned as JSON and displayed in the `ExplanationCard` component.

---

## 🛠 Technology Stack

| Layer      | Technology              |
|-----------|--------------------------|
| Framework | Next.js 14 (App Router) |
| Language  | TypeScript              |
| Styling   | Tailwind CSS            |
| AI        | Groq Llama 3.3 70B      |
| Deployment| Vercel                  |

---

## ⚙️ Setup Instructions

### Prerequisites
- Node.js 18+
- npm or yarn
- A Groq API key (free at [console.groq.com](https://console.groq.com))

### 1. Clone the Repository
```bash
git clone https://github.com/OmBhutkar/AI-Learning-BOT---Kalnet.git
cd AI-Learning-BOT---Kalnet
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Create a `.env.local` file in the root directory:
```env
GROQ_API_KEY=your_groq_api_key_here
```

### 4. Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Build for Production
```bash
npm run build
npm start
```

---

## 🌐 Deploy to Vercel

1. Push this project to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) and click **New Project**.
3. Import your GitHub repository.
4. Add the environment variable:
   - **Name:** `GROQ_API_KEY`
   - **Value:** Your Groq API key
5. Click **Deploy**.

---

## 📁 Project Structure

```text
AI-Learning-BOT---Kalnet/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main page
│   ├── globals.css         # Global styles & animations
│   └── api/
│       └── explain/
│           └── route.ts    # POST /api/explain endpoint
├── components/
│   ├── TopicInput.tsx      # Topic input + example chips
│   ├── ExplanationCard.tsx # Explanation display card
│   └── LoadingState.tsx    # Skeleton loading state
├── lib/
│   └── aiClient.ts         # Groq AI client
├── .env.local              # Environment variables (not committed)
├── .env.example            # Environment variable template
├── tailwind.config.ts      # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
└── next.config.js          # Next.js configuration
```

---

## ✨ Features

- 🎯 **Instant AI explanations** for any study topic
- 💡 **Example topics** for quick testing
- ⚡ **Loading skeleton** while AI generates response
- 📋 **Copy to clipboard** functionality
- ❌ **Error handling** for API failures and empty inputs
- 📱 **Responsive design** works on all screen sizes
- 🎨 **Distinctive dark UI** with amber accents and smooth animations
