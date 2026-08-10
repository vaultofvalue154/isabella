// CallAMedic shared application logic
    // ==================== DATA ====================
    const drugIcons = {
      tablet: `<svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="15" stroke="currentColor" stroke-width="1.7"/><path d="M24 9v30" stroke="currentColor" stroke-width="1.7"/><path d="M24 9a15 15 0 0 1 0 30" fill="currentColor" opacity="0.14"/></svg>`,
      capsule: `<svg viewBox="0 0 48 48" fill="none"><rect x="9" y="18" width="30" height="12" rx="6" stroke="currentColor" stroke-width="1.7"/><path d="M24 18v12" stroke="currentColor" stroke-width="1.7"/><path d="M24 18h9a6 6 0 0 1 0 12h-9z" fill="currentColor" opacity="0.14"/></svg>`,
      blister: `<svg viewBox="0 0 48 48" fill="none"><rect x="8" y="10" width="32" height="28" rx="3" stroke="currentColor" stroke-width="1.5"/><circle cx="16" cy="18" r="3" stroke="currentColor" stroke-width="1.4"/><circle cx="24" cy="18" r="3" stroke="currentColor" stroke-width="1.4"/><circle cx="32" cy="18" r="3" stroke="currentColor" stroke-width="1.4"/><circle cx="16" cy="30" r="3" stroke="currentColor" stroke-width="1.4"/><circle cx="24" cy="30" r="3" fill="currentColor" opacity="0.18" stroke="currentColor" stroke-width="1.4"/><circle cx="32" cy="30" r="3" stroke="currentColor" stroke-width="1.4"/></svg>`,
      sachet: `<svg viewBox="0 0 48 48" fill="none"><path d="M12 10h24l3 8v18a2 2 0 0 1-2 2H11a2 2 0 0 1-2-2V18z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 18h30" stroke="currentColor" stroke-width="1.6"/><path d="M18 10l-1 8M30 10l1 8" stroke="currentColor" stroke-width="1.3"/><path d="M18 26h12M18 31h8" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>`,
      vial: `<svg viewBox="0 0 48 48" fill="none"><rect x="17" y="8" width="14" height="20" rx="2" stroke="currentColor" stroke-width="1.6"/><path d="M20 8V5h8v3" stroke="currentColor" stroke-width="1.6"/><rect x="19" y="15" width="10" height="9" fill="currentColor" opacity="0.14"/><path d="M24 28v6M17 40h14M20 34h8l-1 6h-6z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>`,
      bandage: `<svg viewBox="0 0 48 48" fill="none"><rect x="8" y="19" width="32" height="10" rx="5" transform="rotate(-18 24 24)" stroke="currentColor" stroke-width="1.6"/><circle cx="17.5" cy="21.5" r="1.6" fill="currentColor"/><circle cx="14" cy="27" r="1.6" fill="currentColor"/><circle cx="30.5" cy="17" r="1.6" fill="currentColor"/><circle cx="34" cy="22.5" r="1.6" fill="currentColor"/></svg>`,
      thermometer: `<svg viewBox="0 0 48 48" fill="none"><rect x="21" y="6" width="6" height="24" rx="3" stroke="currentColor" stroke-width="1.6"/><circle cx="24" cy="35" r="6" stroke="currentColor" stroke-width="1.6"/><circle cx="24" cy="35" r="2.6" fill="currentColor"/><path d="M24 30v-1.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`,
      bottle: `<svg viewBox="0 0 48 48" fill="none"><path d="M20 6h8v6l3 4v22a2 2 0 0 1-2 2H19a2 2 0 0 1-2-2V16l3-4z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M17 22h14" stroke="currentColor" stroke-width="1.4"/><path d="M24 26v10M20 30l8 3M28 30l-8 3" stroke="currentColor" stroke-width="1.2" opacity="0.5"/></svg>`,
      vitamin: `<svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="15" stroke="currentColor" stroke-width="1.7"/><path d="M24 15c-3 3-3 6 0 9s3 6 0 9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M24 24c3-1.5 6-1 8 1" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>`,
      heart: `<svg viewBox="0 0 48 48" fill="none"><path d="M24 40s-14-8.4-14-20A8 8 0 0 1 24 12a8 8 0 0 1 14 8c0 11.6-14 20-14 20z" stroke="currentColor" stroke-width="1.7"/><path d="M24 40s-14-8.4-14-20A8 8 0 0 1 24 12" fill="currentColor" opacity="0.14"/></svg>`,
      droplet: `<svg viewBox="0 0 48 48" fill="none"><path d="M24 6C24 6 10 22 10 30a14 14 0 0 0 28 0C38 22 24 6 24 6z" stroke="currentColor" stroke-width="1.7"/><path d="M24 6C24 6 10 22 10 30a14 14 0 0 0 28 0C38 22 24 6 24 6z" fill="currentColor" opacity="0.08"/><path d="M18 32a6 6 0 0 0 6 6" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" opacity="0.5"/></svg>`,
      mosquito: `<svg viewBox="0 0 48 48" fill="none"><ellipse cx="24" cy="24" rx="8" ry="10" stroke="currentColor" stroke-width="1.6"/><path d="M24 14v-4M20 11l-4-5M28 11l4-5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/><path d="M18 22c-4 0-8 2-8 6M30 22c4 0 8 2 8 6" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/><circle cx="24" cy="24" r="1.4" fill="currentColor"/></svg>`,
      nose: `<svg viewBox="0 0 48 48" fill="none"><path d="M18 8c0 0-6 8-6 18s4 14 12 14 12-4 12-14S30 8 30 8" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M21 28c0 2 1.3 4 3 4s3-2 3-4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><path d="M24 8v-3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>`,
      leaf: `<svg viewBox="0 0 48 48" fill="none"><path d="M12 36C12 36 14 14 36 8c0 0 2 18-20 30" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M12 36C12 36 14 14 36 8" fill="currentColor" opacity="0.1"/><path d="M24 22c-4 3-6 8-7 14" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>`,
      pill: `<svg viewBox="0 0 48 48" fill="none"><rect x="12" y="18" width="24" height="12" rx="6" stroke="currentColor" stroke-width="1.7"/><path d="M24 18v12" stroke="currentColor" stroke-width="1.7"/></svg>`,
    };
    const drugIconKey = { 1: 'tablet', 2: 'tablet', 3: 'capsule', 4: 'blister', 5: 'heart', 6: 'vitamin', 7: 'vitamin', 8: 'bandage', 9: 'bottle', 10: 'pill', 11: 'droplet', 12: 'nose' };
    function drugIconFor(id) { return drugIcons[drugIconKey[id]] || drugIcons.tablet; }

    const drugs = [
      { id: 1, name: "Paracetamol", generic: "Acetaminophen 500mg", category: "pain", price: 12, desc: "Pain reliever and fever reducer used for headaches, toothache, muscle aches, and colds. Take 1-2 tablets every 4-6 hours. Do not exceed 4,000 mg in 24 hours.", rx: false, stock: 50, image: "assets/meds/paracetamol.jpg" },
      { id: 2, name: "Ibuprofen", generic: "Ibuprofen 400mg", category: "pain", price: 18, desc: "NSAID anti-inflammatory for pain, fever, and swelling. Used for headaches, period pain, arthritis, and injuries. Take with food. Max 1,200 mg/day.", rx: false, stock: 40, image: "assets/meds/ibuprofen.jpg" },
      { id: 3, name: "Amoxicillin", generic: "Amoxicillin 500mg", category: "antibiotics", price: 35, desc: "Broad-spectrum penicillin antibiotic for bacterial infections including pneumonia, sinusitis, ear infections, and urinary tract infections. Complete the full course.", rx: true, stock: 25, image: "assets/meds/Amoxicillin.jpg" },
      { id: 4, name: "Metformin", generic: "Metformin HCl 500mg", category: "chronic", price: 28, desc: "First-line oral antidiabetic for type 2 diabetes. Lowers blood sugar by improving insulin sensitivity. Take with meals to reduce stomach upset.", rx: true, stock: 30, image: "assets/meds/metaformin.jpg" },
      { id: 5, name: "Amlodipine", generic: "Amlodipine 5mg", category: "chronic", price: 32, desc: "Calcium channel blocker for hypertension and angina. Relaxes blood vessels to lower blood pressure. Taken once daily, with or without food.", rx: true, stock: 35, image: "assets/meds/Amlodipine.jpg" },
      { id: 6, name: "Vitamin C", generic: "Ascorbic Acid 1000mg", category: "vitamins", price: 22, desc: "Essential water-soluble vitamin for immune support, wound healing, and antioxidant protection. Helps the body absorb iron from plant foods.", rx: false, stock: 60, image: "assets/meds/vitamin c.png" },
      { id: 7, name: "Multivitamin", generic: "Complete A-Z", category: "vitamins", price: 45, desc: "Daily multivitamin supplement providing essential vitamins and minerals for overall health, energy, and wellness support.", rx: false, stock: 45, image: "assets/meds/multi vitamin.jpg" },
      { id: 8, name: "Bandage Roll", generic: "Sterile Gauze 10cm", category: "firstaid", price: 8, desc: "Sterile gauze bandage for wound dressing and protection. Ideal for covering cuts, abrasions, and post-surgical wounds.", rx: false, stock: 100, image: "assets/meds/bandage rolls.jpg" },
      { id: 9, name: "Antiseptic Solution", generic: "Chlorhexidine 0.05%", category: "firstaid", price: 15, desc: "Antiseptic wound cleanser for skin and minor wounds. Gentle formula that kills germs and helps prevent infection.", rx: false, stock: 80, image: "assets/meds/antiseptic solution.jpg" },
      { id: 10, name: "Omeprazole", generic: "Omeprazole 20mg", category: "chronic", price: 25, desc: "Proton pump inhibitor (PPI) for acid reflux, GERD, and stomach ulcers. Reduces stomach acid production. Take 20-30 minutes before meals.", rx: true, stock: 30, image: "assets/meds/Omeprazole.jpg" },
      { id: 11, name: "Artemether/Lumefantrine", generic: "Coartem 20/120mg", category: "antibiotics", price: 38, desc: "Fixed-dose antimalarial combination for acute uncomplicated malaria. Take with food over 3 days (6 doses). Prescription required.", rx: true, stock: 20, image: "assets/meds/Artemether_Lumefantrine.jpg" },
      { id: 12, name: "Cetirizine", generic: "Cetirizine 10mg", category: "pain", price: 14, desc: "Second-generation antihistamine for 24-hour allergy relief. Treats hay fever, hives, and allergic rhinitis. Non-drowsy for most people.", rx: false, stock: 55, image: "assets/meds/cetirizine-tablets.jpg" }
    ];

    const initialReviews = [
      { name: "Akua Mensah", rating: 5, date: "Jul 10, 2026", text: "Abena came right on time and was incredibly professional. My mother's wound dressing was done perfectly. The escrow system gave me real peace of mind.", photo: null },
      { name: "Kofi Asante", rating: 4, date: "Jul 8, 2026", text: "The booking process was smooth and I loved being able to verify the nurse's license before she arrived. Only giving 4 stars because delivery of the follow-up medication took a day longer than expected.", photo: null },
      { name: "Dr. Esi Blankson", rating: 5, date: "Jul 5, 2026", text: "As a physician myself, I'm impressed by the verification standards. This platform fills a critical gap in Ghana's healthcare delivery system.", photo: null }
    ];

    const professionals = [
      { id: 'p1', initials: 'AO', name: 'Abena Osei-Mensah', role: 'Registered Nurse  Wound Care', rating: 4.9, visits: 211, area: 'Accra', licBody: 'N&MC', lic: 'NMC-GH-77219', price: 180, grad: 'linear-gradient(135deg,#0E4F4A,#0B3B38)', photo: null },
      { id: 'p2', initials: 'KB', name: 'Kwame Boateng', role: 'Physician Assistant  General', rating: 4.8, visits: 146, area: 'Tema', licBody: 'MDC', lic: 'MDC-GH-34410', price: 240, grad: 'linear-gradient(135deg,#8C3B2E,#6E2C21)', photo: null },
      { id: 'p3', initials: 'MA', name: 'Mercy Ampofo', role: 'Midwife  Maternal & Postnatal', rating: 5.0, visits: 98, area: 'Kumasi', licBody: 'N&MC', lic: 'NMC-GH-51873', price: 200, grad: 'linear-gradient(135deg,#C08A28,#9A6C1E)', photo: null },
      { id: 'p4', initials: 'JT', name: 'Joseph Tetteh', role: 'Physiotherapist', rating: 4.7, visits: 87, area: 'Accra', licBody: 'AHPC', lic: 'AHPC-GH-19042', price: 160, grad: 'linear-gradient(135deg,#166059,#0B3B38)', photo: null },
      { id: 'p5', initials: 'EF', name: 'Efua Frimpong', role: 'Registered Nurse  Elder Care', rating: 4.9, visits: 174, area: 'East Legon', licBody: 'N&MC', lic: 'NMC-GH-60295', price: 190, grad: 'linear-gradient(135deg,#0B3B38,#1C201F)', photo: null },
      { id: 'p6', initials: 'RD', name: 'Rita Donkor', role: 'Lab Technician  Home Sampling', rating: 4.8, visits: 63, area: 'Spintex', licBody: 'AHPC', lic: 'AHPC-GH-22187', price: 120, grad: 'linear-gradient(135deg,#8C3B2E,#C08A28)', photo: null },
    ];

    const labs = [
      { id: 'l1', name: 'Accra Clinical Laboratories', loc: 'Osu, Accra', specs: ['Blood Analysis', 'Malaria Testing', 'Diabetes Panel'], rating: 4.9, tests: 1240, logo: null, color: '#0E4F4A' },
      { id: 'l2', name: 'Kumasi Diagnostic Centre', loc: 'Adum, Kumasi', specs: ['HIV Testing', 'Urine Analysis', 'Lipid Profile'], rating: 4.7, tests: 890, logo: null, color: '#8C3B2E' },
      { id: 'l3', name: 'Tema Medical Labs', loc: 'Tema Comm. 7', specs: ['Blood Analysis', 'Liver Function', 'Kidney Function'], rating: 4.8, tests: 1050, logo: null, color: '#C08A28' },
      { id: 'l4', name: 'Cape Coast Pathology Lab', loc: 'Cape Coast', specs: ['Pregnancy Tests', 'Malaria Testing', 'Blood Analysis'], rating: 4.6, tests: 620, logo: null, color: '#166059' },
    ];

    // ==================== STATE ====================
    let cart = [];
    let currentFilter = 'all';
    let uploadedDocs = [];
    let reviewPhotoFile = null;
    let trackedObjectURLs = [];
    let newDrugImageFile = null;
    let labLogoFile = null;
    let labDocs = [];
    let lastBookingRef = '';
    let trackingInterval = null;
    function trackObjectURL(url) { trackedObjectURLs.push(url); return url; }
    function revokeAllObjectURLs() { trackedObjectURLs.forEach(u => { try { URL.revokeObjectURL(u); } catch (e) { } }); trackedObjectURLs = []; }

    // ==================== PERSISTENCE (keeps sign-in, cart, and records in sync across pages) ====================
    const STORAGE_KEY = 'callamedic_session';
    let isAdmin = false;
    const pendingApplications = [];
    const pendingLabRegistrations = [];

    function saveState() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
          currentPatient,
          patientBookings,
          patientOrders,
          patientDocs,
          cart,
          isAdmin,
          pendingApplications,
          pendingLabRegistrations,
          complaints,
          helpTickets,
          labs
        }));
      } catch (e) { /* localStorage unavailable */ }
    }

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return;
        const state = JSON.parse(raw);
        if (state.currentPatient) currentPatient = state.currentPatient;
        if (Array.isArray(state.patientBookings)) patientBookings.splice(0, patientBookings.length, ...state.patientBookings);
        if (Array.isArray(state.patientOrders)) patientOrders.splice(0, patientOrders.length, ...state.patientOrders);
        if (Array.isArray(state.patientDocs)) patientDocs.splice(0, patientDocs.length, ...state.patientDocs);
        if (Array.isArray(state.cart)) cart = state.cart;
        if (typeof state.isAdmin === 'boolean') isAdmin = state.isAdmin;
        if (Array.isArray(state.pendingApplications)) pendingApplications.splice(0, pendingApplications.length, ...state.pendingApplications);
        if (Array.isArray(state.pendingLabRegistrations)) pendingLabRegistrations.splice(0, pendingLabRegistrations.length, ...state.pendingLabRegistrations);
        if (Array.isArray(state.complaints)) complaints.splice(0, complaints.length, ...state.complaints);
        if (Array.isArray(state.helpTickets)) helpTickets.splice(0, helpTickets.length, ...state.helpTickets);
        if (Array.isArray(state.labs)) {
          // Merge admin-approved labs back in without duplicating the seeded demo labs
          state.labs.forEach(l => { if (!labs.find(x => x.id === l.id)) labs.push(l); });
        }
      } catch (e) { /* ignore corrupt/blocked storage */ }
    }

    // ==================== NAV SEARCH ====================
    function handleNavSearch(event) {
      if (event) event.preventDefault();
      const input = document.getElementById('navSearchInput');
      const query = (input ? input.value : '').trim().toLowerCase();
      if (!query) return;

      const routes = [
        { terms: ['about', 'who we are', 'our story', 'company'], url: 'about.html' },
        { terms: ['book', 'booking', 'visit', 'home visit', 'appointment', 'service', 'services', 'care'], url: 'booking.html' },
        { terms: ['pharmacy', 'medicine', 'drug', 'drugstore', 'prescription', 'medication'], url: 'pharmacy.html' },
        { terms: ['lab', 'labs', 'laboratory', 'test', 'testing', 'sample'], url: 'labs.html' },
        { terms: ['professional', 'professionals', 'apply', 'caregiver', 'nurse', 'nursing', 'doctor', 'physio', 'midwife'], url: 'professionals.html' },
        { terms: ['contact', 'support', 'reach us', 'help'], url: 'contact.html' },
        { terms: ['record', 'records', 'history', 'orders', 'profile'], url: 'records.html' },
        { terms: ['home', 'welcome', 'start'], url: 'index.html' }
      ];

      const match = routes.find(route => route.terms.some(term => query.includes(term)));
      if (match) {
        window.location.href = match.url;
      } else {
        showToast('', 'Try searching for Home, About, Booking, Pharmacy, Labs, or Contact');
      }
    }

    // ==================== MOBILE MENU ====================
    function toggleMobileMenu() {
      const navTabs = document.querySelector('.nav-tabs');
      navTabs.classList.toggle('mobile-open');
    }
    function closeMobileMenu() {
      const navTabs = document.querySelector('.nav-tabs');
      navTabs.classList.remove('mobile-open');
    }

    // ==================== TABS ====================
    function switchTab(tab) {
      closeMobileMenu();
      const pageMap = { home: 'index.html', booking: 'booking.html', pharmacy: 'pharmacy.html', labs: 'labs.html', apply: 'professionals.html', records: 'records.html' };
      if (document.body.dataset.page && document.body.dataset.page !== tab && pageMap[tab]) {
        window.location.href = pageMap[tab];
        return;
      }
      if (tab === 'records' && !currentPatient) {
        openAuthModal();
        return;
      }
      document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
      document.querySelector(`.nav-tab[data-tab="${tab}"]`).classList.add('active');
      document.getElementById(`tab-${tab}`).classList.add('active');
      if (tab === 'booking' && currentPatient) {
        const nameEl = document.getElementById('bookName');
        const phoneEl = document.getElementById('bookPhone');
        if (nameEl && !nameEl.value) nameEl.value = currentPatient.name;
        if (phoneEl && !phoneEl.value && currentPatient.phone) phoneEl.value = currentPatient.phone;
      }
      if (tab === 'records') renderRecords();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    document.querySelectorAll('.nav-tab').forEach(btn => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // ==================== DRUGS / PHARMACY ====================
    function renderDrugs(filter = 'all', search = '') {
      const grid = document.getElementById('drugGrid');
      if (!grid) return;
      let filtered = drugs;
      if (filter !== 'all') filtered = filtered.filter(d => d.category === filter);
      if (search) filtered = filtered.filter(d => d.name.toLowerCase().includes(search.toLowerCase()) || d.generic.toLowerCase().includes(search.toLowerCase()));
      grid.innerHTML = filtered.map(d => `
    <div class="drug-card" data-id="${d.id}">
      <div class="drug-img drug-img-wrap" style="${d.image ? 'height:160px;' : 'color:var(--teal-800);'}">
        ${d.image ? `<img src="${d.image}" alt="${d.name}" style="width:100%;height:100%;object-fit:cover;" onclick="event.stopPropagation();openLightbox('${d.image}','${escHtml(d.name)}  GHS ${d.price}')">` : drugIconFor(d.id)}
        <button class="drug-img-upload" onclick="uploadDrugImage(${d.id})" title="Upload image">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>
        </button>
        <input type="file" accept="image/*" style="display:none;" id="drugImgInput_${d.id}" onchange="handleDrugImageUpload(event,${d.id})">
      </div>
      <div class="drug-body">
        <div class="drug-name">${d.name}</div>
        <div class="drug-generic">${d.generic}</div>
        <div class="drug-desc">${d.desc}</div>
        ${d.rx ? '<div class="drug-rx"> PRESCRIPTION REQUIRED</div>' : ''}
        <div class="drug-footer">
          <div class="drug-price">GHS ${d.price}</div>
          <button class="drug-add" onclick="addToCart(${d.id})" ${d.stock <= 0 ? 'disabled' : ''}>
            ${d.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
          </button>
        </div>
      </div>
    </div>
  `).join('');
    }

    function filterDrugs() {
      const search = document.getElementById('drugSearchInput').value;
      renderDrugs(currentFilter, search);
    }

    function filterCategory(btn, cat) {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = cat;
      filterDrugs();
    }

    // ==================== CART ====================
    function addToCart(id) {
      const drug = drugs.find(d => d.id === id);
      if (!drug) return;
      const existing = cart.find(c => c.id === id);
      if (existing) {
        existing.qty++;
      } else {
        cart.push({ id: drug.id, name: drug.name, price: drug.price, iconKey: drugIconKey[drug.id] || 'tablet', rx: drug.rx, qty: 1 });
      }
      updateCart();
      showToast('', `${drug.name} added to cart`);
    }

    function removeFromCart(id) {
      cart = cart.filter(c => c.id !== id);
      updateCart();
    }

    function changeQty(id, delta) {
      const item = cart.find(c => c.id === id);
      if (!item) return;
      item.qty += delta;
      if (item.qty <= 0) { removeFromCart(id); return; }
      updateCart();
    }

    function renderCartItems(items, totalsEl, containerEl, isModal) {
      if (items.length === 0) {
        containerEl.innerHTML = '<div class="cart-empty"><div class="ce-icon"></div><p>Your cart is empty</p></div>';
        totalsEl.style.display = 'none';
      } else {
        containerEl.innerHTML = items.map(c => `
      <div class="cart-item">
        <div class="cart-item-img" style="color:var(--teal-800);">${drugIcons[c.iconKey] || drugIcons.tablet}</div>
        <div class="cart-item-info">
          <div class="cart-item-name">${c.name} ${c.rx ? '' : ''}</div>
          <div class="cart-item-price">GHS ${c.price}  ${c.qty} = GHS ${c.price * c.qty}</div>
          <div class="cart-item-qty">
            <button class="qty-btn" onclick="changeQty(${c.id},-1)"></button>
            <span class="qty-num">${c.qty}</span>
            <button class="qty-btn" onclick="changeQty(${c.id},1)">+</button>
          </div>
        </div>
        <span class="cart-item-remove" onclick="removeFromCart(${c.id})"></span>
      </div>
    `).join('');
        totalsEl.style.display = 'block';
      }
    }

    function updateCart() {
      saveState();
      const count = cart.reduce((s, c) => s + c.qty, 0);
      const countEl = document.getElementById('cartCount');
      const badgeEl = document.getElementById('pharmacyBadge');
      if (!countEl || !badgeEl) return;
      countEl.textContent = count;
      countEl.classList.toggle('empty', count === 0);
      badgeEl.textContent = count;
      badgeEl.classList.toggle('show', count > 0);

      const subtotal = cart.reduce((s, c) => s + c.price * c.qty, 0);
      const delivery = cart.length > 0 ? 15 : 0;
      const total = subtotal + delivery;

      renderCartItems(cart, document.getElementById('cartTotals'), document.getElementById('cartItems'), false);
      if (cart.length > 0) {
        document.getElementById('cartSubtotal').textContent = `GHS ${subtotal}`;
        document.getElementById('cartDelivery').textContent = `GHS ${delivery}`;
        document.getElementById('cartGrandTotal').textContent = `GHS ${total}`;
      }

      renderCartItems(cart, document.getElementById('cartModalTotals'), document.getElementById('cartModalItems'), true);
      if (cart.length > 0) {
        document.getElementById('modalSubtotal').textContent = `GHS ${subtotal}`;
        document.getElementById('modalDelivery').textContent = `GHS ${delivery}`;
        document.getElementById('modalTotal').textContent = `GHS ${total}`;
      }
    }

    function checkoutCart() {
      if (cart.length === 0) return;
      const hasRx = cart.some(c => c.rx);
      const items = cart.map(c => ({ ...c }));
      const subtotal = items.reduce((s, c) => s + c.price * c.qty, 0);
      const delivery = 15;
      const total = subtotal + delivery;
      const ref = generateRef('CM-OR');
      cart = [];
      updateCart();
      closeCartModal();
      showSuccess(' ', 'Order Placed!', `Your order of GHS ${total} has been placed. Ref: ${ref}. Tracking your order now...`);
      if (currentPatient) {
        addPatientOrder({ items, subtotal, delivery, total, ref, hasRx, status: 'processing', patient: currentPatient.name, patientEmail: currentPatient.email });
      }
      setTimeout(() => {
        closeSuccessModal();
        openOrderTracking({ items, subtotal, delivery, total, ref, hasRx });
      }, 1500);
    }

    function toggleCartModal() {
      const modal = document.getElementById('cartModal');
      modal.classList.add('active');
      const focusable = modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
      if (focusable.length) focusable[0].focus();
    }
    function closeCartModal() {
      document.getElementById('cartModal').classList.remove('active');
    }

    // ==================== BOOKING ====================
    let selectedService = null;
    let selectedPro = null;

    function selectService(el) {
      document.querySelectorAll('.service-option').forEach(o => o.classList.remove('selected'));
      el.classList.add('selected');
      selectedService = { name: el.dataset.service, price: parseInt(el.dataset.price) };
      updateBookingSummary();
    }

    function triggerImageUpload(inputId) {
      document.getElementById(inputId).click();
    }

    function handleServiceImage(input, imgEl) {
      const file = input.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function(e) {
        imgEl.src = e.target.result;
        imgEl.style.display = 'block';
        imgEl.parentElement.classList.remove('no-img');
      };
      reader.readAsDataURL(file);
    }

    function selectProfessional(el) {
      document.querySelectorAll('.pro-option').forEach(o => o.classList.remove('selected'));
      el.classList.add('selected');
      selectedPro = { name: el.dataset.pro, price: parseInt(el.dataset.price) };
      updateBookingSummary();
    }

    function updateBookingSummary() {
      document.getElementById('sumService').textContent = selectedService ? selectedService.name : '';
      document.getElementById('sumPro').textContent = selectedPro ? selectedPro.name : '';
      document.getElementById('sumDate').textContent = document.getElementById('bookDate').value || '';
      document.getElementById('sumTime').textContent = document.getElementById('bookTime').value || '';
      const price = selectedPro ? selectedPro.price : (selectedService ? selectedService.price : 0);
      const fee = Math.round(price * 0.05);
      const sumServiceFee = document.getElementById('sumServiceFee');
      if (sumServiceFee) sumServiceFee.textContent = `GHS ${price}`;
      document.getElementById('sumFee').textContent = `GHS ${fee}`;
      document.getElementById('sumTotal').textContent = `GHS ${price + fee}`;
    }

    if (document.getElementById('bookDate')) document.getElementById('bookDate').addEventListener('change', updateBookingSummary);
    if (document.getElementById('bookTime')) document.getElementById('bookTime').addEventListener('change', updateBookingSummary);

    function confirmBooking() {
      const name = document.getElementById('bookName').value.trim();
      const phone = document.getElementById('bookPhone').value.trim();
      const address = document.getElementById('bookAddress').value.trim();
      const date = document.getElementById('bookDate').value;
      const time = document.getElementById('bookTime').value;
      const payment = document.getElementById('bookPayment').value;
      if (!selectedService) { showToast(' ', 'Please select a service'); return; }
      if (!selectedPro) { showToast(' ', 'Please select a professional'); return; }
      if (!name) { showToast(' ', 'Please enter your full name'); return; }
      if (!phone) { showToast(' ', 'Please enter your phone number'); return; }
      if (!/^0\d{9}$/.test(phone.replace(/[\s\-()]/g, ''))) { showToast(' ', 'Enter a valid Ghana phone number (e.g. 0241234567)'); return; }
      if (!address) { showToast(' ', 'Please enter your address'); return; }
      if (!date || !time) { showToast(' ', 'Please select a date and time'); return; }
      const price = selectedPro.price;
      const fee = Math.round(price * 0.05);
      const payLabels = { momo: 'MTN MoMo', telecel: 'Telecel Cash', at: 'AT Money', bank: 'Bank Transfer', cash: 'Cash on Visit' };
      showSuccess('', 'Booking Confirmed!', `${selectedService.name} with ${selectedPro.name} on ${date} at ${time}. Total: GHS ${price + fee} via ${payLabels[payment]}. Payment is held in escrow.`);
    }

    // ==================== APPLICATION ====================
    function handleProfilePhoto(e) {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function (ev) {
        document.getElementById('profilePhotoPreview').src = ev.target.result;
        document.getElementById('profilePhotoPreview').style.display = 'block';
        document.getElementById('profilePhotoPlaceholder').style.display = 'none';
      };
      reader.readAsDataURL(file);
    }

    function handleDocUpload(e) {
      const files = Array.from(e.target.files);
      files.forEach(f => addDoc(f));
    }

    function handleDocDrop(e) {
      e.preventDefault();
      e.currentTarget.classList.remove('dragover');
      const files = Array.from(e.dataTransfer.files);
      files.forEach(f => addDoc(f));
    }

    function addDoc(file) {
      if (file.size > 5 * 1024 * 1024) { showToast(' ', 'File too large (max 5MB)'); return; }
      uploadedDocs.push(file);
      renderDocPreviews();
    }

    function renderDocPreviews() {
      revokeAllObjectURLs();
      const preview = document.getElementById('docPreview');
      preview.innerHTML = uploadedDocs.map((f, i) => {
        const isImg = f.type.startsWith('image/');
        return `<div class="up-item">
      ${isImg ? `<img src="${trackObjectURL(URL.createObjectURL(f))}" alt="">` : `<div style="display:flex;align-items:center;justify-content:center;height:100%;font-size:11px;color:var(--ink-soft);padding:4px;text-align:center;"> ${f.name.substring(0, 12)}</div>`}
      <button class="up-remove" onclick="removeDoc(${i})"></button>
    </div>`;
      }).join('');
    }

    function removeDoc(i) {
      uploadedDocs.splice(i, 1);
      renderDocPreviews();
    }

    function submitApplication() {
      const firstName = document.getElementById('apFirstName').value.trim();
      const lastName = document.getElementById('apLastName').value.trim();
      const email = document.getElementById('apEmail').value.trim();
      const phone = document.getElementById('apPhone').value.trim();
      const category = document.getElementById('apCategory').value;
      const experience = document.getElementById('apExperience').value;
      const council = document.getElementById('apCouncil').value;
      const license = document.getElementById('apLicense').value.trim();
      const institution = document.getElementById('apInstitution').value.trim();
      if (!firstName) { showToast(' ', 'Please enter your first name'); return; }
      if (!lastName) { showToast(' ', 'Please enter your last name'); return; }
      if (!email) { showToast(' ', 'Please enter your email address'); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showToast(' ', 'Please enter a valid email address'); return; }
      if (!phone) { showToast(' ', 'Please enter your phone number'); return; }
      if (!/^0\d{9}$/.test(phone.replace(/[\s\-()]/g, ''))) { showToast(' ', 'Enter a valid Ghana phone number (e.g. 0241234567)'); return; }
      if (!category) { showToast(' ', 'Please select your professional category'); return; }
      if (!experience) { showToast(' ', 'Please select your years of experience'); return; }
      if (!council) { showToast(' ', 'Please select your council'); return; }
      if (!license) { showToast(' ', 'Please enter your license number'); return; }
      if (!/^([A-Z]{2,4}-GH-\d{4,6})$/i.test(license) && !/[A-Z0-9]{4,}/i.test(license)) { showToast(' ', 'Enter a valid license number (e.g. NMC-GH-77219)'); return; }
      if (!institution) { showToast(' ', 'Please enter your training institution'); return; }
      const id = generateRef('CM-AP');
      pendingApplications.unshift({
        id, firstName, lastName, email, phone, category, experience, council, license, institution,
        status: 'pending',
        date: new Date().toLocaleDateString('en-GB', { year: 'numeric', month: 'short', day: 'numeric' })
      });
      saveState();
      showSuccess('', 'Application Submitted!', 'Your application is under review. You\'ll receive an SMS within 48 hours once your credentials have been verified. Check your phone for updates.');
    }

    // ==================== REVIEWS ====================
    function renderReviews() {
      const list = document.getElementById('reviewList');
      if (!list) return;
      list.innerHTML = initialReviews.map(r => `
    <div class="review-card">
      <div class="review-header">
        <div>
          <div class="review-author">${r.name}</div>
          <div class="star-display" style="margin-top:4px;">
            ${[1, 2, 3, 4, 5].map(s => `<span class="star ${s <= r.rating ? 'filled' : ''}"></span>`).join('')}
          </div>
        </div>
        <div class="review-date">${r.date}</div>
      </div>
      <div class="review-text">${r.text}</div>
      ${r.photo ? `<img src="${r.photo}" class="review-img" alt="Review photo">` : ''}
    </div>
  `).join('');
    }

    function handleReviewPhoto(e) {
      const file = e.target.files[0];
      if (!file) return;
      reviewPhotoFile = file;
      revokeAllObjectURLs();
      const preview = document.getElementById('reviewPhotoPreview');
      preview.innerHTML = `<div class="up-item"><img src="${trackObjectURL(URL.createObjectURL(file))}" alt=""><button class="up-remove" onclick="revokeAllObjectURLs();reviewPhotoFile=null;document.getElementById('reviewPhotoPreview').innerHTML=''"></button></div>`;
    }

    function handleReviewPhotoDrop(e) {
      e.preventDefault();
      e.currentTarget.classList.remove('dragover');
      const file = e.dataTransfer.files[0];
      if (file && file.type.startsWith('image/')) {
        reviewPhotoFile = file;
        revokeAllObjectURLs();
        const preview = document.getElementById('reviewPhotoPreview');
        preview.innerHTML = `<div class="up-item"><img src="${trackObjectURL(URL.createObjectURL(file))}" alt=""><button class="up-remove" onclick="revokeAllObjectURLs();reviewPhotoFile=null;document.getElementById('reviewPhotoPreview').innerHTML=''"></button></div>`;
      }
    }

    function submitReview() {
      const name = document.getElementById('reviewName').value.trim();
      const text = document.getElementById('reviewText').value.trim();
      const ratingEl = document.querySelector('input[name="rating"]:checked');
      if (!name || !text || !ratingEl) { showToast(' ', 'Please fill in all fields and select a rating'); return; }
      const rating = parseInt(ratingEl.value);
      const photoUrl = reviewPhotoFile ? trackObjectURL(URL.createObjectURL(reviewPhotoFile)) : null;
      initialReviews.unshift({ name, rating, date: 'Just now', text, photo: photoUrl });
      renderReviews();
      document.getElementById('reviewName').value = '';
      document.getElementById('reviewText').value = '';
      ratingEl.checked = false;
      reviewPhotoFile = null;
      document.getElementById('reviewPhotoPreview').innerHTML = '';
      showToast('', 'Review submitted! Thank you.');
    }

    // ==================== MODALS ====================
    function showSuccess(icon, title, msg) {
      document.getElementById('successIcon').textContent = icon;
      document.getElementById('successTitle').textContent = title;
      document.getElementById('successMsg').textContent = msg;
      const modal = document.getElementById('successModal');
      modal.classList.add('active');
      const focusable = modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
      if (focusable.length) focusable[0].focus();
    }
    function closeSuccessModal() { document.getElementById('successModal').classList.remove('active'); }

    // ==================== TOAST ====================
    function showToast(icon, msg) {
      const toast = document.getElementById('toast');
      document.querySelector('.toast .t-icon').textContent = icon;
      document.getElementById('toastMsg').textContent = msg;
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 2500);
    }

    // ==================== PROFESSIONALS ====================
    function renderProfessionals() {
      const grid = document.getElementById('proGrid');
      if (!grid) return;
      grid.innerHTML = professionals.map(p => `
    <div class="pro-card">
      <div class="pro-avatar pro-photo-wrap" style="background:${p.photo ? 'transparent' : p.grad};">
        ${p.photo ? `<img src="${p.photo}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover;" onclick="event.stopPropagation();openLightbox('${p.photo}','${escHtml(p.name)}  ${escHtml(p.role)}  ${escHtml(p.licBody)} ${escHtml(p.lic)}')">` : `<span class="initials">${p.initials}</span>`}
        <label class="pro-photo-upload" for="proPhotoInput_${p.id}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>
          Upload Photo
        </label>
        <input type="file" id="proPhotoInput_${p.id}" accept="image/*" style="display:none;" onchange="handleProPhoto(event,'${p.id}')">
        <div class="pro-verified"><svg viewBox="0 0 24 24" fill="none"><path d="M9 12l2 2 4-4" stroke="#0E4F4A" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="12" r="10" stroke="#0E4F4A" stroke-width="1.4"/></svg>Verified</div>
      </div>
      <div class="pro-body">
        <div class="pro-name">${p.name}</div>
        <div class="pro-role">${p.role}</div>
        <div class="pro-meta"><span><b>${p.rating}</b> rating</span><span><b>${p.visits}</b> visits</span><span>${p.area}</span></div>
        <div class="pro-lic"><span>${p.licBody} LIC.</span><span>${p.lic}</span></div>
        <div class="pro-rate"><b>GHS ${p.price}</b><span class="pro-book" onclick="switchTab('booking')">Book visit  </span></div>
      </div>
    </div>
  `).join('');
    }

    function renderBookingProfessionals() {
      const list = document.getElementById('bookingProList');
      if (!list) return;
      list.innerHTML = professionals.map(p => `
    <div class="pro-option" data-pro="${p.name}" data-price="${p.price}" onclick="selectProfessional(this)">
      <div class="po-avatar" style="background:${p.grad};">${p.initials}</div>
      <div>
        <div class="po-name">${p.name}</div>
        <div class="po-role">${p.role}  ${p.rating}</div>
      </div>
      <div class="po-price">GHS ${p.price}</div>
    </div>
  `).join('');
    }

    function handleProPhoto(e, proId) {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function (ev) {
        const pro = professionals.find(p => p.id === proId);
        if (pro) { pro.photo = ev.target.result; renderProfessionals(); }
      };
      reader.readAsDataURL(file);
    }

    // ==================== LABS ====================
    function renderLabs() {
      const grid = document.getElementById('labGrid');
      if (!grid) return;
      grid.innerHTML = labs.map(l => `
    <div class="lab-card">
      <div class="lab-card-top">
        <div class="lab-card-icon" style="${l.logo ? '' : 'background:' + l.color + '20;color:' + l.color + ';'}">
          ${l.logo ? `<img src="${l.logo}" alt="${l.name}" style="width:100%;height:100%;object-fit:cover;border-radius:8px;">` : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9 3v7.2a2 2 0 0 1-.5 1.3L4 15.5a2 2 0 0 0-.5 1.3V19a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-2.2a2 2 0 0 0-.5-1.3l-4.5-4a2 2 0 0 1-.5-1.3V3"/><path d="M8 3h8"/></svg>`}
        </div>
        <div>
          <h4>${l.name}</h4>
          <div class="lc-loc">${l.loc}</div>
        </div>
      </div>
      <div class="lc-specs">${l.specs.map(s => `<span class="lc-tag">${s}</span>`).join('')}</div>
      <div class="lc-rating"><span><b>${l.rating}</b> rating</span><span><b>${l.tests.toLocaleString()}</b> tests completed</span></div>
    </div>
  `).join('');
    }

    function handleLabLogo(e) {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function (ev) {
        document.getElementById('labLogoPreview').src = ev.target.result;
        document.getElementById('labLogoPreview').style.display = 'block';
        document.getElementById('labLogoPlaceholder').style.display = 'none';
        labLogoFile = file;
      };
      reader.readAsDataURL(file);
    }

    function handleLabDocUpload(e) {
      Array.from(e.target.files).forEach(f => addLabDoc(f));
    }
    function handleLabDocDrop(e) {
      e.preventDefault();
      e.currentTarget.classList.remove('dragover');
      Array.from(e.dataTransfer.files).forEach(f => addLabDoc(f));
    }
    function addLabDoc(file) {
      if (file.size > 5 * 1024 * 1024) { showToast(' ', 'File too large (max 5MB)'); return; }
      labDocs.push(file);
      renderLabDocPreviews();
    }
    function renderLabDocPreviews() {
      revokeAllObjectURLs();
      const preview = document.getElementById('labDocPreview');
      preview.innerHTML = labDocs.map((f, i) => {
        const isImg = f.type.startsWith('image/');
        return `<div class="up-item">
      ${isImg ? `<img src="${trackObjectURL(URL.createObjectURL(f))}" alt="">` : `<div style="display:flex;align-items:center;justify-content:center;height:100%;font-size:11px;color:var(--ink-soft);padding:4px;text-align:center;"> ${f.name.substring(0, 12)}</div>`}
      <button class="up-remove" onclick="removeLabDoc(${i})"></button>
    </div>`;
      }).join('');
    }
    function removeLabDoc(i) { labDocs.splice(i, 1); renderLabDocPreviews(); }

    function submitLabRegistration() {
      const name = document.getElementById('labName').value.trim();
      const contact = document.getElementById('labContact').value.trim();
      const phone = document.getElementById('labPhone').value.trim();
      const email = document.getElementById('labEmail').value.trim();
      const address = document.getElementById('labAddress').value.trim();
      const license = document.getElementById('labLicense').value.trim();
      const specs = Array.from(document.querySelectorAll('.lab-spec:checked')).map(cb => cb.value);
      if (!name) { showToast(' ', 'Please enter laboratory name'); return; }
      if (!contact) { showToast(' ', 'Please enter contact person'); return; }
      if (!phone) { showToast(' ', 'Please enter phone number'); return; }
      if (!/^0\d{9}$/.test(phone.replace(/[\s\-()]/g, ''))) { showToast(' ', 'Enter a valid Ghana phone number'); return; }
      if (!email) { showToast(' ', 'Please enter email address'); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showToast(' ', 'Please enter a valid email address'); return; }
      if (!address) { showToast(' ', 'Please enter lab address'); return; }
      if (!license) { showToast(' ', 'Please enter FDA license number'); return; }
      if (specs.length === 0) { showToast(' ', 'Please select at least one specialization'); return; }
      const id = generateRef('CM-LB');
      pendingLabRegistrations.unshift({
        id, name, contact, phone, email, address, license, specs,
        status: 'pending',
        date: new Date().toLocaleDateString('en-GB', { year: 'numeric', month: 'short', day: 'numeric' })
      });
      saveState();
      showSuccess('', 'Registration Submitted!', `${name} has been submitted for review. You'll receive a verification call within 48 hours, and your lab will appear in the directory once approved.`);
      document.getElementById('labName').value = '';
      document.getElementById('labContact').value = '';
      document.getElementById('labPhone').value = '';
      document.getElementById('labEmail').value = '';
      document.getElementById('labAddress').value = '';
      document.getElementById('labLicense').value = '';
      document.querySelectorAll('.lab-spec:checked').forEach(cb => cb.checked = false);
      labDocs = [];
      document.getElementById('labDocPreview').innerHTML = '';
      labLogoFile = null;
      document.getElementById('labLogoPreview').style.display = 'none';
      document.getElementById('labLogoPlaceholder').style.display = '';
    }

    // ==================== DRUG IMAGE UPLOAD ====================
    function uploadDrugImage(drugId) {
      document.getElementById('drugImgInput_' + drugId).click();
    }
    function handleDrugImageUpload(e, drugId) {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function (ev) {
        const drug = drugs.find(d => d.id === drugId);
        if (drug) { drug.image = ev.target.result; renderDrugs(currentFilter, document.getElementById('drugSearchInput').value); }
      };
      reader.readAsDataURL(file);
    }

    // ==================== ADD DRUG ====================
    function openAddDrugModal() {
      document.getElementById('addDrugModal').classList.add('active');
      const focusable = document.getElementById('addDrugModal').querySelectorAll('button, input, select, textarea');
      if (focusable.length) focusable[0].focus();
    }
    function closeAddDrugModal() { document.getElementById('addDrugModal').classList.remove('active'); }

    function handleNewDrugImage(e) {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function (ev) {
        document.getElementById('newDrugImgPreview').src = ev.target.result;
        document.getElementById('newDrugImgPreview').style.display = 'block';
        document.getElementById('newDrugImgPlaceholder').style.display = 'none';
        newDrugImageFile = file;
      };
      reader.readAsDataURL(file);
    }

    function addNewDrug() {
      const name = document.getElementById('newDrugName').value.trim();
      const generic = document.getElementById('newDrugGeneric').value.trim();
      const category = document.getElementById('newDrugCategory').value;
      const price = parseInt(document.getElementById('newDrugPrice').value);
      const desc = document.getElementById('newDrugDesc').value.trim();
      const stock = parseInt(document.getElementById('newDrugStock').value) || 0;
      const rx = document.getElementById('newDrugRx').checked;
      if (!name) { showToast(' ', 'Please enter drug name'); return; }
      if (!generic) { showToast(' ', 'Please enter generic / dosage'); return; }
      if (!price || price <= 0) { showToast(' ', 'Please enter a valid price'); return; }
      if (!desc) { showToast(' ', 'Please enter a description'); return; }
      const newId = Math.max(...drugs.map(d => d.id)) + 1;
      const newDrug = { id: newId, name, generic, category, price, desc, rx, stock, image: newDrugImageFile ? document.getElementById('newDrugImgPreview').src : null };
      drugs.push(newDrug);
      renderDrugs(currentFilter, document.getElementById('drugSearchInput').value);
      closeAddDrugModal();
      showToast(' ', `${name} added to pharmacy`);
      document.getElementById('newDrugName').value = '';
      document.getElementById('newDrugGeneric').value = '';
      document.getElementById('newDrugPrice').value = '';
      document.getElementById('newDrugDesc').value = '';
      document.getElementById('newDrugStock').value = '';
      document.getElementById('newDrugRx').checked = false;
      newDrugImageFile = null;
      document.getElementById('newDrugImgPreview').style.display = 'none';
      document.getElementById('newDrugImgPlaceholder').style.display = '';
    }

    // ==================== TRACKING ====================
    let currentTrackingMode = null; // 'order' or 'booking'
    let currentTrackingStep = 0;
    let orderEscrowReleased = false;

    function generateRef(prefix) {
      return prefix + '-' + Math.random().toString(36).substring(2, 8).toUpperCase();
    }

    // --- ORDER TRACKING ---
    function openOrderTracking(order) {
      currentTrackingMode = 'order';
      currentTrackingStep = 0;
      orderEscrowReleased = false;

      document.getElementById('trackingTitle').textContent = 'Track Your Order';
      document.getElementById('trackServiceName').textContent = 'Pharmacy Order';
      document.getElementById('trackProName').textContent = order.hasRx ? 'Contains prescription items  verified before dispatch' : 'Delivered by a registered professional';
      document.getElementById('trackRef').textContent = order.ref;

      // Escrow bar
      updateEscrowBar('held', order.total);

      // Items
      document.getElementById('trackItemsWrap').style.display = 'block';
      document.getElementById('trackItemsHeader').textContent = `${order.items.length} item${order.items.length > 1 ? 's' : ''} ordered`;
      document.getElementById('trackItemsList').innerHTML = order.items.map(c => `
    <div class="track-item">
      <div class="track-item-img">${drugIcons[c.iconKey] || drugIcons.tablet}</div>
      <div class="track-item-info">
        <div class="track-item-name">${c.name} ${c.rx ? '' : ''}</div>
        <div class="track-item-qty">Qty: ${c.qty}</div>
      </div>
      <div class="track-item-price">GHS ${c.price * c.qty}</div>
    </div>
  `).join('');

      // Payment
      document.getElementById('trackPaymentWrap').style.display = 'block';
      document.getElementById('tpSubtotal').textContent = `GHS ${order.subtotal}`;
      document.getElementById('tpDelivery').textContent = `GHS ${order.delivery}`;
      document.getElementById('tpTotal').textContent = `GHS ${order.total}`;

      // Timeline
      renderOrderTimeline(0);

      // Actions
      document.getElementById('trackActions').innerHTML = '';

      // Open modal
      document.getElementById('trackingModal').classList.add('active');
      const focusable = document.getElementById('trackingModal').querySelectorAll('button');
      if (focusable.length) focusable[0].focus();

      // Advance steps
      if (trackingInterval) clearTimeout(trackingInterval);
      let step = 0;
      const stepDelays = [3000, 4000, 5000, 4000, 0];
      function advanceOrderStep() {
        step++;
        if (step > 5) { clearTimeout(trackingInterval); return; }
        currentTrackingStep = step;
        renderOrderTimeline(step);
        if (step === 1) updateEscrowBar('processing', order.total);
        if (step === 4) {
          // Arrived  show confirm button
          updateEscrowBar('held', order.total);
          document.getElementById('trackActions').innerHTML = `
        <button class="track-confirm" id="confirmDeliveryBtn" onclick="confirmOrderDelivery('${order.ref}', ${order.total})">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
          Confirm Delivery &amp; Release Escrow
        </button>`;
        }
        if (step < 5) {
          trackingInterval = setTimeout(advanceOrderStep, stepDelays[step] || 3000);
        }
      }
      trackingInterval = setTimeout(advanceOrderStep, stepDelays[0]);
    }

    function renderOrderTimeline(activeStep) {
      const steps = [
        { title: 'Order Confirmed', desc: 'Payment of your full order amount is now held securely in escrow.', time: 'Just now' },
        { title: 'Pharmacist Review', desc: 'A licensed pharmacist is verifying your order and prescription items.', time: '~1 min' },
        { title: 'Packed & Dispatched', desc: 'Your order has been packed and assigned to a registered delivery professional.', time: '~5 min' },
        { title: 'On the Way', desc: 'Your order is en route to your delivery address.', time: '~10 min' },
        { title: 'Delivered', desc: 'Your order has arrived. Please confirm receipt to release escrow payment.', time: '' },
        { title: 'Escrow Released', desc: 'Payment released to the pharmacy. Order complete.', time: '' }
      ];
      renderTimelineSteps(steps, activeStep);
    }

    // --- BOOKING TRACKING ---
    function openTrackingModal(serviceName, proName, ref) {
      currentTrackingMode = 'booking';
      currentTrackingStep = 0;
      lastBookingRef = ref;

      document.getElementById('trackingTitle').textContent = 'Track Your Booking';
      document.getElementById('trackServiceName').textContent = serviceName;
      document.getElementById('trackProName').textContent = proName;
      document.getElementById('trackRef').textContent = ref;

      // Hide order-specific sections
      document.getElementById('trackItemsWrap').style.display = 'none';
      document.getElementById('trackPaymentWrap').style.display = 'none';

      // Escrow bar
      const pro = professionals.find(p => p.name === proName);
      const price = pro ? pro.price : 0;
      const fee = Math.round(price * 0.05);
      updateEscrowBar('held', price + fee);

      // Timeline
      renderBookingTimeline(0);

      // Actions
      document.getElementById('trackActions').innerHTML = '';

      // Open
      document.getElementById('trackingModal').classList.add('active');
      const focusable = document.getElementById('trackingModal').querySelectorAll('button');
      if (focusable.length) focusable[0].focus();

      // Advance
      if (trackingInterval) clearTimeout(trackingInterval);
      let step = 0;
      function advanceBookingStep() {
        step++;
        if (step > 4) { clearTimeout(trackingInterval); return; }
        currentTrackingStep = step;
        renderBookingTimeline(step);
        if (step === 4) {
          // Visit complete  show confirm button
          document.getElementById('trackActions').innerHTML = `
        <button class="track-confirm" onclick="confirmBookingVisit('${ref}')">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
          Confirm Visit Completed &amp; Release Escrow
        </button>`;
        }
        if (step < 5) trackingInterval = setTimeout(advanceBookingStep, step === 0 ? 3000 : 4000);
      }
      trackingInterval = setTimeout(advanceBookingStep, 3000);
    }

    function renderBookingTimeline(activeStep) {
      const steps = [
        { title: 'Booking Confirmed', desc: 'Your booking has been received and payment held in escrow.', time: 'Just now' },
        { title: 'Professional Assigned', desc: 'A verified professional has accepted your booking request.', time: '~1 min' },
        { title: 'On the Way', desc: 'Your professional is en route to your location.', time: '~5 min' },
        { title: 'Visit in Progress', desc: 'The home visit is currently underway.', time: '' },
        { title: 'Visit Completed', desc: 'Service confirmed. Payment released from escrow.', time: '' }
      ];
      renderTimelineSteps(steps, activeStep);
    }

    // --- CONFIRM ACTIONS ---
    function confirmOrderDelivery(ref, total) {
      const btn = document.getElementById('confirmDeliveryBtn');
      if (btn) { btn.disabled = true; btn.innerHTML = 'Processing...'; }
      setTimeout(() => {
        orderEscrowReleased = true;
        updateEscrowBar('released', total);
        renderOrderTimeline(5);
        if (currentPatient) {
          const ord = patientOrders.find(o => o.ref === ref);
          if (ord) ord.status = 'completed';
        }
        document.getElementById('trackActions').innerHTML = `
      <div class="track-confirmed-msg">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1B5E20" stroke-width="2" style="display:inline-block;vertical-align:middle;margin-right:8px;"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
        Delivery confirmed! GHS ${total} released from escrow to the pharmacy.
      </div>`;
      }, 800);
    }

    function confirmBookingVisit(ref) {
      const pro = professionals.find(p => true);
      updateEscrowBar('released', 0);
      renderBookingTimeline(4);
      if (currentPatient) {
        const bk = patientBookings.find(b => b.ref === ref);
        if (bk) bk.status = 'completed';
      }
      document.getElementById('trackActions').innerHTML = `
    <div class="track-confirmed-msg">
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1B5E20" stroke-width="2" style="display:inline-block;vertical-align:middle;margin-right:8px;"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
      Visit confirmed! Escrow payment released to the professional.
    </div>`;
    }

    // --- ESCROW BAR ---
    function updateEscrowBar(state, amount) {
      const bar = document.getElementById('escrowBar');
      const badge = document.getElementById('escrowBadge');
      const badgeText = document.getElementById('escrowBadgeText');
      const amountEl = document.getElementById('escrowAmount');
      bar.className = 'escrow-bar ' + state;
      badge.className = 'escrow-badge ' + state;
      amountEl.textContent = amount > 0 ? `GHS ${amount}` : '';
      if (state === 'held') { badgeText.textContent = 'Payment Held in Escrow'; }
      else if (state === 'processing') { badgeText.textContent = 'Order Processing'; }
      else if (state === 'released') { badgeText.textContent = 'Escrow Released'; }
    }

    // --- SHARED TIMELINE RENDERER ---
    function renderTimelineSteps(steps, activeStep) {
      const timeline = document.getElementById('trackingTimeline');
      timeline.innerHTML = steps.map((s, i) => {
        let cls = 'pending';
        if (i < activeStep) cls = 'done';
        else if (i === activeStep) cls = 'active';
        return `<div class="timeline-step ${cls}">
      <h4>${s.title}</h4>
      <p>${s.desc}</p>
      ${s.time ? `<div class="ts-time">${s.time}</div>` : ''}
    </div>`;
      }).join('');
    }

    function closeTrackingModal() {
      document.getElementById('trackingModal').classList.remove('active');
      if (trackingInterval) { clearTimeout(trackingInterval); trackingInterval = null; }
    }

    // Override confirmBooking to use tracking
    confirmBooking = function () {
      const name = document.getElementById('bookName').value.trim();
      const phone = document.getElementById('bookPhone').value.trim();
      const address = document.getElementById('bookAddress').value.trim();
      const date = document.getElementById('bookDate').value;
      const time = document.getElementById('bookTime').value;
      const payment = document.getElementById('bookPayment').value;
      if (!selectedService) { showToast(' ', 'Please select a service'); return; }
      if (!selectedPro) { showToast(' ', 'Please select a professional'); return; }
      if (!name) { showToast(' ', 'Please enter your full name'); return; }
      if (!phone) { showToast(' ', 'Please enter your phone number'); return; }
      if (!/^0\d{9}$/.test(phone.replace(/[\s\-()]/g, ''))) { showToast(' ', 'Enter a valid Ghana phone number (e.g. 0241234567)'); return; }
      if (!address) { showToast(' ', 'Please enter your address'); return; }
      if (!date || !time) { showToast(' ', 'Please select a date and time'); return; }
      const price = selectedPro.price;
      const fee = Math.round(price * 0.05);
      const ref = generateRef('CM-BK');
      openPaymentModal({
        service: selectedService.name,
        professional: selectedPro.name,
        date: date,
        time: time,
        price: price,
        fee: fee,
        total: price + fee,
        ref: ref,
        method: payment
      });
    };

    function completeBookingAfterPayment(data) {
      const ref = data.ref;
      if (currentPatient) {
        addPatientBooking({ service: data.service, professional: data.professional, date: data.date, time: data.time, total: data.total, ref, status: 'in-progress', patient: currentPatient.name, patientEmail: currentPatient.email });
      }
      openTrackingModal(data.service + ' with ' + data.professional, data.professional, ref);
    }

    // ==================== PAYMENT MODAL ====================
    let selectedPayMethod = 'momo';
    window._payContext = {};

    function openPaymentModal(data) {
      window._payContext = data;
      selectedPayMethod = 'momo';
      document.getElementById('payFormView').style.display = '';
      document.getElementById('payReceiptView').style.display = 'none';
      document.getElementById('paySvcName').textContent = data.service;
      document.getElementById('payProName').textContent = data.professional;
      document.getElementById('payDateTime').textContent = data.date + '  ' + data.time;
      document.getElementById('paySvcFee').textContent = 'GH ' + data.price;
      document.getElementById('payPlatFee').textContent = 'GH ' + data.fee;
      document.getElementById('payTotal').textContent = 'GH ' + data.total;
      document.getElementById('payBankRef').textContent = data.ref;
      const btn = document.getElementById('payBtn');
      btn.innerHTML = '<span class="pay-btn-text">Pay GH ' + data.total + ' Now</span><span class="spinner"></span>';
      btn.disabled = false;
      // Reset method selection
      document.querySelectorAll('.pay-method').forEach(m => m.classList.remove('selected'));
      document.querySelector('.pay-method[data-method="momo"]').classList.add('selected');
      showPayMethodUI('momo');
      document.getElementById('paymentModal').classList.add('active');
    }

    function closePaymentModal() {
      document.getElementById('paymentModal').classList.remove('active');
    }

    function selectPayMethod(el) {
      document.querySelectorAll('.pay-method').forEach(m => m.classList.remove('selected'));
      el.classList.add('selected');
      selectedPayMethod = el.dataset.method;
      showPayMethodUI(selectedPayMethod);
    }

    function showPayMethodUI(method) {
      const phoneRow = document.getElementById('payPhoneRow');
      const bankDetails = document.getElementById('payBankDetails');
      phoneRow.classList.toggle('show', method === 'momo' || method === 'telecel' || method === 'at');
      bankDetails.classList.toggle('show', method === 'bank');
      const phoneInput = document.getElementById('payPhone');
      if (method === 'momo') { phoneInput.placeholder = '024 XXX XXXX (MTN)'; }
      else if (method === 'telecel') { phoneInput.placeholder = '020 XXX XXXX (Telecel)'; }
      else if (method === 'at') { phoneInput.placeholder = '026 XXX XXXX (AT)'; }
    }

    function processPayment() {
      const data = window._payContext;
      if (selectedPayMethod !== 'cash') {
        const phone = document.getElementById('payPhone').value.trim();
        if (!phone || !/^0\d{9}$/.test(phone.replace(/[\s\-()]/g, ''))) {
          showToast(' ', 'Please enter a valid mobile number');
          return;
        }
      }
      const btn = document.getElementById('payBtn');
      btn.classList.add('loading');
      btn.disabled = true;
      setTimeout(() => {
        btn.classList.remove('loading');
        btn.disabled = false;
        showPaymentReceipt(data);
      }, 2000);
    }

    function showPaymentReceipt(data) {
      document.getElementById('payFormView').style.display = 'none';
      document.getElementById('payReceiptView').style.display = '';
      document.getElementById('payReceiptMsg').textContent =
        'Your payment of GH ' + data.total + ' is held in escrow and will be released to ' + data.professional + ' after the visit is confirmed.';
      document.getElementById('payReceiptRef').textContent = data.ref;
      document.getElementById('payReceiptDetails').innerHTML = `
    <div class="prd-row"><span>Service</span><span>${data.service}</span></div>
    <div class="prd-row"><span>Professional</span><span>${data.professional}</span></div>
    <div class="prd-row"><span>Date & Time</span><span>${data.date}  ${data.time}</span></div>
    <div class="prd-row"><span>Payment method</span><span>${{ momo: 'MTN MoMo', telecel: 'Telecel Cash', at: 'AT Money', bank: 'Bank Transfer', cash: 'Cash on Visit' }[data.method]}</span></div>
    <div class="prd-row"><span>Amount paid</span><span style="color:var(--green);">GHS ${data.total}</span></div>
    <div class="prd-row"><span>Escrow status</span><span style="color:var(--gold);">Held securely</span></div>
  `;
      completeBookingAfterPayment(data);
    }

    // ==================== MODAL ACCESSIBILITY ====================
    const allModalIds = ['cartModal', 'successModal', 'addDrugModal', 'trackingModal', 'authModal', 'paymentModal', 'addMedRecordModal'];
    function getActiveModal() {
      for (const id of allModalIds) {
        const m = document.getElementById(id);
        if (m && (m.classList.contains('active') || m.classList.contains('open'))) return m;
      }
      return null;
    }

    document.addEventListener('keydown', function (e) {
      const modal = getActiveModal();
      if (!modal) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        if (modal.id === 'cartModal') closeCartModal();
        else if (modal.id === 'successModal') closeSuccessModal();
        else if (modal.id === 'addDrugModal') closeAddDrugModal();
        else if (modal.id === 'trackingModal') closeTrackingModal();
        else if (modal.id === 'authModal') closeAuthModal();
        else if (modal.id === 'paymentModal') closePaymentModal();
        else if (modal.id === 'addMedRecordModal') closeAddMedRecord();
        return;
      }
      if (e.key === 'Tab') {
        const focusable = modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first) { e.preventDefault(); last.focus(); }
        } else {
          if (document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
      }
    });

    // ==================== PATIENT AUTH ====================
    function escHtml(s) { const d = document.createElement('div'); d.textContent = s; return d.innerHTML; }

    // ==================== QUICK BOOK (second, faster path into booking) ====================
    function openQuickBook() {
      document.getElementById('quickBookModal').classList.add('active');
    }
    function closeQuickBook() {
      document.getElementById('quickBookModal').classList.remove('active');
    }
    function quickBookGo(serviceName) {
      closeQuickBook();
      switchTab('booking');
      const opt = document.querySelector(`.service-option[data-service="${serviceName}"]`);
      if (opt) {
        selectService(opt);
        opt.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      showToast('', serviceName + ' selected  finish your details below');
    }

    // ==================== LIGHTBOX (full-size photo, for ID verification) ====================
    function openLightbox(src, caption) {
      document.getElementById('lightboxImg').src = src;
      document.getElementById('lightboxCaption').textContent = caption || '';
      document.getElementById('lightboxModal').classList.add('active');
    }
    function closeLightbox() {
      document.getElementById('lightboxModal').classList.remove('active');
    }
    let currentPatient = null;
    const patientBookings = [];
    const patientOrders = [];
    const patientDocs = [];

    function openAuthModal() {
      document.getElementById('authModal').classList.add('active');
      switchAuthTab('login');
    }
    function closeAuthModal() {
      document.getElementById('authModal').classList.remove('active');
    }
    function switchAuthTab(tab) {
      document.getElementById('authTabLogin').classList.toggle('active', tab === 'login');
      document.getElementById('authTabSignup').classList.toggle('active', tab === 'signup');
      document.getElementById('authLoginForm').classList.toggle('active', tab === 'login');
      document.getElementById('authSignupForm').classList.toggle('active', tab === 'signup');
    }

    function handleLogin(e) {
      e.preventDefault();
      const email = document.getElementById('loginEmail').value.trim();
      const password = document.getElementById('loginPassword').value;
      if (!email || !password) { showToast(' ', 'Please fill in all fields'); return; }
      currentPatient = {
        name: email.split('@')[0].replace(/[^a-zA-Z]/g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
        email: email,
        phone: '',
        joined: new Date().toLocaleDateString('en-GB', { year: 'numeric', month: 'short', day: 'numeric' }),
        id: 'PT-' + Math.random().toString(36).slice(2, 8).toUpperCase()
      };
      if (email.toLowerCase() === ADMIN_DEMO_EMAIL) {
        isAdmin = true;
      }
      closeAuthModal();
      updateAuthUI();
      saveState();
      showToast('', 'Signed in as ' + currentPatient.name);
      renderRecords();
    }

    function handleSignup(e) {
      e.preventDefault();
      const name = document.getElementById('signupName').value.trim();
      const email = document.getElementById('signupEmail').value.trim();
      const phone = document.getElementById('signupPhone').value.trim();
      const pw = document.getElementById('signupPassword').value;
      const confirm = document.getElementById('signupConfirm').value;
      if (!name || !email || !phone || !pw) { showToast(' ', 'Please fill in all fields'); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showToast(' ', 'Enter a valid email address'); return; }
      if (!/^0\d{9}$/.test(phone.replace(/[\s\-()]/g, ''))) { showToast(' ', 'Enter a valid Ghana phone number'); return; }
      if (pw.length < 8) { showToast(' ', 'Password must be at least 8 characters'); return; }
      if (pw !== confirm) { showToast(' ', 'Passwords do not match'); return; }
      if (!document.getElementById('agreeTerms').checked) { showToast(' ', 'Please agree to the Terms of Service'); return; }
      currentPatient = {
        name: name,
        email: email,
        phone: phone,
        joined: new Date().toLocaleDateString('en-GB', { year: 'numeric', month: 'short', day: 'numeric' }),
        id: 'PT-' + Math.random().toString(36).slice(2, 8).toUpperCase()
      };
      closeAuthModal();
      updateAuthUI();
      saveState();
      showToast('', 'Account created! Welcome, ' + currentPatient.name);
      renderRecords();
    }

    function signOut() {
      currentPatient = null;
      updateAuthUI();
      closeAuthMenu();
      saveState();
      showToast('', 'You have been signed out');
      if (document.getElementById('tab-records').classList.contains('active')) {
        switchTab('home');
      }
    }

    function updateAuthUI() {
      const signInBtn = document.getElementById('authSignInBtn');
      const avatar = document.getElementById('authAvatar');
      const recordsTab = document.getElementById('recordsTab');
      const adminLink = document.getElementById('adminMenuLink');
      if (currentPatient) {
        signInBtn.style.display = 'none';
        avatar.style.display = 'flex';
        avatar.textContent = currentPatient.name.charAt(0);
        avatar.title = currentPatient.name;
        recordsTab.style.display = '';
        if (adminLink) adminLink.style.display = isAdmin ? '' : 'none';
      } else {
        signInBtn.style.display = '';
        avatar.style.display = 'none';
        recordsTab.style.display = 'none';
        if (adminLink) adminLink.style.display = 'none';
      }
    }

    function toggleAuthMenu(e) {
      e.stopPropagation();
      document.getElementById('authMenu').classList.toggle('open');
    }
    function closeAuthMenu() {
      const menu = document.getElementById('authMenu');
      if (menu) menu.classList.remove('open');
    }
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.auth-avatar') && !e.target.closest('.auth-menu')) {
        closeAuthMenu();
      }
    });

    function openProfileEdit() {
      if (!currentPatient) return;
      showToast('', 'Profile: ' + currentPatient.name + ' (' + currentPatient.email + ')');
    }

    // ==================== PATIENT RECORDS ====================
    function addPatientBooking(booking) {
      patientBookings.unshift(booking);
      saveState();
      renderRecords();
    }
    function addPatientOrder(order) {
      patientOrders.unshift(order);
      saveState();
      renderRecords();
    }
    function addPatientDoc(doc) {
      patientDocs.unshift(doc);
      saveState();
      renderRecords();
    }

    function renderRecords() {
      if (!currentPatient) return;
      // Header
      document.getElementById('recordsHeader').innerHTML = `
    <div class="records-avatar">${currentPatient.name.charAt(0)}</div>
    <div class="records-info">
      <h3>${escHtml(currentPatient.name)}</h3>
      <p>${escHtml(currentPatient.email)}${currentPatient.phone ? '  ' + escHtml(currentPatient.phone) : ''}</p>
      <div class="ri-badge"> Verified Patient  ${currentPatient.id}</div>
      <div style="font-size:12px;color:var(--ink-soft);margin-top:4px;">Member since ${currentPatient.joined}</div>
    </div>
  `;
      // Profile
      document.getElementById('recordsProfile').innerHTML = `
    <div class="record-row"><div class="rr-left"><span class="rr-title">Full Name</span></div><div class="rr-right" style="font-size:14px;">${escHtml(currentPatient.name)}</div></div>
    <div class="record-row"><div class="rr-left"><span class="rr-title">Email</span></div><div class="rr-right" style="font-size:14px;">${escHtml(currentPatient.email)}</div></div>
    <div class="record-row"><div class="rr-left"><span class="rr-title">Phone</span></div><div class="rr-right" style="font-size:14px;">${currentPatient.phone ? escHtml(currentPatient.phone) : '<span style="color:var(--ink-soft);">Not set</span>'}</div></div>
    <div class="record-row"><div class="rr-left"><span class="rr-title">Patient ID</span></div><div class="rr-right" style="font-size:13px;font-family:'IBM Plex Mono',monospace;">${currentPatient.id}</div></div>
    <div class="record-row"><div class="rr-left"><span class="rr-title">Total Bookings</span></div><div class="rr-right" style="font-size:14px;font-weight:600;">${patientBookings.length}</div></div>
    <div class="record-row"><div class="rr-left"><span class="rr-title">Total Orders</span></div><div class="rr-right" style="font-size:14px;font-weight:600;">${patientOrders.length}</div></div>
  `;
      // Bookings
      if (patientBookings.length === 0) {
        document.getElementById('recordsBookings').innerHTML = '<div class="records-empty"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg><p>No bookings yet</p></div>';
      } else {
        document.getElementById('recordsBookings').innerHTML = patientBookings.map(b => `
      <div class="record-row">
        <div class="rr-left">
          <span class="rr-title">${escHtml(b.service)}</span>
          <span class="rr-sub">${escHtml(b.professional)}  ${escHtml(b.date)} ${escHtml(b.time)}</span>
        </div>
        <div class="rr-right">
          <span class="rr-amount">GHS ${b.total}</span><br>
          <span class="record-status ${b.status === 'completed' ? 'confirmed' : 'pending'}">${b.status === 'completed' ? ' Completed' : ' In Progress'}</span>
        </div>
      </div>
    `).join('');
      }
      // Orders
      if (patientOrders.length === 0) {
        document.getElementById('recordsOrders').innerHTML = '<div class="records-empty"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/></svg><p>No orders yet</p></div>';
      } else {
        document.getElementById('recordsOrders').innerHTML = patientOrders.map(o => `
      <div class="record-row">
        <div class="rr-left">
          <span class="rr-title">${escHtml(o.ref)}</span>
          <span class="rr-sub">${o.items.length} item${o.items.length > 1 ? 's' : ''}  ${o.hasRx ? 'Rx required' : 'OTC'}</span>
        </div>
        <div class="rr-right">
          <span class="rr-amount">GHS ${o.total}</span><br>
          <span class="record-status ${o.status === 'completed' ? 'confirmed' : o.status === 'dispatched' ? 'processing' : 'pending'}">${o.status === 'completed' ? ' Delivered' : o.status === 'dispatched' ? ' Dispatched' : ' Processing'}</span>
        </div>
      </div>
    `).join('');
      }
      // Documents
      if (patientDocs.length === 0) {
        document.getElementById('recordsDocs').innerHTML = `
      <div class="records-empty">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
        <p>No documents uploaded yet</p>
      </div>
      <div style="text-align:center;margin-top:12px;">
        <button class="records-upload-btn" onclick="document.getElementById('patientDocInput').click()">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
          Upload a document
        </button>
        <input type="file" id="patientDocInput" accept=".pdf,.jpg,.jpeg,.png" style="display:none;" onchange="handlePatientDocUpload(event)">
        <p style="font-size:11px;color:var(--ink-soft);margin-top:8px;">Upload test results, prescriptions, or medical reports</p>
      </div>
    `;
      } else {
        document.getElementById('recordsDocs').innerHTML = patientDocs.map(d => `
      <div class="record-row">
        <div class="rr-left">
          <span class="rr-title">${escHtml(d.name)}</span>
          <span class="rr-sub">${d.type}  ${d.date}</span>
        </div>
        <div class="rr-right">
          ${d.preview ? `<img src="${d.preview}" alt="${escHtml(d.name)}" style="width:40px;height:40px;object-fit:cover;border-radius:4px;border:1px solid var(--line);">` : '<span style="font-size:12px;color:var(--ink-soft);"></span>'}
        </div>
      </div>
    `).join('') + `
      <div style="text-align:center;margin-top:14px;">
        <button class="records-upload-btn" onclick="document.getElementById('patientDocInput').click()">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
          Upload another
        </button>
        <input type="file" id="patientDocInput" accept=".pdf,.jpg,.jpeg,.png" style="display:none;" onchange="handlePatientDocUpload(event)">
      </div>
    `;
      }
      renderMedRecords();
      renderComplaints();
      renderFAQs();
      renderHelpTickets();
    }

    function handlePatientDocUpload(e) {
      const file = e.target.files[0];
      if (!file) return;
      if (file.size > 5 * 1024 * 1024) { showToast(' ', 'File too large (max 5MB)'); return; }
      const reader = new FileReader();
      reader.onload = function (ev) {
        const isImage = file.type.startsWith('image/');
        addPatientDoc({
          name: file.name,
          type: file.type.includes('pdf') ? 'PDF' : 'Image',
          date: new Date().toLocaleDateString('en-GB', { year: 'numeric', month: 'short', day: 'numeric' }),
          preview: isImage ? ev.target.result : null
        });
        showToast('', 'Document uploaded: ' + file.name);
      };
      reader.readAsDataURL(file);
      e.target.value = '';
    }

    // ==================== MEDICAL RECORDS ====================
    const medicalRecords = [];
    let medRecImage = null;

    function openAddMedRecord() {
      document.getElementById('addMedRecordModal').classList.add('active');
      document.getElementById('medRecDate').value = new Date().toISOString().split('T')[0];
      medRecImage = null;
      document.getElementById('medRecImgPreview').innerHTML = '';
    }
    function closeAddMedRecord() {
      document.getElementById('addMedRecordModal').classList.remove('active');
    }

    function previewMedRecImage(e) {
      const file = e.target.files[0];
      if (!file) return;
      if (file.size > 5 * 1024 * 1024) { showToast(' ', 'File too large (max 5MB)'); return; }
      const reader = new FileReader();
      reader.onload = function (ev) {
        medRecImage = ev.target.result;
        document.getElementById('medRecImgPreview').innerHTML = '<img src="' + medRecImage + '" alt="Preview" style="max-width:100%;max-height:160px;border-radius:6px;border:1px solid var(--line);">';
      };
      reader.readAsDataURL(file);
    }

    function saveMedRecord() {
      const type = document.getElementById('medRecType').value;
      const title = document.getElementById('medRecTitle').value.trim();
      const date = document.getElementById('medRecDate').value;
      const provider = document.getElementById('medRecProvider').value.trim();
      const body = document.getElementById('medRecBody').value.trim();
      const tags = document.getElementById('medRecTags').value.split(',').map(t => t.trim()).filter(Boolean);
      if (!type) { showToast(' ', 'Please select a record type'); return; }
      if (!title) { showToast(' ', 'Please enter a title'); return; }
      if (!body) { showToast(' ', 'Please enter details'); return; }
      medicalRecords.unshift({ type, title, date, provider, body, tags, image: medRecImage, created: new Date().toISOString() });
      closeAddMedRecord();
      renderMedRecords();
      showToast('', 'Medical record saved: ' + title);
    }

    function renderMedRecords() {
      const grid = document.getElementById('medRecordsGrid');
      if (!grid) return;
      if (medicalRecords.length === 0) {
        grid.innerHTML = '<div class="med-empty" style="grid-column:1/-1;"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg><p>No medical records yet. Click "Add Record" to get started.</p></div>';
        return;
      }
      const typeLabels = { lab: 'Lab Result', rx: 'Prescription', diag: 'Diagnosis', vitals: 'Vitals', allergy: 'Allergy' };
      const typeClass = { lab: 'lab', rx: 'rx', diag: 'diag', vitals: 'vitals', allergy: 'allergy' };
      grid.innerHTML = medicalRecords.map(r => `
    <div class="med-card">
      <div class="med-card-top">
        <span class="mc-type ${typeClass[r.type] || 'lab'}">${typeLabels[r.type] || r.type}</span>
        <span class="mc-date">${r.date || 'No date'}</span>
      </div>
      <h5>${escHtml(r.title)}</h5>
      ${r.provider ? '<div class="mc-date">Provider: ' + escHtml(r.provider) + '</div>' : ''}
      <div class="mc-body">${escHtml(r.body)}</div>
      ${r.tags && r.tags.length ? '<div class="mc-tags">' + r.tags.map(t => '<span class="mc-tag">' + escHtml(t) + '</span>').join('') + '</div>' : ''}
      ${r.image ? '<div class="mc-img"><img src="' + r.image + '" alt="Attachment"></div>' : ''}
    </div>
  `).join('');
    }

    // ==================== COMPLAINTS ====================
    const complaints = [];
    let complaintDocData = null;

    function handleComplaintDoc(e) {
      const file = e.target.files[0];
      if (!file) return;
      if (file.size > 5 * 1024 * 1024) { showToast(' ', 'File too large (max 5MB)'); return; }
      const reader = new FileReader();
      reader.onload = function (ev) {
        complaintDocData = { name: file.name, data: ev.target.result, type: file.type };
        document.getElementById('complaintDocPreview').innerHTML = '<div style="display:flex;align-items:center;gap:8px;font-size:13px;color:var(--teal-800);"> ' + escHtml(file.name) + ' <span style="cursor:pointer;color:var(--red);font-weight:600;" onclick="complaintDocData=null;document.getElementById(\'complaintDocPreview\').innerHTML=\'\';"></span></div>';
      };
      reader.readAsDataURL(file);
    }

    function submitComplaint() {
      const cat = document.getElementById('complaintCategory').value;
      const ref = document.getElementById('complaintRef').value.trim();
      const title = document.getElementById('complaintTitle').value.trim();
      const desc = document.getElementById('complaintDesc').value.trim();
      if (!cat) { showToast(' ', 'Please select a category'); return; }
      if (!title) { showToast(' ', 'Please enter a subject'); return; }
      if (!desc) { showToast(' ', 'Please describe the issue'); return; }
      const id = generateRef('CM-CP');
      complaints.unshift({
        id, category: cat, ref, title, description: desc,
        doc: complaintDocData,
        status: 'open',
        date: new Date().toLocaleDateString('en-GB', { year: 'numeric', month: 'short', day: 'numeric' }),
        responses: []
      });
      document.getElementById('complaintCategory').value = '';
      document.getElementById('complaintRef').value = '';
      document.getElementById('complaintTitle').value = '';
      document.getElementById('complaintDesc').value = '';
      complaintDocData = null;
      document.getElementById('complaintDocPreview').innerHTML = '';
      renderComplaints();
      saveState();
      showToast('', 'Complaint submitted: ' + id);
      addHelpTicket({ id, subject: 'Complaint: ' + title, status: 'open', date: new Date().toLocaleDateString('en-GB', { year: 'numeric', month: 'short', day: 'numeric' }), message: desc });
    }

    function renderComplaints() {
      const list = document.getElementById('complaintList');
      if (!list) return;
      if (complaints.length === 0) {
        list.innerHTML = '<div class="records-empty" style="padding:24px 0;"><p>No complaints submitted yet.</p></div>';
        return;
      }
      list.innerHTML = complaints.map(c => `
    <div class="complaint-card">
      <div class="complaint-card-top">
        <span class="cc-cat">${escHtml(c.category)}</span>
        <span class="complaint-status ${c.status}">${c.status === 'open' ? ' Open' : c.status === 'reviewing' ? ' Under Review' : ' Resolved'}</span>
      </div>
      <h5>${escHtml(c.title)}</h5>
      <div class="cc-body">${escHtml(c.description)}</div>
      ${c.doc ? '<div style="margin-top:8px;font-size:12px;color:var(--ink-soft);"> ' + escHtml(c.doc.name) + '</div>' : ''}
      <div class="cc-meta">
        <span>${c.id}  ${c.date}</span>
        ${c.ref ? '<span>Ref: ' + escHtml(c.ref) + '</span>' : ''}
      </div>
    </div>
  `).join('');
    }

    // ==================== HELP DESK / FAQ ====================
    const faqs = [
      { q: 'How does escrow protection work?', a: 'When you book a service or place an order, your payment is held securely in escrow. The funds are only released to the professional or pharmacy after you confirm that the service was completed satisfactorily. If there is an issue, you can raise a complaint and our team will mediate.' },
      { q: 'How are professionals verified?', a: 'Every professional on CallAMedic undergoes a 3-layer verification: (1) Council registration check with the Nursing and Midwifery Council of Ghana, (2) Institutional credential verification, and (3) Police clearance. Only professionals who pass all three layers are approved.' },
      { q: 'Can I cancel a booking?', a: 'Yes, you can cancel a booking up to 24 hours before the scheduled time for a full refund. Cancellations within 24 hours may incur a 10% fee. To cancel, go to My Records   Booking History and select the booking.' },
      { q: 'What payment methods are accepted?', a: 'We accept MTN Mobile Money, Telecel Cash, AT Money, Bank Transfer, and Cash on Visit. All digital payments are processed instantly and held in escrow until service completion.' },
      { q: 'How do I upload medical records?', a: 'Go to My Records   Medical Records and click "Add Record". You can add lab results, prescriptions, diagnoses, vitals, and allergy information. Attach photos or PDFs of documents for your records.' },
      { q: 'What if I have a complaint about a professional?', a: 'Go to My Records   Complaints & Feedback and submit a complaint. Provide the booking reference, describe the issue, and attach any evidence. Our team will review it within 48 hours and update you on the resolution.' },
      { q: 'Is my health data secure?', a: 'All data is stored locally in your browser for this prototype. In a production environment, we use end-to-end encryption, HIPAA-compliant storage, and your data is never shared with third parties without your explicit consent.' },
      { q: 'How do I contact the help desk?', a: 'You can reach us by phone at +233 30 274 0000 (Mon 8AM by email at support@callamedic.co.gh, or by visiting our office at 14 Independence Ave, Accra. You can also raise a support ticket from this page.' }
    ];

    const helpTickets = [];

    function renderFAQs() {
      const el = document.getElementById('faqList');
      if (!el) return;
      el.innerHTML = faqs.map((f, i) => `
    <div class="faq-item" onclick="this.classList.toggle('open')">
      <div class="faq-q">${escHtml(f.q)} <span class="faq-arrow">+</span></div>
      <div class="faq-a">${escHtml(f.a)}</div>
    </div>
  `).join('');
    }

    function addHelpTicket(ticket) {
      helpTickets.unshift(ticket);
      saveState();
      renderHelpTickets();
    }

    function renderHelpTickets() {
      const el = document.getElementById('helpTicketList');
      if (!el) return;
      if (helpTickets.length === 0) {
        el.innerHTML = '<div class="records-empty" style="padding:16px 0;font-size:13px;"><p>No support tickets yet.</p></div>';
        return;
      }
      el.innerHTML = helpTickets.map(t => `
    <div class="ticket-card">
      <div class="tc-top">
        <span class="tc-id">${escHtml(t.id)}</span>
        <span class="complaint-status ${t.status}">${t.status === 'open' ? ' Open' : t.status === 'reviewing' ? ' Reviewing' : ' Resolved'}</span>
      </div>
      <h5>${escHtml(t.subject)}</h5>
      <p>${escHtml(t.message).substring(0, 120)}${t.message.length > 120 ? '...' : ''}</p>
      <div style="font-size:11px;color:var(--ink-soft);margin-top:6px;">${t.date}</div>
    </div>
  `).join('');
    }

    // ==================== ADMIN DASHBOARD ====================
    // Demo-only password gate. This is NOT real security — it's a client-side
    // check meant to demonstrate the intended access-control flow for a
    // student prototype. A production build would authenticate against a
    // real backend and never ship the password in front-end code.
    const ADMIN_DEMO_EMAIL = 'admin@callamedic.com';
    const ADMIN_DEMO_PASSWORD = 'admin123';

    function adminLogin(e) {
      if (e) e.preventDefault();
      const input = document.getElementById('adminPassword');
      const errEl = document.getElementById('adminLoginError');
      if (input.value === ADMIN_DEMO_PASSWORD) {
        isAdmin = true;
        saveState();
        document.getElementById('adminGate').style.display = 'none';
        document.getElementById('adminDashboard').style.display = '';
        renderAdminAll();
      } else {
        errEl.textContent = 'Incorrect password. Try again.';
        errEl.style.display = 'block';
        input.value = '';
        input.focus();
      }
    }

    function adminLogout() {
      isAdmin = false;
      saveState();
      document.getElementById('adminGate').style.display = '';
      document.getElementById('adminDashboard').style.display = 'none';
      const pwInput = document.getElementById('adminPassword');
      if (pwInput) pwInput.value = '';
    }

    function switchAdminTab(tab) {
      document.querySelectorAll('.admin-tab').forEach(t => t.classList.toggle('active', t.dataset.adminTab === tab));
      document.querySelectorAll('.admin-panel').forEach(p => p.classList.toggle('active', p.id === 'adminPanel-' + tab));
    }

    function renderAdminAll() {
      renderAdminStats();
      renderAdminApplications();
      renderAdminLabs();
      renderAdminBookings();
      renderAdminOrders();
      renderAdminComplaints();
      renderAdminTickets();
    }

    function renderAdminStats() {
      const el = document.getElementById('adminStats');
      if (!el) return;
      const pendingApps = pendingApplications.filter(a => a.status === 'pending').length;
      const pendingLabs = pendingLabRegistrations.filter(l => l.status === 'pending').length;
      const openComplaints = complaints.filter(c => c.status !== 'resolved').length;
      const stats = [
        ['Pending Applications', pendingApps],
        ['Pending Lab Registrations', pendingLabs],
        ['Total Bookings', patientBookings.length],
        ['Total Orders', patientOrders.length],
        ['Open Complaints', openComplaints],
        ['Support Tickets', helpTickets.length]
      ];
      el.innerHTML = stats.map(([label, val]) => `
    <div class="admin-stat-card">
      <div class="admin-stat-value">${val}</div>
      <div class="admin-stat-label">${label}</div>
    </div>
  `).join('');
    }

    function adminStatusBadge(status) {
      const map = { pending: 'Pending', approved: 'Approved', rejected: 'Rejected', 'in-progress': 'In Progress', processing: 'Processing', completed: 'Completed', open: 'Open', reviewing: 'Reviewing', resolved: 'Resolved' };
      return `<span class="admin-badge admin-badge-${status}">${map[status] || status}</span>`;
    }

    function renderAdminApplications() {
      const el = document.getElementById('adminApplicationsList');
      if (!el) return;
      if (pendingApplications.length === 0) {
        el.innerHTML = '<div class="records-empty" style="padding:24px 0;"><p>No applications submitted yet.</p></div>';
        return;
      }
      el.innerHTML = pendingApplications.map(a => `
    <div class="admin-row">
      <div class="admin-row-main">
        <div class="admin-row-title">${escHtml(a.firstName)} ${escHtml(a.lastName)} <span class="admin-row-sub">${escHtml(a.category)}</span></div>
        <div class="admin-row-detail">${escHtml(a.email)}  ${escHtml(a.phone)}</div>
        <div class="admin-row-detail">${escHtml(a.council)}  License ${escHtml(a.license)}  ${escHtml(a.experience)} experience</div>
        <div class="admin-row-detail">${escHtml(a.institution)}  ${a.id}  ${a.date}</div>
      </div>
      <div class="admin-row-actions">
        ${adminStatusBadge(a.status)}
        ${a.status === 'pending' ? `
          <button class="admin-btn admin-btn-approve" onclick="approveApplication('${a.id}')">Approve</button>
          <button class="admin-btn admin-btn-reject" onclick="rejectApplication('${a.id}')">Reject</button>
        ` : ''}
      </div>
    </div>
  `).join('');
    }

    function approveApplication(id) {
      const app = pendingApplications.find(a => a.id === id);
      if (!app) return;
      app.status = 'approved';
      saveState();
      renderAdminApplications();
      renderAdminStats();
    }
    function rejectApplication(id) {
      const app = pendingApplications.find(a => a.id === id);
      if (!app) return;
      app.status = 'rejected';
      saveState();
      renderAdminApplications();
      renderAdminStats();
    }

    function renderAdminLabs() {
      const el = document.getElementById('adminLabsList');
      if (!el) return;
      if (pendingLabRegistrations.length === 0) {
        el.innerHTML = '<div class="records-empty" style="padding:24px 0;"><p>No lab registrations submitted yet.</p></div>';
        return;
      }
      el.innerHTML = pendingLabRegistrations.map(l => `
    <div class="admin-row">
      <div class="admin-row-main">
        <div class="admin-row-title">${escHtml(l.name)}</div>
        <div class="admin-row-detail">${escHtml(l.contact)}  ${escHtml(l.phone)}  ${escHtml(l.email)}</div>
        <div class="admin-row-detail">${escHtml(l.address)}</div>
        <div class="admin-row-detail">FDA License ${escHtml(l.license)}  ${l.specs.map(escHtml).join(', ')}</div>
        <div class="admin-row-detail">${l.id}  ${l.date}</div>
      </div>
      <div class="admin-row-actions">
        ${adminStatusBadge(l.status)}
        ${l.status === 'pending' ? `
          <button class="admin-btn admin-btn-approve" onclick="approveLabRegistration('${l.id}')">Approve</button>
          <button class="admin-btn admin-btn-reject" onclick="rejectLabRegistration('${l.id}')">Reject</button>
        ` : ''}
      </div>
    </div>
  `).join('');
    }

    function approveLabRegistration(id) {
      const reg = pendingLabRegistrations.find(l => l.id === id);
      if (!reg) return;
      reg.status = 'approved';
      labs.push({ id: 'l' + reg.id, name: reg.name, loc: reg.address, specs: reg.specs, rating: 0, tests: 0, logo: null, color: '#0E4F4A' });
      saveState();
      renderAdminLabs();
      renderAdminStats();
    }
    function rejectLabRegistration(id) {
      const reg = pendingLabRegistrations.find(l => l.id === id);
      if (!reg) return;
      reg.status = 'rejected';
      saveState();
      renderAdminLabs();
      renderAdminStats();
    }

    function renderAdminBookings() {
      const el = document.getElementById('adminBookingsList');
      if (!el) return;
      if (patientBookings.length === 0) {
        el.innerHTML = '<div class="records-empty" style="padding:24px 0;"><p>No bookings yet.</p></div>';
        return;
      }
      el.innerHTML = patientBookings.map(b => `
    <div class="admin-row">
      <div class="admin-row-main">
        <div class="admin-row-title">${escHtml(b.service)} <span class="admin-row-sub">with ${escHtml(b.professional)}</span></div>
        <div class="admin-row-detail">Patient: ${escHtml(b.patient || 'Guest')}${b.patientEmail ? '  ' + escHtml(b.patientEmail) : ''}</div>
        <div class="admin-row-detail">${escHtml(b.date)}  ${escHtml(b.time)}  GHS ${b.total}</div>
        <div class="admin-row-detail">${b.ref}</div>
      </div>
      <div class="admin-row-actions">${adminStatusBadge(b.status)}</div>
    </div>
  `).join('');
    }

    function renderAdminOrders() {
      const el = document.getElementById('adminOrdersList');
      if (!el) return;
      if (patientOrders.length === 0) {
        el.innerHTML = '<div class="records-empty" style="padding:24px 0;"><p>No orders yet.</p></div>';
        return;
      }
      el.innerHTML = patientOrders.map(o => `
    <div class="admin-row">
      <div class="admin-row-main">
        <div class="admin-row-title">${o.items.length} item${o.items.length > 1 ? 's' : ''} <span class="admin-row-sub">${o.hasRx ? 'Prescription required' : 'OTC'}</span></div>
        <div class="admin-row-detail">Patient: ${escHtml(o.patient || 'Guest')}${o.patientEmail ? '  ' + escHtml(o.patientEmail) : ''}</div>
        <div class="admin-row-detail">${o.items.map(i => escHtml(i.name) + ' x' + i.qty).join(', ')}</div>
        <div class="admin-row-detail">GHS ${o.total}  ${o.ref}</div>
      </div>
      <div class="admin-row-actions">${adminStatusBadge(o.status)}</div>
    </div>
  `).join('');
    }

    function renderAdminComplaints() {
      const el = document.getElementById('adminComplaintsList');
      if (!el) return;
      if (complaints.length === 0) {
        el.innerHTML = '<div class="records-empty" style="padding:24px 0;"><p>No complaints submitted yet.</p></div>';
        return;
      }
      el.innerHTML = complaints.map(c => `
    <div class="admin-row">
      <div class="admin-row-main">
        <div class="admin-row-title">${escHtml(c.title)} <span class="admin-row-sub">${escHtml(c.category)}</span></div>
        <div class="admin-row-detail">${escHtml(c.description)}</div>
        <div class="admin-row-detail">${c.id}  ${c.date}${c.ref ? '  Ref: ' + escHtml(c.ref) : ''}</div>
      </div>
      <div class="admin-row-actions">
        ${adminStatusBadge(c.status)}
        <select class="admin-status-select" onchange="updateComplaintStatus('${c.id}', this.value)">
          <option value="open" ${c.status === 'open' ? 'selected' : ''}>Open</option>
          <option value="reviewing" ${c.status === 'reviewing' ? 'selected' : ''}>Reviewing</option>
          <option value="resolved" ${c.status === 'resolved' ? 'selected' : ''}>Resolved</option>
        </select>
      </div>
    </div>
  `).join('');
    }

    function updateComplaintStatus(id, status) {
      const c = complaints.find(x => x.id === id);
      if (!c) return;
      c.status = status;
      saveState();
      renderAdminComplaints();
      renderAdminStats();
    }

    function renderAdminTickets() {
      const el = document.getElementById('adminTicketsList');
      if (!el) return;
      if (helpTickets.length === 0) {
        el.innerHTML = '<div class="records-empty" style="padding:24px 0;"><p>No support tickets yet.</p></div>';
        return;
      }
      el.innerHTML = helpTickets.map(t => `
    <div class="admin-row">
      <div class="admin-row-main">
        <div class="admin-row-title">${escHtml(t.subject)}</div>
        <div class="admin-row-detail">${escHtml(t.message)}</div>
        <div class="admin-row-detail">${t.id}  ${t.date}</div>
      </div>
      <div class="admin-row-actions">
        ${adminStatusBadge(t.status)}
        <select class="admin-status-select" onchange="updateTicketStatus('${t.id}', this.value)">
          <option value="open" ${t.status === 'open' ? 'selected' : ''}>Open</option>
          <option value="reviewing" ${t.status === 'reviewing' ? 'selected' : ''}>Reviewing</option>
          <option value="resolved" ${t.status === 'resolved' ? 'selected' : ''}>Resolved</option>
        </select>
      </div>
    </div>
  `).join('');
    }

    function updateTicketStatus(id, status) {
      const t = helpTickets.find(x => x.id === id);
      if (!t) return;
      t.status = status;
      saveState();
      renderAdminTickets();
      renderAdminStats();
    }

    // ==================== INIT ====================
    loadState();
    const currentPage = document.body.dataset.page;
    if (currentPage) {
      document.querySelectorAll('.nav-tab').forEach(tab => {
        tab.classList.toggle('active', tab.dataset.tab === currentPage);
      });
    }
    if (document.getElementById('drugGrid')) renderDrugs();
    if (document.getElementById('cartCount')) updateCart();
    if (document.getElementById('reviewList')) renderReviews();
    if (document.getElementById('proGrid')) renderProfessionals();
    if (document.getElementById('bookingProList')) renderBookingProfessionals();
    if (document.getElementById('labGrid')) renderLabs();
    if (document.getElementById('authSignInBtn')) updateAuthUI();
    if (document.getElementById('recordsHeader') && currentPatient) renderRecords();
    if (document.getElementById('medRecordsList')) renderMedRecords();
    if (document.getElementById('complaintsList')) renderComplaints();
    if (document.getElementById('faqList')) renderFAQs();
    if (document.getElementById('helpTicketList')) renderHelpTickets();
    if (document.getElementById('adminGate')) {
      if (isAdmin) {
        document.getElementById('adminGate').style.display = 'none';
        document.getElementById('adminDashboard').style.display = '';
        renderAdminAll();
      } else {
        document.getElementById('adminGate').style.display = '';
        document.getElementById('adminDashboard').style.display = 'none';
      }
    }

    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
      contactForm.addEventListener('submit', event => {
        event.preventDefault();
        const status = document.getElementById('contactStatus');
        status.textContent = 'Thank you. Your message is ready for our care team to review.';
        status.classList.add('visible');
        contactForm.reset();
      });
    }

    // Close mobile menu when clicking outside
    document.addEventListener('click', function (e) {
      const navTabs = document.querySelector('.nav-tabs');
      const menuBtn = document.getElementById('mobileMenuBtn');
      if (navTabs && navTabs.classList.contains('mobile-open') && !navTabs.contains(e.target) && !menuBtn.contains(e.target)) {
        closeMobileMenu();
      }
    });

    // Close mobile menu on Escape
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMobileMenu();
    });
