import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Tableau de bord</h1>
        <div className="user-info">
          {user?.avatar && (
            <img
              src={user.avatar}
              alt="Avatar"
              className="user-avatar"
            />
          )}
          <span className="user-name">
            {user?.prenom} {user?.nom}
          </span>
          <button onClick={handleLogout} className="logout-button">
            Déconnexion
          </button>
        </div>
      </header>

      <main className="dashboard-main">
        <div className="welcome-card">
          <h2>Bienvenue, {user?.prenom} !</h2>
          <p>Vous êtes maintenant connecté à votre compte.</p>
        </div>

        <div className="info-grid">
          <div className="info-card">
            <h3>Informations du compte</h3>
            <div className="info-item">
              <span className="info-label">Email:</span>
              <span className="info-value">{user?.email}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Rôle:</span>
              <span className="info-value">{user?.role_display}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Inscrit le:</span>
              <span className="info-value">
                {user?.created_at && new Date(user.created_at).toLocaleDateString('fr-FR')}
              </span>
            </div>
            <div className="info-item">
              <span className="info-label">Statut:</span>
              <span className={`status-badge ${user?.is_active ? 'active' : 'inactive'}`}>
                {user?.is_active ? 'Actif' : 'Inactif'}
              </span>
            </div>
          </div>

          <div className="info-card">
            <h3>Actions rapides</h3>
            <div className="quick-actions">
              <button className="action-button">
                Modifier le profil
              </button>
              <button className="action-button">
                Changer le mot de passe
              </button>
              <button className="action-button">
                Paramètres
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
