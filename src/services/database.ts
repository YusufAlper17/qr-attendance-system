import Dexie, { Table } from 'dexie';
import { AttendanceList, Attendee } from '../types';

// Database sınıfı
export class AttendanceDatabase extends Dexie {
  lists!: Table<AttendanceList, string>;
  attendees!: Table<Attendee, string>;

  constructor() {
    super('AttendanceDB');
    
    // Version 1 - İlk şema
    this.version(1).stores({
      lists: 'id, name, createdAt',
      attendees: 'id, listId, attendeeId, isPresent, scannedAt'
    });
    
    // Version 2 - Compound index eklendi (QR tarama için gerekli)
    this.version(2).stores({
      lists: 'id, name, createdAt',
      attendees: 'id, listId, attendeeId, [listId+attendeeId], isPresent, scannedAt'
    });
  }
}

// Database instance
export const db = new AttendanceDatabase();

// Database işlemleri

/**
 * Yeni liste oluştur
 */
export const createList = async (list: AttendanceList): Promise<string> => {
  try {
    console.log('DB: createList çağrıldı', list);
    const result = await db.lists.add(list);
    console.log('DB: Liste eklendi, ID:', result);
    return result;
  } catch (error) {
    console.error('DB: createList hatası:', error);
    console.error('DB: Hata detayı:', {
      name: error instanceof Error ? error.name : 'Unknown',
      message: error instanceof Error ? error.message : String(error),
      listData: list
    });
    throw error;
  }
};

/**
 * Liste güncelle
 */
export const updateList = async (id: string, updates: Partial<AttendanceList>): Promise<void> => {
  await db.lists.update(id, updates);
};

/**
 * Liste sil
 */
export const deleteList = async (id: string): Promise<void> => {
  await db.transaction('rw', db.lists, db.attendees, async () => {
    await db.lists.delete(id);
    await db.attendees.where('listId').equals(id).delete();
  });
};

/**
 * Tüm listeleri getir
 */
export const getAllLists = async (): Promise<AttendanceList[]> => {
  return await db.lists.orderBy('createdAt').reverse().toArray();
};

/**
 * Tek liste getir
 */
export const getListById = async (id: string): Promise<AttendanceList | undefined> => {
  return await db.lists.get(id);
};

/**
 * Katılımcı ekle
 */
export const addAttendee = async (attendee: Attendee): Promise<string> => {
  return await db.attendees.add(attendee);
};

/**
 * Toplu katılımcı ekle
 */
export const addAttendeesBulk = async (attendees: Attendee[]): Promise<void> => {
  try {
    console.log(`DB: addAttendeesBulk çağrıldı, ${attendees.length} kayıt`);
    console.log('DB: İlk katılımcı:', attendees[0]);
    await db.attendees.bulkAdd(attendees);
    console.log('DB: Katılımcılar başarıyla eklendi');
  } catch (error) {
    console.error('DB: addAttendeesBulk hatası:', error);
    console.error('DB: Hata detayı:', {
      name: error instanceof Error ? error.name : 'Unknown',
      message: error instanceof Error ? error.message : String(error),
      attendeeCount: attendees.length
    });
    throw error;
  }
};

/**
 * Katılımcı güncelle
 */
export const updateAttendee = async (id: string, updates: Partial<Attendee>): Promise<void> => {
  await db.attendees.update(id, updates);
};

/**
 * Listeye ait tüm katılımcıları getir
 */
export const getAttendeesByListId = async (listId: string): Promise<Attendee[]> => {
  return await db.attendees.where('listId').equals(listId).toArray();
};

/**
 * Katılımcıyı ID ile bul
 */
export const getAttendeeById = async (id: string): Promise<Attendee | undefined> => {
  return await db.attendees.get(id);
};

/**
 * Katılımcıyı attendeeId ve listId ile bul
 */
export const getAttendeeByAttendeeId = async (
  listId: string,
  attendeeId: string
): Promise<Attendee | undefined> => {
  return await db.attendees
    .where(['listId', 'attendeeId'])
    .equals([listId, attendeeId])
    .first();
};

/**
 * Yoklama işaretle
 */
export const markAttendance = async (
  attendeeId: string,
  scannedAt: Date
): Promise<void> => {
  await db.attendees.update(attendeeId, {
    isPresent: true,
    scannedAt: scannedAt
  });
};

/**
 * Liste istatistiklerini getir
 */
export const getListStatistics = async (listId: string) => {
  const attendees = await getAttendeesByListId(listId);
  const total = attendees.length;
  const present = attendees.filter(a => a.isPresent).length;
  const absent = total - present;
  const percentage = total > 0 ? Math.round((present / total) * 100) : 0;

  return {
    total,
    present,
    absent,
    percentage
  };
};

/**
 * Tüm verileri temizle (dikkatli kullanın!)
 */
export const clearAllData = async (): Promise<void> => {
  await db.transaction('rw', db.lists, db.attendees, async () => {
    await db.lists.clear();
    await db.attendees.clear();
  });
};

/**
 * Veritabanını export et
 */
export const exportDatabase = async (): Promise<string> => {
  const lists = await db.lists.toArray();
  const attendees = await db.attendees.toArray();
  
  const data = {
    lists,
    attendees,
    exportDate: new Date().toISOString()
  };
  
  return JSON.stringify(data, null, 2);
};

/**
 * Veritabanını import et
 */
export const importDatabase = async (jsonData: string): Promise<void> => {
  try {
    const data = JSON.parse(jsonData);
    
    await db.transaction('rw', db.lists, db.attendees, async () => {
      await db.lists.clear();
      await db.attendees.clear();
      
      if (data.lists && Array.isArray(data.lists)) {
        await db.lists.bulkAdd(data.lists);
      }
      
      if (data.attendees && Array.isArray(data.attendees)) {
        await db.attendees.bulkAdd(data.attendees);
      }
    });
  } catch (error) {
    throw new Error('Import başarısız: Geçersiz veri formatı');
  }
};

