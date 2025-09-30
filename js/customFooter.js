// Create a class for the element

class PageFooter extends HTMLElement {
    constructor() {
        // Always call super first in constructor
        super();
        const tempalte = `<footer id="contact" class="footer flex justify-center align-center flex-column">
        <span>www.ProductsWatchers.com</span>
        <span>&copy;&nbsp;2020&nbsp;All Rights Reserved</span>
        <span>
          <a href="/terms-of-service.html" title="terms of service">Terms of Service</a> |
          <a href="/privacy-policy.html" title="read our privacy policy">Privacy Policy</a> |
          <a href="/disclaimer.html" title="disclaimer">Diaclaimer</a>
        </span>
        <div>
          ProductsWatchers.com uses cookies to make sure our users get the best
          experience. by using ProductsWatchers.com you agree to our use of
          cookies.
          <a href="/privacy-policy.html" target="_blank" title="privacy policy">privacy policy</a>
        </div>
        <div>
          Health Disclaimer:
          This product is not intended to diagnose, treat, cure, or prevent any disease.
          Results may vary.
          This information does not constitute medical advice and it should not be relied upon as such. Consult with your
          doctor before modifying your regular medical regime.
        </div>
        <div class="footer-filler"></div>
      </footer>`

      const style = document.createElement('style');
  
      style.textContent = `
      .footer {
        padding: 10px;
        width: 100%;
        background-color: #444;
        color: white;
        line-height: 25px;
      }
      
      .footer a {
        color: white;
      }
      
      .footer span:last-child() {
        font-size: 12px;
      }
      
      .footer div {
        text-align: center;
        max-width: 800px;
        margin-top: 10px;
      }

      .footer-filler {
        height: 100px;
        background-color: #444;
      }
      
      `;
  

        
        this.innerHTML = tempalte;
        document.body.appendChild(style);
    }
}

// Define the new element
customElements.define('page-footer', PageFooter);