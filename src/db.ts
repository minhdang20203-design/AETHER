// AETHER · IndexedDB tối giản. Nếu không mở được, rơi về bộ nhớ phiên và báo cho giao diện.

const DB_NAME = 'aether-w15';
const DB_VER = 1;
export const STORES = ['trials', 'models', 'evals', 'classes', 'meta'] as const;
export type StoreName = (typeof STORES)[number];

let db: IDBDatabase | null = null;
export let memoryOnly = false;
const mem: Record<string, Map<string, any>> = {};

export async function openDB(): Promise<void> {
  try {
    db = await new Promise<IDBDatabase>((res, rej) => {
      const req = indexedDB.open(DB_NAME, DB_VER);
      req.onupgradeneeded = () => {
        const d = req.result;
        for (const s of STORES) if (!d.objectStoreNames.contains(s)) d.createObjectStore(s, { keyPath: 'id' });
      };
      req.onsuccess = () => res(req.result);
      req.onerror = () => rej(req.error);
    });
  } catch {
    memoryOnly = true;
    for (const s of STORES) mem[s] = new Map();
  }
}

function tx(store: StoreName, mode: IDBTransactionMode) {
  return db!.transaction(store, mode).objectStore(store);
}
function wrap<T>(r: IDBRequest<T>): Promise<T> {
  return new Promise((res, rej) => { r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
}

export async function getAll<T>(store: StoreName): Promise<T[]> {
  if (memoryOnly) return [...mem[store].values()];
  return wrap(tx(store, 'readonly').getAll()) as Promise<T[]>;
}
export async function put(store: StoreName, value: { id: string }): Promise<void> {
  if (memoryOnly) { mem[store].set(value.id, value); return; }
  try {
    await wrap(tx(store, 'readwrite').put(value));
  } catch (e) {
    memoryOnly = true;
    for (const s of STORES) mem[s] ??= new Map();
    mem[store].set(value.id, value);
    throw e;
  }
}
export async function del(store: StoreName, id: string): Promise<void> {
  if (memoryOnly) { mem[store].delete(id); return; }
  await wrap(tx(store, 'readwrite').delete(id));
}
export async function clearAll(): Promise<void> {
  for (const s of STORES) {
    if (memoryOnly) mem[s].clear();
    else await wrap(tx(s, 'readwrite').clear());
  }
}
