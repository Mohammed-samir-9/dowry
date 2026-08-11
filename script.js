/* =====================================================
   DAWRAK SYSTEM LOGIC
   Simple Queue & Ticket Management App
   Vanilla JS + localStorage + Section Routing + Full Auth
===================================================== */


/* =====================================================
   1. STORAGE KEYS & CONSTANTS
===================================================== */

const PLACES_KEY = "dawry_places_v1";
const TICKETS_KEY = "dawry_tickets_v1";
const USER_SESSION_KEY = "dawry_session_v1";
const USERS_DB_KEY = "dawry_registered_users_v1";


/* =====================================================
   2. CATEGORIES DATA
===================================================== */

const categories = [
    {
        name: "مخابز وأفران",
        icon: "🥖",
        description: "احجز دورك واستلم طلبك بدون انتظار طويل."
    },
    {
        name: "عيادات ومراكز طبية",
        icon: "🏥",
        description: "احجز دورك عند الطبيب وتابع موعدك."
    },
    {
        name: "حلاقين",
        icon: "💈",
        description: "احجز دورك بدل الانتظار في المحل."
    },
    {
        name: "مراكز صيانة",
        icon: "🔧",
        description: "احجز دورك في مركز الصيانة بسهولة."
    },
    {
        name: "بنوك ومصارف",
        icon: "🏦",
        description: "تابع دورك وأنجز خدمتك بدون انتظار."
    },
    {
        name: "خدمات حكومية",
        icon: "🏛️",
        description: "نظم وقتك قبل الذهاب لإنهاء خدمتك."
    }
];


/* =====================================================
   3. DEFAULT PLACES DATA
===================================================== */

const defaultPlaces = [
    {
        id: 1,
        category: "مخابز وأفران",
        name: "مخبز البركة",
        address: "شارع النصر - بجوار مسجد السلام",
        hours: "7:00 ص - 10:00 م",
        currentNumber: 43,
        lastTicket: 43,
        averageTime: 3,
        isOpen: true
    },
    {
        id: 2,
        category: "مخابز وأفران",
        name: "مخبز الخير",
        address: "شارع الجامعة - أمام المدرسة",
        hours: "6:00 ص - 11:00 م",
        currentNumber: 28,
        lastTicket: 28,
        averageTime: 2,
        isOpen: true
    },
    {
        id: 3,
        category: "مخابز وأفران",
        name: "مخبز السعادة",
        address: "شارع الجمهورية - بجوار الموقف",
        hours: "6:30 ص - 10:30 م",
        currentNumber: 35,
        lastTicket: 35,
        averageTime: 3,
        isOpen: true
    },
    {
        id: 4,
        category: "عيادات ومراكز طبية",
        name: "عيادات الشفاء",
        address: "شارع التحرير - الدور الثاني",
        hours: "9:00 ص - 9:00 م",
        currentNumber: 12,
        lastTicket: 12,
        averageTime: 10,
        isOpen: true
    },
    {
        id: 5,
        category: "عيادات ومراكز طبية",
        name: "مركز الأمل الطبي",
        address: "شارع الجامعة - بجوار الصيدلية",
        hours: "10:00 ص - 8:00 م",
        currentNumber: 8,
        lastTicket: 8,
        averageTime: 12,
        isOpen: true
    },
    {
        id: 6,
        category: "عيادات ومراكز طبية",
        name: "عيادات النور",
        address: "شارع المحطة - أمام البنك",
        hours: "8:00 ص - 6:00 م",
        currentNumber: 17,
        lastTicket: 17,
        averageTime: 10,
        isOpen: false
    },
    {
        id: 7,
        category: "حلاقين",
        name: "حلاق الرجولة",
        address: "شارع السوق - بجوار المخبز",
        hours: "10:00 ص - 12:00 م",
        currentNumber: 6,
        lastTicket: 6,
        averageTime: 15,
        isOpen: true
    },
    {
        id: 8,
        category: "حلاقين",
        name: "صالون الشباب",
        address: "شارع المدارس",
        hours: "11:00 ص - 11:00 م",
        currentNumber: 9,
        lastTicket: 9,
        averageTime: 15,
        isOpen: true
    },
    {
        id: 9,
        category: "حلاقين",
        name: "ستايل كات",
        address: "شارع الجمهورية",
        hours: "10:00 ص - 10:00 م",
        currentNumber: 4,
        lastTicket: 4,
        averageTime: 15,
        isOpen: false
    },
    {
        id: 10,
        category: "مراكز صيانة",
        name: "مركز الأمان للصيانة",
        address: "شارع الصناعة",
        hours: "9:00 ص - 7:00 م",
        currentNumber: 14,
        lastTicket: 14,
        averageTime: 8,
        isOpen: true
    },
    {
        id: 11,
        category: "مراكز صيانة",
        name: "مركز التقنية",
        address: "شارع الجيش",
        hours: "10:00 ص - 8:00 م",
        currentNumber: 7,
        lastTicket: 7,
        averageTime: 8,
        isOpen: true
    },
    {
        id: 12,
        category: "بنوك ومصارف",
        name: "بنك النيل",
        address: "شارع التحرير",
        hours: "8:30 ص - 3:00 م",
        currentNumber: 21,
        lastTicket: 21,
        averageTime: 5,
        isOpen: true
    },
    {
        id: 13,
        category: "بنوك ومصارف",
        name: "بنك الأمان",
        address: "شارع الجمهورية",
        hours: "8:30 ص - 3:00 م",
        currentNumber: 15,
        lastTicket: 15,
        averageTime: 5,
        isOpen: false
    },
    {
        id: 14,
        category: "خدمات حكومية",
        name: "مكتب الخدمات الحكومية",
        address: "مبنى الخدمات - الدور الأول",
        hours: "9:00 ص - 2:00 م",
        currentNumber: 18,
        lastTicket: 18,
        averageTime: 7,
        isOpen: true
    },
    {
        id: 15,
        category: "خدمات حكومية",
        name: "مكتب الأحوال المدنية",
        address: "شارع المركز",
        hours: "9:00 ص - 3:00 م",
        currentNumber: 11,
        lastTicket: 11,
        averageTime: 7,
        isOpen: true
    }
];


/* =====================================================
   4. LOAD & SAVE STORAGE UTILITIES
===================================================== */

function loadPlaces() {
    const saved = localStorage.getItem(PLACES_KEY);
    if (!saved) {
        localStorage.setItem(PLACES_KEY, JSON.stringify(defaultPlaces));
        return structuredClone(defaultPlaces);
    }
    try {
        const parsed = JSON.parse(saved);
        return Array.isArray(parsed) ? parsed : structuredClone(defaultPlaces);
    } catch {
        return structuredClone(defaultPlaces);
    }
}

function savePlaces() {
    localStorage.setItem(PLACES_KEY, JSON.stringify(places));
}

function loadTickets() {
    const saved = localStorage.getItem(TICKETS_KEY);
    if (!saved) return [];
    try {
        const parsed = JSON.parse(saved);
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function saveTickets() {
    localStorage.setItem(TICKETS_KEY, JSON.stringify(tickets));
}

function loadRegisteredUsers() {
    const saved = localStorage.getItem(USERS_DB_KEY);
    if (!saved) return [];
    try {
        const parsed = JSON.parse(saved);
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function saveRegisteredUsers(usersArr) {
    localStorage.setItem(USERS_DB_KEY, JSON.stringify(usersArr));
}

function loadUserSession() {
    const saved = localStorage.getItem(USER_SESSION_KEY);
    if (!saved) return { name: "", email: "", role: "customer", loggedIn: false };
    try {
        return JSON.parse(saved);
    } catch {
        return { name: "", email: "", role: "customer", loggedIn: false };
    }
}

function saveUserSession(sessionObj) {
    localStorage.setItem(USER_SESSION_KEY, JSON.stringify(sessionObj));
}


/* =====================================================
   5. APP STATE VARIABLES
===================================================== */

let places = loadPlaces();
let tickets = loadTickets();
let registeredUsers = loadRegisteredUsers();
let currentUser = loadUserSession();

let selectedCategory = "";
let selectedPlaceId = null;
let currentAuthMode = "login"; // "login" or "signup"


/* =====================================================
   6. DOM ELEMENTS
===================================================== */

const navbar = document.querySelector("#navbar");
const mobileMenuBtn = document.querySelector("#mobileMenuBtn");

// Nav Links Elements
const navHome = document.querySelector("#navHome");
const navPlaces = document.querySelector("#navPlaces");
const navTickets = document.querySelector("#navTickets");
const managementNavLink = document.querySelector("#managementNavLink");
const navAbout = document.querySelector("#navAbout");

// Footer Nav Links Elements
const footerNavHome = document.querySelector("#footerNavHome");
const footerNavPlaces = document.querySelector("#footerNavPlaces");
const footerNavTickets = document.querySelector("#footerNavTickets");
const footerNavAbout = document.querySelector("#footerNavAbout");

const authBtn = document.querySelector("#authBtn");
const userStatusIcon = document.querySelector("#userStatusIcon");
const userStatusText = document.querySelector("#userStatusText");
const userDropdownMenu = document.querySelector("#userDropdownMenu");

const dropdownAvatar = document.querySelector("#dropdownAvatar");
const dropdownUserName = document.querySelector("#dropdownUserName");
const dropdownUserRole = document.querySelector("#dropdownUserRole");
const dropdownUserEmail = document.querySelector("#dropdownUserEmail");
const logoutBtn = document.querySelector("#logoutBtn");

const authModal = document.querySelector("#authModal");
const authForm = document.querySelector("#authForm");
const closeAuthModal = document.querySelector("#closeAuthModal");
const tabLogin = document.querySelector("#tabLogin");
const tabSignUp = document.querySelector("#tabSignUp");
const groupName = document.querySelector("#groupName");
const modalHeaderTitle = document.querySelector("#modalHeaderTitle");
const modalHeaderSubtitle = document.querySelector("#modalHeaderSubtitle");
const authSubmitBtn = document.querySelector("#authSubmitBtn");
const roleCustomerLabel = document.querySelector("#roleCustomerLabel");
const roleStaffLabel = document.querySelector("#roleStaffLabel");

const categoriesGrid = document.querySelector("#categoriesGrid");
const categoriesView = document.querySelector("#categoriesView");
const placesView = document.querySelector("#placesView");
const placesList = document.querySelector("#placesList");
const selectedCategoryTitle = document.querySelector("#selectedCategoryTitle");
const backToCategoriesBtn = document.querySelector("#backToCategoriesBtn");
const bookingView = document.querySelector("#bookingView");

const activeTickets = document.querySelector("#activeTickets");
const historyTickets = document.querySelector("#historyTickets");
const bookAnotherTicketBtn = document.querySelector("#bookAnotherTicketBtn");

const managementPlace = document.querySelector("#managementPlace");
const managementContent = document.querySelector("#managementContent");

const toast = document.querySelector("#toast");

const startBookingBtn = document.querySelector("#startBookingBtn");
const howItWorksBtn = document.querySelector("#howItWorksBtn");
const aboutStartBookingBtn = document.querySelector("#aboutStartBookingBtn");
const logoLink = document.querySelector("#logoLink");


/* =====================================================
   7. HELPER & UTILITY FUNCTIONS
===================================================== */

function getPlaceById(id) {
    return places.find(p => Number(p.id) === Number(id));
}

function getCategoryIcon(catName) {
    const found = categories.find(c => c.name === catName);
    return found ? found.icon : "🏪";
}

function getWaitingPeople(place) {
    return Math.max(0, Number(place.lastTicket) - Number(place.currentNumber));
}

function getPeopleAhead(ticket, place) {
    return Math.max(0, Number(ticket.ticketNumber) - Number(place.currentNumber) - 1);
}

function getWaitingTime(ticket, place) {
    return getPeopleAhead(ticket, place) * place.averageTime;
}

function showToast(message, type = "success") {
    toast.textContent = message;
    toast.className = "toast";
    if (type === "error") toast.classList.add("error");
    if (type === "info") toast.classList.add("info");
    toast.classList.add("show");
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2800);
}

// Guard: Require Login for Booking Flow
function requireLoginGuard() {
    if (!currentUser.loggedIn) {
        showToast("يلزم تسجيل الدخول أو إنشاء حساب أولاً لحجز دورك! 🔐", "info");
        authForm.reset(); // Reset form inputs to avoid showing old input values
        setAuthMode("login");
        authModal.classList.remove("hidden");
        return false;
    }

    if (currentUser.role === "staff") {
        showToast("الموظف لا يمكنه حجز تذكرة دور. يرجى تسجيل الدخول كزبون.", "error");
        return false;
    }

    return true;
}


/* =====================================================
   8. SECTION ROUTER & VIEW MANAGEMENT
===================================================== */

function showSection(sectionId) {
    // Staff role routing restrict
    if (currentUser.loggedIn && currentUser.role === "staff") {
        if (sectionId !== "management" && sectionId !== "about") {
            // Force employee to stay on management page
            sectionId = "management";
        }
    }

    // Hide all section views
    document.querySelectorAll(".section-view").forEach(sec => {
        sec.classList.add("hidden");
    });

    // Show target section view
    const target = document.querySelector(`#${sectionId}`);
    if (target) {
        target.classList.remove("hidden");
    }

    // Update Nav active links
    document.querySelectorAll(".nav-link").forEach(link => {
        if (link.dataset.section === sectionId) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }
    });

    // Close mobile nav & user dropdown
    navbar.classList.remove("open");
    userDropdownMenu.classList.add("hidden");

    // Scroll smoothly to top
    window.scrollTo({ top: 0, behavior: "smooth" });
}

// Global Nav Link Clicks
document.querySelectorAll(".nav-link, .footer-nav-link").forEach(link => {
    link.addEventListener("click", (e) => {
        e.preventDefault();
        const sectionId = link.dataset.section;

        if (sectionId === "places") {
            if (!requireLoginGuard()) return;
            categoriesView.classList.remove("hidden");
            placesView.classList.add("hidden");
            bookingView.classList.add("hidden");
            renderCategories();
        }

        if (sectionId === "tickets") {
            renderTickets();
        }

        if (sectionId === "management") {
            renderManagementSelect();
        }

        showSection(sectionId);
    });
});

logoLink.addEventListener("click", (e) => {
    e.preventDefault();
    if (currentUser.loggedIn && currentUser.role === "staff") {
        showSection("management");
    } else {
        showSection("home");
    }
});


/* =====================================================
   9. AUTHENTICATION & ROLE-BASED ACCESS CONTROL
===================================================== */

function updateAuthUI() {
    if (currentUser.loggedIn) {
        userStatusIcon.textContent = currentUser.role === "staff" ? "💼" : "👤";
        userStatusText.textContent = currentUser.name || currentUser.email.split("@")[0];

        // Populate Popover Dropdown Info
        dropdownAvatar.textContent = currentUser.role === "staff" ? "💼" : "👤";
        dropdownUserName.textContent = currentUser.name || "مستخدم دورك";
        dropdownUserEmail.textContent = currentUser.email;

        if (currentUser.role === "staff") {
            dropdownUserRole.textContent = "موظف / إدارة";
            dropdownUserRole.className = "role-badge staff";

            // ROLE CONTROL: Hide home, places, and tickets nav links for Employees
            navHome.classList.add("hidden");
            navPlaces.classList.add("hidden");
            navTickets.classList.add("hidden");
            managementNavLink.classList.remove("hidden");

            // Hide footer nav links for employee
            footerNavHome.classList.add("hidden");
            footerNavPlaces.classList.add("hidden");
            footerNavTickets.classList.add("hidden");
        } else {
            dropdownUserRole.textContent = "زبون / عميل";
            dropdownUserRole.className = "role-badge customer";

            // Restore normal links for Customers
            navHome.classList.remove("hidden");
            navPlaces.classList.remove("hidden");
            navTickets.classList.remove("hidden");
            managementNavLink.classList.add("hidden");

            // Restore footer links
            footerNavHome.classList.remove("hidden");
            footerNavPlaces.classList.remove("hidden");
            footerNavTickets.classList.remove("hidden");
        }
    } else {
        userStatusIcon.textContent = "👤";
        userStatusText.textContent = "تسجيل الدخول / حساب جديد";

        // Guest view: normal links, management hidden
        navHome.classList.remove("hidden");
        navPlaces.classList.remove("hidden");
        navTickets.classList.remove("hidden");
        managementNavLink.classList.add("hidden");

        footerNavHome.classList.remove("hidden");
        footerNavPlaces.classList.remove("hidden");
        footerNavTickets.classList.remove("hidden");

        userDropdownMenu.classList.add("hidden");
    }
}

// Toggle Popover / Modal
authBtn.addEventListener("click", () => {
    if (currentUser.loggedIn) {
        userDropdownMenu.classList.toggle("hidden");
    } else {
        authForm.reset(); // Clear input values on open
        setAuthMode("login");
        authModal.classList.remove("hidden");
    }
});

// Close dropdown on outside click
document.addEventListener("click", (e) => {
    if (!authBtn.contains(e.target) && !userDropdownMenu.contains(e.target)) {
        userDropdownMenu.classList.add("hidden");
    }
});

// Logout Handler
logoutBtn.addEventListener("click", () => {
    currentUser = { name: "", email: "", role: "customer", loggedIn: false };
    saveUserSession(currentUser);
    updateAuthUI();
    userDropdownMenu.classList.add("hidden");
    authForm.reset(); // Clean out the form
    showToast("تم تسجيل الخروج بنجاح", "info");
    showSection("home");
    renderTickets(); // Refresh tickets view to ensure guest doesn't see logged-out user's tickets
});

// Modal Tabs Switch
function setAuthMode(mode) {
    currentAuthMode = mode;
    authForm.reset(); // Empty fields on auth tab switch
    if (mode === "login") {
        tabLogin.classList.add("active");
        tabSignUp.classList.remove("active");
        groupName.classList.add("hidden");
        document.querySelector("#authName").removeAttribute("required");
        modalHeaderTitle.textContent = "تسجيل الدخول";
        modalHeaderSubtitle.textContent = "أدخل بيانات حسابك المسجل للاستمرار";
        authSubmitBtn.textContent = "تسجيل الدخول 🚀";
    } else {
        tabSignUp.classList.add("active");
        tabLogin.classList.remove("active");
        groupName.classList.remove("hidden");
        document.querySelector("#authName").setAttribute("required", "true");
        modalHeaderTitle.textContent = "إنشاء حساب جديد";
        modalHeaderSubtitle.textContent = "أدخل بياناتك لإنشاء حساب وتخزينه بنجاح";
        authSubmitBtn.textContent = "إنشاء حساب جديد 🚀";
    }
}

tabLogin.addEventListener("click", () => setAuthMode("login"));
tabSignUp.addEventListener("click", () => setAuthMode("signup"));

closeAuthModal.addEventListener("click", () => {
    authModal.classList.add("hidden");
});

// Role Option Visual Toggles
roleCustomerLabel.addEventListener("click", () => {
    roleCustomerLabel.classList.add("active");
    roleStaffLabel.classList.remove("active");
});

roleStaffLabel.addEventListener("click", () => {
    roleStaffLabel.classList.add("active");
    roleCustomerLabel.classList.remove("active");
});

// Form Submit Handler (Sign Up vs Login)
authForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.querySelector("#authEmail").value.trim().toLowerCase();
    const password = document.querySelector("#authPassword").value;
    const selectedRole = document.querySelector('input[name="userRole"]:checked').value;
    const name = document.querySelector("#authName").value.trim();

    registeredUsers = loadRegisteredUsers();

    if (currentAuthMode === "signup") {
        const existing = registeredUsers.find(u => u.email === email);
        if (existing) {
            showToast("البريد الإلكتروني مسجل بالفعل، يمكنك تسجيل الدخول.", "error");
            return;
        }

        const newUser = {
            name: name || "مستخدم دورك",
            email: email,
            password: password,
            role: selectedRole
        };

        registeredUsers.push(newUser);
        saveRegisteredUsers(registeredUsers);

        currentUser = {
            name: newUser.name,
            email: newUser.email,
            role: newUser.role,
            loggedIn: true
        };
        saveUserSession(currentUser);
        updateAuthUI();
        authModal.classList.add("hidden");
        authForm.reset();

        showToast(`تم إنشاء الحساب بنجاح! مرحباً بك ${currentUser.name}`, "success");

        if (currentUser.role === "staff") {
            renderManagementSelect();
            showSection("management");
        } else {
            categoriesView.classList.remove("hidden");
            placesView.classList.add("hidden");
            bookingView.classList.add("hidden");
            renderCategories();
            showSection("places");
        }
    } else {
        // LOGIN MODE
        const matched = registeredUsers.find(u => u.email === email && u.password === password);

        if (!matched) {
            showToast("البريد الإلكتروني أو كلمة السر غير صحيحة!", "error");
            return;
        }

        currentUser = {
            name: matched.name,
            email: matched.email,
            role: matched.role,
            loggedIn: true
        };

        saveUserSession(currentUser);
        updateAuthUI();
        authModal.classList.add("hidden");
        authForm.reset();

        showToast(`أهلاً بك مجدداً يا ${currentUser.name}!`, "success");

        if (currentUser.role === "staff") {
            renderManagementSelect();
            showSection("management");
        } else {
            categoriesView.classList.remove("hidden");
            placesView.classList.add("hidden");
            bookingView.classList.add("hidden");
            renderCategories();
            showSection("places");
        }
    }
});


/* =====================================================
   10. RENDER CATEGORIES
===================================================== */

function renderCategories() {
    categoriesGrid.innerHTML = "";

    categories.forEach(category => {
        const card = document.createElement("div");
        card.className = "category-card";

        card.innerHTML = `
            <div class="category-icon">${category.icon}</div>
            <div class="category-card-body">
                <h3>${category.name}</h3>
                <p>${category.description}</p>
                <span class="category-link">عرض الأماكن ←</span>
            </div>
        `;

        card.addEventListener("click", () => {
            openCategory(category.name);
        });

        categoriesGrid.appendChild(card);
    });
}

function openCategory(categoryName) {
    if (!requireLoginGuard()) return;

    selectedCategory = categoryName;
    selectedCategoryTitle.textContent = categoryName;

    categoriesView.classList.add("hidden");
    placesView.classList.remove("hidden");
    bookingView.classList.add("hidden");

    renderPlaces();
}

backToCategoriesBtn.addEventListener("click", () => {
    categoriesView.classList.remove("hidden");
    placesView.classList.add("hidden");
    bookingView.classList.add("hidden");
    selectedCategory = "";
});


/* =====================================================
   11. RENDER PLACES & WORKING HOURS
===================================================== */

function renderPlaces() {
    const filtered = places.filter(p => p.category === selectedCategory);
    placesList.innerHTML = "";

    if (filtered.length === 0) {
        placesList.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">📍</div>
                <h3>لا توجد أماكن في هذا القسم حالياً</h3>
            </div>
        `;
        return;
    }

    filtered.forEach(place => {
        const card = document.createElement("div");
        card.className = `place-card ${!place.isOpen ? 'closed-card' : ''}`;

        const waitingPeople = getWaitingPeople(place);
        const openBadge = place.isOpen
            ? `<span class="place-open">🟢 مفتوح</span>`
            : `<span class="place-closed">🔴 مغلق</span>`;

        // Clarify opening/closing hours: "مواعيد العمل: 8:30 ص - 3:00 م"
        card.innerHTML = `
            <div class="place-main">
                <div class="place-icon">${getCategoryIcon(place.category)}</div>
                <div>
                    <h3>${place.name}</h3>
                    <p>📍 ${place.address}</p>
                    <div class="place-info-line">
                        ${openBadge}
                        <span style="font-size:12px; color:#64748b;">🕐 مواعيد العمل: ${place.hours}</span>
                    </div>
                </div>
            </div>

            <div class="place-meta-footer">
                <div class="place-meta-item">
                    <span>الدور الحالي</span>
                    <strong>${place.currentNumber}</strong>
                </div>

                <div class="place-meta-item">
                    <span>المنتظرين</span>
                    <strong style="color:#64748b; font-size:16px;">${waitingPeople} شخص</strong>
                </div>

                <button class="btn btn-primary book-btn ${!place.isOpen ? 'btn-disabled' : ''}" ${!place.isOpen ? 'disabled' : ''}>
                    ${place.isOpen ? 'احجز دورك' : 'المكان مغلق'}
                </button>
            </div>
        `;

        const bookBtn = card.querySelector(".book-btn");
        if (place.isOpen) {
            bookBtn.addEventListener("click", () => {
                openBooking(place.id);
            });
        }

        placesList.appendChild(card);
    });
}


/* =====================================================
   12. BOOKING FLOW
===================================================== */

function openBooking(placeId) {
    if (!requireLoginGuard()) return;

    const place = getPlaceById(placeId);
    if (!place) return;

    // Check existing active ticket OWNED BY CURRENT USER
    const existingTicket = tickets.find(t => Number(t.placeId) === Number(placeId) && t.status === "waiting" && t.userEmail === currentUser.email);
    if (existingTicket) {
        showToast("عندك بالفعل تذكرة نشطة في هذا المكان.", "info");
        renderTickets();
        showSection("tickets");
        return;
    }

    bookingView.classList.remove("hidden");
    placesView.classList.add("hidden");

    bookingView.innerHTML = `
        <div class="booking-card">
            <div class="booking-icon">${getCategoryIcon(place.category)}</div>
            <h2>${place.name}</h2>
            <p class="booking-address">📍 ${place.address}</p>

            <div class="booking-current">
                <span>الدور الحالي في الطابور</span>
                <strong>${place.currentNumber}</strong>
            </div>

            <p style="margin-bottom:8px; color:#475569;">
                👥 يوجد حالياً <strong>${getWaitingPeople(place)}</strong> أشخاص منتظرين
            </p>
            <p style="margin-bottom:20px; color:#475569;">
                ⏱️ متوسط الخدمة: <strong>${place.averageTime} دقائق</strong> لكل شخص
            </p>

            <div class="booking-actions">
                <button class="btn btn-primary btn-large" id="confirmBookingBtn">
                    🎟️ تأكيد حجز الدور
                </button>
                <button class="btn btn-outline btn-large" id="cancelBookingViewBtn">
                    إلغاء
                </button>
            </div>
        </div>
    `;

    document.querySelector("#confirmBookingBtn").addEventListener("click", () => createTicket(place.id));
    document.querySelector("#cancelBookingViewBtn").addEventListener("click", () => {
        bookingView.classList.add("hidden");
        placesView.classList.remove("hidden");
    });
}

function createTicket(placeId) {
    if (!requireLoginGuard()) return;

    const place = getPlaceById(placeId);
    if (!place || !place.isOpen) {
        showToast("تعذر الحجز، المكان غير متاح حالياً.", "error");
        return;
    }

    place.lastTicket = Math.max(Number(place.lastTicket), Number(place.currentNumber)) + 1;

    const newTicket = {
        id: Date.now(),
        placeId: place.id,
        placeName: place.name,
        category: place.category,
        ticketNumber: place.lastTicket,
        userEmail: currentUser.email, // SCOPE OWNER: Tie ticket to currently logged in user
        status: "waiting",
        createdAt: new Date().toISOString()
    };

    tickets.push(newTicket);

    savePlaces();
    saveTickets();

    showToast(`تم الحجز بنجاح! رقم تذكرتك هو ${newTicket.ticketNumber}`, "success");

    renderTickets();
    showSection("tickets");
}


/* =====================================================
   13. RENDER TICKETS & ACTIONS (USER PRIVATE SCOPE)
===================================================== */

function renderTickets() {
    activeTickets.innerHTML = "";
    historyTickets.innerHTML = "";

    // If not logged in, show empty lists asking for login
    if (!currentUser.loggedIn) {
        activeTickets.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">🔐</div>
                <h3>يرجى تسجيل الدخول أولاً</h3>
                <p>سجل دخولك أو أنشئ حساباً لعرض تذاكرك الحالية وسجل حجوزاتك.</p>
            </div>
        `;
        historyTickets.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">🔒</div>
                <h3>يرجى تسجيل الدخول أولاً</h3>
            </div>
        `;
        return;
    }

    // Filter tickets strictly by logged-in user email
    const activeList = tickets.filter(t => t.status === "waiting" && t.userEmail === currentUser.email);
    const historyList = tickets.filter(t => t.status !== "waiting" && t.userEmail === currentUser.email);

    if (activeList.length === 0) {
        activeTickets.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">🎟️</div>
                <h3>لا توجد تذاكر نشطة حالياً</h3>
                <p>احجز دورك الآن في أحد الأماكن المتاحة.</p>
            </div>
        `;
    } else {
        activeList.forEach(ticket => {
            activeTickets.appendChild(createTicketElement(ticket));
        });
    }

    if (historyList.length === 0) {
        historyTickets.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">📋</div>
                <h3>لا توجد تذاكر سابقة</h3>
                <p>التذاكر التي يتم استلام خدمتها أو إلغاؤها ستظهر هنا.</p>
            </div>
        `;
    } else {
        historyList.slice().reverse().forEach(ticket => {
            historyTickets.appendChild(createTicketElement(ticket));
        });
    }
}

function createTicketElement(ticket) {
    const place = getPlaceById(ticket.placeId);
    if (!place) return document.createElement("div");

    const card = document.createElement("div");
    card.className = "ticket-card";

    let statusText = "في الانتظار 🟢";
    let statusClass = "waiting";

    if (ticket.status === "completed") {
        statusText = "جاء دورك / تم الاستلام 🎉";
        statusClass = "completed";
    } else if (ticket.status === "cancelled") {
        statusText = "ملغاة ❌";
        statusClass = "cancelled";
    }

    const peopleAhead = ticket.status === "waiting" ? getPeopleAhead(ticket, place) : 0;
    const waitingTime = ticket.status === "waiting" ? getWaitingTime(ticket, place) : 0;

    card.innerHTML = `
        <div class="ticket-top">
            <div class="ticket-place">
                <h3>${place.name}</h3>
                <p>📍 ${place.address}</p>
            </div>
            <span class="status-badge ${statusClass}">
                ${statusText}
            </span>
        </div>

        <div class="ticket-big-number">
            <span>رقم تذكرتك</span>
            <strong>${ticket.ticketNumber}</strong>
        </div>

        <div class="ticket-info">
            <div class="ticket-info-box">
                <span>الدور الحالي</span>
                <strong>${place.currentNumber}</strong>
            </div>

            <div class="ticket-info-box">
                <span>أمامك</span>
                <strong>${ticket.status === "waiting" ? `${peopleAhead} شخص` : "-"}</strong>
            </div>

            <div class="ticket-info-box">
                <span>وقت الانتظار</span>
                <strong>${ticket.status === "waiting" ? `~ ${waitingTime} دقيقة` : "-"}</strong>
            </div>
        </div>

        ${ticket.status === "waiting" ? `
            <div class="ticket-actions">
                <button class="btn btn-success complete-service-btn">
                    ✅ تم الحصول على الخدمة
                </button>
                <button class="btn btn-primary track-btn">
                    🔔 متابعة الدور
                </button>
                <button class="btn btn-danger cancel-ticket-btn">
                    🗑️ إلغاء التذكرة
                </button>
            </div>
        ` : `
            <div class="ticket-actions">
                <button class="btn btn-outline remove-history-btn">
                    حذف من السجل
                </button>
            </div>
        `}
    `;

    const completeBtn = card.querySelector(".complete-service-btn");
    if (completeBtn) {
        completeBtn.addEventListener("click", () => {
            ticket.status = "completed";
            saveTickets();
            renderTickets();
            showToast("تهانينا! تم نقل التذكرة لـ التذاكر السابقة بعد استلام الخدمة.", "success");
        });
    }

    const trackBtn = card.querySelector(".track-btn");
    if (trackBtn) {
        trackBtn.addEventListener("click", () => {
            showToast(`رقمك ${ticket.ticketNumber} — الدور الحالي في ${place.name} هو ${place.currentNumber}`, "info");
        });
    }

    const cancelBtn = card.querySelector(".cancel-ticket-btn");
    if (cancelBtn) {
        cancelBtn.addEventListener("click", () => {
            cancelTicket(ticket.id);
        });
    }

    const removeBtn = card.querySelector(".remove-history-btn");
    if (removeBtn) {
        removeBtn.addEventListener("click", () => {
            deleteTicketHistory(ticket.id);
        });
    }

    return card;
}

function cancelTicket(ticketId) {
    const ticket = tickets.find(t => Number(t.id) === Number(ticketId));
    if (!ticket) return;

    if (confirm("هل أنت متأكد من إلغاء التذكرة؟")) {
        ticket.status = "cancelled";
        saveTickets();
        renderTickets();
        showToast("تم إلغاء التذكرة بنجاح", "success");
    }
}

function deleteTicketHistory(ticketId) {
    tickets = tickets.filter(t => Number(t.id) !== Number(ticketId));
    saveTickets();
    renderTickets();
    showToast("تم حذف التذكرة من السجل", "info");
}

bookAnotherTicketBtn.addEventListener("click", () => {
    if (!requireLoginGuard()) return;
    categoriesView.classList.remove("hidden");
    placesView.classList.add("hidden");
    bookingView.classList.add("hidden");
    renderCategories();
    showSection("places");
});


/* =====================================================
   14. MANAGEMENT (FOR STAFF / EMPLOYEES)
===================================================== */

function renderManagementSelect() {
    managementPlace.innerHTML = "";

    places.forEach(place => {
        const option = document.createElement("option");
        option.value = place.id;
        option.textContent = `${place.name} — (${place.category})`;
        managementPlace.appendChild(option);
    });

    if (places.length > 0) {
        renderManagement(Number(managementPlace.value));
    }
}

function renderManagement(placeId) {
    const place = getPlaceById(placeId);
    if (!place) {
        managementContent.innerHTML = "";
        return;
    }

    const waitingPeople = getWaitingPeople(place);
    const activeCount = tickets.filter(t => Number(t.placeId) === Number(place.id) && t.status === "waiting").length;

    managementContent.innerHTML = `
        <div class="management-place-name">
            ${getCategoryIcon(place.category)} ${place.name}
        </div>

        <div class="management-current">
            <span>الدور الحالي</span>
            <strong>${place.currentNumber}</strong>
        </div>

        <div class="management-stats">
            <div class="management-stat">
                <span>عدد المنتظرين</span>
                <strong>${waitingPeople}</strong>
            </div>

            <div class="management-stat">
                <span>آخر تذكرة</span>
                <strong>${place.lastTicket}</strong>
            </div>
        </div>

        <div class="management-actions">
            <!-- Next Button Always Enabled for Employee -->
            <button class="btn btn-primary" id="nextQueueBtn">
                ➡️ الشخص التالي
            </button>

            <button class="btn btn-outline" id="togglePlaceStateBtn">
                ${place.isOpen ? '🔴 إغلاق المكان' : '🟢 فتح المكان'}
            </button>
        </div>

        <button class="btn btn-danger reset-button" id="resetQueueBtn">
            🔄 إعادة ضبط الطابور
        </button>

        <div class="management-info">
            <p>يوجد حالياً ${activeCount} تذكرة نشطة لهذا المكان.</p>
        </div>
    `;

    const nextBtn = document.querySelector("#nextQueueBtn");
    if (nextBtn) {
        nextBtn.addEventListener("click", () => advanceQueue(place.id));
    }

    const toggleBtn = document.querySelector("#togglePlaceStateBtn");
    if (toggleBtn) {
        toggleBtn.addEventListener("click", () => togglePlaceState(place.id));
    }

    const resetBtn = document.querySelector("#resetQueueBtn");
    if (resetBtn) {
        resetBtn.addEventListener("click", () => resetQueue(place.id));
    }
}

function advanceQueue(placeId) {
    const place = getPlaceById(placeId);
    if (!place) return;

    place.currentNumber += 1;
    if (place.currentNumber > place.lastTicket) {
        place.lastTicket = place.currentNumber;
    }

    // Auto-update waiting tickets
    tickets.filter(t => Number(t.placeId) === Number(place.id) && t.status === "waiting")
        .forEach(t => {
            if (place.currentNumber >= t.ticketNumber) {
                t.status = "completed";
            }
        });

    savePlaces();
    saveTickets();

    renderManagement(place.id);
    renderTickets();
    showToast(`تم التقديم! الدور الحالي أصبح ${place.currentNumber}`, "success");
}

function togglePlaceState(placeId) {
    const place = getPlaceById(placeId);
    if (!place) return;

    place.isOpen = !place.isOpen;
    savePlaces();

    renderManagement(place.id);
    showToast(place.isOpen ? "تم فتح المكان استقبال التذاكر" : "تم إغلاق المكان", "info");
}

function resetQueue(placeId) {
    const place = getPlaceById(placeId);
    if (!place) return;

    if (confirm(`هل أنت متأكد من إعادة ضبط طابور ${place.name}؟`)) {
        place.currentNumber = 0;
        place.lastTicket = 0;

        tickets.filter(t => Number(t.placeId) === Number(place.id) && t.status === "waiting")
            .forEach(t => t.status = "cancelled");

        savePlaces();
        saveTickets();

        renderManagement(place.id);
        renderTickets();
        showToast("تم إعادة ضبط الطابور بنجاح", "success");
    }
}

managementPlace.addEventListener("change", () => {
    renderManagement(Number(managementPlace.value));
});


/* =====================================================
   15. INITIALIZATION & EVENT LISTENERS
===================================================== */

startBookingBtn.addEventListener("click", () => {
    if (!requireLoginGuard()) return;
    categoriesView.classList.remove("hidden");
    placesView.classList.add("hidden");
    bookingView.classList.add("hidden");
    renderCategories();
    showSection("places");
});

howItWorksBtn.addEventListener("click", () => {
    showSection("about");
});

aboutStartBookingBtn.addEventListener("click", () => {
    if (!requireLoginGuard()) return;
    categoriesView.classList.remove("hidden");
    placesView.classList.add("hidden");
    bookingView.classList.add("hidden");
    renderCategories();
    showSection("places");
});

mobileMenuBtn.addEventListener("click", () => {
    navbar.classList.toggle("open");
});

// Storage sync across tabs
window.addEventListener("storage", () => {
    places = loadPlaces();
    tickets = loadTickets();
    registeredUsers = loadRegisteredUsers();
    currentUser = loadUserSession();

    updateAuthUI();
    renderCategories();
    renderTickets();
    renderManagementSelect();
});

// Initial boot
updateAuthUI();
renderCategories();
renderTickets();
renderManagementSelect();

// Force default active section routing on first load
if (currentUser.loggedIn && currentUser.role === "staff") {
    showSection("management");
} else {
    showSection("home");
}
