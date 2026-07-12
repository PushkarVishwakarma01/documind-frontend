/**
 * HireMind API client
 * ---------------------------------------------------------------------
 * This is the single place the frontend talks to the Spring Boot backend.
 * Every function below is a stub: it currently resolves with mock data
 * (see src/data/mockData.js) after a small artificial delay so the UI
 * feels real during frontend development.
 *
 * To wire up the real backend:
 *   1. Set VITE_API_BASE_URL in a .env file, e.g.
 *        VITE_API_BASE_URL=http://localhost:8080/api
 *   2. Replace the mock body of each function with the fetch call shown
 *      in the comment above it (uncomment + delete the mock section).
 *   3. Suggested Spring Boot REST contract is documented inline below.
 * ---------------------------------------------------------------------
 */

import { chatHistory, collections, documents, initialMessages } from '../data/mockData'

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api'

const MOCK_DELAY_MS = 350

function mockResolve(value, delay = MOCK_DELAY_MS) {
  return new Promise((resolve) => setTimeout(() => resolve(value), delay))
}

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  })
  if (!res.ok) {
    throw new Error(`API error ${res.status}: ${res.statusText}`)
  }
  return res.json()
}

/* ------------------------------------------------------------------ *
 * Chat sessions
 * Spring Boot contract:
 *   GET    /api/chats                 -> { Today: [...], Yesterday: [...] }
 *   POST   /api/chats                 -> { id, title }
 *   DELETE /api/chats/{chatId}        -> 204
 * ------------------------------------------------------------------ */
export async function fetchChatHistory() {
  // return request('/chats')
  return mockResolve(chatHistory)
}

export async function createChat(title = 'New Chat') {
  // return request('/chats', { method: 'POST', body: JSON.stringify({ title }) })
  return mockResolve({ id: `chat-${Date.now()}`, title })
}

/* ------------------------------------------------------------------ *
 * Messages
 * Spring Boot contract:
 *   GET  /api/chats/{chatId}/messages         -> Message[]
 *   POST /api/chats/{chatId}/messages         -> Message (assistant reply)
 *        body: { content: string, documentIds: string[] }
 * ------------------------------------------------------------------ */
export async function fetchMessages(chatId) {
  // return request(`/chats/${chatId}/messages`)
  return mockResolve(initialMessages)
}

export async function sendMessage(chatId, content, documentIds = []) {
  // return request(`/chats/${chatId}/messages`, {
  //   method: 'POST',
  //   body: JSON.stringify({ content, documentIds }),
  // })
  return mockResolve({
    id: `msg-${Date.now()}`,
    role: 'assistant',
    content: `This is a placeholder response for: "${content}"\n\nOnce the Spring Boot RAG endpoint is connected, this will stream a grounded answer citing the ${documentIds.length || 0} selected document(s).`,
  }, 900)
}

/* ------------------------------------------------------------------ *
 * Documents & Collections
 * Spring Boot contract:
 *   GET    /api/documents                     -> Document[]
 *   GET    /api/collections                   -> Collection[]
 *   POST   /api/documents/upload (multipart)  -> Document
 * ------------------------------------------------------------------ */
export async function fetchDocuments() {
  // return request('/documents')
  return mockResolve(documents)
}

export async function fetchCollections() {
  // return request('/collections')
  return mockResolve(collections)
}

export async function uploadDocument(file) {
  // const formData = new FormData()
  // formData.append('file', file)
  // return fetch(`${API_BASE_URL}/documents/upload`, { method: 'POST', body: formData }).then((r) => r.json())
  return mockResolve({ id: `doc-${Date.now()}`, name: file?.name ?? 'Untitled.pdf' })
}
