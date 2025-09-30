// Create a class for the element

class SocialShare extends HTMLElement {
  constructor() {
    // Always call super first in constructor
    super();
    const pageUrl = location.href.replace(/^(?:\/\/|[^/]+)*\//, 'https://www.productswatchers.com/');
    const postTitle = document.querySelector('h1').innerText;
    const twitterText = this.getAttribute('twitter-text') || postTitle;
    const pintrestText = this.getAttribute('pinterest-text') || postTitle;
    
    const tempalte = `<div class="social-share-container">
        <a class="fb-share"
          href="https://www.facebook.com/sharer/sharer.php?u=${pageUrl}"
          target="_blank" rel="noreferrer" title="share ${postTitle} on facebook">
          <i class="fab fa-facebook-f"></i>
          <span>facebook</span>
        </a>
        <a class="twitter-share"
          href="https://twitter.com/share?hashtags=${twitterText}&text=${twitterText}&url=${pageUrl}"
          target="_blank" rel="noreferrer" title="share ${postTitle} on twitter">
          <i class="fab fa-twitter"></i>
          <span>twitter</span>
        </a>
        <a class="pinterest-share"
          href="http://pinterest.com/pin/create/button/?url=${pageUrl}&description=${pintrestText}"
          target="_blank" rel="noreferrer" title="share ${postTitle} on pinterest">
          <i class="fab fa-pinterest-p"></i>
          <span>pinterest</span>
        </a>
      </div>`

    const style = document.createElement('style');

    style.textContent = `.social-share-container {
        display: flex;
    }
    
    .social-share-container a {
        display: flex;
        justify-content: center;
        align-items: center;
        transition: transform ease-in-out 0.1s;
    }
    
    .social-share-container a:hover {
        transform: translateY(-5px);
    }
    
    .social-share-container .fab {
        margin-right: 5px;
    }
    
    .fb-share {
        color: white;
        background-color: rgb(59, 89, 152);
        padding: 10px;
        cursor: pointer;
    }
    
    .twitter-share {
        color: white;
        background-color: #2488f0;
        padding: 10px;
        cursor: pointer;
        margin-left: 5px;
    }
    
    .pinterest-share {
        color: white;
        background-color: rgb(203, 32, 39);
        padding: 10px;
        cursor: pointer;
        margin-left: 5px;
    }
    
    @media (max-width: 740px) {
        .social-share-container span {
            display: none;
        }
    
        .social-share-container a {
            width: 50px;
            height: 50px;
        }
    
        .social-share-container .fab {
            margin-right: 0;
        }
    }`;



    this.innerHTML = tempalte;
    document.body.appendChild(style);

    this.getAttributeNames().forEach((attr) => {
      this.removeAttribute(attr);
    });
  }
}

// Define the new element
customElements.define('social-share', SocialShare);