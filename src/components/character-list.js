import { LitElement, html, css } from 'lit';

export class CharacterList extends LitElement {
  static properties = {
    characters: { type: Array }
  };

  static styles = css`
    :host {
      display: block;
    }

    ul {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    li {
      padding: 0.75rem;
      border: 1px solid #ddd;
      border-radius: 4px;
      margin-bottom: 0.5rem;
      cursor: pointer;
      background-color: #fff;
      transition: background-color 0.2s;
    }

    li:hover {
      background-color: #f5f5f5;
    }

    li:focus {
      outline: 2px solid #0066cc;
      outline-offset: 2px;
    }

    .name {
      font-weight: bold;
    }

    .birth-year {
      color: #666;
      font-size: 0.875rem;
    }
  `;

  constructor() {
    super();
    this.characters = [];
  }

  render() {
    return html`
      <ul role="listbox" aria-label="Character search results">
        ${this.characters.map(character => html`
          <li
            role="option"
            tabindex="0"
            @click="${() => this._onCharacterClick(character)}"
            @keydown="${(e) => this._onKeyDown(e, character)}"
          >
            <div class="name">${character.name}</div>
            <div class="birth-year">Birth Year: ${character.birth_year}</div>
          </li>
        `)}
      </ul>
    `;
  }

  _onCharacterClick(character) {
    this.dispatchEvent(new CustomEvent('character-selected', {
      detail: { character },
      bubbles: true,
      composed: true
    }));
  }

  _onKeyDown(e, character) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      this._onCharacterClick(character);
    }
  }
}

customElements.define('character-list', CharacterList);
