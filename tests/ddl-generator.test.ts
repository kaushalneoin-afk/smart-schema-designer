import test from 'node:test';
import assert from 'node:assert/strict';
import { generateSchemaDDL, type TableSpec } from '../src/ddl-generator.ts';

const SAMPLE_SCHEMA: TableSpec[] = [
  {
    name: 'users',
    columns: [
      { name: 'id', type: 'uuid', primaryKey: true },
      { name: 'email', type: 'text', nullable: false, unique: true },
    ],
  },
  {
    name: 'shipments',
    columns: [
      { name: 'id', type: 'uuid', primaryKey: true },
      { name: 'user_id', type: 'uuid', nullable: false, references: { table: 'users', column: 'id' } },
      { name: 'status', type: 'varchar(32)', nullable: false },
    ],
    indexes: [['user_id', 'status']],
  },
];

test('emits valid PostgreSQL DDL with foreign keys and composite index', () => {
  const ddl = generateSchemaDDL(SAMPLE_SCHEMA, 'postgresql');
  assert.match(ddl, /CREATE TABLE "users"/);
  assert.match(ddl, /"user_id" UUID NOT NULL REFERENCES "users"\("id"\)/);
  assert.match(ddl, /CREATE INDEX "idx_shipments_user_id_status" ON "shipments" \("user_id", "status"\);/);
});

test('uses backtick quoting for MySQL dialect', () => {
  const ddl = generateSchemaDDL(SAMPLE_SCHEMA, 'mysql');
  assert.match(ddl, /CREATE TABLE `users`/);
  assert.match(ddl, /REFERENCES `users`\(`id`\)/);
});
