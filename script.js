// ================= NAVIGATION =================

const navItems =
    document.querySelectorAll(
        ".nav-item[data-section]"
    );

const sections =
    document.querySelectorAll(
        ".page-section"
    );

const pageTitle =
    document.getElementById(
        "pageTitle"
    );


navItems.forEach(item => {

    item.addEventListener("click", () => {

        const sectionId =
            item.dataset.section;


        // Remove active navigation

        navItems.forEach(nav => {

            nav.classList.remove(
                "active"
            );

        });


        // Activate clicked navigation

        item.classList.add("active");


        // Hide all sections

        sections.forEach(section => {

            section.classList.remove(
                "active"
            );

        });


        // Show selected section

        const selectedSection =
            document.getElementById(
                sectionId
            );


        if (selectedSection) {

            selectedSection.classList.add(
                "active"
            );

        }


        // Page titles

        const titles = {

            dashboard: "Dashboard",

            courses: "Courses",

            grades: "Grades",

            attendance: "Attendance",

            assignments: "Assignments",

            profile: "Profile"

        };


        pageTitle.textContent =
            titles[sectionId];


        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

});


// ================= NOTIFICATIONS =================

const notificationBtn =
    document.getElementById(
        "notificationBtn"
    );

const notificationDropdown =
    document.getElementById(
        "notificationDropdown"
    );


notificationBtn.addEventListener(
    "click",
    function (event) {

        event.stopPropagation();

        notificationDropdown.classList.toggle(
            "show"
        );

    }
);


document.addEventListener(
    "click",
    function () {

        notificationDropdown.classList.remove(
            "show"
        );

    }
);


// ================= DARK MODE =================

const themeBtn =
    document.getElementById(
        "themeBtn"
    );


themeBtn.addEventListener(
    "click",
    function () {

        document.body.classList.toggle(
            "dark"
        );


        const dark =
            document.body.classList.contains(
                "dark"
            );


        localStorage.setItem(
            "darkMode",
            dark
        );


        if (dark) {

            themeBtn.innerHTML =
                "☀️ <span>Light Mode</span>";

        } else {

            themeBtn.innerHTML =
                "🌙 <span>Dark Mode</span>";

        }

    }
);


// Load saved theme

if (
    localStorage.getItem(
        "darkMode"
    ) === "true"
) {

    document.body.classList.add(
        "dark"
    );

    themeBtn.innerHTML =
        "☀️ <span>Light Mode</span>";

}


// ================= GRADES CHART =================

const chartCanvas =
    document.getElementById(
        "gradesChart"
    );


if (chartCanvas) {

    new Chart(
        chartCanvas,
        {

            type: "bar",

            data: {

                labels: [

                    "Web Dev",

                    "AI",

                    "Database",

                    "Networks",

                    "Programming"

                ],

                datasets: [

                    {

                        label: "Grade",

                        data: [

                            94,

                            90,

                            87,

                            84,

                            91

                        ],

                        backgroundColor:
                            "#2563eb",

                        borderRadius: 8

                    }

                ]

            },

            options: {

                responsive: true,

                maintainAspectRatio: false,

                scales: {

                    y: {

                        beginAtZero: true,

                        max: 100

                    }

                },

                plugins: {

                    legend: {

                        display: false

                    }

                }

            }

        }
    );

}


// ================= ASSIGNMENTS =================

const defaultAssignments = [

    {

        title:
            "Portfolio Website",

        course:
            "Web Development",

        days: 2

    },

    {

        title:
            "AI Research Report",

        course:
            "Artificial Intelligence",

        days: 5

    },

    {

        title:
            "Database Project",

        course:
            "Database Systems",

        days: 8

    }

];


let assignments =
    JSON.parse(
        localStorage.getItem(
            "assignments"
        )
    ) || defaultAssignments;


// ================= ASSIGNMENT DISPLAY =================

function displayAssignments() {

    const upcoming =
        document.getElementById(
            "upcomingAssignments"
        );

    const grid =
        document.getElementById(
            "assignmentGrid"
        );

    const count =
        document.getElementById(
            "assignmentCount"
        );


    if (count) {

        count.textContent =
            assignments.length;

    }


    // Dashboard assignments

    if (upcoming) {

        upcoming.innerHTML = "";


        assignments
            .slice(0, 3)
            .forEach(
                (assignment, index) => {

                    const div =
                        document.createElement(
                            "div"
                        );

                    div.className =
                        "assignment";


                    div.innerHTML = `

                        <div>

                            <h3>
                                ${assignment.title}
                            </h3>

                            <p>
                                ${assignment.course}
                            </p>

                        </div>

                        <button
                            class="complete-btn"
                            onclick="completeAssignment(${index})"
                        >
                            Complete
                        </button>

                    `;


                    upcoming.appendChild(
                        div
                    );

                }
            );

    }


    // Assignment page

    if (grid) {

        grid.innerHTML = "";


        if (assignments.length === 0) {

            grid.innerHTML = `

                <div class="dashboard-card">

                    <h2>
                        🎉 All assignments completed!
                    </h2>

                    <p>
                        You have no pending assignments.
                    </p>

                </div>

            `;

            return;

        }


        assignments.forEach(
            (assignment, index) => {

                const card =
                    document.createElement(
                        "div"
                    );

                card.className =
                    "assignment-card";


                card.innerHTML = `

                    <span>
                        📝
                    </span>

                    <h2>
                        ${assignment.title}
                    </h2>

                    <p>
                        ${assignment.course}
                    </p>

                    <strong>
                        Due in ${assignment.days} days
                    </strong>

                    <br><br>

                    <button
                        class="complete-btn"
                        onclick="completeAssignment(${index})"
                    >
                        ✓ Mark Completed
                    </button>

                `;


                grid.appendChild(
                    card
                );

            }
        );

    }

}


// ================= COMPLETE ASSIGNMENT =================

function completeAssignment(index) {

    assignments.splice(
        index,
        1
    );


    localStorage.setItem(
        "assignments",
        JSON.stringify(
            assignments
        )
    );


    displayAssignments();

}


// ================= VIEW BUTTONS =================

const viewButtons =
    document.querySelectorAll(
        "[data-go]"
    );


viewButtons.forEach(button => {

    button.addEventListener(
        "click",
        () => {

            const section =
                button.dataset.go;


            const target =
                document.querySelector(
                    `[data-section="${section}"]`
                );


            if (target) {

                target.click();

            }

        }
    );

});


// ================= ADD ASSIGNMENT MODAL =================

const addAssignmentBtn =
    document.getElementById(
        "addAssignmentBtn"
    );

const assignmentModal =
    document.getElementById(
        "assignmentModal"
    );

const closeModal =
    document.getElementById(
        "closeModal"
    );

const assignmentForm =
    document.getElementById(
        "assignmentForm"
    );


addAssignmentBtn.addEventListener(
    "click",
    () => {

        assignmentModal.classList.add(
            "show"
        );

    }
);


closeModal.addEventListener(
    "click",
    () => {

        assignmentModal.classList.remove(
            "show"
        );

    }
);


// Close when clicking outside

assignmentModal.addEventListener(
    "click",
    event => {

        if (
            event.target ===
            assignmentModal
        ) {

            assignmentModal.classList.remove(
                "show"
            );

        }

    }
);


// ================= ADD ASSIGNMENT =================

assignmentForm.addEventListener(
    "submit",
    event => {

        event.preventDefault();


        const title =
            document.getElementById(
                "assignmentTitle"
            ).value.trim();


        const course =
            document.getElementById(
                "assignmentCourse"
            ).value.trim();


        const days =
            Number(
                document.getElementById(
                    "assignmentDays"
                ).value
            );


        if (
            !title ||
            !course ||
            !days
        ) {

            return;

        }


        assignments.push({

            title: title,

            course: course,

            days: days

        });


        localStorage.setItem(
            "assignments",
            JSON.stringify(
                assignments
            )
        );


        assignmentForm.reset();


        assignmentModal.classList.remove(
            "show"
        );


        displayAssignments();

    }
);


// ================= ESCAPE KEY =================

document.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "Escape"
        ) {

            assignmentModal.classList.remove(
                "show"
            );

            notificationDropdown.classList.remove(
                "show"
            );

        }

    }
);


// ================= INITIAL LOAD =================

displayAssignments();