
// Course object containing course information and sections.
let aCourse = {
    code: "WDD131",
    title: "Dynamic Web Fundamentals",
    credits: 2,

    sections: [
        {
            section: "001",
            enrolled: 95,
            instructor: "Roberto Diaz Rodriguez"
        },
        {
            section: "002",
            enrolled: 80,
            instructor: "Sarah Gobble"
        }
    ]
};


// Display the course code and title in the HTML.
function setCourseInformation(course) {
    document.querySelector("#courseName").innerHTML =
        `${course.code} – ${course.title}`;
}


// Display the course sections in the HTML table.
function renderSections(course) {
    const tbody = document.querySelector("#sections tbody");

    let rows = "";

    for (const section of course.sections) {
        rows += `<tr>
            <td>${section.section}</td>
            <td>${section.enrolled}</td>
            <td>${section.instructor}</td>
        </tr>`;
    }

    tbody.innerHTML = rows;
}


// Call both functions to display the course information.
setCourseInformation(aCourse);
renderSections(aCourse);
