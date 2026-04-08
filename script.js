// ==================== GLOBAL STATE ====================
let currentUser = null;
let eligibilityResults = [];
let currentResult = null;
let currentSchemeResult = null;

// Tamil Nadu Government Schemes Data
const tnSchemes = [
    // Women & Social Welfare
    {
        id: 'kalaignar-magalir',
        name: 'Kalaignar Magalir Urimai Thogai',
        category: 'women',
        icon: 'fa-female',
        description: 'Monthly financial support of ₹1,000 for women heads of families',
        eligibility: { gender: 'Female', age: { min: 18 }, income: 120000 },
        details: 'Monthly ₹1,000 financial assistance to women heads of households with annual income less than ₹1.2 lakhs'
    },
    {
        id: 'pudhumai-penn',
        name: 'Pudhumai Penn Scheme',
        category: 'women',
        icon: 'fa-graduation-cap',
        description: 'Financial assistance of ₹1,000/month for girl students from government schools',
        eligibility: { gender: 'Female', age: { min: 15, max: 25 }, education: ['10th', '12th', 'UG', 'PG'] },
        details: 'Monthly ₹1,000 for girl students studying from class 6 to PhD who studied in government schools'
    },
    {
        id: 'kalaignar-kanavu',
        name: 'Kalaignar Kanavu Illam',
        category: 'women',
        icon: 'fa-home',
        description: 'Free housing scheme for eligible families',
        eligibility: { income: 72000 },
        details: 'Free housing for families with annual income less than ₹72,000'
    },
    {
        id: 'vidiyal-payanam',
        name: 'Vidiyal Payanam',
        category: 'women',
        icon: 'fa-bus',
        description: 'Free bus travel for women in government transport',
        eligibility: { gender: 'Female', age: { min: 18 } },
        details: 'Free bus travel facility for women in government buses'
    },
    {
        id: 'illatharasi',
        name: 'Illatharasi Scheme',
        category: 'women',
        icon: 'fa-home',
        description: 'Household support scheme for women',
        eligibility: { gender: 'Female', income: 100000 },
        details: 'Financial support for women for household needs'
    },
    {
        id: 'marriage-assistance',
        name: 'Moovalur Ramamirtham Marriage Assistance',
        category: 'women',
        icon: 'fa-ring',
        description: '₹25,000 marriage assistance for eligible girls',
        eligibility: { gender: 'Female', age: { min: 18, max: 30 }, income: 72000 },
        details: 'Marriage assistance of ₹25,000 for girls from economically weaker sections'
    },
    {
        id: 'girl-child-protection',
        name: 'Girl Child Protection Scheme',
        category: 'women',
        icon: 'fa-child',
        description: 'Financial assistance for girl child education and welfare',
        eligibility: { gender: 'Female', age: { max: 18 } },
        details: 'Fixed deposit scheme for girl children with financial assistance for education'
    },
    {
        id: 'free-sewing',
        name: 'Free Sewing Machine Scheme',
        category: 'women',
        icon: 'fa-cut',
        description: 'Free sewing machines for women to start livelihood',
        eligibility: { gender: 'Female', age: { min: 18 }, income: 60000 },
        details: 'Free sewing machines to help women start their own tailoring business'
    },
    
    // Education & Youth
    {
        id: 'cm-breakfast',
        name: "Chief Minister's Breakfast Scheme",
        category: 'education',
        icon: 'fa-utensils',
        description: 'Free breakfast for school children',
        eligibility: { age: { min: 5, max: 18 }, education: ['10th', '12th'] },
        details: 'Nutritious free breakfast program for school-going children in government schools'
    },
    {
        id: 'tamil-pudhalvan',
        name: 'Tamil Pudhalvan Scheme',
        category: 'education',
        icon: 'fa-book-reader',
        description: 'Financial assistance for boy students from government schools',
        eligibility: { gender: 'Male', age: { min: 15, max: 25 }, education: ['10th', '12th', 'UG', 'PG'] },
        details: 'Monthly financial assistance for boys who studied in government schools'
    },
    {
        id: 'naan-mudhalvan',
        name: 'Naan Mudhalvan',
        category: 'education',
        icon: 'fa-laptop-code',
        description: 'Skill development program for students',
        eligibility: { age: { min: 16, max: 30 }, education: ['12th', 'UG', 'PG'] },
        details: 'Free skill development and training programs for students and youth'
    },
    {
        id: 'free-laptop',
        name: 'Free Laptop Scheme',
        category: 'education',
        icon: 'fa-laptop',
        description: 'Free laptops for higher secondary and college students',
        eligibility: { age: { min: 15, max: 25 }, education: ['12th', 'UG', 'PG'] },
        details: 'Distribution of free laptops to government school and college students'
    },
    {
        id: 'unemployment-assistance',
        name: 'Unemployment Assistance Scheme',
        category: 'education',
        icon: 'fa-money-bill-wave',
        description: 'Monthly assistance for educated unemployed youth',
        eligibility: { age: { min: 18, max: 35 }, employment: 'Unemployed', education: ['12th', 'UG', 'PG'] },
        details: 'Monthly unemployment allowance for educated youth registered with employment exchange'
    },
    {
        id: 'uyegp',
        name: 'UYEGP (Urban Youth Employment)',
        category: 'education',
        icon: 'fa-briefcase',
        description: 'Loan assistance for youth to start business',
        eligibility: { age: { min: 18, max: 45 }, education: ['10th', '12th', 'UG', 'PG'] },
        details: 'Subsidized loan for urban youth to start self-employment ventures'
    },
    
    // Healthcare & Social Security
    {
        id: 'cmchis',
        name: 'CM Health Insurance Scheme (CMCHIS)',
        category: 'health',
        icon: 'fa-hospital',
        description: 'Free health insurance coverage up to ₹5 lakhs',
        eligibility: { income: 144000 },
        details: 'Free health insurance with coverage up to ₹5 lakhs for families below poverty line'
    },
    {
        id: 'makkalai-thedi',
        name: 'Makkalai Thedi Maruthuvam',
        category: 'health',
        icon: 'fa-stethoscope',
        description: 'Doorstep healthcare service for chronic diseases',
        eligibility: { age: { min: 40 } },
        details: 'Health screening and medicine delivery at doorstep for people above 40 years'
    },
    {
        id: 'innuyir-kaappoom',
        name: 'Innuyir Kaappoom',
        category: 'health',
        icon: 'fa-ambulance',
        description: 'Accident and emergency care scheme',
        eligibility: {},
        details: 'Free emergency and accident care for all citizens'
    },
    {
        id: 'old-age-pension',
        name: 'Old Age Pension Scheme',
        category: 'health',
        icon: 'fa-user-clock',
        description: 'Monthly pension for senior citizens above 60 years',
        eligibility: { age: { min: 60 }, income: 72000 },
        details: 'Monthly pension of ₹1,000-2,000 for senior citizens with low income'
    },
    {
        id: 'disabled-pension',
        name: 'Differently-Abled Pension Scheme',
        category: 'health',
        icon: 'fa-wheelchair',
        description: 'Monthly pension for differently-abled persons',
        eligibility: { income: 72000 },
        details: 'Monthly pension and financial support for differently-abled individuals'
    },
    
    // Agriculture & Rural Development
    {
        id: 'free-electricity',
        name: 'Free Electricity for Farmers',
        category: 'agriculture',
        icon: 'fa-bolt',
        description: 'Free electricity for agricultural purposes',
        eligibility: { employment: 'Farmer' },
        details: 'Free electricity connection for farming and agricultural activities'
    },
    {
        id: 'uzhavar-sandhai',
        name: 'Uzhavar Sandhai',
        category: 'agriculture',
        icon: 'fa-store',
        description: 'Direct farmer markets for selling produce',
        eligibility: { employment: 'Farmer' },
        details: 'Farmers markets for direct sale of agricultural produce without middlemen'
    },
    {
        id: 'village-agriculture',
        name: 'All Village Integrated Agriculture',
        category: 'agriculture',
        icon: 'fa-seedling',
        description: 'Integrated agricultural development program',
        eligibility: { employment: 'Farmer', area: 'Rural' },
        details: 'Comprehensive agricultural development and support program for rural farmers'
    },
    {
        id: 'thai-scheme',
        name: 'THAI Scheme',
        category: 'agriculture',
        icon: 'fa-road',
        description: 'Rural infrastructure development scheme',
        eligibility: { area: 'Rural' },
        details: 'Rural infrastructure and development program for village improvement'
    }
];

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
    setupEventListeners();
    checkSession();
});

function initializeApp() {
    // Load saved results from localStorage
    const savedResults = localStorage.getItem('eligibilityResults');
    if (savedResults) {
        eligibilityResults = JSON.parse(savedResults);
    }
}

function checkSession() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const userDetails = localStorage.getItem('userDetails');
    
    if (isLoggedIn && userDetails) {
        currentUser = JSON.parse(userDetails);
        // If already logged in and details filled, go to home
        navigateToPage('home-page');
        updateUserDisplay();
    } else if (isLoggedIn && !userDetails) {
        // Logged in but no details, go to details page
        navigateToPage('details-page');
    }
}

// ==================== EVENT LISTENERS ====================
function setupEventListeners() {
    // Login Form
    document.getElementById('login-form').addEventListener('submit', handleLogin);
    
    // Details Form
    document.getElementById('details-form').addEventListener('submit', handleDetailsSubmit);
    
    // Menu buttons (all pages)
    const menuButtons = ['menu-btn', 'menu-btn-eligibility', 'menu-btn-dashboard', 'menu-btn-profile'];
    menuButtons.forEach(id => {
        const btn = document.getElementById(id);
        if (btn) {
            btn.addEventListener('click', toggleSidebar);
        }
    });
    
    // Close sidebar
    document.getElementById('close-sidebar').addEventListener('click', closeSidebar);
    document.getElementById('sidebar-overlay').addEventListener('click', closeSidebar);
    
    // Sidebar navigation
    document.querySelectorAll('[data-page]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.getAttribute('data-page');
            navigateToPage(page);
            closeSidebar();
        });
    });
    
    // Sidebar scheme selection
    document.querySelectorAll('[data-scheme]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const scheme = link.getAttribute('data-scheme');
            closeSidebar();
            setTimeout(() => {
                checkEligibility(scheme);
            }, 400);
        });
    });
    
    // Dropdown toggle
    document.querySelector('.dropdown-toggle').addEventListener('click', (e) => {
        e.preventDefault();
        const dropdown = document.querySelector('.dropdown');
        dropdown.classList.toggle('active');
        document.querySelector('.dropdown-menu').classList.toggle('show');
    });
    
    // Logout
    document.getElementById('logout-btn').addEventListener('click', handleLogout);
    
    // Feature cards on home page
    document.querySelectorAll('.feature-card').forEach(card => {
        card.addEventListener('click', () => {
            const page = card.getAttribute('data-page');
            navigateToPage(page);
        });
    });
    
    // Back buttons
    document.getElementById('back-to-home').addEventListener('click', () => navigateToPage('home-page'));
    document.getElementById('back-to-home-dashboard').addEventListener('click', () => navigateToPage('home-page'));
    document.getElementById('back-to-home-profile').addEventListener('click', () => navigateToPage('home-page'));
    
    // Scheme cards
    document.querySelectorAll('.scheme-card').forEach(card => {
        const scheme = card.getAttribute('data-scheme');
        const button = card.querySelector('button');
        button.addEventListener('click', () => checkEligibility(scheme));
    });
    
    // Modal close
    document.getElementById('modal-close').addEventListener('click', closeModal);
    document.getElementById('scheme-details-close').addEventListener('click', closeSchemeDetailsModal);
    
    // WhatsApp button
    document.getElementById('whatsapp-btn').addEventListener('click', sendWhatsApp);
    
    // Edit profile button
    document.getElementById('edit-profile-btn').addEventListener('click', () => {
        navigateToPage('details-page');
        fillFormWithData();
    });
    
    // Search and filter for TN schemes
    document.getElementById('scheme-search').addEventListener('input', handleSchemeSearch);
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const category = btn.getAttribute('data-category');
            handleCategoryFilter(category);
        });
    });
}

// ==================== PAGE NAVIGATION ====================
function navigateToPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Show target page
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
        
        // Update specific page data
        if (pageId === 'home-page') {
            updateUserDisplay();
            renderTNSchemes();
        } else if (pageId === 'dashboard-page') {
            updateDashboard();
        } else if (pageId === 'profile-page') {
            displayProfile();
        }
    }
    
    // Scroll to top
    window.scrollTo(0, 0);
}

// ==================== LOGIN HANDLER ====================
function handleLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();
    
    if (!username || !password) {
        showToast('Please fill in all fields', 'error');
        return;
    }
    
    // Store login state (no real authentication)
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('username', username);
    localStorage.setItem('lastLogin', new Date().toISOString());
    
    showToast('Login successful!', 'success');
    
    // Check if user details already exist
    const userDetails = localStorage.getItem('userDetails');
    if (userDetails) {
        currentUser = JSON.parse(userDetails);
        setTimeout(() => navigateToPage('home-page'), 500);
    } else {
        setTimeout(() => navigateToPage('details-page'), 500);
    }
}

// ==================== DETAILS FORM HANDLER ====================
function handleDetailsSubmit(e) {
    e.preventDefault();
    
    if (!validateDetailsForm()) {
        return;
    }
    
    const formData = {
        fullName: document.getElementById('fullName').value.trim(),
        age: parseInt(document.getElementById('age').value),
        gender: document.getElementById('gender').value,
        phone: document.getElementById('phone').value.trim(),
        address: document.getElementById('address').value.trim(),
        income: parseFloat(document.getElementById('income').value),
        employment: document.getElementById('employment').value,
        state: document.getElementById('state').value.trim(),
        area: document.getElementById('area').value,
        category: document.getElementById('category').value,
        education: document.getElementById('education').value
    };
    
    // Save to localStorage
    currentUser = formData;
    localStorage.setItem('userDetails', JSON.stringify(formData));
    
    showToast('Details saved successfully!', 'success');
    
    setTimeout(() => {
        navigateToPage('home-page');
        updateUserDisplay();
    }, 500);
}

// ==================== FORM VALIDATION ====================
function validateDetailsForm() {
    let isValid = true;
    
    // Clear previous errors
    document.querySelectorAll('.form-group input, .form-group select, .form-group textarea').forEach(field => {
        field.classList.remove('error');
    });
    
    // Validate full name
    const fullName = document.getElementById('fullName').value.trim();
    if (fullName.length < 3) {
        showFieldError('fullName', 'Name must be at least 3 characters');
        isValid = false;
    }
    
    // Validate age
    const age = parseInt(document.getElementById('age').value);
    if (isNaN(age) || age < 1 || age > 100) {
        showFieldError('age', 'Please enter a valid age (1-100)');
        isValid = false;
    }
    
    // Validate phone
    const phone = document.getElementById('phone').value.trim();
    if (!/^[0-9]{10}$/.test(phone)) {
        showFieldError('phone', 'Please enter a valid 10-digit phone number');
        isValid = false;
    }
    
    // Validate income
    const income = parseFloat(document.getElementById('income').value);
    if (isNaN(income) || income < 0) {
        showFieldError('income', 'Please enter a valid income');
        isValid = false;
    }
    
    if (!isValid) {
        showToast('Please fix the errors in the form', 'error');
    }
    
    return isValid;
}

function showFieldError(fieldId, message) {
    const field = document.getElementById(fieldId);
    field.classList.add('error');
    
    // Create or update error message
    let errorMsg = field.parentElement.querySelector('.error-message');
    if (!errorMsg) {
        errorMsg = document.createElement('div');
        errorMsg.className = 'error-message';
        field.parentElement.appendChild(errorMsg);
    }
    errorMsg.textContent = message;
    errorMsg.classList.add('show');
}

// ==================== ELIGIBILITY CHECK ====================
function checkEligibility(scheme) {
    if (!currentUser) {
        showToast('Please fill in your details first', 'warning');
        navigateToPage('details-page');
        return;
    }
    
    // Show modal with loading
    showModal();
    document.getElementById('loading-spinner').style.display = 'block';
    document.getElementById('result-content').style.display = 'none';
    
    // Simulate processing delay
    setTimeout(() => {
        let isEligible = false;
        let schemeName = '';
        let criteria = [];
        
        switch (scheme) {
            case 'scholarship':
                schemeName = 'Government Scholarship';
                isEligible = checkScholarshipEligibility(currentUser);
                criteria = [
                    { label: 'Age (18-25)', met: currentUser.age >= 18 && currentUser.age <= 25 },
                    { label: 'Income (< ₹2,00,000)', met: currentUser.income < 200000 },
                    { label: 'Education (12th or above)', met: ['12th', 'UG', 'PG'].includes(currentUser.education) }
                ];
                break;
                
            case 'farmer':
                schemeName = 'Farmer Eligibility Scheme';
                isEligible = checkFarmerEligibility(currentUser);
                criteria = [
                    { label: 'Employment (Farmer)', met: currentUser.employment === 'Farmer' },
                    { label: 'Income (< ₹3,00,000)', met: currentUser.income < 300000 },
                    { label: 'Area (Rural)', met: currentUser.area === 'Rural' }
                ];
                break;
                
            case 'women':
                schemeName = 'Women Welfare Scheme';
                isEligible = checkWomenWelfareEligibility(currentUser);
                criteria = [
                    { label: 'Gender (Female)', met: currentUser.gender === 'Female' },
                    { label: 'Income (< ₹2,50,000)', met: currentUser.income < 250000 }
                ];
                break;
        }
        
        currentResult = {
            scheme: schemeName,
            eligible: isEligible,
            criteria: criteria,
            date: new Date().toISOString()
        };
        
        // Save result
        eligibilityResults.push(currentResult);
        localStorage.setItem('eligibilityResults', JSON.stringify(eligibilityResults));
        
        // Display result
        displayResult(currentResult);
    }, 1500);
}

function checkScholarshipEligibility(user) {
    return user.age >= 18 && user.age <= 25 && 
           user.income < 200000 && 
           ['12th', 'UG', 'PG'].includes(user.education);
}

function checkFarmerEligibility(user) {
    return user.employment === 'Farmer' && 
           user.income < 300000 && 
           user.area === 'Rural';
}

function checkWomenWelfareEligibility(user) {
    return user.gender === 'Female' && 
           user.income < 250000;
}

// ==================== RESULT DISPLAY ====================
function displayResult(result) {
    document.getElementById('loading-spinner').style.display = 'none';
    document.getElementById('result-content').style.display = 'block';
    
    const icon = document.getElementById('result-icon');
    const title = document.getElementById('result-title');
    const message = document.getElementById('result-message');
    const details = document.getElementById('result-details');
    
    if (result.eligible) {
        icon.className = 'result-icon eligible';
        icon.innerHTML = '<i class="fas fa-check-circle"></i>';
        title.textContent = 'Congratulations!';
        message.textContent = `You are ELIGIBLE for ${result.scheme}`;
    } else {
        icon.className = 'result-icon not-eligible';
        icon.innerHTML = '<i class="fas fa-times-circle"></i>';
        title.textContent = 'Sorry!';
        message.textContent = `You are NOT ELIGIBLE for ${result.scheme}`;
    }
    
    // Build criteria details
    let detailsHTML = '<h4 style="margin-bottom: 15px;">Criteria Breakdown:</h4>';
    result.criteria.forEach(criterion => {
        const icon = criterion.met ? '✓' : '✗';
        const color = criterion.met ? '#6ee7b7' : '#fca5a5';
        detailsHTML += `
            <p style="color: ${color};">
                <strong>${icon}</strong> ${criterion.label}
            </p>
        `;
    });
    details.innerHTML = detailsHTML;
}

// ==================== WHATSAPP INTEGRATION ====================
function sendWhatsApp() {
    if (!currentResult || !currentUser) return;
    
    const phone = currentUser.phone;
    const status = currentResult.eligible ? 'ELIGIBLE ✅' : 'NOT ELIGIBLE ❌';
    const message = `Eligibility Result:\n\nScheme: ${currentResult.scheme}\nStatus: ${status}\n\nChecked on: ${new Date(currentResult.date).toLocaleDateString()}`;
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/91${phone}?text=${encodedMessage}`;
    
    window.open(whatsappURL, '_blank');
}

// ==================== MODAL CONTROLS ====================
function showModal() {
    document.getElementById('result-modal').classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('result-modal').classList.remove('show');
    document.body.style.overflow = 'auto';
    currentResult = null;
}

// Close modal on outside click
document.getElementById('result-modal').addEventListener('click', (e) => {
    if (e.target.id === 'result-modal') {
        closeModal();
    }
});

// ==================== SIDEBAR CONTROLS ====================
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    sidebar.classList.toggle('open');
    overlay.classList.toggle('show');
}

function closeSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    sidebar.classList.remove('open');
    overlay.classList.remove('show');
}

// ==================== USER DISPLAY ====================
function updateUserDisplay() {
    if (currentUser) {
        document.getElementById('user-name-display').textContent = currentUser.fullName;
    } else {
        const username = localStorage.getItem('username') || 'User';
        document.getElementById('user-name-display').textContent = username;
    }
}

// ==================== DASHBOARD ====================
function updateDashboard() {
    const totalChecks = eligibilityResults.length;
    const eligibleCount = eligibilityResults.filter(r => r.eligible).length;
    const notEligibleCount = totalChecks - eligibleCount;
    
    document.getElementById('total-checks').textContent = totalChecks;
    document.getElementById('eligible-count').textContent = eligibleCount;
    document.getElementById('not-eligible-count').textContent = notEligibleCount;
    
    // Display history
    const historyList = document.getElementById('history-list');
    
    if (totalChecks === 0) {
        historyList.innerHTML = '<p class="empty-state">No eligibility checks yet. Start checking now!</p>';
        return;
    }
    
    // Show latest 10 results
    const recentResults = eligibilityResults.slice(-10).reverse();
    historyList.innerHTML = recentResults.map(result => `
        <div class="history-item ${result.eligible ? 'eligible' : 'not-eligible'}">
            <div class="history-item-header">
                <h4>${result.scheme}</h4>
                <span class="status ${result.eligible ? 'eligible' : 'not-eligible'}">
                    ${result.eligible ? 'Eligible' : 'Not Eligible'}
                </span>
            </div>
            <p>${new Date(result.date).toLocaleString()}</p>
        </div>
    `).join('');
}

// ==================== PROFILE DISPLAY ====================
function displayProfile() {
    if (!currentUser) return;
    
    const profileDisplay = document.getElementById('profile-display');
    profileDisplay.innerHTML = `
        <div class="profile-item">
            <label><i class="fas fa-user"></i> Full Name</label>
            <span>${currentUser.fullName}</span>
        </div>
        <div class="profile-item">
            <label><i class="fas fa-birthday-cake"></i> Age</label>
            <span>${currentUser.age} years</span>
        </div>
        <div class="profile-item">
            <label><i class="fas fa-venus-mars"></i> Gender</label>
            <span>${currentUser.gender}</span>
        </div>
        <div class="profile-item">
            <label><i class="fas fa-phone"></i> Phone</label>
            <span>${currentUser.phone}</span>
        </div>
        ${currentUser.address ? `
        <div class="profile-item">
            <label><i class="fas fa-map-marker-alt"></i> Address</label>
            <span>${currentUser.address}</span>
        </div>
        ` : ''}
        <div class="profile-item">
            <label><i class="fas fa-rupee-sign"></i> Annual Income</label>
            <span>₹${currentUser.income.toLocaleString()}</span>
        </div>
        <div class="profile-item">
            <label><i class="fas fa-briefcase"></i> Employment</label>
            <span>${currentUser.employment}</span>
        </div>
        <div class="profile-item">
            <label><i class="fas fa-map"></i> State</label>
            <span>${currentUser.state}</span>
        </div>
        <div class="profile-item">
            <label><i class="fas fa-globe"></i> Area</label>
            <span>${currentUser.area}</span>
        </div>
        <div class="profile-item">
            <label><i class="fas fa-users"></i> Category</label>
            <span>${currentUser.category}</span>
        </div>
        <div class="profile-item">
            <label><i class="fas fa-graduation-cap"></i> Education</label>
            <span>${currentUser.education}</span>
        </div>
    `;
}

// ==================== FORM AUTO-FILL ====================
function fillFormWithData() {
    if (!currentUser) return;
    
    document.getElementById('fullName').value = currentUser.fullName || '';
    document.getElementById('age').value = currentUser.age || '';
    document.getElementById('gender').value = currentUser.gender || '';
    document.getElementById('phone').value = currentUser.phone || '';
    document.getElementById('address').value = currentUser.address || '';
    document.getElementById('income').value = currentUser.income || '';
    document.getElementById('employment').value = currentUser.employment || '';
    document.getElementById('state').value = currentUser.state || '';
    document.getElementById('area').value = currentUser.area || '';
    document.getElementById('category').value = currentUser.category || '';
    document.getElementById('education').value = currentUser.education || '';
}

// ==================== LOGOUT ====================
function handleLogout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('username');
    localStorage.removeItem('userDetails');
    currentUser = null;
    
    closeSidebar();
    showToast('Logged out successfully', 'success');
    
    setTimeout(() => {
        navigateToPage('login-page');
        // Clear login form
        document.getElementById('login-form').reset();
    }, 500);
}

// ==================== TOAST NOTIFICATIONS ====================
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast ${type} show`;
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ==================== TAMIL NADU SCHEMES ====================
function renderTNSchemes(filteredSchemes = null) {
    const grid = document.getElementById('tn-schemes-grid');
    const schemesToRender = filteredSchemes || tnSchemes;
    
    if (!grid) return;
    
    grid.innerHTML = schemesToRender.map(scheme => {
        const categoryIcon = getCategoryIcon(scheme.category);
        return `
            <div class="tn-scheme-card" data-category="${scheme.category}" data-id="${scheme.id}">
                <div class="tn-scheme-header">
                    <div class="tn-scheme-icon ${scheme.category}">
                        <i class="fas ${scheme.icon}"></i>
                    </div>
                    <span class="category-badge ${scheme.category}">${categoryIcon} ${getCategoryName(scheme.category)}</span>
                </div>
                <h3>${scheme.name}</h3>
                <p class="scheme-description">${scheme.description}</p>
                <div class="scheme-actions">
                    <button class="btn btn-primary btn-check-eligibility" data-scheme-id="${scheme.id}">
                        <i class="fas fa-clipboard-check"></i> Check Eligibility
                    </button>
                    <button class="btn btn-secondary btn-view-details" data-scheme-id="${scheme.id}">
                        <i class="fas fa-info-circle"></i> View Details
                    </button>
                </div>
            </div>
        `;
    }).join('');
    
    // Add event listeners
    document.querySelectorAll('.btn-check-eligibility').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const schemeId = btn.getAttribute('data-scheme-id');
            checkTNSchemeEligibility(schemeId);
        });
    });
    
    document.querySelectorAll('.btn-view-details').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const schemeId = btn.getAttribute('data-scheme-id');
            showSchemeDetails(schemeId);
        });
    });
}

function getCategoryIcon(category) {
    const icons = {
        women: '👩',
        education: '🎓',
        health: '🏥',
        agriculture: '🌾'
    };
    return icons[category] || '📋';
}

function getCategoryName(category) {
    const names = {
        women: 'Women & Social',
        education: 'Education',
        health: 'Healthcare',
        agriculture: 'Agriculture'
    };
    return names[category] || category;
}

function handleSchemeSearch(e) {
    const searchTerm = e.target.value.toLowerCase();
    const activeFilter = document.querySelector('.filter-btn.active');
    const activeCategory = activeFilter ? activeFilter.getAttribute('data-category') : 'all';
    
    let filtered = tnSchemes;
    
    // Apply category filter
    if (activeCategory !== 'all') {
        filtered = filtered.filter(s => s.category === activeCategory);
    }
    
    // Apply search filter
    if (searchTerm) {
        filtered = filtered.filter(s => 
            s.name.toLowerCase().includes(searchTerm) || 
            s.description.toLowerCase().includes(searchTerm)
        );
    }
    
    renderTNSchemes(filtered);
}

function handleCategoryFilter(category) {
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.closest('.filter-btn').classList.add('active');
    
    // Filter schemes
    const searchTerm = document.getElementById('scheme-search').value.toLowerCase();
    let filtered = tnSchemes;
    
    if (category !== 'all') {
        filtered = filtered.filter(s => s.category === category);
    }
    
    if (searchTerm) {
        filtered = filtered.filter(s => 
            s.name.toLowerCase().includes(searchTerm) || 
            s.description.toLowerCase().includes(searchTerm)
        );
    }
    
    renderTNSchemes(filtered);
}

function checkTNSchemeEligibility(schemeId) {
    if (!currentUser) {
        showToast('Please fill in your details first', 'warning');
        navigateToPage('details-page');
        return;
    }
    
    const scheme = tnSchemes.find(s => s.id === schemeId);
    if (!scheme) return;
    
    // Show modal with loading
    showModal();
    document.getElementById('loading-spinner').style.display = 'block';
    document.getElementById('result-content').style.display = 'none';
    
    setTimeout(() => {
        const isEligible = evaluateTNSchemeEligibility(scheme, currentUser);
        
        currentSchemeResult = {
            scheme: scheme.name,
            schemeId: scheme.id,
            eligible: isEligible,
            date: new Date().toISOString()
        };
        
        // Save result
        eligibilityResults.push(currentSchemeResult);
        localStorage.setItem('eligibilityResults', JSON.stringify(eligibilityResults));
        
        // Display result
        displayResult(currentSchemeResult);
    }, 1500);
}

function evaluateTNSchemeEligibility(scheme, user) {
    const criteria = scheme.eligibility;
    
    // Check gender
    if (criteria.gender && user.gender !== criteria.gender) {
        return false;
    }
    
    // Check age
    if (criteria.age) {
        if (criteria.age.min && user.age < criteria.age.min) return false;
        if (criteria.age.max && user.age > criteria.age.max) return false;
    }
    
    // Check income
    if (criteria.income && user.income >= criteria.income) {
        return false;
    }
    
    // Check employment
    if (criteria.employment && user.employment !== criteria.employment) {
        return false;
    }
    
    // Check area
    if (criteria.area && user.area !== criteria.area) {
        return false;
    }
    
    // Check education
    if (criteria.education && criteria.education.length > 0) {
        if (!criteria.education.includes(user.education)) {
            return false;
        }
    }
    
    return true;
}

function showSchemeDetails(schemeId) {
    const scheme = tnSchemes.find(s => s.id === schemeId);
    if (!scheme) return;
    
    const modal = document.getElementById('scheme-details-modal');
    const body = document.getElementById('scheme-details-body');
    
    let eligibilityHTML = '<h4 style="margin: 20px 0 15px; color: white;">Eligibility Criteria:</h4>';
    
    if (scheme.eligibility.gender) {
        eligibilityHTML += `<p><i class="fas fa-venus-mars"></i> Gender: ${scheme.eligibility.gender}</p>`;
    }
    if (scheme.eligibility.age) {
        const ageRange = scheme.eligibility.age.min && scheme.eligibility.age.max 
            ? `${scheme.eligibility.age.min}-${scheme.eligibility.age.max} years`
            : scheme.eligibility.age.min 
                ? `Above ${scheme.eligibility.age.min} years`
                : `Below ${scheme.eligibility.age.max} years`;
        eligibilityHTML += `<p><i class="fas fa-birthday-cake"></i> Age: ${ageRange}</p>`;
    }
    if (scheme.eligibility.income) {
        eligibilityHTML += `<p><i class="fas fa-rupee-sign"></i> Income: Below ₹${scheme.eligibility.income.toLocaleString()}</p>`;
    }
    if (scheme.eligibility.employment) {
        eligibilityHTML += `<p><i class="fas fa-briefcase"></i> Employment: ${scheme.eligibility.employment}</p>`;
    }
    if (scheme.eligibility.area) {
        eligibilityHTML += `<p><i class="fas fa-map-marker-alt"></i> Area: ${scheme.eligibility.area}</p>`;
    }
    if (scheme.eligibility.education) {
        eligibilityHTML += `<p><i class="fas fa-graduation-cap"></i> Education: ${scheme.eligibility.education.join(', ')}</p>`;
    }
    
    body.innerHTML = `
        <div class="scheme-details-header">
            <div class="scheme-details-icon ${scheme.category}">
                <i class="fas ${scheme.icon}"></i>
            </div>
            <h2 style="color: white; margin: 20px 0 10px;">${scheme.name}</h2>
            <span class="category-badge ${scheme.category}">${getCategoryIcon(scheme.category)} ${getCategoryName(scheme.category)}</span>
        </div>
        
        <div class="scheme-details-info">
            <h3>Description</h3>
            <p>${scheme.details}</p>
        </div>
        
        <div class="scheme-eligibility-criteria">
            ${eligibilityHTML}
        </div>
        
        <button class="btn btn-primary" onclick="closeSchemeDetailsModal(); checkTNSchemeEligibility('${scheme.id}');" style="margin-top: 25px;">
            <i class="fas fa-clipboard-check"></i> Check My Eligibility
        </button>
    `;
    
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeSchemeDetailsModal() {
    document.getElementById('scheme-details-modal').classList.remove('show');
    document.body.style.overflow = 'auto';
}
