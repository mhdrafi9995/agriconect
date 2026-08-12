// Mock Data
const initialMarketPrices = [
    { name: 'Paddy (Rice)', price: 21.50, unit: 'kg', yesterday: 19.00, trend: 'up', change: 2.50, img: 'img-paddy' },
    { name: 'Pepper', price: 680.00, unit: 'kg', yesterday: 685.00, trend: 'down', change: 5.00, img: 'img-pepper' },
    { name: 'Banana (Robusta)', price: 28.00, unit: 'kg', yesterday: 26.80, trend: 'up', change: 1.20, img: 'img-banana' },
    { name: 'Turmeric', price: 105.00, unit: 'kg', yesterday: 102.00, trend: 'up', change: 3.00, img: 'img-turmeric' },
    { name: 'Coconut', price: 32.00, unit: 'piece', yesterday: 30.00, trend: 'up', change: 2.00, img: 'img-coconut' }
];

const initialScans = [
    { name: 'Paddy', disease: 'Blast Disease', severity: 'red', time: '2 Days ago', img: 'img-leaf1' },
    { name: 'Tomato', disease: 'Early Blight', severity: 'orange', time: '3 Days ago', img: 'img-leaf2' },
    { name: 'Chilli', disease: 'Leaf Curl', severity: 'green', time: '5 Days ago', img: 'img-leaf3' }
];

const initialListings = [
    { name: 'Paddy (Rice)', qty: '50 kg', price: 21.50, unit: 'kg', img: 'img-paddy' },
    { name: 'Banana (Robusta)', qty: '100 kg', price: 28.00, unit: 'kg', img: 'img-banana' },
    { name: 'Coconut', qty: '70 piece', price: 32.00, unit: 'piece', img: 'img-coconut' }
];

// Initialize Data
document.addEventListener('DOMContentLoaded', () => {
    renderMarketPrices(initialMarketPrices);
    renderScans(initialScans);
    renderListings(initialListings);
    setupDropdowns();
    setupNavigation();
});

// Navigation logic
function setupNavigation() {
    const navLinks = document.querySelectorAll('.main-nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            // Simple scroll to section if data-nav matches an id
            const targetId = link.getAttribute('data-nav');
            if(targetId === 'home') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            } else if (targetId === 'market') {
                scrollToSection('market-prices');
            } else if (targetId === 'doctor') {
                scrollToSection('crop-doctor');
            } else if (targetId === 'weather') {
                scrollToSection('weather-widget');
            }
            
            // Close mobile menu if open
            const nav = document.getElementById('main-nav');
            if(nav.classList.contains('active')) {
                nav.classList.remove('active');
            }
        });
    });

    // Mobile menu toggle
    const toggleBtn = document.getElementById('mobile-menu-toggle');
    if(toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            const nav = document.getElementById('main-nav');
            nav.classList.toggle('active');
        });
    }
}

function scrollToSection(id) {
    const el = document.getElementById(id);
    if(el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// Dropdown Logic
function setupDropdowns() {
    const triggers = document.querySelectorAll('.dropdown-trigger');
    
    triggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            // Close others
            document.querySelectorAll('.dropdown-menu.active').forEach(menu => {
                if(menu !== trigger.querySelector('.dropdown-menu')) {
                    menu.classList.remove('active');
                }
            });
            
            // Toggle current
            const menu = trigger.querySelector('.dropdown-menu');
            if (menu) {
                menu.classList.toggle('active');
            }
            e.stopPropagation();
        });
    });

    // Close on outside click
    document.addEventListener('click', () => {
        document.querySelectorAll('.dropdown-menu.active').forEach(menu => {
            menu.classList.remove('active');
        });
    });
}

function selectLocation(loc) {
    document.getElementById('current-location').innerText = loc;
    document.getElementById('weather-loc-display').innerText = loc;
    
    // Mock weather change based on location
    if(loc.includes('Wayanad')) {
        document.getElementById('weather-temp-main').innerText = '24°C';
        document.getElementById('weather-desc-main').innerText = 'Cloudy & Cool';
    } else {
        document.getElementById('weather-temp-main').innerText = '28°C';
        document.getElementById('weather-desc-main').innerText = 'Partly Cloudy';
    }
}

function selectMarketLoc(loc) {
    document.getElementById('market-loc').innerText = loc;
}

// Modal Logic
function openModal(id) {
    document.getElementById(id).classList.add('active');
    
    // Reset scan modal state if opening it
    if(id === 'scanModal') {
        document.getElementById('scan-area').style.display = 'flex';
        document.getElementById('scanning-loader').style.display = 'none';
        document.getElementById('scan-result').style.display = 'none';
    }
}

function closeModal(id) {
    document.getElementById(id).classList.remove('active');
}

// Close modals on overlay click
document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
        if(e.target === overlay) {
            overlay.classList.remove('active');
        }
    });
});

// Scan Functionality
function startScan() {
    document.getElementById('scan-area').style.display = 'none';
    document.getElementById('scanning-loader').style.display = 'block';
    
    // Simulate API call
    setTimeout(() => {
        document.getElementById('scanning-loader').style.display = 'none';
        document.getElementById('scan-result').style.display = 'block';
        
        // Add to recent scans list
        const newScan = { 
            name: 'Unknown Leaf', 
            disease: 'Early Blight', 
            severity: 'orange', 
            time: 'Just now', 
            img: 'img-leaf2' 
        };
        initialScans.unshift(newScan);
        renderScans(initialScans);
        
    }, 2500);
}

// Add Crop Form
function submitCrop(e) {
    e.preventDefault();
    const name = document.getElementById('cropNameInput').value;
    const qty = document.getElementById('cropQtyInput').value;
    const price = document.getElementById('cropPriceInput').value;
    const unit = document.getElementById('cropUnitInput').value.replace('/ ', '');
    
    const newItem = {
        name: name,
        qty: qty,
        price: parseFloat(price),
        unit: unit,
        img: 'img-paddy' // default mock image
    };
    
    initialListings.unshift(newItem);
    renderListings(initialListings);
    
    closeModal('addCropModal');
    document.getElementById('addCropForm').reset();
    
    // Update badge count just for fun
    const badge = document.getElementById('notification-badge');
    badge.innerText = parseInt(badge.innerText) + 1;
}

// Chat Functionality
function handleChatEnter(e) {
    if(e.key === 'Enter') {
        sendChatMessage();
    }
}

function sendChatMessage() {
    const input = document.getElementById('chatInput');
    const msg = input.value.trim();
    if(msg === '') return;
    
    const chatBody = document.getElementById('chat-messages');
    
    // User message
    const userDiv = document.createElement('div');
    userDiv.className = 'chat-message sent';
    userDiv.innerHTML = `<p>${msg}</p><span class="chat-time">Just now</span>`;
    chatBody.appendChild(userDiv);
    
    input.value = '';
    chatBody.scrollTop = chatBody.scrollHeight;
    
    // Mock reply
    setTimeout(() => {
        const replyDiv = document.createElement('div');
        replyDiv.className = 'chat-message received';
        replyDiv.innerHTML = `<p>I understand. Let me check the latest guidelines for that crop and get back to you.</p><span class="chat-time">Just now</span>`;
        chatBody.appendChild(replyDiv);
        chatBody.scrollTop = chatBody.scrollHeight;
    }, 1500);
}

// Render Functions
function renderMarketPrices(data) {
    const list = document.getElementById('price-list');
    list.innerHTML = '';
    data.forEach(item => {
        const trendIcon = item.trend === 'up' ? 'fa-caret-up' : 'fa-caret-down';
        const trendClass = item.trend === 'up' ? 'positive' : 'negative';
        
        list.innerHTML += `
            <div class="price-item card-inner">
                <div class="item-img ${item.img}"></div>
                <div class="item-details">
                    <h4>${item.name}</h4>
                    <div class="price">₹ ${item.price.toFixed(2)} <span>/ ${item.unit}</span></div>
                    <div class="yesterday">Yesterday: ₹ ${item.yesterday.toFixed(2)}</div>
                </div>
                <div class="trend ${trendClass}"><i class="fa-solid ${trendIcon}"></i> ${item.change.toFixed(2)}</div>
            </div>
        `;
    });
}

function renderScans(data) {
    const list = document.getElementById('scan-list');
    list.innerHTML = '';
    // Limit to 3 items
    data.slice(0, 3).forEach(item => {
        list.innerHTML += `
            <div class="scan-item">
                <div class="scan-img ${item.img}"></div>
                <div class="scan-details">
                    <h5>${item.name}</h5>
                    <span class="disease ${item.severity}">${item.disease}</span>
                    <span class="time">${item.time}</span>
                </div>
            </div>
        `;
    });
}

function renderListings(data) {
    const list = document.getElementById('listings-list');
    list.innerHTML = '';
    data.forEach(item => {
        list.innerHTML += `
            <div class="listing-item card-inner">
                <div class="list-img ${item.img}"></div>
                <div class="list-details">
                    <h5>${item.name}</h5>
                    <p>${item.qty}</p>
                    <div class="list-price">₹ ${item.price.toFixed(2)} <span class="unit">/ ${item.unit}</span> <span class="badge-active">Active</span></div>
                </div>
            </div>
        `;
    });
}
