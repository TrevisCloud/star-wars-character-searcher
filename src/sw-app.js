import { LitElement, html, css } from 'lit';
import { searchCharacters } from './services/swapi-service.js';
import './components/search-bar.js';
import './components/character-list.js';
import './components/character-profile.js';

export class SwApp extends LitElement {
  static properties = {
    characters: { type: Array },
    selectedCharacter: { type: Object },
    loading: { type: Boolean },
    error: { type: String },
    hasSearched: { type: Boolean }
  };

  static styles = css`
    :host {
      display: block;
      max-width: 600px;
      margin: 0 auto;
      padding: 1rem;
      font-family: system-ui, sans-serif;
    }

    h1 {
      text-align: center;
      color: #333;
    }

    search-bar {
      margin-bottom: 1rem;
    }

    character-profile {
      margin-bottom: 1rem;
    }

    .loading {
      text-align: center;
      padding: 1rem;
      color: #666;
    }

    .spinner {
      display: inline-block;
      width: 20px;
      height: 20px;
      border: 2px solid #ccc;
      border-top-color: #333;
      border-radius: 50%;
      animation: spin 1s linear infinite;
      margin-right: 0.5rem;
      vertical-align: middle;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    .error {
      padding: 1rem;
      background-color: #fee;
      border: 1px solid #fcc;
      border-radius: 4px;
      color: #c00;
    }

    .no-results {
      text-align: center;
      padding: 1rem;
      color: #666;
    }
  `;

  constructor() {
    super();
    this.characters = [];
    this.selectedCharacter = null;
    this.loading = false;
    this.error = '';
    this.hasSearched = false;
  }

  render() {
    return html`
      <h1>Star Wars Character Searcher</h1>

      <search-bar @search="${this._onSearch}"></search-bar>

      ${this.selectedCharacter ? html`
        <character-profile
          .character="${this.selectedCharacter}"
          @close-profile="${this._onCloseProfile}"
        ></character-profile>
      ` : ''}

      ${this.loading ? html`
        <div class="loading">
          <span class="spinner"></span>
          Loading...
        </div>
      ` : ''}

      ${this.error ? html`
        <div class="error" role="alert">${this.error}</div>
      ` : ''}

      ${!this.loading && !this.error && this.hasSearched && this.characters.length === 0 ? html`
        <div class="no-results">No characters found.</div>
      ` : ''}

      ${!this.loading && this.characters.length > 0 ? html`
        <character-list
          .characters="${this.characters}"
          @character-selected="${this._onCharacterSelected}"
        ></character-list>
      ` : ''}
    `;
  }

  async _onSearch(e) {
    const query = e.detail.query.trim();

    if (!query) {
      this.characters = [];
      this.hasSearched = false;
      this.error = '';
      return;
    }

    this.loading = true;
    this.error = '';
    this.hasSearched = true;

    try {
      this.characters = await searchCharacters(query);
    } catch (err) {
      this.error = 'Failed to fetch characters. Please try again.';
      this.characters = [];
    } finally {
      this.loading = false;
    }
  }

  _onCharacterSelected(e) {
    this.selectedCharacter = e.detail.character;
  }

  _onCloseProfile() {
    this.selectedCharacter = null;
  }
}

customElements.define('sw-app', SwApp);
