### Introduzione Corso Base React - Lacerba.io

### Cos'è React?
React è una libreria JavaScript open source sviluppata da Meta, utilizzata per costruire interfacce utente (UI) interattive e dinamiche. Il suo approccio principale si basa sulla creazione di **componenti**: piccoli blocchi di codice riutilizzabili che, una volta combinati, formano l'intera applicazione. Grazie al *Virtual DOM*, React garantisce prestazioni elevate aggiornando solo le parti della pagina che cambiano realmente, rendendo l'esperienza di navigazione fluida e veloce.

---

### 01 - Setup Locale (Windows)
- **Node.js**: v24.13.0
- **NPM**: v11.6.2

##### Estensioni VSCode
- **ES7+ React/Redux/React-Native snippets**: per velocizzare la scrittura dei componenti.
- **Auto Rename Tag**: per rinominare automaticamente i tag HTML/JSX.
- **Prettier**: per la formattazione automatica del codice.

##### Comandi Base
- `npx create-react-app nomeprogetto` (metodo classico).
- `npm create vite@latest nome-progetto` (metodo moderno/consigliato).
- `npm start`: per avviare il server di sviluppo (localhost:3000).

---

### 02 - Struttura e Logica

##### Regole Fondamentali del JSX
Per scrivere codice che React possa interpretare, devi seguire queste regole:
1.  **Singolo elemento genitore**: Ogni componente deve restituire un solo nodo radice (es. un unico `<div>` o `<section>`).
2.  **camelCase**: Gli attributi HTML si scrivono in camelCase (es. `fontSize` invece di `font-size`).
3.  **className**: Si usa `className` al posto di `class` perché quest'ultima è una parola riservata di JavaScript.
4.  **Chiusura tag**: Ogni elemento deve essere chiuso (tag di chiusura `<div></div>` o self-closing `<img />`).

---

##### Struttura del Progetto (Separazione delle responsabilità)
- **`index.js`**: Punto di ingresso principale, renderizza il componente `App` nella pagina HTML.
- **`App.js`**: Motore logico che importa i dati e assembla i componenti tramite il metodo `.map()`.
- **`bookData.js`**: Archivio (database locale) che contiene l'array di oggetti con le informazioni dei libri.
- **`index.css`**: Stili globali e reset del browser (`* { box-sizing: border-box; }`).
- **`App.css`**: Stili specifici per il layout dei componenti (es. Flexbox, ombre, animazioni hover).

---

##### Concetti Chiave
- **Mapping Dinamico**: Utilizzo di `.map()` per generare liste di componenti in base ai dati, garantendo scalabilità.
- **Gestione Immagini**: Le immagini locali vanno salvate in `public/images` e richiamate con il percorso `/images/nome.jpg`.
- **Styling Professionale**: Separazione tra globale (`index.css`) e locale (`App.css`) per un design coerente.

#### Template Base Esempio (React 18+)

##### index.js
```javascript
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);