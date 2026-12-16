const experienceData = {
    rws: {
        title: "Senior QA Automation Engineer",
        date: "March 2023 – Present",
        summary: "Ensured the quality of Trados Studio, a globally used enterprise CAT (Computer-Assisted Translation) desktop application, validating end-to-end translation and project management workflows, backend API services, machine translation/AI integrations, and processed file integrity.",
        responsibilities: [
            "Automated UI testing for Trados Studio (desktop) workflows using C#, Selenium, and Ranorex.",
            "Created and maintained API test suites using C#, SpecFlow, and HttpClient to validate backend services and critical modules.",
            "Built scalable C# automation suites, resolving flaky tests, defining automation guidelines, and conducting code and design reviews.",
            "Integrated automated suites into Azure DevOps CI/CD pipelines for daily execution, tracking coverage and defect trends in TestRail.",
            "Accessibility testing for a project aimed at visually impaired users across desktop and cloud workflows.",
            "AI-assisted testing with GitHub Copilot and Claude Code for backend and UI tests: test data, test cases, code review, and custom skills."
        ],
        methodology: "Agile Scrum, Kanban",
        languages: "C#, JavaScript",
        tools: "Ranorex, Selenium, SpecFlow, Reqnroll, HttpClient, Azure DevOps, Git, Postman, Swagger, Jira, Confluence, TestRail, Cucumber, GitHub Copilot, Claude Code"
    },
    amdaris: {
        title: "QA Automation Engineer",
        date: "June 2022 – February 2023",
        summary: "Ensured the quality of an enterprise healthcare desktop solution for the medical sector, validating end-to-end patient administration workflows, clinical operations, and backend data integrity.",
        responsibilities: [
            "Expanded the C# automated UI test suite (Selenium, FlaUI) for an enterprise healthcare desktop solution covering patient administration and clinical workflows.",
            "Refactored execution bottlenecks, eliminating runtime freezes and improving overall test suite stability in Azure DevOps pipelines.",
            "Validated backend data integrity and UI-to-database synchronization via complex SQL queries in SSMS."
        ],
        methodology: "Agile Scrum, Kanban",
        languages: "C#, SQL",
        tools: "Selenium, FlaUI, Visual Studio, SSMS, Azure DevOps, Microsoft Test Manager (MTM)"
    },
    eminus: {
        title: "Software Test Analyst",
        date: "March 2021 – June 2022",
        summary: "Ensured the quality of a leading European automotive dealership and auction web platform, validating end-to-end vehicle inventory workflows, B2B transactions, and backend data synchronization.",
        responsibilities: [
            "Extended the C# and Selenium web automation framework (20% automation / 80% manual) to cover untested dealership and auction workflows.",
            "Validated REST API endpoints with Postman, database transactions via SQL (SSMS), and system behavior under load using Apache JMeter and Dynatrace.",
            "Configured test execution pipelines in Azure DevOps within an Agile Scrum/Kanban environment."
        ],
        methodology: "Agile Scrum, Kanban",
        languages: "C#, JavaScript, SQL",
        tools: "Selenium, Visual Studio, Postman, Apache JMeter, Dynatrace, SSMS, Azure DevOps, Microsoft Test Manager (MTM)"
    },
    ria: {
        title: "Software Tester",
        date: "May 2019 – February 2021",
        summary: "Ensured the quality of multiple enterprise web and database-driven platforms across healthcare, financial services (CRM), big data, and online ticketing, validating complex business workflows, UI/UX standards, and backend data integrity.",
        responsibilities: [
            "Contributed to UI and API test automation for a financial advisory CRM platform using Java, Selenium, Cucumber, TestNG/JUnit, and Postman.",
            "Executed functional, regression, exploratory, cross-browser, and end-to-end testing across healthcare management, big data, and high-traffic ticketing web applications.",
            "Validated backend data integrity and database records using SQL queries in SQL Server.",
            "Designed comprehensive test scenarios, created feature documentation, and managed defect lifecycles in Jira and TFS while collaborating closely with developers and clients."
        ],
        methodology: "Agile Scrum",
        languages: "Java, JavaScript, SQL",
        tools: "Selenium, Cucumber, TestNG, JUnit, Maven, Postman, IntelliJ IDEA, SQL Server, Jira, TFS"
    }
};

const companyButtons = document.querySelectorAll(".company-button");
const experiencePanel = document.getElementById("main");

function renderExperienceTags(items) {
    return items.split(",").map(item => `<li>${item.trim()}</li>`).join("");
}

function showExperience(companyId) {
    const experience = experienceData[companyId];
    const selectedButton = Array.from(companyButtons).find(button => button.dataset.company === companyId);

    experiencePanel.innerHTML = `
        <p class="eyebrow">${selectedButton.querySelector(".company-name").textContent}</p>
        <h3>${experience.title}</h3>
        <p class="job-date">${experience.date}</p>
        <p>${experience.summary}</p>
        <h4>Responsibilities</h4>
        <ul>${experience.responsibilities.map(item => `<li>${item}</li>`).join("")}</ul>
        <h4>Methodology</h4>
        <ul class="experience-tags">${renderExperienceTags(experience.methodology)}</ul>
        <h4>Programming languages</h4>
        <ul class="experience-tags">${renderExperienceTags(experience.languages)}</ul>
        <h4>Tools</h4>
        <ul class="experience-tags">${renderExperienceTags(experience.tools)}</ul>
    `;

    companyButtons.forEach(button => {
        const isSelected = button.dataset.company === companyId;
        button.setAttribute("aria-pressed", String(isSelected));
        button.querySelector(".company-button-action-label").textContent = isSelected ? "Details shown" : "View details";
        button.querySelector(".company-button-action-icon").textContent = isSelected ? "✓" : "+";
    });
}

companyButtons.forEach(button => {
    button.addEventListener("click", () => showExperience(button.dataset.company));
});

showExperience("rws");
