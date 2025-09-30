// Create a class for the element

class MetaTags extends HTMLElement {
  constructor() {
    // Always call super first in constructor
    super();
    const baseUrl = 'https://www.productswatchers.com/';
    const pageUrl = location.href.replace(/^(?:\/\/|[^/]+)*\//, baseUrl);
    const postTitle = document.querySelector('h1').innerText;
    const relImgUrl = this.getAttribute('rel-img-url');
    const ogDesc = this.getAttribute('og-desc');
    const description = this.getAttribute('description');
    const twitterDescription = this.getAttribute('twitter-description');

    const tempalte = `
    <!-- social OG tags -->
    <meta property="og:title" content="${postTitle}" />
    <meta property="og:type" content="article" />
    <meta property="og:image" content="${baseUrl}${relImgUrl}" />
    <meta property="og:description"
      content="${ogDesc}" />
    <meta property="og:url" content="${pageUrl}" />
    <meta name="description"
      content="${description}" />
    <meta property="og:site_name" content="ProductsWatchers.com" />
    <!-- twitter card -->
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:site" content="productswatchers.com">
    <meta name="twitter:title" content="${postTitle}">
    <meta name="twitter:description"
      content="${twitterDescription}">
    <meta name="twitter:image" content="${baseUrl}${relImgUrl}">
    <title>${postTitle}</title>`;

    this.innerHTML = tempalte;

    this.getAttributeNames().forEach((attr) => {
      this.removeAttribute(attr);
    });


  }
}

// Define the new element
customElements.define('meta-tags', MetaTags);