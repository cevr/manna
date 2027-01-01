/** The app's store over One 3's key-value database. */

import { Database } from 'one/database';

import { storeOn } from '../state/store';

export const store = storeOn((options) => Database.openKeyValue(options));
