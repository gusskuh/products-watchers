// Create a class for the element

class CustomScheme extends HTMLElement {
  constructor() {
    // Always call super first in constructor
    super();
    const baseUrl = 'https://www.productswatchers.com/';
    const pageUrl = location.href.replace(/^(?:\/\/|[^/]+)*\//, baseUrl);
    const postTitle = document.querySelector('h1').innerText;
    const relImgUrl = this.getAttribute('rel-img-url');
    const description = this.getAttribute('description');

    const tempalte = `
    <div itemtype="http://schema.org/Product" itemscope>
      <meta itemprop="mpn" content="${postTitle}" />
      <meta itemprop="name" content="${postTitle}" />
      <link itemprop="image" href="${baseUrl}${relImgUrl}" />
      <meta itemprop="description"
        content="${description}" />
      <div itemprop="offers" itemtype="http://schema.org/Offer" itemscope>
        <link itemprop="url" href="${pageUrl}" />
        <meta itemprop="availability" content="https://schema.org/InStock" />
        <meta itemprop="priceCurrency" content="USD" />
        <meta itemprop="price" content="37" />
        <meta itemprop="priceValidUntil" content="2020-11-21" />
        <div itemprop="seller" itemtype="http://schema.org/Organization" itemscope>
          <meta itemprop="name" content="ProductsWatchers.com" />
        </div>
      </div>
      <div itemprop="aggregateRating" itemtype="http://schema.org/AggregateRating" itemscope>
        <meta itemprop="reviewCount" content="91" />
        <meta itemprop="ratingValue" content="4.7" />
      </div>
      <div itemprop="review" itemtype="http://schema.org/Review" itemscope>
        <div itemprop="author" itemtype="http://schema.org/Person" itemscope>
          <meta itemprop="name" content="ProductsWatchers.com staff" />
        </div>
        <div itemprop="reviewRating" itemtype="http://schema.org/Rating" itemscope>
          <meta itemprop="ratingValue" content="4.6" />
          <meta itemprop="bestRating" content="5" />
        </div>
      </div>
      <meta itemprop="sku" content="${postTitle}" />
      <div itemprop="brand" itemtype="http://schema.org/Brand" itemscope>
        <meta itemprop="name" content="ProductsWatchers.com" />
      </div>
    </div>`;

    this.innerHTML = tempalte;

    this.getAttributeNames().forEach((attr) => {
      this.removeAttribute(attr);
    });


  }
}

// Define the new element
customElements.define('custom-scheme', CustomScheme);