import "../styles/home.css";

export default function About() {
  return (
    <main className="container about">
      <h1>À propos</h1>

      <div className="card about-card">
        <p>
          FIFA Manager est une application web destinée à une fédération de football.
          Elle centralise la gestion des compétitions de la saison : championnats,
          clubs, joueurs et matchs.
        </p>
        <p>
          Les administrateurs peuvent consulter les informations, ajouter et modifier
          les équipes, gérer les effectifs, programmer les rencontres et enregistrer
          les scores une fois les matchs terminés.
        </p>
      </div>

      <section className="about-section" aria-labelledby="about-tech-title">
        <h2 id="about-tech-title" className="section-title">Technologies</h2>
        <ul className="about-tech-chips">
          <li>React 18</li>
          <li>Redux</li>
          <li>Redux Thunk</li>
          <li>React Router</li>
          <li>HTML et CSS</li>
        </ul>
      </section>

      <section className="about-section" aria-labelledby="about-features-title">
        <h2 id="about-features-title" className="section-title">Fonctionnalités</h2>
        <ol className="about-timeline">
          <li className="about-timeline-item">
            <span className="about-timeline-num" aria-hidden="true">01</span>
            <div className="about-timeline-content">
              <h3>Championnats</h3>
              <p>Créer, modifier et consulter les ligues et leurs statistiques.</p>
            </div>
          </li>
          <li className="about-timeline-item">
            <span className="about-timeline-num" aria-hidden="true">02</span>
            <div className="about-timeline-content">
              <h3>Clubs</h3>
              <p>Gérer les équipes, leur logo, leur ville et leur championnat.</p>
            </div>
          </li>
          <li className="about-timeline-item">
            <span className="about-timeline-num" aria-hidden="true">03</span>
            <div className="about-timeline-content">
              <h3>Joueurs</h3>
              <p>Suivre l’effectif de chaque club : poste, âge et numéro de maillot.</p>
            </div>
          </li>
          <li className="about-timeline-item">
            <span className="about-timeline-num" aria-hidden="true">04</span>
            <div className="about-timeline-content">
              <h3>Matchs</h3>
              <p>Programmer les rencontres et enregistrer scores et buteurs.</p>
            </div>
          </li>
          <li className="about-timeline-item">
            <span className="about-timeline-num" aria-hidden="true">05</span>
            <div className="about-timeline-content">
              <h3>Authentification</h3>
              <p>Inscription, connexion et déconnexion des administrateurs.</p>
            </div>
          </li>
        </ol>
      </section>


    </main>
  );
}