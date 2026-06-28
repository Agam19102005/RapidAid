// ===========================================
// RAPIDAID - SCRIPT.JS
// ===========================================

// ---------- HOME PAGE ----------

const serviceGrid = document.getElementById("serviceGrid");

if (serviceGrid) {

    renderServices(services);

    const search = document.getElementById("search");

    search.addEventListener("input", function () {

        const keyword = this.value.toLowerCase();

        const filtered = services.filter(service =>

            service.title.toLowerCase().includes(keyword) ||

            service.subtitle.toLowerCase().includes(keyword)

        );

        renderServices(filtered);

    });

}

function renderServices(list) {

    serviceGrid.innerHTML = "";

    list.forEach(service => {

        serviceGrid.innerHTML += `

        <div class="service-card"
             onclick="openService('${service.id}')">

            <div class="service-icon"
                 style="background:${service.color}20;
                        color:${service.color};">

                <i class="fa-solid ${service.icon}"></i>

            </div>

            <h3>${service.title}</h3>

            <p>${service.subtitle}</p>

            <div class="arrow">

                <i class="fa-solid fa-arrow-right"></i>

            </div>

        </div>

        `;

    });

}

function openService(id) {

    window.location.href = `service.html?service=${id}`;

}



// ---------- SERVICE PAGE ----------

const container = document.getElementById("contactContainer");

if (container) {

    loadService();

}

function loadService() {

    const params = new URLSearchParams(window.location.search);

    const id = params.get("service");

    const service = services.find(s => s.id === id);

    if (!service) {

        container.innerHTML = `

            <h2 style="text-align:center">

                Service Not Found

            </h2>

        `;

        return;

    }

    document.getElementById("serviceTitle").innerHTML =

        `<i class="fa-solid ${service.icon}"></i> ${service.title}`;

    document.getElementById("serviceSubtitle").textContent =

        service.subtitle;

    document.querySelector(".service-header").style.background =

        service.color;

    let html = "";

    service.contacts.forEach(contact => {

        html += `

        <div class="contact-card">

            <div class="contact-left">

                <h3>${contact.name}</h3>

                <p>${contact.description}</p>

                <h2>${contact.number}</h2>

            </div>

            <div class="contact-right">

                <a href="tel:${contact.number}" class="call-btn">

                    <i class="fa-solid fa-phone"></i>

                    Call

                </a>

                <button onclick="copyNumber('${contact.number}')">

                    <i class="fa-solid fa-copy"></i>

                    Copy

                </button>

            </div>

        </div>

        `;

    });

    container.innerHTML = html;

    const mapBtn = document.getElementById("mapButton");

    if (mapBtn) {

        mapBtn.onclick = () => {

            window.open(

                "https://www.google.com/maps/search/" +

                encodeURIComponent(service.map),

                "_blank"

            );

        };

    }

}



// ---------- COPY ----------

function copyNumber(number) {

    navigator.clipboard.writeText(number);

    alert(number + " copied to clipboard.");

}