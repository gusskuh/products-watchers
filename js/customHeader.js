// Create a class for the element

class PageHeader extends HTMLElement {
    constructor() {
        // Always call super first in constructor
        super();
        const tempalte = `<div class="header-container container flex align-center">
        <div class="flex align-center">
          <span>
            <a href="/index.html" title="go to home page">
              <i class="fas fa-wave-square"></i>
            </a>
          </span>
          <span class="site-headline">ProductsWatchers.com</span>
        </div>
        <ul class="header-menu flex">
          <li onclick="changeActive(this)">
            <a href="/index.html" title="go to home page">Home</a>
            <div class="border"></div>
          </li>
          <li onclick="changeActive(this)">
            <a href="/index.html#contact" title="go to contact section">Contact</a>
            <div class="border"></div>
          </li>
          <li onclick="changeActive(this)">
            <a href="/index.html#about" title="go to about section">About</a>
            <div class="border"></div>
          </li>
        </ul>
        <div class="hamburger" onclick="show()">
          <span class="first-span"></span>
          <span class="second-span"></span>
          <span class="third-span"></span>
        </div>
      </div>`

      // const style = document.createElement('style');
  
        this.innerHTML = tempalte;
        // document.body.appendChild(style);
    }
}

// Define the new element
customElements.define('page-header', PageHeader);