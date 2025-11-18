
declare const alasql: any;

export const Database = {
  init: () => {
    try {
      // Initialize LocalStorage database
      alasql('CREATE LOCALSTORAGE DATABASE IF NOT EXISTS bedrock_db');
      alasql('ATTACH LOCALSTORAGE DATABASE bedrock_db');
      alasql('USE bedrock_db');
      
      // Create projects table
      alasql(`
        CREATE TABLE IF NOT EXISTS projects (
          id STRING PRIMARY KEY, 
          name STRING, 
          code STRING, 
          lastModified NUMBER,
          type STRING
        )
      `);
      
      // Migration: Ensure type column exists for older schemas
      try {
        const cols = alasql('SHOW COLUMNS FROM projects');
        const hasType = cols.some((c: any) => c.columnid === 'type');
        if (!hasType) {
            alasql('ALTER TABLE projects ADD COLUMN type STRING');
            alasql("UPDATE projects SET type = 'ui'");
        }
      } catch (e) {
          // Table might not exist yet or other error, ignore
      }

      console.log("Database Initialized");
    } catch (e) {
      console.error("Database initialization failed:", e);
    }
  },

  query: <T>(sql: string, params: any[] = []): T[] => {
    try {
      return alasql(sql, params);
    } catch (e) {
      console.error(`SQL Error [${sql}]:`, e);
      return [];
    }
  },
  
  run: (sql: string, params: any[] = []): void => {
     try {
        alasql(sql, params);
     } catch (e) {
        console.error(`SQL Execution Error [${sql}]:`, e);
     }
  }
};
