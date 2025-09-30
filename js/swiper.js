let cardsData = [
  {
    title: 'Cinderella Solution Review',
    url: 'the-cinderella-solution-review.html',
    imgUrl: 'cinderella-solution-review.jpg'
  },
  {
    title: 'Lose 2kg in a week',
    url: 'lose-2kg-a-week.html',
    imgUrl: 'lose-2kg-a-week.jpg'
  },
  {
    title: 'Custom Keto Diet Review',
    url: 'custom-keto-diet-review.html',
    imgUrl: 'Custom-Keto-Diet.jpg'
  },
  {
    title: 'Okinawa Flat Belly Tonic Review',
    url: 'okinawa-flat-belly-tonic.html',
    imgUrl: 'okinawa1.jpg'
  },
  {
    title: 'Manifestation Magic Review',
    url: 'manifestation-magic-review.html',
    imgUrl: 'manifestation-magic-review.jpg'
  },
  {
    title: 'Leptitox Review',
    url: 'leptitox-review.html',
    imgUrl: 'leptitox-review.jpg'
  },
  {
    title: '10 minutes workout a day',
    url: '10-mins-workout.html',
    imgUrl: '10-min-workout.jpg'
  },
  {
    title: 'health benefits of drinking water',
    url: 'health-benefits-of-drinking-water-with-lemon.html',
    imgUrl: 'water-lemon1.jpg'
  },
  {
    title: '10 health benefits of parsley',
    url: '10-health-benefits-of-parsley.html',
    imgUrl: 'parsley1.jpg'
  },
  {
    title: 'Health risks of sugar consumption',
    url: 'health-risks-of-consuming-sugar.html',
    imgUrl: 'health-risks-of-consuming-sugar-1.jpg'
  },
  {
    title: 'Okinawa Flat Belly Tonic Review',
    url: 'okinawa-flat-belly-tonic.html',
    imgUrl: 'okinawa1.jpg'
  },
]

let carsStr = '';

cardsData = [...cardsData, ...cardsData, ...cardsData];

cardsData.forEach((card) => {
  carsStr += `<div class="box flex align-center swiper-card">
  <div class="box-text">
  <div class=swiper-card-footer>
    <h4>${card.title}</h4>
    <a href="${card.url}" class="btn-small"
      >Read More</a>
    </div> 
  </div>
  <a href="${card.url}">
    <img
      class="product-img"
      src="./img/${card.imgUrl}"
      alt="${card.title}"
      title="${card.title}"
    />
  </a>
</div>`
});
var moveTo;
let isSpeedFlag = false;
const elSwiperCont = document.querySelector('.swiper-container');
let centeredIndex = Math.floor(cardsData.length / 2);
if (elSwiperCont) {
  elSwiperCont.innerHTML = carsStr;
}
var cards = document.querySelectorAll('.swiper-card');


function moveSwiper(direction) {
  if (isSpeedFlag) {
    return;
  }
  isSpeedFlag = true;

  setTimeout(() => {
    isSpeedFlag = false;
  }, 500)

  moveTo = direction === 'left' ? cards[0].clientWidth + 16 : -(cards[0].clientWidth + 16);

  if (centeredIndex >= cardsData.length - 2 && direction === 'right') {
    return;
  } else if (centeredIndex <= 2 && direction === 'left') {
    return;
  } else {
    renderCards(false, direction);
  }

}

function renderCards(shouldRerender, direction) {

  let firstCard = cards[1];

  if (direction === 'left') {
    centeredIndex--;
  } else {
    centeredIndex++;
  }

  firstCard.ontransitionend = () => {
    if (shouldRerender && elSwiperCont) {
      elSwiperCont.innerHTML = carsStr;
      cards = document.querySelectorAll('.swiper-card');
    };
  }
  cards.forEach((card) => {
    if (!card.style.transform) {
      card.style.transform = 'translateX(' + moveTo + 'px)';
    } else {
      const numsFromString = (+(card.style.transform.match(/-|[0-9]/g).join('')));
      let transformNum = numsFromString + moveTo;
      card.style.transform = 'translateX(' + transformNum + 'px)';
    }
  })
}
