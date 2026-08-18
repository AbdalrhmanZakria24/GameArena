
document.addEventListener('DOMContentLoaded', () => {

  // ============================================================================
  // SECTION 1: ES6 Class - UI Toast Notification Manager
  // ============================================================================
  class UINotifier {

    static showToast(title, message, type = 'info') {
      let container = document.getElementById('ga-toast-container');
      
      // Create toast container if not present
      if (!container) {
        container = document.createElement('div');
        container.id = 'ga-toast-container';
        container.style.cssText = `
          position: fixed;
          bottom: 25px;
          right: 25px;
          z-index: 9999;
          display: flex;
          flex-direction: column;
          gap: 12px;
          max-width: 360px;
          width: 100%;
        `;
        document.body.appendChild(container);
      }

  
      const colorMap = {
        success: '#c6ff1a', 
        error: '#ff4d4d',   
        info: '#00f6ff'    
      };
      
      const borderColor = colorMap[type] || colorMap.info;
      const iconClass = type === 'success' ? 'fa-circle-check' : type === 'error' ? 'fa-triangle-exclamation' : 'fa-bell';

      const toast = document.createElement('div');
      toast.className = 'ga-toast p-3';
      toast.style.cssText = `
        background-color: #1e2939;
        color: #ffffff;
        border-left: 5px solid ${borderColor};
        border-radius: 10px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.6);
        transition: all 0.3s ease;
        animation: fadeInRight 0.3s ease;
      `;

  
      toast.innerHTML = `
        <div class="d-flex align-items-center justify-content-between mb-1">
          <strong class="d-flex align-items-center gap-2" style="color: ${borderColor}; font-size: 0.95rem;">
            <i class="fa-solid ${iconClass}"></i> ${title}
          </strong>
          <button type="button" class="btn-close btn-close-white btn-sm ga-toast-close" aria-label="Close"></button>
        </div>
        <p class="m-0 small text-white-50" style="font-size: 0.85rem;">${message}</p>
      `;

      container.appendChild(toast);

      const closeBtn = toast.querySelector('.ga-toast-close');
      closeBtn.addEventListener('click', () => toast.remove());

      setTimeout(() => {
        if (toast.parentNode) {
          toast.style.opacity = '0';
          toast.style.transform = 'translateX(20px)';
          setTimeout(() => toast.remove(), 300);
        }
      }, 4000);
    }
  }


  // ============================================================================
  // SECTION 2: ES6 Modal Component (Destructuring & Default Parameters)
  // ============================================================================
  const showCustomModal = ({ title = 'GameArena', badge = '', content = '', image = null }) => {
    // Remove active modal if already open
    const existingModal = document.getElementById('ga-custom-modal');
    if (existingModal) existingModal.remove();

    const modalOverlay = document.createElement('div');
    modalOverlay.id = 'ga-custom-modal';
    modalOverlay.style.cssText = `
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.85);
      backdrop-filter: blur(6px);
      z-index: 10000;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
      animation: fadeIn 0.25s ease-out;
    `;

    modalOverlay.innerHTML = `
      <div class="card p-4 text-light" style="background-color: #1e2939; border: 2px solid #c6ff1a; border-radius: 18px; max-width: 520px; width: 100%; box-shadow: 0 0 35px rgba(198, 255, 26, 0.25);">
        ${image ? `<img src="${image}" class="img-fluid rounded mb-3" style="height: 230px; width: 100%; object-fit: cover;" alt="${title}">` : ''}
        <div class="d-flex justify-content-between align-items-center mb-2">
          <h4 class="m-0 fw-bold" style="color: #c6ff1a; font-family: 'Days One', sans-serif;">${title}</h4>
          ${badge ? `<span class="badge" style="background: rgba(198, 255, 26, 0.15); color: #c6ff1a; border: 1px solid #c6ff1a; font-size: 0.75rem;">${badge}</span>` : ''}
        </div>
        <div class="modal-body p-0 mt-2 mb-3 text-secondary" style="font-size: 0.95rem;">
          ${content}
        </div>
        <div class="text-end border-top border-secondary pt-3">
          <button class="btn px-4 fw-bold ga-modal-close-btn" style="background-color: #c6ff1a; color: #0b0e13; border-radius: 8px;">Close</button>
        </div>
      </div>
    `;

    document.body.appendChild(modalOverlay);

    // Event handlers to close modal
    const closeModal = () => modalOverlay.remove();
    modalOverlay.querySelector('.ga-modal-close-btn').addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeModal();
    });
  };


  // ============================================================================
  // SECTION 3: Feature 1 - Navbar Scroll Shift & Section Scroll Tracking ('scroll')
  // ============================================================================
  const initNavbarScroll = () => {
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    // Attach DOM Scroll Event to Window
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;

      if (scrollY > 50) {
        navbar.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.9)';
        navbar.style.backgroundColor = 'rgba(11, 14, 19, 0.96)';
      } else {
        navbar.style.boxShadow = 'none';
        navbar.style.backgroundColor = '#0b0e13';
      }

      sections.forEach(section => {
        const top = section.offsetTop - 120;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');

        if (scrollY >= top && scrollY < top + height && id) {
          navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${id}`) {
              link.classList.add('active');
            }
          });
        }
      });
    });
  };


  // ============================================================================
  // SECTION 4: Feature 2 - Navbar Interactive Actions & Sign In ('click')
  // ============================================================================
  const initNavbarActions = () => {
    const notifBtn = document.getElementById('notifBtn');
    const msgBtn = document.getElementById('msgBtn');
    const signInBtn = document.getElementById('signInBtn');

    const notificationsList = [
      "🏆 Tournament Registration for Cyber Run 2099 is now live!",
      "🔥 Alien Companions received a major new patch v2.4.",
      "🎮 League Finals start tomorrow at 8:00 PM EST!"
    ];

    const messagesList = [
      "📩 Alex 'Phantom' invited you to join team lobby.",
      "💬 Support Team: Your ticket #4920 has been updated."
    ];

    if (notifBtn) {
      notifBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const [firstNotif] = notificationsList;
        UINotifier.showToast('Notifications', firstNotif, 'info');
      });
    }

    if (msgBtn) {
      msgBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const [firstMsg] = messagesList;
        UINotifier.showToast('Community Messages', firstMsg, 'info');
      });
    }

    if (signInBtn) {
      signInBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const gamerTag = prompt("Enter your Gamer Tag / Nickname:", "CyberKnight");
        
        if (gamerTag && gamerTag.trim() !== '') {
          const userTag = gamerTag.trim();
          signInBtn.textContent = `🎮 ${userTag}`;
          signInBtn.style.backgroundColor = '#00f6ff';
          signInBtn.style.color = '#0b0e13';
          UINotifier.showToast('Authentication', `Welcome to GameArena, ${userTag}!`, 'success');
        }
      });
    }
  };


  // ============================================================================
  // SECTION 5: Feature 3 - Hero Buttons Interactive Handlers ('click')
  // ============================================================================
  const initHeroActions = () => {
    const startGamingBtn = document.querySelector('.hero-btn-fill');
    const watchTournamentsBtn = document.querySelector('.hero-btn-outline');

    if (startGamingBtn) {
      startGamingBtn.addEventListener('click', (e) => {
        e.preventDefault();
        // Smooth scroll to target games section
        const gamesSection = document.getElementById('ourgames');
        if (gamesSection) {
          gamesSection.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }

    if (watchTournamentsBtn) {
      watchTournamentsBtn.addEventListener('click', (e) => {
        e.preventDefault();
        showCustomModal({
          title: "Live Esports Broadcast",
          badge: "LIVE NOW",
          content: `
            <div class="p-3 text-center rounded" style="background-color: #0b0e13; border: 1px solid #364153;">
              <h5 class="text-lime mb-2"><i class="fa-solid fa-circle-play"></i> GameArena Championship Finals</h5>
              <p class="small text-white-50 mb-3">Broadcasting live in 1080p Ultra HD</p>
              <div class="d-flex justify-content-center gap-3">
                <span class="badge bg-danger">🔴 48,920 Viewers</span>
                <span class="badge bg-secondary">Server: Global East</span>
              </div>
            </div>
          `
        });
      });
    }
  };


  // ============================================================================
  // SECTION 6: Feature 4 - Game Cards Details Modal & Filter ('click', 'mouseenter', 'mouseleave')
  // ============================================================================
  const initGameCards = () => {
    const gameCards = document.querySelectorAll('.ga-game-card');
    const viewAllBtn = document.querySelector('.ga-cta-btn');

    const gamesData = [
      { title: "Alien Companions", category: "Adventure / Multiplayer", release: "2024", rating: "4.9/5", desc: "Explore uncharted alien galaxies with faithful companions in this multiplayer co-op action adventure." },
      { title: "Cyber Run 2099", category: "Racing / Sci-Fi", release: "2023", rating: "4.8/5", desc: "High-octane futuristic racing through neon-lit cybernetic skylines." },
      { title: "The Legend of Zelda: Tears of the Kingdom", category: "Action / GeForce", release: "2023", rating: "5.0/5", desc: "An epic open-world adventure across the land and sky realm." },
      { title: "Aetheria Chronicles", category: "RPG / Fantasy", release: "2024", rating: "4.7/5", desc: "Master elemental spells and conquer dark dungeons alongside your guild." },
      { title: "Warfront Protocol", category: "Shooter / Co-Op", release: "2023", rating: "4.6/5", desc: "Tactical squad-based combat set in near-future battlefields." },
      { title: "Shot Striker", category: "Football / Fantasy", release: "2024", rating: "4.5/5", desc: "Fast-paced arcade football infused with powerful hero abilities." },
      { title: "Epic Gaming League", category: "Sports / League", release: "2023", rating: "4.9/5", desc: "Compete against top global esports athletes for championship trophies." },
      { title: "Barren alien worlds", category: "Space / Exploration", release: "2024", rating: "4.7/5", desc: "Survive, build bases, and colonize harsh exoplanets in deep space." },
      { title: "Cloveland Quest", category: "Action / Futuristic", release: "2023", rating: "4.8/5", desc: "Uncover lost cyberpunk secrets in a futuristic mega-city." }
    ];

    gameCards.forEach(card => {
      const titleElement = card.querySelector('.our-title');
      const titleText = titleElement ? titleElement.textContent.trim() : '';

      card.addEventListener('click', () => {
        const game = gamesData.find(g => g.title.toLowerCase() === titleText.toLowerCase());

        if (game) {
          const { title, category, release, rating, desc } = game;
          const imgSrc = card.querySelector('.ga-game-img')?.src;

          showCustomModal({
            title,
            badge: category,
            image: imgSrc,
            content: `
              <p class="text-white-50">${desc}</p>
              <div class="d-flex justify-content-between border-top border-secondary pt-2 mt-3 text-white-50 small">
                <span><strong>Release:</strong> ${release}</span>
                <span><strong>Rating:</strong> ⭐ ${rating}</span>
              </div>
            `
          });
        } else {
          UINotifier.showToast(titleText, "Game details loading...", "info");
        }
      });

      card.addEventListener('mouseenter', () => {
        card.style.transform = 'scale(1.02)';
        card.style.transition = 'transform 0.3s ease';
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = 'scale(1)';
      });
    });

    if (viewAllBtn) {
      viewAllBtn.addEventListener('click', (e) => {
        e.preventDefault();

        const gameListHtml = gamesData
          .map(({ title, category }) => `
            <div class="d-flex justify-content-between align-items-center p-2 mb-2 rounded" style="background-color: #0b0e13; border: 1px solid #364153;">
              <span class="fw-bold text-light">🎮 ${title}</span>
              <span class="badge text-lime" style="background: rgba(198,255,26,0.1); border: 1px solid #c6ff1a;">${category}</span>
            </div>
          `).join('');

        showCustomModal({
          title: "Complete Game Catalog",
          badge: `${gamesData.length} Titles`,
          content: `<div style="max-height: 300px; overflow-y: auto;">${gameListHtml}</div>`
        });
      });
    }
  };


  // ============================================================================
  // SECTION 7: Feature 5 - Team Spotlight Details ('click', 'mouseenter', 'mouseleave')
  // ============================================================================
  const initTeamMembers = () => {
    const teamCards = document.querySelectorAll('.ot-card');

    const teamMembers = [
      { code: "PHANTOM", name: "Alex 'Phantom' Chen", game: "VALORANT", role: "World Champion 2023", bio: "Renowned for clutch plays and unmatched precision rifle accuracy." },
      { code: "NOVA", name: "Ali 'Nova' Ahmed", game: "League of Legends", role: "MVP 2023 Season", bio: "Dominant mid-lane playmaker with an outstanding career win rate." },
      { code: "VIPER", name: "Marcus 'Viper' Rodriguez", game: "CS:GO", role: "5x Major Winner", bio: "Mastermind strategist and head coach behind major tournament victories." },
      { code: "SAGA", name: "Seif 'Saga' Usama", game: "Analytics", role: "Data Science Expert", bio: "Analyzes match telemetry and formulates tactical counter-strategies." },
      { code: "STORM", name: "Jake 'Storm' Wilson", game: "Apex Legends", role: "Rising Star 2023", bio: "Agile entry fragger holding seasonal elimination records." },
      { code: "TITAN", name: "David 'Titan' Park", game: "Dota 2", role: "The International Winner", bio: "In-game captain celebrated for game-winning calls." },
      { code: "PHOENIX", name: "Khaled 'Phoenix' Ali", game: "Content Creator", role: "2M+ Followers", bio: "Connects global esports fans through engaging live streams." },
      { code: "GHOST", name: "Ryan 'Ghost' Miller", game: "Management", role: "Operations Lead", bio: "Coordinates international esports events and team logistics." }
    ];

    teamCards.forEach(card => {
      const badgeText = card.querySelector('.ot-side-badge')?.textContent.trim();

      card.addEventListener('click', () => {
        const member = teamMembers.find(m => m.code === badgeText);

        if (member) {
          // Destructuring member attributes
          const { name, game, role, bio, code } = member;
          const avatarImg = card.querySelector('img')?.src;

          showCustomModal({
            title: name,
            badge: code,
            image: avatarImg,
            content: `
              <h6 style="color: #c6ff1a;" class="mb-1">${game} — <small class="text-white-50">${role}</small></h6>
              <p class="mt-2 text-white-50">${bio}</p>
            `
          });
        }
      });

      card.addEventListener('mouseenter', () => {
        card.style.borderColor = '#c6ff1a';
        card.style.transition = 'border-color 0.3s ease';
      });

      card.addEventListener('mouseleave', () => {
        card.style.borderColor = 'transparent';
      });
    });
  };


  // ============================================================================
  // SECTION 8: Feature 6 - Contact Form Validation & Submission ('input', 'blur', 'change', 'submit')
  // ============================================================================
  const initContactForm = () => {
    const form = document.getElementById('contactForm');
    const firstName = document.getElementById('firstName');
    const lastName = document.getElementById('lastName');
    const email = document.getElementById('email');
    const message = document.getElementById('message');
    const subscribe = document.getElementById('subscribe');

    if (!form) return;

    const isNotEmpty = val => val.trim().length > 0;
    const isValidEmail = val => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());
    const isLongEnough = (val, minLen = 10) => val.trim().length >= minLen;

    const setValidationUI = (inputElement, isValid, errorMsg = '') => {
      if (!inputElement) return;

      if (isValid) {
        inputElement.classList.remove('is-invalid');
        inputElement.classList.add('is-valid');
        inputElement.style.borderColor = '#c6ff1a';
      } else {
        inputElement.classList.remove('is-valid');
        inputElement.classList.add('is-invalid');
        inputElement.style.borderColor = '#ff4d4d';
      }

      let feedbackDiv = inputElement.parentElement.querySelector('.invalid-feedback');
      if (!feedbackDiv) {
        feedbackDiv = document.createElement('div');
        feedbackDiv.className = 'invalid-feedback small';
        feedbackDiv.style.color = '#ff4d4d';
        inputElement.parentElement.appendChild(feedbackDiv);
      }
      feedbackDiv.textContent = isValid ? '' : errorMsg;
    };

    const attachLiveValidation = (input, validator, errorText) => {
      if (!input) return;
      
      input.addEventListener('input', () => {
        const valid = validator(input.value);
        setValidationUI(input, valid, errorText);
      });

      input.addEventListener('blur', () => {
        const valid = validator(input.value);
        setValidationUI(input, valid, errorText);
      });
    };

    attachLiveValidation(firstName, isNotEmpty, 'First name is required.');
    attachLiveValidation(lastName, isNotEmpty, 'Last name is required.');
    attachLiveValidation(email, isValidEmail, 'Please enter a valid email address.');
    attachLiveValidation(message, (val) => isLongEnough(val, 10), 'Message must be at least 10 characters.');

    if (subscribe) {
      subscribe.addEventListener('change', (e) => {
        if (e.target.checked) {
          UINotifier.showToast('Subscription Perks', 'You will receive priority tournament invites & updates!', 'info');
        }
      });
    }

    // DOM 'submit' event on Form
    form.addEventListener('submit', (e) => {
      e.preventDefault(); 

     const fields = [
        { element: firstName, valid: isNotEmpty(firstName ? firstName.value : ''), msg: 'First name is required.' },
        { element: lastName, valid: isNotEmpty(lastName ? lastName.value : ''), msg: 'Last name is required.' },
        { element: email, valid: isValidEmail(email ? email.value : ''), msg: 'Valid email is required.' },
        { element: message, valid: isLongEnough(message ? message.value : '', 10), msg: 'Message must be at least 10 characters.' }
      ];

      let formIsValid = true;
      fields.forEach(({ element, valid, msg }) => {
        setValidationUI(element, valid, msg);
        if (!valid) formIsValid = false;
      });

      if (!formIsValid) {
        UINotifier.showToast('Form Error', 'Please complete all required fields correctly.', 'error');
        return;
      }

      const formData = {
        fName: firstName.value.trim(),
        lName: lastName.value.trim(),
        userEmail: email.value.trim(),
        msgContent: message.value.trim(),
        newsletter: subscribe ? subscribe.checked : false
      };

      const { fName, userEmail, newsletter } = formData;

      UINotifier.showToast(
        'Message Sent!',
        `Thank you, ${fName}! Confirmation sent to ${userEmail}.${newsletter ? ' (Subscribed to updates)' : ''}`,
        'success'
      );

      form.reset();
      [firstName, lastName, email, message].forEach(input => {
        if (input) {
          input.classList.remove('is-valid', 'is-invalid');
          input.style.borderColor = '#5b6980';
        }
      });
    });
  };


  // ============================================================================
  // SECTION 9: Feature 7 - Global Keyboard Accessibility Shortcuts ('keydown')
  // ============================================================================
  const initKeyboardShortcuts = () => {
    window.addEventListener('keydown', (e) => {
      const { key } = e;

      if (key === 'Escape' || key === 'Esc') {
        const modal = document.getElementById('ga-custom-modal');
        if (modal) {
          modal.remove();
          UINotifier.showToast('Shortcuts', 'Closed modal window via Escape key.', 'info');
        }
      }
    });
  };


  // ============================================================================
  // SECTION 10: Master Initialization Call
  // ============================================================================
  initNavbarScroll();
  initNavbarActions();
  initHeroActions();
  initGameCards();
  initTeamMembers();
  initContactForm();
  initKeyboardShortcuts();

  console.log('🎮 GameArena ES6+ Enhancements successfully initialized!');
});
