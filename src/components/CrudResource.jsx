import { useEffect, useState } from "react";

const typeDe = (champ) =>
  ["prix", "stock", "total", "client_id"].includes(champ)
    ? "number"
    : champ === "date"
      ? "date"
      : champ === "email"
        ? "email"
        : "text";

const vide = (fields) => Object.fromEntries(fields.map((f) => [f, ""]));

export default function CrudResource({ endpoint, fields }) {
  const url = `/api/${endpoint}`;
  const [lignes, setLignes] = useState([]);
  const [form, setForm] = useState(vide(fields));
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  const lire = async () => {
    const r = await fetch(url, { headers: { Accept: "application/json" } });
    if (!r.ok) throw Error("HTTP " + r.status);
    return r.json();
  };
  const charger = async () => setLignes(await lire());

  useEffect(() => {
    let actif = true;
    lire()
      .then((data) => actif && setLignes(data))
      .catch((e) => actif && setMessage(e.message));
    return () => {
      actif = false;
    };
  }, [url]);

  function annuler() {
    setForm(vide(fields));
    setEditingId(null);
  }

  async function enregistrer(e) {
    e.preventDefault();
    try {
      const r = await fetch(editingId ? `${url}/${editingId}` : url, {
        method: editingId ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(form),
      });
      if (!r.ok) {
        const data = await r.json().catch(() => null);
        throw Error(data?.message ?? "HTTP " + r.status);
      }
      annuler();
      await charger();
      setMessage(editingId ? "Modification réussie" : "Ajout réussi");
    } catch (e) {
      setMessage(e.message);
    }
  }

  function preparer(row) {
    setEditingId(row.id);
    setForm(Object.fromEntries(fields.map((f) => [f, row[f] ?? ""])));
  }

  async function supprimer(id) {
    if (!window.confirm("Confirmer la suppression ?")) return;
    try {
      const r = await fetch(`${url}/${id}`, {
        method: "DELETE",
        headers: { Accept: "application/json" },
      });
      if (!r.ok) throw Error("HTTP " + r.status);
      await charger();
      setMessage("Suppression réussie");
    } catch (e) {
      setMessage(e.message);
    }
  }

  return (
    <>
      <form onSubmit={enregistrer}>
        {fields.map((f) => (
          <input
            key={f}
            type={typeDe(f)}
            step={f === "prix" || f === "total" ? "0.01" : undefined}
            placeholder={f}
            value={form[f]}
            onChange={(e) => setForm({ ...form, [f]: e.target.value })}
            required
          />
        ))}
        <button>{editingId ? "Modifier" : "Ajouter"}</button>
        {editingId && (
          <button type="button" onClick={annuler}>
            Annuler
          </button>
        )}
      </form>
      <p>{message}</p>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            {fields.map((f) => (
              <th key={f}>{f}</th>
            ))}
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {lignes.map((row) => (
            <tr key={row.id}>
              <td>{row.id}</td>
              {fields.map((f) => (
                <td key={f}>{row[f]}</td>
              ))}
              <td>
                <button type="button" onClick={() => preparer(row)}>
                  Modifier
                </button>
                <button type="button" onClick={() => supprimer(row.id)}>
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
