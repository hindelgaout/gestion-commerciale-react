// import { useState } from "react";
// import DataTable from "./components/DataTable";
// import { fournisseurs, articles, clients, commandes } from "./data";
// import "./App.css";
// const pages = {
//   fournisseurs: {
//     lignes: fournisseurs,
//     colonnes: [
//       { key: "id", label: "ID" },
//       { key: "nom", label: "Nom" },
//       { key: "ville", label: "Ville" },
//     ],
//   },
//   articles: {
//     lignes: articles,
//     colonnes: [
//       { key: "id", label: "ID" },
//       { key: "designation", label: "Désignation" },
//       { key: "prix", label: "Prix" },
//       { key: "stock", label: "Stock" },
//     ],
//   },
//   clients: {
//     lignes: clients,
//     colonnes: [
//       { key: "id", label: "ID" },
//       { key: "nom", label: "Nom" },
//       { key: "ville", label: "Ville" },
//       { key: "email", label: "Email" },
//     ],
//   },
//   commandes: {
//     lignes: commandes,
//     colonnes: [
//       { key: "numero", label: "N°" },
//       { key: "client", label: "Client" },
//       { key: "date", label: "Date" },
//       { key: "total", label: "Total" },
//     ],
//   },
// };
// export default function App() {
//   const [page, setPage] = useState("fournisseurs");
//   return (
//     <main>
//       <h1>Gestion commerciale</h1>
//       <nav>
//         {Object.keys(pages).map((p) => (
//           <button key={p} onClick={() => setPage(p)}>
//             {p}
//           </button>
//         ))}
//       </nav>
//       <h2>Liste des {page}</h2>
//       <DataTable {...pages[page]} />
//     </main>
//   );
// }

// import FournisseursApi from "./components/FournisseursApi";
// import "./App.css";
// export default function App() {
//   return (
//     <main>
//       <h1>Fournisseurs depuis Laravel</h1>
//       <FournisseursApi />
//     </main>
//   );
// }

// import FournisseursCrud from "./components/FournisseursCrud";
// import "./App.css";
// export default function App() {
//   return (
//     <main>
//       <h1>Gestion des fournisseurs</h1>
//       <FournisseursCrud />
//     </main>
//   );
// }

import { useState } from "react";
import CrudResource from "./components/CrudResource";
import "./App.css";

const modules = {
  fournisseurs: ["nom", "ville"],
  articles: ["designation", "prix", "stock"],
  clients: ["nom", "ville", "email"],
  commandes: ["numero", "client_id", "date", "total"],
};

export default function App() {
  const [module, setModule] = useState("fournisseurs");
  return (
    <main>
      <h1>Gestion commerciale</h1>
      <nav>
        {Object.keys(modules).map((m) => (
          <button key={m} onClick={() => setModule(m)} disabled={m === module}>
            {m}
          </button>
        ))}
      </nav>
      <h2>Gestion des {module}</h2>
      {/* key={module} : réinitialise le formulaire à chaque changement de module */}
      <CrudResource key={module} endpoint={module} fields={modules[module]} />
    </main>
  );
}
