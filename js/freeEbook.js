// Create a class for the element

class FreeEbook extends HTMLElement {
    constructor() {
        // Always call super first in constructor
        super();
        const tempalte = `  <div class="modal-bg">
        <div class="modal-body">
          <div class="details-container">
            <div class="modal-header">
              <button onclick="closeModal()">×</button>
              <div class="modal-image-container">
                <div class="flex flex-column justify-center align-center">
                  <h2>Get Your Free Diet Ebook Today!</h2>
                  <div>Subscribe to get your free ebook, plus timely</div>
                  <div>diet and nutrition news blog posts and PDFs:</div>
                </div>
                <img src="./img/30minmedi.jpg" alt="custom keto diet review related ebook" />
              </div>
            </div>
            <form class="modal-main" onsubmit="sendDetails(event)">
              <div class="form-warning missing">
                There are still some missing fields!
              </div>
              <div class="form-warning failed">
                Something went wrong Please try again!
              </div>
              <div class="modal-footer flex justify-center align-center">
                <div class="">
                  <input type="email" id="form2" class="user-email" placeholder="Your Email" />
                </div>
                <button type="submit" class="form-button">
                  Send <i class="fas fa-paper-plane-o ml-1"></i>
                  <div class="wave"></div>
                </button>
              </div>
            </form>
            <div class="lds-ellipsis">
              <div></div>
              <div></div>
              <div></div>
              <div></div>
            </div>
            <div class="success">
              <p>Success! We will send your eBook shortly!</p>
              <div>*If you dont see the email check your 'other'/'spam' folder.</div>
            </div>
          </div>
        </div>
      </div>`

        this.innerHTML = tempalte;
    }
}

// Define the new element
customElements.define('free-ebook', FreeEbook);