// Authentication utilities
const DEMO_PASSWORD = process.env.NEXT_PUBLIC_DEMO_PASSWORD || 'photobox2024';
const SESSION_DURATION = 30 * 60 * 1000; // 30 minutes

interface SessionData {
  id: string;
  createdAt: number;
  expiresAt: number;
}

const sessions = new Map<string, SessionData>();

export function generateSessionId(): string {
  return Math.random().toString(36).substring(2, 15) + 
         Math.random().toString(36).substring(2, 15);
}

export function validatePassword(password: string): boolean {
  return password === DEMO_PASSWORD;
}

export function createSession(): string {
  const id = generateSessionId();
  const now = Date.now();
  
  sessions.set(id, {
    id,
    createdAt: now,
    expiresAt: now + SESSION_DURATION,
  });
  
  return id;
}

export function validateSession(sessionId: string): boolean {
  const session = sessions.get(sessionId);
  if (!session) return false;
  if (Date.now() > session.expiresAt) {
    sessions.delete(sessionId);
    return false;
  }
  return true;
}

// Token matching for two users
const activeTokens = new Map<string, { token: string; timestamp: number }>();

export function generateToken(): string {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
}

export function storeToken(sessionId: string, token: string): void {
  activeTokens.set(sessionId, { token, timestamp: Date.now() });
}

export function matchTokens(token1: string, token2: string): boolean {
  return token1 === token2 && token1.length === 6;
}

export function getMatchedUsers(token: string): string[] {
  const matched: string[] = [];
  activeTokens.forEach((data, sessionId) => {
    if (data.token === token) {
      matched.push(sessionId);
    }
  });
  return matched;
}

// Cleanup old tokens (call periodically)
export function cleanupExpiredTokens(): void {
  const now = Date.now();
  const timeout = 5 * 60 * 1000; // 5 minutes
  
  activeTokens.forEach((data, sessionId) => {
    if (now - data.timestamp > timeout) {
      activeTokens.delete(sessionId);
    }
  });
}
