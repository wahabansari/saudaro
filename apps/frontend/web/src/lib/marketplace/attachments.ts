/**
 * Files attached to an RFQ. RFQs live in this browser (per account), so the files do too: they are kept in IndexedDB,
 * which holds binary data far bigger than localStorage can. The RFQ record only keeps their names and sizes.
 */
const DATABASE = 'saudaro_rfq_files';
const STORE = 'files';

function open(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('This browser cannot store attachments.'));
      return;
    }
    const request = indexedDB.open(DATABASE, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(new Error('The attachment storage could not be opened.'));
  });
}

async function run<T>(mode: IDBTransactionMode, action: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await open();
  try {
    return await new Promise<T>((resolve, reject) => {
      const request = action(db.transaction(STORE, mode).objectStore(STORE));
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(new Error('The attachment storage failed.'));
    });
  } finally {
    db.close();
  }
}

export const saveAttachment = (id: string, file: Blob): Promise<IDBValidKey> => run('readwrite', (store) => store.put(file, id));

export const loadAttachment = (id: string): Promise<Blob | undefined> => run<Blob | undefined>('readonly', (store) => store.get(id));

export const removeAttachment = (id: string): Promise<undefined> => run('readwrite', (store) => store.delete(id));

/** Hands a stored attachment to the browser as a download (never opened inline). */
export async function downloadAttachment(id: string, name: string): Promise<void> {
  const blob = await loadAttachment(id);
  if (!blob) throw new Error('This file is no longer stored in this browser.');
  const url = URL.createObjectURL(new Blob([blob], { type: 'application/octet-stream' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
