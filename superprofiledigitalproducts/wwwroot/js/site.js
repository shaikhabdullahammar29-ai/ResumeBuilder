document.addEventListener("DOMContentLoaded", function () {

    // =========================
    // BASIC INPUTS
    // =========================

    const fullName = document.getElementById("fullName");
    const jobTitle = document.getElementById("jobTitle");
    const email = document.getElementById("email");
    const phone = document.getElementById("phone");
    const location = document.getElementById("location");
    const summary = document.getElementById("summary");
    const skills = document.getElementById("skills");

    const previewName = document.getElementById("previewName");
    const previewJob = document.getElementById("previewJob");
    const previewEmail = document.getElementById("previewEmail");
    const previewPhone = document.getElementById("previewPhone");
    const previewLocation = document.getElementById("previewLocation");
    const previewSummary = document.getElementById("previewSummary");
    const previewSkills = document.getElementById("previewSkills");


    // =========================
    // LIVE BASIC PREVIEW
    // =========================

    function connectInput(input, preview, defaultText) {

        if (!input || !preview) return;

        input.addEventListener("input", function () {

            const value = input.value.trim();

            preview.textContent = value || defaultText;

        });

    }

    connectInput(fullName, previewName, "YOUR NAME");
    connectInput(jobTitle, previewJob, "Professional Title");
    connectInput(email, previewEmail, "email@example.com");
    connectInput(phone, previewPhone, "+91 00000 00000");
    connectInput(location, previewLocation, "City, Country");

    function connectLink(input, preview, defaultText) {

        if (!input || !preview) return;

        input.addEventListener("input", function () {

            let value = input.value.trim();

            if (!value) {

                preview.textContent = defaultText;
                preview.href = "#";

                return;
            }

            if (!value.startsWith("http://") &&
                !value.startsWith("https://")) {

                value = "https://" + value;
            }

            preview.textContent = input.value.trim();
            preview.href = value;

        });

    }

    const linkedin = document.getElementById("linkedin");
    const github = document.getElementById("github");

    const previewLinkedin =
        document.getElementById("previewLinkedin");

    const previewGithub =
        document.getElementById("previewGithub");

    connectLink(linkedin, previewLinkedin, "LinkedIn");
    connectLink(github, previewGithub, "GitHub");
    connectInput(
        summary,
        previewSummary,
        "Your professional summary will appear here."
    );


    // =========================
    // SKILLS
    // =========================

    if (skills && previewSkills) {

        skills.addEventListener("input", function () {

            const value = skills.value.trim();

            previewSkills.innerHTML = "";

            if (!value) {

                previewSkills.innerHTML = `
                    <span>HTML</span>
                    <span>CSS</span>
                    <span>JavaScript</span>
                `;

                return;
            }

            const skillArray = value
                .split(",")
                .map(skill => skill.trim())
                .filter(skill => skill !== "");

            skillArray.forEach(function (skill) {

                const skillElement =
                    document.createElement("span");

                skillElement.textContent = skill;

                previewSkills.appendChild(skillElement);

            });

        });

    }


    // =========================
    // WORK EXPERIENCE
    // =========================

    const addExperienceButton =
        document.getElementById("addExperience");

    const experienceContainer =
        document.getElementById("experienceContainer");

    const experiencePreview =
        document.getElementById("experiencePreview");

    let experienceCount = 0;


    function updateExperiencePreview() {

        if (!experiencePreview) return;

        const experiences =
            document.querySelectorAll(
                "#experienceContainer .dynamic-form-box"
            );

        experiencePreview.innerHTML = "";

        if (experiences.length === 0) {

            experiencePreview.innerHTML = `
                <p class="empty-text">
                    Add your work experience.
                </p>
            `;

            return;
        }


        experiences.forEach(function (experience) {

            const job =
                experience.querySelector(".experience-job")?.value.trim();

            const company =
                experience.querySelector(".experience-company")?.value.trim();

            const start =
                experience.querySelector(".experience-start")?.value.trim();

            const end =
                experience.querySelector(".experience-end")?.value.trim();

            const description =
                experience.querySelector(".experience-description")?.value.trim();


            const element =
                document.createElement("div");

            element.className = "resume-experience";


            const top = document.createElement("div");
            top.className = "experience-top";


            const info = document.createElement("div");


            const jobTitleElement =
                document.createElement("h4");

            jobTitleElement.textContent =
                job || "Job Title";


            const companyElement =
                document.createElement("p");

            companyElement.className = "company-name";

            companyElement.textContent =
                company || "Company Name";


            info.appendChild(jobTitleElement);
            info.appendChild(companyElement);


            const dateElement =
                document.createElement("span");

            dateElement.className = "experience-date";

            dateElement.textContent =
                `${start || "Start"} - ${end || "End"}`;

            top.appendChild(info);
            top.appendChild(dateElement);


            const descriptionElement =
                document.createElement("p");

            descriptionElement.className =
                "experience-description-preview";

            descriptionElement.textContent =
                description ||
                "Your experience description will appear here.";


            element.appendChild(top);
            element.appendChild(descriptionElement);

            experiencePreview.appendChild(element);

        });

    }


    if (addExperienceButton && experienceContainer) {

        addExperienceButton.addEventListener("click", function () {

            experienceCount++;


            const experienceBox =
                document.createElement("div");

            experienceBox.className =
                "dynamic-form-box";


            experienceBox.innerHTML = `
                <div class="dynamic-box-header">

                    <strong>
                        Experience ${experienceCount}
                    </strong>

                    <button type="button"
                            class="remove-button">
                        Remove
                    </button>

                </div>

                <div class="input-box">

                    <label>Job Title</label>

                    <input type="text"
                           class="experience-job"
                           placeholder="e.g. Web Developer">

                </div>

                <div class="input-box">

                    <label>Company</label>

                    <input type="text"
                           class="experience-company"
                           placeholder="e.g. ABC Technologies">

                </div>

                <div class="form-grid">

                    <div class="input-box">

                        <label>Start Date</label>

                        <input type="text"
                               class="experience-start"
                               placeholder="Jan 2025">

                    </div>

                    <div class="input-box">

                        <label>End Date</label>

                        <input type="text"
                               class="experience-end"
                               placeholder="Present">

                    </div>

                </div>

                <div class="input-box">

                    <label>Description</label>

                    <textarea class="experience-description"
                              rows="4"
                              placeholder="Describe your achievements and responsibilities..."></textarea>

                </div>
            `;


            experienceContainer.appendChild(experienceBox);


            experienceBox
                .querySelector(".remove-button")
                .addEventListener("click", function () {

                    experienceBox.remove();

                    updateExperiencePreview();

                });


            experienceBox
                .querySelectorAll("input, textarea")
                .forEach(function (input) {

                    input.addEventListener(
                        "input",
                        updateExperiencePreview
                    );

                });


            updateExperiencePreview();

        });

    }


    // =========================
    // EDUCATION
    // =========================

    const addEducationButton =
        document.getElementById("addEducation");

    const educationContainer =
        document.getElementById("educationContainer");

    const educationPreview =
        document.getElementById("educationPreview");

    let educationCount = 0;


    function updateEducationPreview() {

        if (!educationPreview) return;

        const educationItems =
            document.querySelectorAll(
                "#educationContainer .dynamic-form-box"
            );

        educationPreview.innerHTML = "";


        if (educationItems.length === 0) {

            educationPreview.innerHTML = `
                <p class="empty-text">
                    Add your education.
                </p>
            `;

            return;
        }


        educationItems.forEach(function (education) {

            const degree =
                education.querySelector(".education-degree")?.value.trim();

            const institution =
                education.querySelector(".education-institution")?.value.trim();

            const start =
                education.querySelector(".education-start")?.value.trim();

            const end =
                education.querySelector(".education-end")?.value.trim();


            const element =
                document.createElement("div");

            element.className =
                "resume-education";


            const top =
                document.createElement("div");

            top.className =
                "education-top";


            const info =
                document.createElement("div");


            const degreeElement =
                document.createElement("h4");

            degreeElement.textContent =
                degree || "Degree / Course";


            const institutionElement =
                document.createElement("p");

            institutionElement.className =
                "company-name";

            institutionElement.textContent =
                institution || "Institution";


            info.appendChild(degreeElement);
            info.appendChild(institutionElement);


            const dateElement =
                document.createElement("span");

            dateElement.className =
                "experience-date";


            dateElement.textContent =
                `${start || "Start"} - ${end || "Present"}`;

            top.appendChild(info);
            top.appendChild(dateElement);

            element.appendChild(top);

            educationPreview.appendChild(element);

        });

    }


    if (addEducationButton && educationContainer) {

        addEducationButton.addEventListener("click", function () {

            educationCount++;


            const educationBox =
                document.createElement("div");

            educationBox.className =
                "dynamic-form-box";


            educationBox.innerHTML = `
                <div class="dynamic-box-header">

                    <strong>
                        Education ${educationCount}
                    </strong>

                    <button type="button"
                            class="remove-button">
                        Remove
                    </button>

                </div>

                <div class="input-box">

                    <label>Degree / Course</label>

                    <input type="text"
                           class="education-degree"
                           placeholder="e.g. B.Sc. Computer Science">

                </div>

                <div class="input-box">

                    <label>Institution</label>

                    <input type="text"
                           class="education-institution"
                           placeholder="e.g. Sir Syed College">

                </div>

                <div class="form-grid">

                    <div class="input-box">

                        <label>Start Year</label>

                        <input type="text"
                               class="education-start"
                               placeholder="2023">

                    </div>

                    <div class="input-box">

                        <label>End Year</label>

                        <input type="text"
                               class="education-end"
                               placeholder="2026">

                    </div>

                </div>
            `;


            educationContainer.appendChild(educationBox);


            educationBox
                .querySelector(".remove-button")
                .addEventListener("click", function () {

                    educationBox.remove();

                    updateEducationPreview();

                });


            educationBox
                .querySelectorAll("input")
                .forEach(function (input) {

                    input.addEventListener(
                        "input",
                        updateEducationPreview
                    );

                });


            updateEducationPreview();

        });

    }


    // =========================
    // PROJECTS
    // =========================

    const addProjectButton =
        document.getElementById("addProject");

    const projectContainer =
        document.getElementById("projectContainer");

    const projectPreview =
        document.getElementById("projectPreview");

    let projectCount = 0;


    function updateProjectPreview() {

        if (!projectPreview) return;

        const projects =
            document.querySelectorAll(
                "#projectContainer .dynamic-form-box"
            );

        projectPreview.innerHTML = "";


        if (projects.length === 0) {

            projectPreview.innerHTML = `
                <p class="empty-text">
                    Add your projects.
                </p>
            `;

            return;
        }


        projects.forEach(function (project) {

            const name =
                project.querySelector(".project-name")?.value.trim();

            const technologies =
                project.querySelector(".project-tech")?.value.trim();

            const description =
                project.querySelector(".project-description")?.value.trim();

            const link =
                project.querySelector(".project-link")?.value.trim();


            const element =
                document.createElement("div");

            element.className =
                "resume-project";


            const title =
                document.createElement("h4");

            title.textContent =
                name || "Project Name";


            const tech =
                document.createElement("p");

            tech.className =
                "project-technologies";

            tech.textContent =
                technologies || "Technologies";


            const desc =
                document.createElement("p");

            desc.textContent =
                description ||
                "Your project description will appear here.";


            element.appendChild(title);
            element.appendChild(tech);
            element.appendChild(desc);


            if (link) {

                const linkElement =
                    document.createElement("a");

                linkElement.href = link;
                linkElement.target = "_blank";
                linkElement.rel = "noopener noreferrer";
                linkElement.textContent = link;

                element.appendChild(linkElement);

            }


            projectPreview.appendChild(element);

        });

    }


    if (addProjectButton && projectContainer) {

        addProjectButton.addEventListener("click", function () {

            projectCount++;


            const projectBox =
                document.createElement("div");

            projectBox.className =
                "dynamic-form-box";


            projectBox.innerHTML = `
                <div class="dynamic-box-header">

                    <strong>
                        Project ${projectCount}
                    </strong>

                    <button type="button"
                            class="remove-button">
                        Remove
                    </button>

                </div>

                <div class="input-box">

                    <label>Project Name</label>

                    <input type="text"
                           class="project-name"
                           placeholder="e.g. Student Management System">

                </div>

                <div class="input-box">

                    <label>Technologies</label>

                    <input type="text"
                           class="project-tech"
                           placeholder="e.g. C#, ASP.NET Core, SQL Server">

                </div>

                <div class="input-box">

                    <label>Project Description</label>

                    <textarea class="project-description"
                              rows="4"
                              placeholder="Describe what you built and the result..."></textarea>

                </div>

                <div class="input-box">

                    <label>Project Link</label>

                    <input type="text"
                           class="project-link"
                           placeholder="https://github.com/username/project">

                </div>
            `;


            projectContainer.appendChild(projectBox);


            projectBox
                .querySelector(".remove-button")
                .addEventListener("click", function () {

                    projectBox.remove();

                    updateProjectPreview();

                });


            projectBox
                .querySelectorAll("input, textarea")
                .forEach(function (input) {

                    input.addEventListener(
                        "input",
                        updateProjectPreview
                    );

                });


            updateProjectPreview();

        });

    }

    // =========================
    // DOWNLOAD PDF
    // =========================

    const downloadPdf = document.getElementById("downloadPdf");

    if (downloadPdf) {

        downloadPdf.addEventListener("click", async function () {

            const resume = document.querySelector(".resume-paper");

            if (!resume) return;

            const name = fullName?.value.trim() || "My-Resume";

            // Save current styles
            const originalTransform = resume.style.transform;
            const originalMarginBottom = resume.style.marginBottom;
            const originalWidth = resume.style.width;
            const originalMinHeight = resume.style.minHeight;

            // Force original A4 layout for PDF
            resume.style.transform = "none";
            resume.style.marginBottom = "0";
            resume.style.width = "794px";
            resume.style.minHeight = "1123px";

            const options = {
                margin: 0,
                filename: `${name.replace(/\s+/g, "-")}-Resume.pdf`,

                image: {
                    type: "jpeg",
                    quality: 1
                },

                html2canvas: {
                    scale: 2,
                    useCORS: true,
                    letterRendering: true,
                    scrollX: 0,
                    scrollY: 0
                },

                jsPDF: {
                    unit: "px",
                    format: [794, 1123],
                    orientation: "portrait"
                }
            };

            try {

                await html2pdf()
                    .set(options)
                    .from(resume)
                    .save();

            } finally {

                // Restore preview styles
                resume.style.transform = originalTransform;
                resume.style.marginBottom = originalMarginBottom;
                resume.style.width = originalWidth;
                resume.style.minHeight = originalMinHeight;

            }



        });

    }
});