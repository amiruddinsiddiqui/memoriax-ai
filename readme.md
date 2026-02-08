# 🧠 MemoriaX AI

Memoriax AI is an intelligent memory assistant that captures, organizes, and recalls personal and contextual knowledge like a second brain. It leverages semantic understanding and memory decay to keep the most relevant information at the forefront while letting less important details gracefully fade.

---

## 🚀 What is MemoriaX AI?

Memoriax AI is designed to act as a **long-term memory layer** for users. Instead of treating conversations and notes as disposable data, Memoriax stores meaningful facts, learns what matters over time, and retrieves the right memory when needed.

Think of it as a **context-aware, evolving memory system** rather than a generic rag app.

---
## APP SS:
![Memoriax AI ss](client/public/memoriaxwebappss.png)

---

## ✨ Key Features

- **Contextual Memory Storage**  
  Stores user facts, preferences, habits, and contextual knowledge in a structured form.

- **Semantic Recall**  
  Uses embeddings and vector similarity to retrieve memories based on meaning.

- **Memory Decay Cron Job**  
    Gradually deprioritizes and removes low-value or unused memories using importance scores and time-based decay, enforced through scheduled background cron jobs.

- **Chat-Driven Interaction**  
  Users interact with Memoriax through a conversational interface that is aware of stored memory.

- **Visual Memory Network**  
  Displays stored facts as a neuron-style connected graph for intuitive memory exploration.

- **Per-User Memory Isolation**  
  Each user has a completely isolated memory namespace for privacy and correctness.

- **Memory Reconciliation**  
  Uses an LLM to analyze recent conversations asynchronously via RabbitMQ, generating structured INSERT, UPDATE, or DELETE actions to continuously refine long-term user memory without blocking real-time chat.


---

## 🧠 Memory System Design

- Facts are stored with metadata such as:
    - `userId`
    - `category`
    - `importance`
    - `accessCount`
    - `lastAccessed`
- Vector embeddings are stored in Pinecone for fast semantic search.
- MongoDB stores structured hard facts about user.

Memory relevance is influenced by:
- Frequency of access
- Last-updated facts
- Explicit importance scoring


---

## 🛠️ Tech Stack

### Backend
- **Node.js + Express.js**
- **MongoDB**
- **Pinecone** (vector database)
- **JWT Authentication**
- **LangChain** (embeddings & vector ops)
- **RabbitMQ**
- **Gemini API**

### Frontend
- **React**
- **Tailwind CSS**

---

## 🔐 Authentication Flow

- Users sign up and log in using email + password.
- JWT tokens are issued on login.
- Protected routes (`/api/chat`, `/api/facts`) require a valid token.
- Each request is scoped to the authenticated user.


---

###### Built by Amiruddin
