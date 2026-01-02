# 🎢 WonderWorld AI Support Agent

<div align="center">

![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![OpenAI](https://img.shields.io/badge/OpenAI-412991?style=for-the-badge&logo=openai&logoColor=white)

**An intelligent, conversational AI assistant for WonderWorld Theme Park**

*Helping guests navigate the magic — one conversation at a time* ✨

</div>

---

## 🌟 Overview

WonderWorld AI Support Agent is a production-grade, full-stack chatbot application designed to serve as a **digital twin** for WonderWorld Theme Park's customer support team. It combines the power of modern web technologies with cutting-edge AI to deliver seamless, context-aware guest assistance.

Whether visitors need help with ticket bookings, ride information, park hours, or dining options — this intelligent agent has them covered with instant, accurate, and friendly responses.

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        Frontend (React + Vite)                  │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────────┐  │
│  │  ChatBot    │  │  ChatInput  │  │     ChatMessages        │  │
│  │  Component  │──│  Component  │──│     Component           │  │
│  └─────────────┘  └─────────────┘  └─────────────────────────┘  │
└────────────────────────────┬────────────────────────────────────┘
                             │ HTTP/REST API
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                     Backend (Node.js + Express)                 │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────────┐  │
│  │  Routes     │──│  Controller │──│     Service Layer       │  │
│  │             │  │             │  │                         │  │
│  └─────────────┘  └─────────────┘  └───────────┬─────────────┘  │
│                                                │                │
│  ┌─────────────────────────────────────────────▼─────────────┐  │
│  │              Repository Layer (Data Access)               │  │
│  └───────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │           Prompt Templates (LLM Context & Persona)        │  │
│  └───────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                             │
                             ▼
                    ┌─────────────────┐
                    │   OpenAI API    │
                    │   (GPT Models)  │
                    └─────────────────┘
```

---

## ✨ Features

### 🤖 Intelligent Conversations
- **Context-Aware Responses**: Maintains conversation history for coherent, multi-turn dialogues
- **Persona-Driven AI**: Custom prompt engineering for a friendly, helpful park assistant personality
- **Real-Time Streaming**: Instant responses with typing indicators for natural conversation flow

### 🎨 Modern User Experience
- **Sleek Chat Interface**: Clean, intuitive design with smooth animations
- **Sound Notifications**: Audio feedback for incoming messages
- **Responsive Design**: Works seamlessly across desktop and mobile devices
- **Dark/Light Mode Ready**: UI components built with theming in mind

### 🔧 Developer Experience
- **TypeScript Throughout**: End-to-end type safety for robust development
- **Modular Architecture**: Clean separation of concerns with controller-service-repository pattern
- **Hot Module Replacement**: Lightning-fast development with Vite
- **Environment Configuration**: Secure secrets management via `.env` files

---

## 📁 Project Structure

```
my-app/
├── packages/
│   ├── client/                    # Frontend React Application
│   │   ├── src/
│   │   │   ├── components/
│   │   │   │   ├── chat/          # Chat UI Components
│   │   │   │   │   ├── ChatBot.tsx
│   │   │   │   │   ├── ChatInput.tsx
│   │   │   │   │   ├── ChatMessages.tsx
│   │   │   │   │   └── TypingIndicator.tsx
│   │   │   │   └── ui/            # Reusable UI Components
│   │   │   │       └── button.tsx
│   │   │   ├── lib/
│   │   │   │   └── utils.ts       # Utility Functions
│   │   │   ├── assets/
│   │   │   │   └── sounds/        # Audio Assets
│   │   │   ├── App.tsx            # Main Application Component
│   │   │   └── main.tsx           # Application Entry Point
│   │   ├── vite.config.ts         # Vite Configuration
│   │   └── package.json
│   │
│   └── server/                    # Backend Node.js Application
│       ├── controllers/
│       │   └── chat.controller.ts # HTTP Request Handlers
│       ├── services/
│       │   └── chat.service.ts    # Business Logic Layer
│       ├── repositories/
│       │   └── conversation.repository.ts  # Data Access Layer
│       ├── prompts/
│       │   ├── chatbot.txt        # AI System Prompt
│       │   ├── WonderWorld.md     # Park Knowledge Base
│       │   └── WonderWorld.html   # Rich Content Templates
│       ├── routes.ts              # API Route Definitions
│       ├── index.ts               # Server Entry Point
│       └── package.json
│
└── README.md                      # You are here! 📍
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** >= 18.x
- **npm** or **yarn**
- **OpenAI API Key** ([Get one here](https://platform.openai.com/api-keys))

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd my-app
   ```

2. **Install dependencies**
   ```bash
   # Install server dependencies
   cd packages/server
   npm install

   # Install client dependencies
   cd ../client
   npm install
   ```

3. **Configure environment variables**
   ```bash
   # In packages/server/
   cp .env.example .env
   ```

   Edit `.env` and add your OpenAI API key:
   ```env
   OPENAI_API_KEY=your_openai_api_key_here
   PORT=3000
   ```

### Running the Application

**Start the Backend Server:**
```bash
cd packages/server
npm run dev
```

**Start the Frontend Client:**
```bash
cd packages/client
npm run dev
```

The application will be available at `http://localhost:5173`

---

## 🎭 The WonderWorld Experience

This chatbot is specifically trained to assist guests of **WonderWorld Theme Park** — a magical destination featuring:

| Zone | Highlights |
|------|------------|
| 🏰 **Fantasy Kingdom** | Enchanted Castle, Dragon's Lair Coaster |
| 🚀 **Future World** | Space Station Odyssey, Robot Revolution |
| 🌴 **Adventure Island** | Jungle Safari, Pirate's Cove |
| 🎪 **Carnival Corner** | Classic rides, Games & Prizes |

The AI assistant can help with:
- 🎟️ Ticket purchases and pricing
- 🎢 Ride information and wait times
- 🍔 Dining recommendations
- 🗺️ Park navigation and maps
- ♿ Accessibility services
- 📅 Show schedules and events
- 🅿️ Parking information

---

## 🛠️ Technology Stack

| Layer | Technology | Purpose |
|-------|------------|---------|
| **Frontend** | React 18 | UI Components & State Management |
| **Build Tool** | Vite | Fast HMR & Optimized Builds |
| **Styling** | Tailwind CSS | Utility-First CSS Framework |
| **Backend** | Node.js + Express | REST API Server |
| **Language** | TypeScript | Type Safety & Developer Experience |
| **AI/LLM** | OpenAI GPT | Natural Language Understanding |
| **Linting** | ESLint | Code Quality & Consistency |

---

## 🔒 Security Considerations

This application implements several security best practices:

- ✅ **Environment Variables**: Sensitive data stored in `.env` (never committed)
- ✅ **Input Sanitization**: User inputs validated before processing
- ✅ **API Key Protection**: Backend proxies LLM calls to protect API keys
- ✅ **CORS Configuration**: Controlled cross-origin access


---

## 🧪 Testing

```bash
# Run backend tests
cd packages/server
npm test

# Run frontend tests
cd packages/client
npm test
```

---

## 📈 Future Roadmap

- [ ] 🔍 **RAG Integration**: Vector database for dynamic knowledge retrieval
- [ ] 🌐 **Multi-language Support**: Internationalization for global guests
- [ ] 📊 **Analytics Dashboard**: Conversation insights and metrics
- [ ] 🔗 **CRM Integration**: Connect with ticketing and reservation systems
- [ ] 🎙️ **Voice Interface**: Speech-to-text for hands-free interaction
- [ ] 📱 **Mobile App**: Native iOS/Android applications

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

Built with ❤️  by Dan A. Tshisungu

---

<div align="center">

**🎢 Welcome to WonderWorld — Where Every Question Finds an Answer! 🎢**

[Report Bug](../../issues) · [Request Feature](../../issues)

</div>