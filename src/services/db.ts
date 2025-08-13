// src/services/db.ts
import Dexie, { Table } from 'dexie';

// Define your database schema
export class DataseedDB extends Dexie {
  // 'outbox' table for data that needs to be synced to the backend
  // KeyPath '++id' for auto-incrementing primary key, 'txnId' for unique transaction ID
  outbox!: Table<{ id?: number; txnId: string; data: any; timestamp: number }, number>;

  // 'content' table for learning materials downloaded for offline use
  // KeyPath 'contentId' as the primary key
  content!: Table<{ contentId: string; data: any; lastUpdated: number }, string>;

  constructor() {
    super('dataseed_db'); // Name of your IndexedDB database

    // Define database versions and object stores
    // This is crucial for schema migrations in the future
    this.version(1).stores({
      outbox: '++id, txnId', // Primary key is 'id', 'txnId' is an indexed field for quick lookups
      content: 'contentId',  // Primary key is 'contentId'
    });

    // You can add more versions and stores as your app evolves
    // this.version(2).stores({
    //   users: '++id, userId',
    //   // Add more stores here as needed
    // }).upgrade(tx => {
    //   // Migration logic if you change schema in version 2
    // });
  }
}

// Export an instance of the database for use throughout your app
export const db = new DataseedDB();