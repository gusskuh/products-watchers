'use strict';

function onInit() {
  const docId = document.querySelector('body').id;
  let lastEdited = 1;

  switch (docId) {
    case 'cinderella':
      lastEdited = 6;
      break;
    case 'keto':
      lastEdited = 9;  
      break;
    case 'manifestation':
      lastEdited = 4;
    break;
    case 'leptitox': 
    lastEdited = 5;
    break;
  }


  let isSeenModal = false;

  let dateTo = new Date();
  dateTo.setDate(dateTo.getDate() - lastEdited);
  const dateEl = document.querySelector('.date');
  if (dateEl) {
    dateEl.innerText = dateTo.toDateString();
  }

  let menuItems = document.querySelectorAll('.border');
  menuItems[0].style.width = '100%';

  const visitSiteEl = document.querySelector('.visit-site-fixed');
  document.addEventListener('scroll', () => {
    if (visitSiteEl) {
      if (window.pageYOffset > 850) {
        visitSiteEl.style.opacity = '1';
      } else {
        visitSiteEl.style.opacity = '0';
      }
    }
  });

  setTimeout(() => {
    if (isSeenModal) return;
    isSeenModal = true;
    const modalEl = document.querySelector('.modal-bg');
    if (modalEl) {
      modalEl.style.display = 'flex';
    }
  }, 30000);
}

function closeModal() {
  document.querySelector('.modal-bg').style.display = 'none';
}

function show() {
  document.querySelector('.mobile-menu').classList.toggle('show');
  document.querySelector('.first-span').classList.toggle('rotate-first');
  document.querySelector('.second-span').classList.toggle('rotate-second');
  document.querySelector('.third-span').classList.toggle('rotate-third');
}

function changeActive(menuItem) {
  let menuItems = document.querySelectorAll('.border');
  menuItems.forEach((menuItem) => {
    menuItem.style.width = '0';
  });
  menuItem.children[1].style.width = '100%';
}

function sendDetails(event) {
  event.preventDefault();
  const userEmail = document.querySelector('.user-email').value;
  const warningEl = document.querySelector('.missing');
  const failedEl = document.querySelector('.failed');
  const loader = document.querySelector('.lds-ellipsis');
  const buttonEl = document.querySelector('.form-button');
  const successEl = document.querySelector('.success');
  const formEl = document.querySelector('form');
  
  if (userEmail) {
    loader.style.display = 'inline-block';
    formEl.style.display = 'none';
    warningEl.style.display = 'none';
    Promise.all([axios.post('https://productswatchers.firebaseio.com/productswatchers.json', {
      email: userEmail,
      date: new Date(),
      source: document.querySelector('body').id,
    }), 
    axios.post(
      'https://clientapi.benchmarkemail.com/Contact/17487231/ContactDetails',
      {
        Data: {
          Email: userEmail,
          FirstName: new Date(),
          LastName: document.querySelector('body').id,
          EmailPerm: 1,
        },
      },
      {
        headers: {
          'Content-Type': 'application/json',
          'AuthToken': '2200A4E5-D5D2-4D4A-9C26-083D49770944',
        },
      }
    )
  ]).then((results) => {
      console.log(results);
      loader.style.display = 'none';
      failedEl.style.display = 'none';
      successEl.style.display = 'block';
      formEl.style.display = 'none';
      
    }).catch((err) => {
      loader.style.display = 'none';
      failedEl.style.display = 'block';
      formEl.style.display = 'flex';
    })
  } else {
    if (warningEl) {
      warningEl.style.display = 'block';
    }
  }
}

function showOptions() {
  document.querySelector('.drop-options').style.display = 'block'
}

function hideOptions(event, el) {
  console.log(event);
  event.stopPropagation();
  document.querySelector('.form-drop input').value = el.innerText;
  document.querySelector('.drop-options').style.display = 'none';
}

function visitSite(id) {
  let url = window.location.href;
  let link;
  url = url.match(/[^?]*$/g);
  url =  url[0].replaceAll(/\W/g, '_');
  id =   '_id_' + id.replaceAll(/\W/g, '_');

    if (id.includes('keto')) {
      link = 'https://7c6c4dic4auq7q0yy5889k3n5r.hop.clickbank.net/?tid=';
    } else if (id.includes('cinderella')) {
      link = 'https://9e2e03ec6bqu2w5iwrr-jbjv02.hop.clickbank.net/?tid=';
    } else if (id.includes('magic')) {
      link = 'https://d3bc14le3aunfz3aoms5oyu9sm.hop.clickbank.net/?tid=';
    } else if (id.includes('leptitox')) {
      link = 'https://1f0269kd-6xras2hpj737f3s1t.hop.clickbank.net/?tid='
    }
      
      


  link = link + url + id;
  link = link.replaceAll(/_+/g, '_');
  window.open(link, '_blank');
}



