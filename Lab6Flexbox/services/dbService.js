// dbService.js
import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabase('notes_app.db');

export function initDb() {
  db.transaction(tx => {
    // Categories table
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS categories (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL
      );`
    );

    // Notes table
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS notes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT,
        content TEXT,
        category_id INTEGER,
        FOREIGN KEY (category_id) REFERENCES categories(id)
      );`
    );

    // Tags table
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS tags (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT UNIQUE
      );`
    );

    // Junction table: note_tags
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS note_tags (
        note_id INTEGER,
        tag_id INTEGER,
        PRIMARY KEY (note_id, tag_id),
        FOREIGN KEY (note_id) REFERENCES notes(id),
        FOREIGN KEY (tag_id) REFERENCES tags(id)
      );`
    );

    console.log('✅ Database initialized');
  }, error => {
    console.error('❌ DB init error:', error);
  });
  
  db.transaction(tx => {
    tx.executeSql(
      'INSERT INTO categories (name) VALUES (?);',
      [name],
      (_, result) => callback(result),
      (_, error) => console.error(error)
    );
  });

   db.transaction(tx => {
    tx.executeSql(
      'SELECT * FROM categories;',
      [],
      (_, { rows }) => callback(rows._array),
      (_, error) => console.error(error)
    );
  });
  db.transaction(tx => {
    tx.executeSql(
      'UPDATE categories SET name = ? WHERE id = ?;',
        [name, id],
      (_, result) => callback(result),
      (_, error) => console.error(error)
    );
  });
   db.transaction(tx => {
    tx.executeSql(
      'DELETE FROM categories WHERE id = ?;',
      [id],
      (_, result) => callback(result),
      (_, error) => console.error(error)
    );
  });

}


