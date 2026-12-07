import { useEffect, useState } from "react";
import DataTable from "./DataTable";
export default function FournisseursCrud() {
  const [lignes, setLignes] = useState([]),
    [nom, setNom] = useState(""),
    [ville, setVille] = useState(""),
    [message, setMessage] = useState("");
  const charger = async () => {
    const r = await fetch("/api/fournisseurs");
    if (!r.ok) throw Error("HTTP " + r.status);
    setLignes(await r.json());
  };
  useEffect(() => {
    charger().catch((e) => setMessage(e.message));
  }, []);
  //   async function ajouter(e) {
  //     e.preventDefault();
  //     try {
  //       const r = await fetch("/api/fournisseurs", {
  //         method: "POST",
  //         headers: {
  //           "Content-Type": "application/json",
  //           Accept: "application/json",
  //         },
  //         body: JSON.stringify({ nom, ville }),
  //       });
  //       if (!r.ok) throw Error("Erreur HTTP " + r.status);
  //       setNom("");
  //       setVille("");
  //       await charger();
  //       setMessage("Fournisseur ajouté");
  //     } catch (e) {
  //       setMessage(e.message);
  //     }
  //   }
  async function enregistrer(e) {
    e.preventDefault();
    try {
      const r = await fetch(
        editingId ? `/api/fournisseurs/${editingId}` : "/api/fournisseurs",
        {
          method: editingId ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({ nom, ville }),
        },
      );
      if (!r.ok) throw Error("HTTP " + r.status);
      setNom("");
      setVille("");
      setEditingId(null);
      await charger();
      setMessage("Enregistrement réussi");
    } catch (e) {
      setMessage(e.message);
    }
  }
  const [editingId, setEditingId] = useState(null);
  function preparer(row) {
    setEditingId(row.id);
    setNom(row.nom);
    setVille(row.ville);
  }

  async function supprimer(id) {
    if (!window.confirm("Confirmer la suppression ?")) return;
    try {
      const r = await fetch(`/api/fournisseurs/${id}`, { method: "DELETE" });
      if (!r.ok) throw Error("HTTP " + r.status);
      await charger();
      setMessage("Fournisseur supprimé");
    } catch (e) {
      setMessage(e.message);
    }
  }
  const colonnes = [
    { key: "id", label: "ID" },
    { key: "nom", label: "Nom" },
    { key: "ville", label: "Ville" },
  ];
  return (
    <>
      <form onSubmit={enregistrer}>
        <input
          placeholder="Nom"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
          required
        />
        <input
          placeholder="Ville"
          value={ville}
          onChange={(e) => setVille(e.target.value)}
          required
        />
        <button>Ajouter</button>
      </form>
      <p>{message}</p>
      {/* <DataTable colonnes={colonnes} lignes={lignes} /> */}
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nom</th>
            <th>Ville</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {lignes.map((f) => (
            <tr key={f.id}>
              <td>{f.id}</td>
              <td>{f.nom}</td>
              <td>{f.ville}</td>
              <td>
                <button type="button" onClick={() => preparer(f)}>
                  Modifier
                </button>
                <button type="button" onClick={() => supprimer(f.id)}>
                  Supprimer
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
