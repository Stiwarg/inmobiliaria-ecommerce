# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is currently not compatible with SWC. See [this issue](https://github.com/vitejs/vite-plugin-react/issues/428) for tracking the progress.

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from "eslint-plugin-react-x";
import reactDom from "eslint-plugin-react-dom";

export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs["recommended-typescript"],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

---

inmobiliaria-ecommerce/
├── frontend/ # Proyecto React (UI)
│ ├── src/
│ │ ├── api/ # Queries y mutations GraphQL
│ │ │ └── properties.js
│ │ │ └── auth.js
│ │ │
│ │ ├── components/ # Componentes reutilizables
│ │ │ ├── Navbar.jsx
│ │ │ ├── Footer.jsx
│ │ │ ├── PropertyCard.jsx
│ │ │ ├── PropertyFilter.jsx
│ │ │ └── Loader.jsx
│ │ │
│ │ ├── context/ # Estado global (AuthContext, favoritos, etc.)
│ │ │ └── AuthContext.jsx
│ │ │
│ │ ├── graphql/ # Definición de queries y mutations (GraphQL)
│ │ │ ├── queries/
│ │ │ │ └── GET_PROPERTIES.js
│ │ │ │ └── GET_PROPERTY_DETAIL.js
│ │ │ ├── mutations/
│ │ │ │ └── LOGIN_USER.js
│ │ │ │ └── REGISTER_USER.js
│ │ │ └── client.js # Configuración Apollo Client
│ │ │
│ │ ├── hooks/ # Custom hooks
│ │ │ └── useAuth.js
│ │ │ └── useProperties.js
│ │ │
│ │ ├── pages/ # Vistas principales
│ │ │ ├── Home.jsx
│ │ │ ├── PropertyDetail.jsx
│ │ │ ├── Login.jsx
│ │ │ └── Register.jsx
│ │ │
│ │ ├── routes/ # Configuración de React Router
│ │ │ └── AppRouter.jsx
│ │ │
│ │ ├── styles/ # Estilos globales
│ │ │ └── globals.css
│ │ │
│ │ └── utils/ # Funciones de ayuda (formatPrice, etc.)
│ │ └── formatPrice.js
│ │
│ ├── package.json
│ └── vite.config.js (o config CRA)
│
└── backend/ # Proyecto Strapi
├── api/ # Modelos de Strapi (Property, User, etc.)
│ ├── property/
│ │ ├── controllers/
│ │ ├── models/
│ │ └── services/
│ └── user/
│
├── config/ # Configuración de DB, plugins, middlewares
│ ├── database.js # Configuración MySQL
│ └── plugins.js # Activar GraphQL
│
├── extensions/ # Personalizaciones del backend
│
├── public/ # Archivos públicos (subidas de imágenes)
│
├── package.json
└── server.js
