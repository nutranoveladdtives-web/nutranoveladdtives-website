import { defineCliConfig } from 'sanity/cli';
import { projectId, dataset } from './env';

export default defineCliConfig({
  api: { projectId, dataset },
  studioHost: 'nutranovel',
  deployment: { appId: 'nonu8w5ricw349brcuom0wy4' },
});
