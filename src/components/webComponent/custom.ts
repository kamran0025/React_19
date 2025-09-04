import type { FC } from "react";

const MyButton = "my-button";

class MyButtonComponent extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }
  connectedCallback() {
    const button = document.createElement("button");
    const label = this.getAttribute("label");
    button.textContent = label || "Click Me";
    button.addEventListener("click", () => {
      const payload = new CustomEvent("buttonClick", {
        bubbles: true,
        composed: true,
      });
      this.dispatchEvent(payload);
    });

    if (this.shadowRoot) {
      this.shadowRoot.appendChild(button);
    }
  }
}

customElements.define(MyButton, MyButtonComponent);

type MyCustomElementProps = {
  label: string;
  onbuttonClick: () => void;
};

export const MyCustomComponent =
  MyButton as unknown as FC<MyCustomElementProps>;

export default MyCustomComponent;
