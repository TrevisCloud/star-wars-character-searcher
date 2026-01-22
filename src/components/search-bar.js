import { LitElement, html, css } from 'lit';

export class SearchBar extends LitElement {
  static properties = {
    value: { type: String }
  };

  static styles = css`
    :host {
      display: block;
    }

    input {
      width: 100%;
      padding: 0.75rem;
      font-size: 1rem;
      border: 1px solid #ccc;
      border-radius: 4px;
      box-sizing: border-box;
    }

    input:focus {
      outline: none;
      border-color: #0066cc;
    }
  `;

  constructor() {
    super();
    this.value = '';
  }

  render() {
    return html`
      <input
        type="text"
        placeholder="Search for a character..."
        .value="${this.value}"
        @input="${this._onInput}"
        aria-label="Search for Star Wars characters"
      />
    `;
  }

  _onInput(e) {
    this.value = e.target.value;
    this.dispatchEvent(new CustomEvent('search', {
      detail: { query: this.value },
      bubbles: true,
      composed: true
    }));
  }
}

customElements.define('search-bar', SearchBar);
