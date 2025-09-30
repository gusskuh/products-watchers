// Create a class for the element

class MobileMenu extends HTMLElement {
    constructor() {
        // Always call super first in constructor
        super();
        const tempalte = `<div class="mobile-menu flex-column justify-center align-center">
        <a href="./index.html#home" onclick="show()" title="go to home page mobile">
          <h2>Home</h2>
        </a>
        <a href="./index.html#about" onclick="show()" title="go to about section mobile">
          <h2>About</h2>
        </a>
        <a href="./index.html#contact" onclick="show()" title="go to contact section mobile">
          <h2>Contact</h2>
        </a>
      </div>`

      const style = document.createElement('style');
        this.innerHTML = tempalte;
    }
}

// Define the new element
customElements.define('mobile-menu', MobileMenu);