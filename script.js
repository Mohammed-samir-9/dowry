/* =====================================================
   DAWRY
   Simple Queue / Ticket System
   HTML + CSS + Vanilla JavaScript + localStorage
===================================================== */


/* =====================================================
   1. STORAGE KEYS
===================================================== */

const PLACES_KEY = "dawry_places_v1";
const TICKETS_KEY = "dawry_tickets_v1";


/* =====================================================
   2. CATEGORIES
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
        description: "تابع دورك وأنجز خدمتك بدون انتظار طويل."
    },

    {
        name: "خدمات حكومية",
        icon: "🏛️",
        description: "نظم وقتك قبل الذهاب لإنهاء خدمتك."
    }
];


/* =====================================================
   3. DEFAULT PLACES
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
   4. LOAD / SAVE
===================================================== */

function loadPlaces() {

    const savedPlaces =
        localStorage.getItem(PLACES_KEY);

    if (!savedPlaces) {

        localStorage.setItem(
            PLACES_KEY,
            JSON.stringify(defaultPlaces)
        );

        return structuredClone(defaultPlaces);
    }

    try {

        const parsed =
            JSON.parse(savedPlaces);

        if (!Array.isArray(parsed)) {
            return structuredClone(defaultPlaces);
        }

        return parsed;

    } catch (error) {

        console.error(error);

        return structuredClone(defaultPlaces);
    }
}


function savePlaces() {

    localStorage.setItem(
        PLACES_KEY,
        JSON.stringify(places)
    );
}


function loadTickets() {

    const savedTickets =
        localStorage.getItem(TICKETS_KEY);

    if (!savedTickets) {
        return [];
    }

    try {

        const parsed =
            JSON.parse(savedTickets);

        return Array.isArray(parsed)
            ? parsed
            : [];

    } catch (error) {

        console.error(error);

        return [];
    }
}


function saveTickets() {

    localStorage.setItem(
        TICKETS_KEY,
        JSON.stringify(tickets)
    );
}


/* =====================================================
   5. APP DATA
===================================================== */

let places = loadPlaces();

let tickets = loadTickets();

let selectedCategory = "";

let selectedPlaceId = null;


/* =====================================================
   6. DOM ELEMENTS
===================================================== */

const categoriesGrid =
    document.querySelector("#categoriesGrid");

const categoriesView =
    document.querySelector("#categoriesView");

const placesView =
    document.querySelector("#placesView");

const placesList =
    document.querySelector("#placesList");

const selectedCategoryTitle =
    document.querySelector("#selectedCategoryTitle");

const placeSearch =
    document.querySelector("#placeSearch");

const backToCategoriesBtn =
    document.querySelector("#backToCategoriesBtn");

const bookingView =
    document.querySelector("#bookingView");

const activeTickets =
    document.querySelector("#activeTickets");

const historyTickets =
    document.querySelector("#historyTickets");

const managementPlace =
    document.querySelector("#managementPlace");

const managementContent =
    document.querySelector("#managementContent");

const toast =
    document.querySelector("#toast");

const mobileMenuBtn =
    document.querySelector("#mobileMenuBtn");

const navbar =
    document.querySelector(".navbar");


/* =====================================================
   7. HELPER FUNCTIONS
===================================================== */

function getPlaceById(id) {

    return places.find(
        place => Number(place.id) === Number(id)
    );
}


function getCategoryIcon(categoryName) {

    const category =
        categories.find(
            item => item.name === categoryName
        );

    return category
        ? category.icon
        : "🏪";
}


function getWaitingPeople(place) {

    return Math.max(
        0,
        Number(place.lastTicket) -
        Number(place.currentNumber)
    );
}


function getPeopleAhead(ticket, place) {

    return Math.max(
        0,
        Number(ticket.ticketNumber) -
        Number(place.currentNumber) -
        1
    );
}


function getWaitingTime(ticket, place) {

    const peopleAhead =
        getPeopleAhead(ticket, place);

    return peopleAhead * place.averageTime;
}


function showToast(
    message,
    type = "success"
) {

    toast.textContent = message;

    toast.className = "toast";

    if (type === "error") {
        toast.classList.add("error");
    }

    if (type === "info") {
        toast.classList.add("info");
    }

    toast.classList.add("show");

    clearTimeout(showToast.timer);

    showToast.timer =
        setTimeout(() => {

            toast.classList.remove("show");

        }, 2800);
}


function scrollToSection(id) {

    const section =
        document.querySelector(id);

    if (!section) {
        return;
    }

    section.scrollIntoView({
        behavior: "smooth"
    });
}


/* =====================================================
   8. RENDER CATEGORIES
===================================================== */

function renderCategories() {

    categoriesGrid.innerHTML = "";

    categories.forEach(category => {

        const card =
            document.createElement("div");

        card.className = "category-card";

        card.innerHTML = `

            <div class="category-icon">
                ${category.icon}
            </div>

            <h3>
                ${category.name}
            </h3>

            <p>
                ${category.description}
            </p>

            <span class="category-link">
                عرض الأماكن ←
            </span>

        `;

        card.addEventListener(
            "click",
            () => {

                openCategory(category.name);

            }
        );

        categoriesGrid.appendChild(card);

    });
}


/* =====================================================
   9. OPEN CATEGORY
===================================================== */

function openCategory(categoryName) {

    selectedCategory =
        categoryName;

    selectedCategoryTitle.textContent =
        categoryName;

    categoriesView.classList.add("hidden");

    placesView.classList.remove("hidden");

    bookingView.classList.add("hidden");

    placeSearch.value = "";

    renderPlaces();

    scrollToSection("#places");
}


/* =====================================================
   10. RENDER PLACES
===================================================== */

function renderPlaces() {

    const search =
        placeSearch.value
            .trim()
            .toLowerCase();


    const filteredPlaces =
        places.filter(place => {

            const correctCategory =
                place.category === selectedCategory;

            const matchesSearch =
                place.name
                    .toLowerCase()
                    .includes(search);

            return (
                correctCategory &&
                matchesSearch
            );

        });


    placesList.innerHTML = "";


    if (filteredPlaces.length === 0) {

        placesList.innerHTML = `

            <div class="empty-state">

                <div class="empty-icon">
                    🔎
                </div>

                <h3>
                    مفيش أماكن بالاسم ده
                </h3>

                <p>
                    جرب تبحث باسم مختلف.
                </p>

            </div>

        `;

        return;
    }


    filteredPlaces.forEach(place => {

        const card =
            document.createElement("div");

        card.className = "place-card";


        const waitingPeople =
            getWaitingPeople(place);


        const openStatus =
            place.isOpen
                ? `
                    <span class="place-open">
                        🟢 مفتوح
                    </span>
                `
                : `
                    <span class="place-closed">
                        🔴 مغلق
                    </span>
                `;


        card.innerHTML = `

            <div class="place-main">

                <div class="place-icon">
                    ${getCategoryIcon(place.category)}
                </div>

                <div>

                    <h3>
                        ${place.name}
                    </h3>

                    <p>
                        📍 ${place.address}
                    </p>

                    <div class="place-info-line">

                        ${openStatus}

                        <span>
                            🕐 ${place.hours}
                        </span>

                    </div>

                </div>

            </div>


            <div class="place-meta">

                <span>
                    الدور الحالي
                </span>

                <strong>
                    ${place.currentNumber}
                </strong>

                <span>
                    ${waitingPeople} منتظر
                </span>

            </div>


            <div class="place-action">

                <button
                    class="btn btn-primary book-btn"
                    data-id="${place.id}"
                    ${!place.isOpen ? "disabled" : ""}
                >
                    ${place.isOpen
                ? "احجز دورك"
                : "المكان مغلق"
            }
                </button>

            </div>

        `;


        const bookButton =
            card.querySelector(".book-btn");


        if (place.isOpen) {

            bookButton.addEventListener(
                "click",
                () => {

                    openBooking(place.id);

                }
            );

        }


        placesList.appendChild(card);

    });
}


/* =====================================================
   11. OPEN BOOKING
===================================================== */

function openBooking(placeId) {

    const place =
        getPlaceById(placeId);

    if (!place) {

        showToast(
            "المكان غير موجود.",
            "error"
        );

        return;
    }


    selectedPlaceId =
        placeId;


    const existingTicket =
        tickets.find(ticket =>

            Number(ticket.placeId) ===
            Number(placeId)

            &&

            ticket.status === "waiting"

        );


    if (existingTicket) {

        showToast(
            "عندك بالفعل تذكرة في المكان ده.",
            "info"
        );

        scrollToSection("#tickets");

        return;
    }


    bookingView.classList.remove("hidden");


    bookingView.innerHTML = `

        <div class="booking-card">

            <div class="booking-icon">
                ${getCategoryIcon(place.category)}
            </div>

            <h2>
                ${place.name}
            </h2>

            <p class="booking-address">
                📍 ${place.address}
            </p>


            <div class="booking-current">

                <span>
                    الدور الحالي
                </span>

                <strong>
                    ${place.currentNumber}
                </strong>

            </div>


            <p>
                👥 يوجد حاليًا
                <strong>
                    ${getWaitingPeople(place)}
                </strong>
                أشخاص منتظرين
            </p>


            <p>
                ⏱️ متوسط الخدمة:
                <strong>
                    ${place.averageTime} دقائق
                </strong>
            </p>


            <div class="booking-actions">

                <button
                    class="btn btn-primary btn-large"
                    id="confirmBooking"
                >
                    🎟️ تأكيد حجز الدور
                </button>

                <button
                    class="btn btn-outline btn-large"
                    id="cancelBooking"
                >
                    إلغاء
                </button>

            </div>

        </div>

    `;


    document
        .querySelector("#confirmBooking")
        .addEventListener(
            "click",
            () => createTicket(place.id)
        );


    document
        .querySelector("#cancelBooking")
        .addEventListener(
            "click",
            closeBooking
        );


    bookingView.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}


/* =====================================================
   12. CLOSE BOOKING
===================================================== */

function closeBooking() {

    bookingView.classList.add("hidden");

    bookingView.innerHTML = "";

    selectedPlaceId = null;
}


/* =====================================================
   13. CREATE TICKET
===================================================== */

function createTicket(placeId) {

    const place =
        getPlaceById(placeId);


    if (!place) {
        showToast(
            "المكان غير موجود.",
            "error"
        );

        return;
    }


    if (!place.isOpen) {

        showToast(
            "المكان مغلق حاليًا.",
            "error"
        );

        return;
    }


    const alreadyExists =
        tickets.some(ticket =>

            Number(ticket.placeId) ===
            Number(placeId)

            &&

            ticket.status === "waiting"

        );


    if (alreadyExists) {

        showToast(
            "أنت حاجز بالفعل في المكان ده.",
            "info"
        );

        return;
    }


    /*
        Generate next ticket number.
    */

    place.lastTicket =
        Math.max(
            Number(place.lastTicket),
            Number(place.currentNumber)
        ) + 1;


    const newTicket = {

        id: Date.now(),

        placeId: place.id,

        placeName: place.name,

        category: place.category,

        ticketNumber: place.lastTicket,

        status: "waiting",

        createdAt:
            new Date().toISOString()

    };


    tickets.push(newTicket);


    savePlaces();

    saveTickets();


    closeBooking();


    renderPlaces();

    renderTickets();

    renderManagement();


    showToast(
        `تم الحجز بنجاح! رقم تذكرتك ${newTicket.ticketNumber}`,
        "success"
    );


    setTimeout(() => {

        scrollToSection("#tickets");

    }, 300);
}


/* =====================================================
   14. RENDER TICKETS
===================================================== */

function renderTickets() {

    activeTickets.innerHTML = "";

    historyTickets.innerHTML = "";


    const currentTickets =
        tickets.filter(ticket =>
            ticket.status === "waiting"
        );


    const previousTickets =
        tickets.filter(ticket =>
            ticket.status !== "waiting"
        );


    if (currentTickets.length === 0) {

        activeTickets.innerHTML = `

            <div class="empty-state">

                <div class="empty-icon">
                    🎟️
                </div>

                <h3>
                    لا توجد تذاكر حالية
                </h3>

                <p>
                    احجز دورك من الأماكن المتاحة.
                </p>

                <a
                    href="#places"
                    class="btn btn-primary"
                >
                    احجز دورك الآن
                </a>

            </div>

        `;

    } else {

        currentTickets.forEach(ticket => {

            activeTickets.appendChild(
                createTicketElement(ticket)
            );

        });

    }


    if (previousTickets.length === 0) {

        historyTickets.innerHTML = `

            <div class="empty-state">

                <div class="empty-icon">
                    📋
                </div>

                <h3>
                    لا توجد تذاكر سابقة
                </h3>

                <p>
                    التذاكر المكتملة أو الملغاة هتظهر هنا.
                </p>

            </div>

        `;

    } else {

        previousTickets
            .slice()
            .reverse()
            .forEach(ticket => {

                historyTickets.appendChild(
                    createTicketElement(ticket)
                );

            });

    }
}


/* =====================================================
   15. CREATE TICKET ELEMENT
===================================================== */

function createTicketElement(ticket) {

    const place =
        getPlaceById(ticket.placeId);


    if (!place) {

        const empty =
            document.createElement("div");

        return empty;
    }


    const card =
        document.createElement("div");

    card.className = "ticket-card";


    let statusText = "في الانتظار";

    let statusClass = "waiting";


    if (ticket.status === "completed") {

        statusText = "جاء دورك";

        statusClass = "completed";

    }


    if (ticket.status === "cancelled") {

        statusText = "ملغاة";

        statusClass = "cancelled";

    }


    const peopleAhead =
        ticket.status === "waiting"
            ? getPeopleAhead(ticket, place)
            : 0;


    const waitingTime =
        ticket.status === "waiting"
            ? getWaitingTime(ticket, place)
            : 0;


    card.innerHTML = `

        <div class="ticket-top">

            <div class="ticket-place">

                <h3>
                    ${place.name}
                </h3>

                <p>
                    📍 ${place.address}
                </p>

            </div>

            <span class="status-badge ${statusClass}">
                ${statusClass === "waiting"
            ? "🟢 "
            : ""
        }
                ${statusText}
            </span>

        </div>


        <div class="ticket-big-number">

            <span>
                رقم تذكرتك
            </span>

            <strong>
                ${ticket.ticketNumber}
            </strong>

        </div>


        <div class="ticket-info">

            <div class="ticket-info-box">

                <span>
                    الدور الحالي
                </span>

                <strong>
                    ${place.currentNumber}
                </strong>

            </div>


            <div class="ticket-info-box">

                <span>
                    أمامك
                </span>

                <strong>
                    ${ticket.status === "waiting"
            ? `${peopleAhead} شخص`
            : "-"
        }
                </strong>

            </div>


            <div class="ticket-info-box">

                <span>
                    وقت الانتظار
                </span>

                <strong>
                    ${ticket.status === "waiting"
            ? `~ ${waitingTime} دقيقة`
            : "-"
        }
                </strong>

            </div>

        </div>


        ${ticket.status === "waiting"

            ?

            `

                    <div class="ticket-actions">

                        <button
                            class="btn btn-primary track-btn"
                        >
                            متابعة الدور
                        </button>

                        <button
                            class="btn btn-danger cancel-ticket-btn"
                        >
                            إلغاء التذكرة
                        </button>

                    </div>

                `

            :

            `

                    <div class="ticket-actions">

                        <button
                            class="btn btn-outline remove-history-btn"
                        >
                            حذف من السجل
                        </button>

                    </div>

                `
        }

    `;


    const trackButton =
        card.querySelector(".track-btn");


    if (trackButton) {

        trackButton.addEventListener(
            "click",
            () => {

                showToast(
                    `رقمك ${ticket.ticketNumber} — الدور الحالي ${place.currentNumber}`,
                    "info"
                );

            }
        );

    }


    const cancelButton =
        card.querySelector(
            ".cancel-ticket-btn"
        );


    if (cancelButton) {

        cancelButton.addEventListener(
            "click",
            () => {

                cancelTicket(ticket.id);

            }
        );

    }


    const removeButton =
        card.querySelector(
            ".remove-history-btn"
        );


    if (removeButton) {

        removeButton.addEventListener(
            "click",
            () => {

                deleteTicketFromHistory(
                    ticket.id
                );

            }
        );

    }


    return card;
}


/* =====================================================
   16. CANCEL TICKET
===================================================== */

function cancelTicket(ticketId) {

    const ticket =
        tickets.find(
            item =>
                Number(item.id) ===
                Number(ticketId)
        );


    if (!ticket) {

        showToast(
            "التذكرة غير موجودة.",
            "error"
        );

        return;
    }


    const confirmed =
        confirm(
            "هل أنت متأكد إنك عايز تلغي التذكرة؟"
        );


    if (!confirmed) {
        return;
    }


    ticket.status =
        "cancelled";


    saveTickets();

    renderTickets();

    renderPlaces();


    showToast(
        "تم إلغاء التذكرة.",
        "success"
    );
}


/* =====================================================
   17. DELETE HISTORY TICKET
===================================================== */

function deleteTicketFromHistory(ticketId) {

    tickets =
        tickets.filter(
            ticket =>
                Number(ticket.id) !==
                Number(ticketId)
        );


    saveTickets();

    renderTickets();


    showToast(
        "تم حذف التذكرة من السجل.",
        "success"
    );
}


/* =====================================================
   18. MANAGEMENT SELECT
===================================================== */

function renderManagementSelect() {

    managementPlace.innerHTML = "";

    places.forEach(place => {

        const option =
            document.createElement("option");

        option.value =
            place.id;

        option.textContent =
            `${place.name} — ${place.category}`;

        managementPlace.appendChild(option);

    });


    if (places.length > 0) {

        renderManagement(
            Number(managementPlace.value)
        );

    }
}


/* =====================================================
   19. MANAGEMENT
===================================================== */

function renderManagement(placeId) {

    const place =
        getPlaceById(placeId);


    if (!place) {

        managementContent.innerHTML = "";

        return;
    }


    const waitingPeople =
        getWaitingPeople(place);


    const currentTickets =
        tickets.filter(ticket =>

            Number(ticket.placeId) ===
            Number(place.id)

            &&

            ticket.status === "waiting"

        );


    managementContent.innerHTML = `

        <div class="management-place-name">

            ${getCategoryIcon(place.category)}
            ${place.name}

        </div>


        <div class="management-current">

            <span>
                الدور الحالي
            </span>

            <strong>
                ${place.currentNumber}
            </strong>

        </div>


        <div class="management-stats">

            <div class="management-stat">

                <span>
                    عدد المنتظرين
                </span>

                <strong>
                    ${waitingPeople}
                </strong>

            </div>


            <div class="management-stat">

                <span>
                    آخر رقم
                </span>

                <strong>
                    ${place.lastTicket}
                </strong>

            </div>

        </div>


        <div class="management-actions">

            <button
                class="btn btn-primary"
                id="nextNumberBtn"
                ${place.currentNumber >=
            place.lastTicket
            ? "disabled"
            : ""
        }
            >
                ➡️ الشخص التالي
            </button>

            <button
                class="btn btn-outline"
                id="togglePlaceBtn"
            >
                ${place.isOpen
            ? "🔴 إغلاق المكان"
            : "🟢 فتح المكان"
        }
            </button>

        </div>


        <button
            class="btn btn-danger reset-button"
            id="resetQueueBtn"
        >
            إعادة ضبط الطابور
        </button>


        <div class="management-info">

            <p>
                ${currentTickets.length
        }
                تذكرة نشطة حاليًا على هذا المتصفح.
            </p>

        </div>

    `;


    const nextButton =
        document.querySelector(
            "#nextNumberBtn"
        );


    if (nextButton) {

        nextButton.addEventListener(
            "click",
            () => moveQueue(place.id)
        );

    }


    const toggleButton =
        document.querySelector(
            "#togglePlaceBtn"
        );


    if (toggleButton) {

        toggleButton.addEventListener(
            "click",
            () => togglePlace(place.id)
        );

    }


    const resetButton =
        document.querySelector(
            "#resetQueueBtn"
        );


    if (resetButton) {

        resetButton.addEventListener(
            "click",
            () => resetQueue(place.id)
        );

    }
}


/* =====================================================
   20. MOVE QUEUE
===================================================== */

function moveQueue(placeId) {

    const place =
        getPlaceById(placeId);


    if (!place) {
        return;
    }


    if (
        place.currentNumber >=
        place.lastTicket
    ) {

        showToast(
            "مفيش أرقام منتظرة حاليًا.",
            "info"
        );

        return;
    }


    place.currentNumber += 1;


    /*
        Check active tickets.
    */

    tickets
        .filter(ticket =>

            Number(ticket.placeId) ===
            Number(place.id)

            &&

            ticket.status === "waiting"

        )
        .forEach(ticket => {

            if (
                place.currentNumber >=
                ticket.ticketNumber
            ) {

                ticket.status =
                    "completed";

            }

        });


    savePlaces();

    saveTickets();


    renderManagement(place.id);

    renderTickets();

    renderPlaces();


    showToast(
        `الدور الحالي أصبح ${place.currentNumber}`,
        "success"
    );
}


/* =====================================================
   21. TOGGLE PLACE
===================================================== */

function togglePlace(placeId) {

    const place =
        getPlaceById(placeId);


    if (!place) {
        return;
    }


    place.isOpen =
        !place.isOpen;


    savePlaces();


    renderManagement(place.id);

    renderPlaces();


    showToast(
        place.isOpen
            ? "تم فتح المكان."
            : "تم إغلاق المكان.",
        "success"
    );
}


/* =====================================================
   22. RESET QUEUE
===================================================== */

function resetQueue(placeId) {

    const place =
        getPlaceById(placeId);


    if (!place) {
        return;
    }


    const confirmed =
        confirm(
            `هل أنت متأكد من إعادة ضبط طابور ${place.name}؟`
        );


    if (!confirmed) {
        return;
    }


    place.currentNumber = 0;

    place.lastTicket = 0;


    /*
        Cancel all active tickets
        for this place.
    */

    tickets
        .filter(ticket =>
            Number(ticket.placeId) ===
            Number(place.id)
            &&
            ticket.status === "waiting"
        )
        .forEach(ticket => {

            ticket.status =
                "cancelled";

        });


    savePlaces();

    saveTickets();


    renderManagement(place.id);

    renderTickets();

    renderPlaces();


    showToast(
        "تم إعادة ضبط الطابور.",
        "success"
    );
}


/* =====================================================
   23. SEARCH
===================================================== */

placeSearch.addEventListener(
    "input",
    renderPlaces
);


/* =====================================================
   24. BACK TO CATEGORIES
===================================================== */

backToCategoriesBtn.addEventListener(
    "click",
    () => {

        categoriesView.classList.remove(
            "hidden"
        );

        placesView.classList.add(
            "hidden"
        );

        bookingView.classList.add(
            "hidden"
        );

        selectedCategory = "";

        placeSearch.value = "";

    }
);


/* =====================================================
   25. MANAGEMENT SELECT EVENT
===================================================== */

managementPlace.addEventListener(
    "change",
    () => {

        renderManagement(
            Number(managementPlace.value)
        );

    }
);


/* =====================================================
   26. MOBILE MENU
===================================================== */

mobileMenuBtn.addEventListener(
    "click",
    () => {

        navbar.classList.toggle("open");

    }
);


/* =====================================================
   27. CLOSE MOBILE MENU
===================================================== */

document
    .querySelectorAll(".nav-link")
    .forEach(link => {

        link.addEventListener(
            "click",
            () => {

                navbar.classList.remove(
                    "open"
                );

            }
        );

    });


/* =====================================================
   28. NAVIGATION
===================================================== */

document
    .querySelectorAll(".nav-link")
    .forEach(link => {

        link.addEventListener(
            "click",
            function () {

                document
                    .querySelectorAll(".nav-link")
                    .forEach(item => {

                        item.classList.remove(
                            "active"
                        );

                    });

                this.classList.add(
                    "active"
                );

            }
        );

    });


/* =====================================================
   29. RENDER INITIAL DATA
===================================================== */

renderCategories();

renderTickets();

renderManagementSelect();


/* =====================================================
   30. HANDLE HASH NAVIGATION
===================================================== */

window.addEventListener(
    "hashchange",
    () => {

        if (
            window.location.hash ===
            "#places"
        ) {

            categoriesView.classList.remove(
                "hidden"
            );

            placesView.classList.add(
                "hidden"
            );

        }

        if (
            window.location.hash ===
            "#tickets"
        ) {

            renderTickets();

        }

    }
);


/* =====================================================
   31. STORAGE EVENT
===================================================== */

window.addEventListener(
    "storage",
    () => {

        places =
            loadPlaces();

        tickets =
            loadTickets();


        renderCategories();

        renderTickets();

        renderManagementSelect();

        if (selectedCategory) {
            renderPlaces();
        }

    }
);