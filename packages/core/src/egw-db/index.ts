/**
 * EGW Paragraph Database - Main Export
 *
 * This module provides a service for storing and retrieving EGW paragraphs
 * in a local SQLite database, avoiding repeated HTTP calls to the EGW API.
 */

export { EGWParagraphDatabase, ParagraphChangeRow, paragraphIdentity } from './book-database.js';
export { KJV_BOOK_ID } from './kjv-text.js';
export { SqlAtomic } from '../db/atomic.js';
export type {
  BookRow,
  EGWParagraphDatabaseService,
  ParagraphDatabaseError,
} from './book-database.js';
