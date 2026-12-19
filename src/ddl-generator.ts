export type SqlDialect = 'postgresql' | 'mysql' | 'sqlite';

export interface ColumnSpec {
  name: string;
  type: string;
  primaryKey?: boolean;
  nullable?: boolean;
  unique?: boolean;
  references?: { table: string; column: string };
}

export interface TableSpec {
  name: string;
  columns: ColumnSpec[];
  indexes?: string[][];
}

function quoteId(id: string, dialect: SqlDialect): string {
  const clean = id.replace(/[^a-zA-Z0-9_]/g, '');
  if (!clean) {
    throw new Error(`Invalid SQL identifier: "${id}"`);
  }
  return dialect === 'mysql' ? `\`${clean}\`` : `"${clean}"`;
}

/**
 * Generates sanitized, deterministic DDL statements across PostgreSQL, MySQL, and SQLite.
 */
export function generateSchemaDDL(tables: TableSpec[], dialect: SqlDialect = 'postgresql'): string {
  const statements: string[] = [];

  for (const table of tables) {
    const tbl = quoteId(table.name, dialect);
    const lines: string[] = [];

    for (const col of table.columns) {
      const colId = quoteId(col.name, dialect);
      const parts = [`  ${colId} ${col.type.toUpperCase()}`];
      if (col.primaryKey) {
        parts.push('PRIMARY KEY');
      } else if (col.nullable === false) {
        parts.push('NOT NULL');
      }
      if (col.unique && !col.primaryKey) {
        parts.push('UNIQUE');
      }
      if (col.references) {
        const refTbl = quoteId(col.references.table, dialect);
        const refCol = quoteId(col.references.column, dialect);
        parts.push(`REFERENCES ${refTbl}(${refCol})`);
      }
      lines.push(parts.join(' '));
    }

    statements.push(`CREATE TABLE ${tbl} (\n${lines.join(',\n')}\n);`);

    for (const idxCols of table.indexes ?? []) {
      const idxName = quoteId(`idx_${table.name}_${idxCols.join('_')}`, dialect);
      const colList = idxCols.map((c) => quoteId(c, dialect)).join(', ');
      statements.push(`CREATE INDEX ${idxName} ON ${tbl} (${colList});`);
    }
  }

  return statements.join('\n\n');
}
