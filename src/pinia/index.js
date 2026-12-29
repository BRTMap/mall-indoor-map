//
export * from './stores/appStore';
export * from './stores/collectionStore';

// create Pinia instance
import { createPinia } from 'pinia';
// export the Pinia instance as the default export
export default createPinia();
