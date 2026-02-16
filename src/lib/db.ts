// IndexedDB wrapper for persistent storage

import { openDB, type DBSchema, type IDBPDatabase } from 'idb';
import type { WordProgress, SessionRecord, UserProfile } from '../types/progress';

// Database schema
interface WordGardenDB extends DBSchema {
  progress: {
    key: string;
    value: WordProgress;
  };
  sessions: {
    key: string;
    value: SessionRecord;
  };
  profile: {
    key: string;
    value: UserProfile;
  };
}

const DB_NAME = 'word-garden';
const DB_VERSION = 1;

let dbPromise: Promise<IDBPDatabase<WordGardenDB>> | null = null;

/**
 * Get or initialize the database connection
 */
function getDB(): Promise<IDBPDatabase<WordGardenDB>> {
  if (!dbPromise) {
    dbPromise = openDB<WordGardenDB>(DB_NAME, DB_VERSION, {
      upgrade(db) {
        // Create object stores
        if (!db.objectStoreNames.contains('progress')) {
          db.createObjectStore('progress', { keyPath: 'wordId' });
        }
        if (!db.objectStoreNames.contains('sessions')) {
          db.createObjectStore('sessions', { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains('profile')) {
          db.createObjectStore('profile', { keyPath: 'name' });
        }
      },
    });
  }
  return dbPromise;
}

/**
 * Save word progress
 */
export async function saveProgress(progress: WordProgress): Promise<void> {
  const db = await getDB();
  await db.put('progress', progress);
}

/**
 * Load all word progress records
 */
export async function loadAllProgress(): Promise<WordProgress[]> {
  const db = await getDB();
  return db.getAll('progress');
}

/**
 * Save session record
 */
export async function saveSession(session: SessionRecord): Promise<void> {
  const db = await getDB();
  await db.put('sessions', session);
}

/**
 * Load all session records
 */
export async function loadSessions(): Promise<SessionRecord[]> {
  const db = await getDB();
  return db.getAll('sessions');
}

/**
 * Save user profile (uses 'default' as the key)
 */
export async function saveProfile(profile: UserProfile): Promise<void> {
  const db = await getDB();
  await db.put('profile', profile);
}

/**
 * Load user profile
 */
export async function loadProfile(): Promise<UserProfile | undefined> {
  const db = await getDB();
  const allProfiles = await db.getAll('profile');
  return allProfiles[0]; // Return the first/only profile
}
