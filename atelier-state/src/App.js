import React, { Component } from 'react';
import PersonProfile from './PersonProfile';
import './App.css';

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      personne: {
        fullName: 'Kouassi Aya Marie',
        bio: 'Développeuse web passionnée basée à Abidjan. Spécialisée en React et Node.js, elle contribue à des projets innovants en Côte d\'Ivoire.',
        imgSrc: 'https://i.pravatar.cc/150?img=47',
        profession: 'Développeuse Full-Stack',
      },
      montre: false,
      secondes: 0,
    };
    this.intervalId = null;
  }

  componentDidMount() {
    this.intervalId = setInterval(() => {
      this.setState((prev) => ({ secondes: prev.secondes + 1 }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.intervalId);
  }

  toggleMontre = () => {
    this.setState((prev) => ({ montre: !prev.montre }));
  };

  render() {
    const { personne, montre, secondes } = this.state;

    return (
      <div className="app-container">
        <h1>Checkpoint — Composant Classe</h1>

        <p className="timer">
          ⏱ Temps depuis le montage : <strong>{secondes}s</strong>
        </p>

        <button className="toggle-btn" onClick={this.toggleMontre}>
          {montre ? 'Masquer le profil' : 'Afficher le profil'}
        </button>

        {montre && <PersonProfile personne={personne} />}
      </div>
    );
  }
}

export default App;