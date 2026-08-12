import './styles.css';
import { pageTemplate } from './templates.js';
import { setupInteractions } from './interactions.js';

document.querySelector('#app').innerHTML = pageTemplate();
setupInteractions();
