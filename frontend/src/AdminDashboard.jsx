
import { useState } from 'react'
import './AdminDashboard.css'

const donnees = [
  { id: 1, adresse: 'Hay Mohammadi', categorie: 'Plastique', statut: 'En attente' },
  { id: 2, adresse: 'Talborjt', categorie: 'Déchets ménagers', statut: 'En cours' },
  { id: 3, adresse: 'Founty', categorie: 'Verre', statut: 'Traité' },
  { id: 4, adresse: 'Dakhla', categorie: 'Plastique', statut: 'En attente' },
  { id: 5, adresse: 'Anza', categorie: 'Déchets ménagers', statut: 'En cours' },
  { id: 6, adresse: 'Tilila', categorie: 'Verre', statut: 'Traité' },
]

function AdminDashboard() {
  const [signalements, setSignalements] = useState(donnees)
  const [recherche, setRecherche] = useState('')
  const [filtre, setFiltre] = useState('Tous')
  const [page, setPage] = useState(1)

  const parPage = 4

  const resultats = signalements.filter((s) => {
    const correspondRecherche =
      s.adresse.toLowerCase().includes(recherche.toLowerCase()) ||
      s.categorie.toLowerCase().includes(recherche.toLowerCase())

    const correspondStatut =
      filtre === 'Tous' || s.statut === filtre

    return correspondRecherche && correspondStatut
  })

  const totalPages = Math.max(1, Math.ceil(resultats.length / parPage))
  const affiches = resultats.slice(
    (page - 1) * parPage,
    page * parPage
  )

  function supprimer(id) {
    setSignalements(signalements.filter((s) => s.id !== id))
  }

  return (
    <div className="dashboard">

      <aside className="sidebar">
        <h2>🌿 EcoClean</h2>
        <p className="side-label">MENU PRINCIPAL</p>

        <a className="active" href="#dashboard">▦ Tableau de bord</a>
        <a href="#signalements">📋 Signalements</a>
        <a href="#agents">👷 Agents</a>
        <a href="#categories">♻️ Catégories</a>
        <a href="#zones">📍 Zones</a>
        <a href="#statistiques">📊 Statistiques</a>

        <div className="admin-profile">
          <div className="avatar">A</div>
          <div>
            <strong>Administrateur</strong>
            <small>EcoClean Agadir</small>
          </div>
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <h1>Tableau de bord</h1>
            <p>Bienvenue dans votre espace d'administration.</p>
          </div>
          <span className="admin-badge">Administrateur</span>
        </header>

        <section className="stat-grid">
          <div className="dashboard-stat">
            <span>📋</span>
            <p>Total signalements</p>
            <h2>{signalements.length}</h2>
          </div>

          <div className="dashboard-stat">
            <span>⏳</span>
            <p>En attente</p>
            <h2>{signalements.filter(s => s.statut === 'En attente').length}</h2>
          </div>

          <div className="dashboard-stat">
            <span>🚛</span>
            <p>En cours</p>
            <h2>{signalements.filter(s => s.statut === 'En cours').length}</h2>
          </div>

          <div className="dashboard-stat">
            <span>✅</span>
            <p>Traités</p>
            <h2>{signalements.filter(s => s.statut === 'Traité').length}</h2>
          </div>
        </section>

        <section className="reports-section" id="signalements">
          <div className="reports-heading">
            <div>
              <h2>Gestion des signalements</h2>
              <p>Consultez et gérez les signalements des citoyens.</p>
            </div>
            <button className="add-button" onClick={() => alert('Le formulaire sera ajouté dans la prochaine étape.')}>
              + Nouveau signalement
            </button>
          </div>

          <div className="filters">
            <input
              type="text"
              placeholder="Rechercher une adresse ou catégorie..."
              value={recherche}
              onChange={(e) => {
                setRecherche(e.target.value)
                setPage(1)
              }}
            />

            <select
              value={filtre}
              onChange={(e) => {
                setFiltre(e.target.value)
                setPage(1)
              }}
            >
              <option value="Tous">Tous les statuts</option>
              <option value="En attente">En attente</option>
              <option value="En cours">En cours</option>
              <option value="Traité">Traité</option>
            </select>
          </div>

          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Adresse</th>
                  <th>Catégorie</th>
                  <th>Statut</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {affiches.map((s) => (
                  <tr key={s.id}>
                    <td>#{s.id}</td>
                    <td>{s.adresse}</td>
                    <td>{s.categorie}</td>
                    <td>
                      <span className={`status ${s.statut === 'Traité' ? 'done' : s.statut === 'En cours' ? 'progress' : 'waiting'}`}>
                        {s.statut}
                      </span>
                    </td>
                    <td>
                      <button className="delete-button" onClick={() => supprimer(s.id)}>
                        Supprimer
                      </button>
                    </td>
                  </tr>
                ))}

                {affiches.length === 0 && (
                  <tr>
                    <td colSpan="5">Aucun signalement trouvé.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="pagination">
            <span>{resultats.length} résultat(s)</span>
            <div>
              <button disabled={page === 1} onClick={() => setPage(page - 1)}>
                Précédent
              </button>
              <span>Page {page} / {totalPages}</span>
              <button disabled={page >= totalPages} onClick={() => setPage(page + 1)}>
                Suivant
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default AdminDashboard
