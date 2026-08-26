/* =========================================
   CHITKARA CAMPUS LOST & FOUND
   COMPLETE DASHBOARD JAVASCRIPT
========================================= */


/* =========================================
   LOCAL STORAGE
========================================= */

const STORAGE_KEY = "chitkaraLostFoundItems";


function getItems() {

    return JSON.parse(
        localStorage.getItem(STORAGE_KEY)
    ) || [];

}


function saveItems(items) {

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(items)
    );

}


/* =========================================
   CURRENT STUDENT
========================================= */

const currentStudent =
    localStorage.getItem("studentEmail") ||
    "student@chitkara.edu.in";


const studentEmail =
    document.getElementById(
        "studentEmail"
    );


if (studentEmail) {

    studentEmail.textContent =
        currentStudent;

}


/* =========================================
   DASHBOARD SECTIONS
========================================= */

const sections = {

    home:
        document.getElementById(
            "homeSection"
        ),

    lost:
        document.getElementById(
            "lostSection"
        ),

    found:
        document.getElementById(
            "foundSection"
        ),

    reports:
        document.getElementById(
            "reportsSection"
        ),

    matches:
        document.getElementById(
            "matchesSection"
        ),

    returned:
        document.getElementById(
            "returnedSection"
        ),

    zones:
        document.getElementById(
            "zonesSection"
        )

};


const thankYouSection =
    document.getElementById(
        "thankYouSection"
    );


const sidebarButtons =
    document.querySelectorAll(
        ".sidebar-button"
    );


/* =========================================
   NAVIGATION
========================================= */

function showSection(
    sectionName
) {


    Object.values(
        sections
    ).forEach(
        section => {

            if (section) {

                section.classList.remove(
                    "active-section"
                );

            }

        }
    );


    if (thankYouSection) {

        thankYouSection.style.display =
            "none";

    }


    if (
        sections[sectionName]
    ) {

        sections[sectionName]
            .classList.add(
                "active-section"
            );

    }


    sidebarButtons.forEach(
        button => {

            button.classList.remove(
                "active"
            );


            if (
                button.dataset.section ===
                sectionName
            ) {

                button.classList.add(
                    "active"
                );

            }

        }
    );


    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}


/* =========================================
   SIDEBAR BUTTONS
========================================= */

sidebarButtons.forEach(
    button => {

        button.addEventListener(
            "click",
            () => {

                const section =
                    button.dataset.section;


                if (
                    section === "reports"
                ) {

                    displayReports();

                }


                if (
                    section === "matches"
                ) {

                    displayAllMatches();

                }


                if (
                    section === "returned"
                ) {

                    displayFoundReturned();

                }


                if (
                    section === "zones"
                ) {

                    updateZoneChart();

                }


                showSection(
                    section
                );

            }
        );

    }
);


/* =========================================
   HOME BUTTONS
========================================= */

document
    .getElementById(
        "openLostForm"
    )
    ?.addEventListener(
        "click",
        () => {

            showSection(
                "lost"
            );

        }
    );


document
    .getElementById(
        "openFoundForm"
    )
    ?.addEventListener(
        "click",
        () => {

            showSection(
                "found"
            );

        }
    );


document
    .getElementById(
        "viewAllReports"
    )
    ?.addEventListener(
        "click",
        () => {

            displayReports();

            showSection(
                "reports"
            );

        }
    );


/* =========================================
   CAMPUS ZONE CONNECTIONS
========================================= */

const campusGraph = {

    library: [
        "academic",
        "canteen",
        "hostel"
    ],

    canteen: [
        "library",
        "academic",
        "auditorium"
    ],

    academic: [
        "library",
        "canteen",
        "admin",
        "parking"
    ],

    hostel: [
        "library",
        "auditorium"
    ],

    auditorium: [
        "canteen",
        "hostel",
        "sports"
    ],

    parking: [
        "academic",
        "sports"
    ],

    sports: [
        "parking",
        "auditorium"
    ],

    admin: [
        "academic"
    ]

};


/* =========================================
   LOCATION DISTANCE
========================================= */

function getZoneDistance(
    start,
    target
) {


    if (
        start === target
    ) {

        return 0;

    }


    const queue = [

        {
            zone: start,

            distance: 0

        }

    ];


    const visited =
        new Set([
            start
        ]);


    while (
        queue.length > 0
    ) {


        const current =
            queue.shift();


        const neighbours =
            campusGraph[
                current.zone
            ] || [];


        for (
            const neighbour
            of neighbours
        ) {


            if (
                visited.has(
                    neighbour
                )
            ) {

                continue;

            }


            const distance =
                current.distance + 1;


            if (
                neighbour === target
            ) {

                return distance;

            }


            visited.add(
                neighbour
            );


            queue.push({

                zone:
                    neighbour,

                distance:
                    distance

            });

        }

    }


    return 999;

}


/* =========================================
   LOCATION SCORE
========================================= */

function calculateLocationScore(
    zone1,
    zone2
) {


    const distance =
        getZoneDistance(
            zone1,
            zone2
        );


    if (
        distance === 0
    ) {

        return 25;

    }


    if (
        distance === 1
    ) {

        return 20;

    }


    if (
        distance === 2
    ) {

        return 12;

    }


    if (
        distance === 3
    ) {

        return 6;

    }


    return 0;

}


/* =========================================
   DATE SCORE
========================================= */

function calculateDateScore(
    date1,
    date2
) {


    const first =
        new Date(
            date1
        );


    const second =
        new Date(
            date2
        );


    const difference =
        Math.abs(
            first - second
        ) /
        (
            1000 *
            60 *
            60 *
            24
        );


    if (
        difference === 0
    ) {

        return 15;

    }


    if (
        difference <= 1
    ) {

        return 13;

    }


    if (
        difference <= 3
    ) {

        return 10;

    }


    if (
        difference <= 7
    ) {

        return 6;

    }


    if (
        difference <= 14
    ) {

        return 3;

    }


    return 0;

}


/* =========================================
   DESCRIPTION SCORE
========================================= */

function calculateDescriptionScore(
    text1,
    text2
) {


    if (
        !text1 ||
        !text2
    ) {

        return 0;

    }


    const words1 =
        text1
            .toLowerCase()
            .replace(
                /[^\w\s]/g,
                ""
            )
            .split(
                /\s+/
            )
            .filter(
                word =>
                    word.length > 2
            );


    const words2 =
        text2
            .toLowerCase()
            .replace(
                /[^\w\s]/g,
                ""
            )
            .split(
                /\s+/
            )
            .filter(
                word =>
                    word.length > 2
            );


    let common = 0;


    words1.forEach(
        word => {

            if (
                words2.includes(
                    word
                )
            ) {

                common++;

            }

        }
    );


    if (
        words1.length === 0 ||
        words2.length === 0
    ) {

        return 0;

    }


    const similarity =
        common /
        Math.max(
            words1.length,
            words2.length
        );


    return Math.min(
        10,
        Math.round(
            similarity * 10
        )
    );

}


/* =========================================
   MATCH SCORE
========================================= */

function calculateMatchScore(
    item1,
    item2
) {


    const category =
        item1.category ===
        item2.category
            ? 30
            : 0;


    const color =
        item1.color ===
        item2.color
            ? 20
            : 0;


    const location =
        calculateLocationScore(
            item1.zone,
            item2.zone
        );


    const date =
        calculateDateScore(
            item1.date,
            item2.date
        );


    const description =
        calculateDescriptionScore(
            item1.description,
            item2.description
        );


    return {

        total:
            category +
            color +
            location +
            date +
            description,

        category,

        color,

        location,

        date,

        description

    };

}


/* =========================================
   FIND MATCHES
========================================= */

function findMatches(
    item
) {


    const items =
        getItems();


    const oppositeType =
        item.type === "lost"
            ? "found"
            : "lost";


    return items

        .filter(
            other =>
                other.type ===
                oppositeType
        )

        .map(
            other => ({

                item:
                    other,

                score:
                    calculateMatchScore(
                        item,
                        other
                    )

            })
        )

        .filter(
            result =>
                result.score.total >=
                30
        )

        .sort(
            (a, b) =>
                b.score.total -
                a.score.total
        );

}


/* =========================================
   PHOTO READER
========================================= */

function readPhoto(
    file
) {


    return new Promise(
        resolve => {


            if (!file) {

                resolve("");

                return;

            }


            const reader =
                new FileReader();


            reader.onload =
                () => {

                    resolve(
                        reader.result
                    );

                };


            reader.onerror =
                () => {

                    resolve("");

                };


            reader.readAsDataURL(
                file
            );

        }
    );

}


/* =========================================
   CREATE REPORT
========================================= */

async function createReport(

    type,

    category,

    color,

    zone,

    date,

    description,

    photoFile

) {


    const photo =
        await readPhoto(
            photoFile
        );


    const prefix =
        type === "lost"
            ? "LF"
            : "FF";


    const reportNumber =
        Math.floor(
            1000 +
            Math.random() *
            9000
        );


    const item = {

        id:
            Date.now(),

        reportId:
            `${prefix}-${reportNumber}`,

        type,

        category,

        color,

        zone,

        date,

        description,

        photo,

        reportedBy:
            currentStudent,

        status:
            "open",

        returnedAt:
            null,

        returnedBy:
            null

    };


    const items =
        getItems();


    items.push(
        item
    );


    saveItems(
        items
    );


    return item;

}


/* =========================================
   LOST ITEM FORM
========================================= */

document
    .getElementById(
        "lostItemForm"
    )
    ?.addEventListener(
        "submit",
        async event => {


            event.preventDefault();


            const item =
                await createReport(

                    "lost",

                    document
                        .getElementById(
                            "lostCategory"
                        ).value,

                    document
                        .getElementById(
                            "lostColor"
                        ).value,

                    document
                        .getElementById(
                            "lostZone"
                        ).value,

                    document
                        .getElementById(
                            "lostDate"
                        ).value,

                    document
                        .getElementById(
                            "lostDescription"
                        ).value,

                    document
                        .getElementById(
                            "lostPhoto"
                        ).files[0]

                );


            document
                .getElementById(
                    "lostItemForm"
                )
                .reset();


            showThankYou(
                item
            );


            updateEverything();

        }
    );


/* =========================================
   FOUND ITEM FORM
========================================= */

document
    .getElementById(
        "foundItemForm"
    )
    ?.addEventListener(
        "submit",
        async event => {


            event.preventDefault();


            const item =
                await createReport(

                    "found",

                    document
                        .getElementById(
                            "foundCategory"
                        ).value,

                    document
                        .getElementById(
                            "foundColor"
                        ).value,

                    document
                        .getElementById(
                            "foundZone"
                        ).value,

                    document
                        .getElementById(
                            "foundDate"
                        ).value,

                    document
                        .getElementById(
                            "foundDescription"
                        ).value,

                    document
                        .getElementById(
                            "foundPhoto"
                        ).files[0]

                );


            document
                .getElementById(
                    "foundItemForm"
                )
                .reset();


            showThankYou(
                item
            );


            updateEverything();

        }
    );


/* =========================================
   THANK YOU PAGE
========================================= */

function showThankYou(
    item
) {


    Object.values(
        sections
    )
    .forEach(
        section => {

            if (section) {

                section.classList.remove(
                    "active-section"
                );

            }

        }
    );


    if (
        thankYouSection
    ) {

        thankYouSection.style.display =
            "block";

    }


    const reportId =
        document.getElementById(
            "generatedReportId"
        );


    if (reportId) {

        reportId.textContent =
            item.reportId;

    }


    const title =
        document.getElementById(
            "thankYouTitle"
        );


    const message =
        document.getElementById(
            "thankYouMessage"
        );


    if (
        item.type === "lost"
    ) {


        if (title) {

            title.textContent =
                "Thank You for Reporting!";

        }


        if (message) {

            message.textContent =
                "Your lost-item report has been successfully registered.";

        }

    }

    else {


        if (title) {

            title.textContent =
                "Thank You for Helping!";

        }


        if (message) {

            message.textContent =
                "Your found-item report has been successfully registered.";

        }

    }


    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}


/* =========================================
   BACK TO DASHBOARD
========================================= */

document
    .getElementById(
        "backToDashboard"
    )
    ?.addEventListener(
        "click",
        () => {


            if (
                thankYouSection
            ) {

                thankYouSection.style.display =
                    "none";

            }


            showSection(
                "home"
            );

        }
    );


/* =========================================
   STATUS BADGE
========================================= */

function getStatusBadge(
    status
) {


    if (
        status === "returned"
    ) {

        return `

            <span
                class="status-badge status-returned"
            >
                🔵 RETURNED
            </span>

        `;

    }


    if (
        status === "matched"
    ) {

        return `

            <span
                class="status-badge status-matched"
            >
                🟡 MATCHED
            </span>

        `;

    }


    return `

        <span
            class="status-badge status-open"
        >
            🔴 OPEN
        </span>

    `;

}


/* =========================================
   MY REPORTS
========================================= */

function displayReports() {


    const container =
        document.getElementById(
            "reports"
        );


    if (!container) {

        return;

    }


    const items =
        getItems();


    const myReports =
        items.filter(
            item =>
                item.reportedBy ===
                currentStudent
        );


    const search =
        (
            document
                .getElementById(
                    "reportSearch"
                )
                ?.value ||
            ""
        )
        .toLowerCase()
        .trim();


    const typeFilter =
        document
            .getElementById(
                "reportTypeFilter"
            )
            ?.value ||
        "all";


    const categoryFilter =
        document
            .getElementById(
                "reportCategoryFilter"
            )
            ?.value ||
        "all";


    const statusFilter =
        document
            .getElementById(
                "reportStatusFilter"
            )
            ?.value ||
        "all";


    const filteredReports =
        myReports.filter(
            item => {


                const searchableText = `

                    ${item.category}

                    ${item.color}

                    ${item.zone}

                    ${item.description}

                    ${item.reportId}

                `
                    .toLowerCase();


                const matchesSearch =
                    searchableText.includes(
                        search
                    );


                const matchesType =
                    typeFilter === "all" ||
                    item.type ===
                    typeFilter;


                const matchesCategory =
                    categoryFilter ===
                    "all" ||
                    item.category ===
                    categoryFilter;


                const matchesStatus =
                    statusFilter ===
                    "all" ||
                    item.status ===
                    statusFilter;


                return (

                    matchesSearch &&

                    matchesType &&

                    matchesCategory &&

                    matchesStatus

                );

            }
        );


    container.innerHTML =
        "";


    if (
        filteredReports.length ===
        0
    ) {


        container.innerHTML = `

            <p class="empty-message">

                ${
                    myReports.length === 0
                        ? "You have not submitted any reports yet."
                        : "No reports match your search or filters."
                }

            </p>

        `;


        return;

    }


    filteredReports
        .slice()
        .reverse()
        .forEach(
            item => {


                const card =
                    document.createElement(
                        "div"
                    );


                card.className =
                    "report-card";


                const photoHTML =
                    item.photo
                        ? `

                            <img
                                src="${item.photo}"
                                class="report-photo"
                                alt="Reported item"
                            >

                        `
                        : "";


                card.innerHTML = `

                    <div
                        class="report-card-top"
                    >

                        <span
                            class="report-tag ${item.type}"
                        >

                            ${
                                item.type ===
                                "lost"
                                    ? "🔴 LOST"
                                    : "🟢 FOUND"
                            }

                        </span>


                        ${getStatusBadge(
                            item.status
                        )}

                    </div>


                    <h3>
                        ${item.category}
                    </h3>


                    <div
                        class="report-card-details"
                    >

                        <strong>
                            Report ID:
                        </strong>

                        ${item.reportId}

                        <br>

                        <strong>
                            Color:
                        </strong>

                        ${item.color}

                        <br>

                        <strong>
                            Zone:
                        </strong>

                        ${item.zone}

                        <br>

                        <strong>
                            Date:
                        </strong>

                        ${item.date}

                        <br>

                        <strong>
                            Description:
                        </strong>

                        ${item.description}

                    </div>


                    ${photoHTML}

                `;


                container.appendChild(
                    card
                );

            }
        );

}


/* =========================================
   REPORT FILTER EVENTS
========================================= */

document
    .getElementById(
        "reportSearch"
    )
    ?.addEventListener(
        "input",
        displayReports
    );


document
    .getElementById(
        "reportTypeFilter"
    )
    ?.addEventListener(
        "change",
        displayReports
    );


document
    .getElementById(
        "reportCategoryFilter"
    )
    ?.addEventListener(
        "change",
        displayReports
    );


document
    .getElementById(
        "reportStatusFilter"
    )
    ?.addEventListener(
        "change",
        displayReports
    );


/* =========================================
   RECENT REPORTS
========================================= */

function displayRecentReports() {


    const container =
        document.getElementById(
            "recentReports"
        );


    if (!container) {

        return;

    }


    const items =
        getItems()
            .slice()
            .sort(
                (a, b) =>
                    b.id - a.id
            )
            .slice(
                0,
                5
            );


    container.innerHTML =
        "";


    if (
        items.length === 0
    ) {


        container.innerHTML = `

            <p class="empty-message">
                No recent reports yet.
            </p>

        `;


        return;

    }


    items.forEach(
        item => {


            const card =
                document.createElement(
                    "div"
                );


            card.className =
                "recent-report-card";


            const icon =
                item.type === "lost"
                    ? "🔴"
                    : "🟢";


            const typeText =
                item.type === "lost"
                    ? "LOST"
                    : "FOUND";


            card.innerHTML = `

                <div
                    class="recent-report-icon ${item.type}"
                >
                    ${icon}
                </div>


                <div
                    class="recent-report-info"
                >

                    <h3>
                        ${item.category}
                    </h3>


                    <p>

                        ${typeText}

                        •
                        ${item.zone}

                        •
                        ${item.date}

                        <br>

                        Report ID:
                        ${item.reportId}

                    </p>

                </div>


                ${getStatusBadge(
                    item.status
                )}

            `;


            container.appendChild(
                card
            );

        }
    );

}


/* =========================================
   POSSIBLE MATCHES
========================================= */

function displayAllMatches() {


    const container =
        document.getElementById(
            "matches"
        );


    if (!container) {

        return;

    }


    const items =
        getItems();


    container.innerHTML =
        "";


    let totalMatches =
        0;


    items.forEach(
        lostItem => {


            if (
                lostItem.type !==
                "lost"
            ) {

                return;

            }


            const matches =
                findMatches(
                    lostItem
                );


            matches.forEach(
                result => {


                    totalMatches++;


                    container.appendChild(

                        createMatchCard(

                            lostItem,

                            result

                        )

                    );

                }
            );

        }
    );


    if (
        totalMatches === 0
    ) {


        container.innerHTML = `

            <p class="empty-message">

                No possible matches found yet.

                <br><br>

                When Lost and Found reports
                have similar details, they
                will appear here.

            </p>

        `;

    }

}


/* =========================================
   MATCH CARD
========================================= */

function createMatchCard(
    lostItem,
    result
) {


    const foundItem =
        result.item;


    const score =
        result.score;


    const card =
        document.createElement(
            "div"
        );


    card.className =
        "match-card";


    card.innerHTML = `

        <div
            class="match-header"
        >

            <strong>
                🎯 Possible Match
            </strong>

            <span
                class="match-score"
            >
                ${score.total}%
            </span>

        </div>


        <h3>
            ${lostItem.category}
        </h3>


        <div
            class="match-details"
        >

            🔴 Lost:
            ${lostItem.zone}
            •
            ${lostItem.date}

            <br>

            🟢 Found:
            ${foundItem.zone}
            •
            ${foundItem.date}

        </div>


        <div
            class="match-bar"
        >

            <div
                class="match-bar-fill"
                style="width:${score.total}%"
            ></div>

        </div>


        <div
            class="score-breakdown"
        >

            Category:
            ${score.category}/30

            <br>

            Color:
            ${score.color}/20

            <br>

            Location:
            ${score.location}/25

            <br>

            Date:
            ${score.date}/15

            <br>

            Description:
            ${score.description}/10

        </div>

    `;


    return card;

}


/* =========================================
   FOUND & RETURNED
========================================= */

function displayFoundReturned() {


    const container =
        document.getElementById(
            "foundReturnedList"
        );


    if (!container) {

        return;

    }


    const items =
        getItems();


    const foundItems =
        items.filter(
            item =>
                item.type ===
                "found"
        );


    const totalFound =
        foundItems.length;


    const returnedItems =
        foundItems.filter(
            item =>
                item.status ===
                "returned"
        );


    const totalReturned =
        returnedItems.length;


    const awaitingReturn =
        totalFound -
        totalReturned;


    const returnRate =
        totalFound > 0
            ? Math.round(
                (
                    totalReturned /
                    totalFound
                ) * 100
            )
            : 0;


    const totalFoundElement =
        document.getElementById(
            "totalFoundItems"
        );


    const totalReturnedElement =
        document.getElementById(
            "totalReturnedItems"
        );


    const awaitingElement =
        document.getElementById(
            "awaitingReturnItems"
        );


    const returnRateElement =
        document.getElementById(
            "returnRate"
        );


    if (
        totalFoundElement
    ) {

        totalFoundElement.textContent =
            totalFound;

    }


    if (
        totalReturnedElement
    ) {

        totalReturnedElement.textContent =
            totalReturned;

    }


    if (
        awaitingElement
    ) {

        awaitingElement.textContent =
            awaitingReturn;

    }


    if (
        returnRateElement
    ) {

        returnRateElement.textContent =
            `${returnRate}%`;

    }


    const progressBar =
        document.getElementById(
            "returnProgressBar"
        );


    const progressValue =
        document.getElementById(
            "returnProgressValue"
        );


    if (
        progressBar
    ) {

        progressBar.style.width =
            `${returnRate}%`;

    }


    if (
        progressValue
    ) {

        progressValue.textContent =
            `${returnRate}%`;

    }


    container.innerHTML =
        "";


    if (
        foundItems.length ===
        0
    ) {


        container.innerHTML = `

            <p class="empty-message">

                No found items have been
                registered yet.

            </p>

        `;


        return;

    }


    foundItems
        .slice()
        .reverse()
        .forEach(
            item => {


                const card =
                    document.createElement(
                        "div"
                    );


                card.className =
                    "return-item-card";


                if (
                    item.status ===
                    "returned"
                ) {

                    card.classList.add(
                        "returned"
                    );

                }


                const photoHTML =
                    item.photo
                        ? `

                            <img
                                src="${item.photo}"
                                class="report-photo"
                                alt="Found item"
                            >

                        `
                        : "";


                let actionHTML =
                    "";


                if (
                    item.status ===
                    "returned"
                ) {


                    actionHTML = `

                        <div
                            class="returned-message"
                        >

                            ✅ This item has
                            been marked as
                            returned.

                            ${
                                item.returnedAt
                                    ? `<br>Returned on:
                                       ${item.returnedAt}`
                                    : ""
                            }

                        </div>

                    `;

                }

                else {


                    actionHTML = `

                        <button
                            class="mark-returned-button"
                            data-id="${item.id}"
                        >

                            ✅ MARK AS RETURNED

                        </button>

                    `;

                }


                card.innerHTML = `

                    <div
                        class="return-item-header"
                    >

                        <h3>
                            ${item.category}
                        </h3>


                        ${getStatusBadge(
                            item.status
                        )}

                    </div>


                    <div
                        class="return-item-details"
                    >

                        <strong>
                            Report ID:
                        </strong>

                        ${item.reportId}

                        <br>


                        <strong>
                            Color:
                        </strong>

                        ${item.color}

                        <br>


                        <strong>
                            Found At:
                        </strong>

                        ${item.zone}

                        <br>


                        <strong>
                            Date Found:
                        </strong>

                        ${item.date}

                        <br>


                        <strong>
                            Reported By:
                        </strong>

                        ${item.reportedBy}

                        <br>


                        <strong>
                            Description:
                        </strong>

                        ${item.description}

                    </div>


                    ${photoHTML}


                    ${actionHTML}

                `;


                container.appendChild(
                    card
                );

            }
        );


    const returnButtons =
        container.querySelectorAll(
            ".mark-returned-button"
        );


    returnButtons.forEach(
        button => {


            button.addEventListener(
                "click",
                () => {


                    markItemReturned(
                        Number(
                            button.dataset.id
                        )
                    );

                }
            );

        }
    );

}


/* =========================================
   MARK AS RETURNED
========================================= */

function markItemReturned(
    itemId
) {


    const confirmed =
        confirm(
            "Are you sure this item has been returned to its owner?"
        );


    if (
        !confirmed
    ) {

        return;

    }


    const items =
        getItems();


    const item =
        items.find(
            currentItem =>
                currentItem.id ===
                itemId
        );


    if (!item) {

        alert(
            "Item could not be found."
        );

        return;

    }


    item.status =
        "returned";


    item.returnedAt =
        new Date()
            .toLocaleDateString();


    item.returnedBy =
        currentStudent;


    saveItems(
        items
    );


    displayFoundReturned();

    updateStatistics();

    displayRecentReports();

    displayReports();


    alert(
        "🎉 Item marked as returned successfully!"
    );

}


/* =========================================
   STATISTICS
========================================= */

function updateStatistics() {


    const items =
        getItems();


    const lost =
        items.filter(
            item =>
                item.type ===
                "lost" &&
                item.status !==
                "returned"
        ).length;


    const found =
        items.filter(
            item =>
                item.type ===
                "found" &&
                item.status !==
                "returned"
        ).length;


    let possibleMatches =
        0;


    items.forEach(
        item => {


            if (
                findMatches(
                    item
                ).length > 0
            ) {

                possibleMatches++;

            }

        }
    );


    const returned =
        items.filter(
            item =>
                item.status ===
                "returned"
        ).length;


    const lostCount =
        document.getElementById(
            "lostCount"
        );


    const foundCount =
        document.getElementById(
            "foundCount"
        );


    const matchCount =
        document.getElementById(
            "matchCount"
        );


    const returnedCount =
        document.getElementById(
            "returnedCount"
        );


    if (
        lostCount
    ) {

        lostCount.textContent =
            lost;

    }


    if (
        foundCount
    ) {

        foundCount.textContent =
            found;

    }


    if (
        matchCount
    ) {

        matchCount.textContent =
            possibleMatches;

    }


    if (
        returnedCount
    ) {

        returnedCount.textContent =
            returned;

    }


    updateStatusGraph(

        lost,

        found,

        possibleMatches,

        returned

    );

}


/* =========================================
   STATUS GRAPH
========================================= */

function updateStatusGraph(

    lost,

    found,

    matches,

    returned

) {


    const maximum =
        Math.max(

            lost,

            found,

            matches,

            returned,

            1

        );


    const lostBar =
        document.getElementById(
            "lostBar"
        );


    const foundBar =
        document.getElementById(
            "foundBar"
        );


    const matchBar =
        document.getElementById(
            "matchBar"
        );


    const returnedBar =
        document.getElementById(
            "returnedBar"
        );


    if (
        lostBar
    ) {

        lostBar.style.width =
            `${lost / maximum * 100}%`;

    }


    if (
        foundBar
    ) {

        foundBar.style.width =
            `${found / maximum * 100}%`;

    }


    if (
        matchBar
    ) {

        matchBar.style.width =
            `${matches / maximum * 100}%`;

    }


    if (
        returnedBar
    ) {

        returnedBar.style.width =
            `${returned / maximum * 100}%`;

    }


    const lostValue =
        document.getElementById(
            "lostChartValue"
        );


    const foundValue =
        document.getElementById(
            "foundChartValue"
        );


    const matchValue =
        document.getElementById(
            "matchChartValue"
        );


    const returnedValue =
        document.getElementById(
            "returnedChartValue"
        );


    if (
        lostValue
    ) {

        lostValue.textContent =
            lost;

    }


    if (
        foundValue
    ) {

        foundValue.textContent =
            found;

    }


    if (
        matchValue
    ) {

        matchValue.textContent =
            matches;

    }


    if (
        returnedValue
    ) {

        returnedValue.textContent =
            returned;

    }

}


/* =========================================
   ZONE ANALYSIS
========================================= */

function updateZoneChart() {


    const container =
        document.getElementById(
            "zoneChart"
        );


    if (!container) {

        return;

    }


    const items =
        getItems();


    const zones = {

        library: 0,

        canteen: 0,

        academic: 0,

        hostel: 0,

        auditorium: 0,

        parking: 0,

        sports: 0,

        admin: 0

    };


    const names = {

        library:
            "Library",

        canteen:
            "Cafeteria",

        academic:
            "Academic Block",

        hostel:
            "Hostel",

        auditorium:
            "Auditorium",

        parking:
            "Parking",

        sports:
            "Sports Complex",

        admin:
            "Administration"

    };


    items.forEach(
        item => {


            if (
                zones.hasOwnProperty(
                    item.zone
                )
            ) {

                zones[
                    item.zone
                ]++;

            }

        }
    );


    const maximum =
        Math.max(
            ...Object.values(
                zones
            ),
            1
        );


    container.innerHTML =
        "";


    Object.keys(
        zones
    )
    .forEach(
        zone => {


            const row =
                document.createElement(
                    "div"
                );


            row.className =
                "zone-row";


            const percentage =
                zones[zone] /
                maximum *
                100;


            row.innerHTML = `

                <div class="zone-name">
                    ${names[zone]}
                </div>


                <div class="zone-track">

                    <div
                        class="zone-bar"
                        style="width:${percentage}%"
                    ></div>

                </div>


                <div class="zone-value">
                    ${zones[zone]}
                </div>

            `;


            container.appendChild(
                row
            );

        }
    );

}


/* =========================================
   CLEAR MY REPORTS
========================================= */

document
    .getElementById(
        "clearReports"
    )
    ?.addEventListener(
        "click",
        () => {


            const confirmed =
                confirm(
                    "Are you sure you want to clear all your reports?"
                );


            if (
                !confirmed
            ) {

                return;

            }


            const items =
                getItems();


            const remainingItems =
                items.filter(
                    item =>
                        item.reportedBy !==
                        currentStudent
                );


            saveItems(
                remainingItems
            );


            updateEverything();


            alert(
                "Your reports have been cleared."
            );

        }
    );


/* =========================================
   LOGOUT
========================================= */

function logout() {

    window.location.href =
        "login.html";

}


document
    .getElementById(
        "logoutButton"
    )
    ?.addEventListener(
        "click",
        logout
    );


document
    .getElementById(
        "sidebarLogout"
    )
    ?.addEventListener(
        "click",
        logout
    );


/* =========================================
   DEMO DATA
   FOUND & RETURNED
========================================= */

function addDemoFoundReturnedData() {


    const demoAlreadyAdded =
        localStorage.getItem(
            "chitkaraDemoDataAdded"
        );


    /*
       Don't add the demo data again.
       This prevents duplicate records
       every time the page is refreshed.
    */

    if (
        demoAlreadyAdded ===
        "true"
    ) {

        return;

    }


    /*
       Get existing real reports.

       IMPORTANT:
       We keep your existing data.
    */

    const items =
        getItems();


    const demoItems = [

        /* =========================
           RETURNED ITEM 1
        ========================= */

        {

            id: 900001,

            reportId:
                "DEMO-F001",

            type:
                "found",

            category:
                "Wallet",

            color:
                "Black",

            zone:
                "library",

            date:
                "2026-06-05",

            description:
                "Black leather wallet found near the library entrance.",

            photo:
                "",

            reportedBy:
                "demo@chitkara.edu.in",

            status:
                "returned",

            returnedAt:
                "2026-06-07",

            returnedBy:
                "admin@chitkara.edu.in"

        },


        /* =========================
           RETURNED ITEM 2
        ========================= */

        {

            id: 900002,

            reportId:
                "DEMO-F002",

            type:
                "found",

            category:
                "Laptop",

            color:
                "Silver",

            zone:
                "academic",

            date:
                "2026-06-06",

            description:
                "Silver laptop found in Academic Block.",

            photo:
                "",

            reportedBy:
                "demo@chitkara.edu.in",

            status:
                "returned",

            returnedAt:
                "2026-06-08",

            returnedBy:
                "admin@chitkara.edu.in"

        },


        /* =========================
           RETURNED ITEM 3
        ========================= */

        {

            id: 900003,

            reportId:
                "DEMO-F003",

            type:
                "found",

            category:
                "ID Card",

            color:
                "White",

            zone:
                "canteen",

            date:
                "2026-06-07",

            description:
                "Student ID card found near the cafeteria.",

            photo:
                "",

            reportedBy:
                "demo@chitkara.edu.in",

            status:
                "returned",

            returnedAt:
                "2026-06-09",

            returnedBy:
                "admin@chitkara.edu.in"

        },


        /* =========================
           OPEN ITEM 1
        ========================= */

        {

            id: 900004,

            reportId:
                "DEMO-F004",

            type:
                "found",

            category:
                "Water Bottle",

            color:
                "Blue",

            zone:
                "sports",

            date:
                "2026-06-08",

            description:
                "Blue water bottle found near sports complex.",

            photo:
                "",

            reportedBy:
                "demo@chitkara.edu.in",

            status:
                "open",

            returnedAt:
                null,

            returnedBy:
                null

        },


        /* =========================
           OPEN ITEM 2
        ========================= */

        {

            id: 900005,

            reportId:
                "DEMO-F005",

            type:
                "found",

            category:
                "Earphones",

            color:
                "Black",

            zone:
                "hostel",

            date:
                "2026-06-09",

            description:
                "Black wireless earphones found in hostel area.",

            photo:
                "",

            reportedBy:
                "demo@chitkara.edu.in",

            status:
                "open",

            returnedAt:
                null,

            returnedBy:
                null

        }

    ];


    /*
       Add the demo records
       without deleting your
       existing records.
    */

    saveItems([

        ...items,

        ...demoItems

    ]);


    /*
       Remember that demo data
       has already been added.
    */

    localStorage.setItem(

        "chitkaraDemoDataAdded",

        "true"

    );

}


/* =========================================
   UPDATE EVERYTHING
========================================= */

function updateEverything() {


    updateStatistics();

    updateZoneChart();

    displayReports();

    displayRecentReports();

    displayFoundReturned();

}


/* =========================================
   INITIAL LOAD
========================================= */


/*
   Add sample Found & Returned
   data only once.
*/

addDemoFoundReturnedData();


/*
   Update the dashboard
   after adding the data.
*/

updateEverything();


/*
   Start on Home page.
*/

showSection(
    "home"
);