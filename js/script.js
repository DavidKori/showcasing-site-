
//GENERAL LAYOUT
//add favicon
let favicon = ()=> {
    const head = document.querySelector('head');
    head.innerHTML += '<link rel="icon" href="https://images.pexels.com/photos/34399064/pexels-photo-34399064.jpeg" type="image/jpeg" />';
};
favicon();


//add darkmode to all pages
let dark = ()=> {
    const header = document.querySelector('header');
    header.innerHTML += '<h5 id="dark_light_mode">Light mode</h5> <div class="togle_container"><div class="togle"></div></div>';
};
dark();
//dark mode button functionality 
function togle_dark_light() {
    const togle_container = document.querySelector('.togle_container');
    const h5 = document.querySelector('#dark_light_mode');
    const check = document.getElementById('bg-toggle');
    togle_container.addEventListener('click', () => {
        if (togle_container.style.justifyContent === 'start'){
            togle_container.style.justifyContent = 'end';
           document.body.classList.toggle('dark-mode');
            h5.innerText = '🌙 Dark Mode';
          check.style.backgroundImage = 'url("https://images.pexels.com/photos/64272/blossom-bloom-flower-red-64272.jpeg")'
            check.style.backgroundSize = "cover";
            check.style.backgroundPosition = "center";
        }
        else {
            togle_container.style.justifyContent = 'start';
            document.body.classList.remove('dark-mode');
             h5.innerText = '☀️ Light Mode';
            check.style.backgroundImage ="url('https://images.pexels.com/photos/8066712/pexels-photo-8066712.png')"
        };

    });
}
togle_dark_light();


const page = document.body.dataset.page;


//INDEX PAGE
if (page === 'index') {
  // code for homepage

const slider = document.getElementById('slider');
  const images = [
    'https://picsum.photos/seed/1/600/400',
    'https://picsum.photos/seed/2/600/400',
    'https://picsum.photos/seed/3/600/400',
    'https://picsum.photos/seed/4/600/400',
    'https://picsum.photos/seed/5/600/400',
    'https://picsum.photos/seed/6/600/400',
    'https://picsum.photos/seed/7/600/400',
    'https://picsum.photos/seed/8/600/400',
    'https://picsum.photos/seed/9/600/400',
    'https://picsum.photos/seed/10/600/400'
  ];

  // Transition styles — one style applied for every two images
  const styles = ['fade-in', 'slide-right', 'slide-left', 'zoom-in', 'rotate-in'];

  // Create and append all images
  const imgElements = images.map(src => {
    const img = document.createElement('img');
    img.src = src;
    slider.appendChild(img);
    return img;
  });

  let current = 0;
  let interval;
  let styleIndex = 0;

  function showImage(index) {
    imgElements.forEach(img => {
      img.className = ''; // remove old classes
    });

    const currentStyle = styles[Math.floor(index / 2) % styles.length]; // change style every 2 images
    imgElements[index].classList.add('active', currentStyle);
  }

  function startSlider() {
    showImage(current);
    interval = setInterval(() => {
      current = (current + 1) % imgElements.length;
      showImage(current);
    }, 3000);
  }

  function stopSlider() {
    clearInterval(interval);
  }

  slider.addEventListener('mouseenter', stopSlider);
  slider.addEventListener('mouseleave', startSlider);

  // Start
  startSlider();
}

//PRODUCTS PAGE
if (page === 'products'){
//add a link to the products 
const productCard = document.querySelectorAll('.product-card');

productCard.forEach( (product) => {

const linkButton = document.createElement('a');
linkButton.classList.add('jumia');
linkButton.setAttribute('href', 'https://www.jumia.co.ke/');
linkButton.setAttribute('target', '_blank');


product.appendChild(linkButton);
console.log(linkButton)
});

const linkButton = document.querySelectorAll('.jumia');
linkButton.forEach( (linking) => {

const link = document.createElement('button');

link.innerHTML = '&#128279; visit';
linking.appendChild(link);
});
}


//ABOUT PAGE


if (page === 'about') {

const togle_container = document.querySelector('.togle_container');
const togle = document.querySelectorAll('.about-block');

togle_container.addEventListener('click', ()=> {
    togle.forEach( (tog) => {
     
            tog.classList.toggle('about-block1');

                    
                }
            )  
        }   
    )
}

//CONTACT PAGE
document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.dataset.page;

  if (page === 'contact') {
    const form = document.getElementById('contactForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const formMessage = document.getElementById('formMessage');

    // Create feedback elements dynamically
    [nameInput, emailInput, messageInput].forEach(input => {
      const feedback = document.createElement('div');
      feedback.className = 'feedback';
      input.insertAdjacentElement('afterend', feedback);
    });

    // Create modal
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
      <div class="modal-content">
        <h3>Message Sent!</h3>
        <p>Thank you for reaching out. We'll get back to you soon.</p>
        <button id="closeModal">OK</button>
      </div>`;
    document.body.appendChild(modal);
    const closeModal = modal.querySelector('#closeModal');

    // Utility: show feedback
    function showFeedback(input, message, isValid) {
      const feedback = input.nextElementSibling;
      if (!feedback || !feedback.classList.contains('feedback')) return;

      if (isValid) {
        input.classList.add('valid');
        input.classList.remove('error');
        feedback.textContent = message;
        feedback.classList.add('valid');
      } else {
        input.classList.add('error');
        input.classList.remove('valid');
        feedback.textContent = message;
        feedback.classList.remove('valid');
      }
    }

    // Real-time validation
    nameInput.addEventListener('input', () => {
      const val = nameInput.value.trim();
      if (val.length < 3) {
        showFeedback(nameInput, 'Name must be at least 3 characters.', false);
      } else {
        showFeedback(nameInput, 'Looks good!', true);
      }
    });

    emailInput.addEventListener('input', () => {
      const val = emailInput.value.trim();
      const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!pattern.test(val)) {
        showFeedback(emailInput, 'Please enter a valid email.', false);
      } else {
        showFeedback(emailInput, 'Valid email address!', true);
      }
    });

    messageInput.addEventListener('input', () => {
      const val = messageInput.value.trim();
      if (val.length < 10) {
        showFeedback(messageInput, 'Message should be at least 10 characters.', false);
      } else {
        showFeedback(messageInput, 'Perfect message length!', true);
      }
    });

    // Final form validation
    function validateForm() {
      let valid = true;

      if (nameInput.value.trim().length < 3) {
        showFeedback(nameInput, 'Please enter a valid name.', false);
        valid = false;
      }
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(emailInput.value.trim())) {
        showFeedback(emailInput, 'Invalid email address.', false);
        valid = false;
      }
      if (messageInput.value.trim().length < 10) {
        showFeedback(messageInput, 'Message too short.', false);
        valid = false;
      }
      return valid;
    }

    // Submit handler
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      formMessage.textContent = '';

      if (validateForm()) {
        formMessage.textContent = 'Sending...';
        formMessage.style.color = '#007bff';

        // Simulate sending
        setTimeout(() => {
          modal.classList.add('active');
          form.reset();
          document.querySelectorAll('.feedback').forEach(f => f.textContent = '');
          formMessage.textContent = '';
          [nameInput, emailInput, messageInput].forEach(i => i.classList.remove('valid', 'error'));
        }, 700);
      } else {
        formMessage.textContent = 'Please correct the highlighted fields.';
        formMessage.style.color = 'red';
      }
    });

    // Modal close logic
    closeModal.addEventListener('click', () => {
      modal.classList.remove('active');
    });

    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('active');
    });
  }
});
