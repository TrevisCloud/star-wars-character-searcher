import { LitElement, html, css } from 'lit';

export class CharacterProfile extends LitElement {
  static properties = {
    character: { type: Object }
  };

  static styles = css`
    :host {
      display: block;
    }

    .profile {
      padding: 1rem;
      border: 1px solid #ddd;
      border-radius: 4px;
      background-color: #f9f9f9;
    }

    h2 {
      margin: 0 0 1rem 0;
      font-size: 1.25rem;
    }

    .detail {
      margin-bottom: 0.5rem;
    }

    .label {
      font-weight: bold;
    }

    button {
      margin-top: 1rem;
      padding: 0.5rem 1rem;
      border: 1px solid #ccc;
      border-radius: 4px;
      background-color: #fff;
      cursor: pointer;
    }

    button:hover {
      background-color: #f0f0f0;
    }

    button:focus {
      outline: 2px solid #0066cc;
      outline-offset: 2px;
    }
  `;

  constructor() {
    super();
    this.character = null;
  }

  render() {
    if (!this.character) {
      return html``;
    }

    return html`
      <div class="profile" role="dialog" aria-labelledby="profile-title">
        <h2 id="profile-title">${this.character.name}</h2>
        <div class="detail">
          <span class="label">Birth Year:</span> ${this.character.birth_year}
        </div>
        <div class="detail">
          <span class="label">Gender:</span> ${this.character.gender}
        </div>
        <button @click="${this._onClose}">Close</button>
      </div>
    `;
  }

  _onClose() {
    this.dispatchEvent(new CustomEvent('close-profile', {
      bubbles: true,
      composed: true
    }));
  }
}

customElements.define('character-profile', CharacterProfile);
