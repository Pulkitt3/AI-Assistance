# AI Assistant

A high-fidelity, mobile-inspired AI Chat Assistant built with React and powered by Google's Gemini AI. This project uses a clean architectural pattern (MVVM/UseCases) to ensure maintainability and scalability.

![Project Preview](https://ais-pre-5qcqhwxqlerxltqntyhol4-806898171501.asia-east1.run.app/og-image.png)

## 🚀 Features

- **Real-time AI Interaction**: Powered by the Gemini 1.5 Flash model for fast, intelligent responses.
- **Mobile-First Design**: A sleek, translucent UI inspired by modern Android/Material Design 3 aesthetics.
- **Persistent Conversations**: chat history is saved automatically to LocalStorage.
- **Clean Architecture**: Organized into Domain (UseCases), Data (Services/Repositories), and Presentation (ViewModels/Components) layers.
- **Polished Animations**: Smooth transitions and staggered message reveals using `motion`.
- **Responsive Layout**: Optimized for both mobile devices and desktop browsers.

## 🛠️ Tech Stack

- **Frontend**: [React 19](https://react.dev/), [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **AI SDK**: [@google/genai](https://www.npmjs.com/package/@google/genai)
- **Animations**: [Motion](https://motion.dev/) (formerly Framer Motion)
- **Icons**: [Lucide React](https://lucide.dev/)

## 📦 Architecture

This project follows a simplified **Clean Architecture** pattern to separate concerns:

1.  **Domain Layer** (`/src/domain`): Contains Business Logic in the form of `UseCases`.
2.  **Presentation Layer** (`/src/hooks` & `/src/App.tsx`): 
    - `useChatViewModel`: Manages UI state and delegates actions to UseCases.
    - React Components: Handle rendering and user interaction.
3.  **Data Layer** (`/src/services`):
    - `ChatRepository`: Handles data persistence.
    - `AIService`: Manages communication with the Gemini API.

## ⚙️ Setup & Installation

### Prerequisites
- Node.js 18+ 
- An API Key from [Google AI Studio](https://aistudio.google.com/)

### Steps

1.  **Clone the repository**
    ```bash
    git clone https://github.com/yourusername/ai-assistant.git
    cd ai-assistant
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Configure Environment Variables**
    Create a `.env` file in the root directory (refer to `.env.example`):
    ```env
    VITE_GEMINI_API_KEY=your_actual_api_key_here
    ```

4.  **Run Development Server**
    ```bash
    npm run dev
    ```
    The app will be available at `http://localhost:3000`.

## 📜 License

This project is licensed under the Apache-2.0 License.
