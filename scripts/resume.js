document.addEventListener('DOMContentLoaded', () => {
    // Talk "Book" buttons open an email to this address
    const BOOKING_EMAIL = 'you@example.com';

    const portfolioData = {
        skills: [
            { id: 'react', name: 'React' },
            { id: 'astro', name: 'Astro.js' },
            { id: 'uiux', name: 'UI/UX' },
            { id: 'next', name: 'Next.js' },
            { id: 'ts', name: 'TypeScript' },
            { id: 'python', name: 'Python' },
            { id: 'testing', name: 'Jest/Playwright' },
            { id: 'cv', name: 'Computer Vision' },
            { id: 'cad', name: 'CAD' },
        ],
        timeline: [
            {
                type: 'work',
                title: 'Frontend Developer',
                period: 'February 2025 - Present',
                institution: 'Ströer GmbH',
                description: [
                    'Own an internal editorial React application end-to-end within a monorepo (primary ownership of one product; occasional support of a second frontend).',
                    'Drive the full UI lifecycle: user stories, primary/secondary research, lo/hi-fi prototypes in Figma, and usability studies; translate outcomes into production-ready React/TypeScript code.',
                    'Build and maintain a reusable component foundation (MUI, Tailwind, custom components) and enforce consistency via lint rules and CI quality checks.',
                    'Implement REST API integrations with pagination, caching, loading/error states, and resilient data-fetching patterns.',
                    'Debug production issues using Sentry, Datadog, and logs; collaborate with backend teams using Node.js to isolate root causes and unblock releases.',
                    'Contribute through code reviews, pair programming, and mentoring a junior engineer.'
                ],
                skills: ['react', 'ts', "astro", 'htmlcss', 'uiux'],
                projects: [
                ]
            },
            {
                type: 'work',
                title: 'Software Engineer',
                period: 'September 2025 - April 2026',
                institution: 'Cerepal.ai',
                description: [
                    'Developed and maintained responsive web applications using Vue.js.',
                    'Collaborated with UX/UI designers to implement pixel-perfect interfaces.',
                    'Reduced bug count by 25% through rigorous unit testing using Jest.'
                ],
                skills: ['cv', 'cad', 'python', "next", "uiux"],
            },
            {
                type: 'education',
                eduType: 'Bachelor\'s Degree',
                icon: '🎓',
                title: 'Computer Systems Engineering',
                institution: 'NTU of Ukraine "Kyiv Polytechnic Institute"',
                period: '2021 - 2025',
                description: ['Foundational studies in software engineering, algorithms, and data structures.'],
                skills: ['python', 'ts', "cv", "cad", "uiux"]
            },
            {
                type: 'work',
                title: 'Frontend Developer',
                period: 'December 2022 - January 2024',
                institution: 'Catenion GmbH',
                description: [
                    'Developed and maintained responsive web applications using Vue.js.',
                    'Collaborated with UX/UI designers to implement pixel-perfect interfaces.',
                    'Reduced bug count by 25% through rigorous unit testing using Jest.'
                ],
                skills: ['next', "react",  "uiux", "testing"],
                projects: [
               
                ]
            }
        ],
        projects: [
            {
                date: '2025',
                title: 'Hydroponics System',
                workplace: 'NTU of Ukraine "Kyiv Polytechnic Institute"',
                description: 'Data visualization interface',
                image: 'Robotic Hydroponic Cultivation System Based on IoT',
                skills: ['react', 'python', 'cv', 'ts', 'uiux']
            }
        ],
        talks: [
            {
                title: 'Hidden Part of the Job',
                description: 'A talk about soft skills: the part of an engineer\'s job that never makes it into the job description.'
            }
        ]
    };

    const skillsContainer = document.getElementById('skills-container');
    const timeline = document.getElementById('timeline');

    if (skillsContainer) {
        // Render Skills
        portfolioData.skills.forEach(skill => {
            const span = document.createElement('span');
            span.className = 'skill-tag';
            span.textContent = skill.name;
            skillsContainer.appendChild(span);
        });
    }

    if (timeline) {
        // Render Combined Timeline
        portfolioData.timeline.forEach(entry => {
            const item = document.createElement('div');
            item.className = `timeline-item ${entry.type}-item`;

            const dot = document.createElement('div');
            dot.className = `timeline-dot ${entry.type}-dot`;

            const content = document.createElement('div');
            content.className = `timeline-content ${entry.type}-content`;

            const h3 = document.createElement('h3');
            if (entry.type === 'education' && entry.icon) {
                h3.textContent = `${entry.icon} ${entry.title}`;
            } else {
                h3.textContent = entry.title;
            }
            content.appendChild(h3);

            if (entry.type === 'education' || entry.institution) {
                const subtitle = document.createElement('h4');
                if (entry.type === 'education') {
                    subtitle.textContent = `${entry.institution} (${entry.eduType})`;
                } else {
                    subtitle.textContent = entry.institution;
                }
                content.appendChild(subtitle);
            }

            const date = document.createElement('span');
            date.className = 'date';
            date.textContent = entry.period;
            content.appendChild(date);

            if (Array.isArray(entry.description)) {
                const ul = document.createElement('ul');
                ul.className = 'timeline-description-list';
                entry.description.forEach(point => {
                    const li = document.createElement('li');
                    li.textContent = point;
                    ul.appendChild(li);
                });
                content.appendChild(ul);
            } else {
                const p = document.createElement('p');
                p.textContent = entry.description;
                content.appendChild(p);
            }

            if (entry.projects && entry.projects.length > 0) {
                const projectsContainer = document.createElement('div');
                projectsContainer.className = 'timeline-projects';
                
                entry.projects.forEach(project => {
                    const projectBlock = document.createElement('div');
                    projectBlock.className = 'timeline-project-block';
                    
                    const projectHeader = document.createElement('div');
                    projectHeader.className = 'project-header';
                    
                    const icon = document.createElement('span');
                    icon.className = 'project-icon';
                    icon.textContent = project.icon;
                    
                    const title = document.createElement('span');
                    title.className = 'project-title';
                    title.textContent = project.title;
                    
                    projectHeader.appendChild(icon);
                    projectHeader.appendChild(title);
                    
                    const desc = document.createElement('div');
                    desc.className = 'project-desc';
                    desc.textContent = project.description;
                    
                    projectBlock.appendChild(projectHeader);
                    projectBlock.appendChild(desc);
                    projectsContainer.appendChild(projectBlock);
                });
                
                content.appendChild(projectsContainer);
            }

            if (entry.skills && entry.skills.length > 0) {
                const skillsDiv = document.createElement('div');
                skillsDiv.className = 'item-skills';
                entry.skills.forEach(skillId => {
                    const skillObj = portfolioData.skills.find(s => s.id === skillId);
                    if (skillObj) {
                        const skillSpan = document.createElement('span');
                        skillSpan.textContent = skillObj.name;
                        skillsDiv.appendChild(skillSpan);
                    }
                });
                content.appendChild(skillsDiv);
            }

            item.appendChild(dot);
            item.appendChild(content);

            timeline.appendChild(item);
        });
    }

    // Render Showcase (Talks, Projects)
    const showcaseContainer = document.getElementById('showcase-container');
    const talksContainer = document.getElementById('talks-container');

    if (showcaseContainer && talksContainer) {
        const createFullWidthCard = (title, subtitle, desc, extra, imageUrl, dateStr) => {
            // Optional: format date string if desired, or just use as a label.
            const dateBadge = dateStr ? `<span class="date-badge">${dateStr}</span>` : '';
            return `
                <div class="full-width-card">
                    ${imageUrl ? `<div class="card-image-wrapper"><img src="${imageUrl}" alt="${title}" class="full-card-img" /></div>` : ''}
                    <div class="full-card-content">
                        <div class="card-header">
                            <h3>${title}</h3>
                            ${dateBadge}
                        </div>
                        ${subtitle ? `<span class="workplace-badge">${subtitle}</span>` : ''}
                        ${desc ? `<p>${desc}</p>` : ''}
                        ${extra ? `<div class="extra-info">${extra}</div>` : ''}
                    </div>
                </div>
            `;
        };

        // Render Talks first
        portfolioData.talks.forEach(t => {
            const mailto = `mailto:${BOOKING_EMAIL}?subject=${encodeURIComponent(`Talk booking: ${t.title}`)}`;
            talksContainer.innerHTML += `
                <div class="full-width-card">
                    <div class="full-card-content">
                        <div class="card-header">
                            <h3 class="talk-title">${t.title}</h3>
                            <a class="book-button" href="${mailto}">Book</a>
                        </div>
                        <p>${t.description}</p>
                    </div>
                </div>
            `;
        });

        // Past projects, newest first
        [...portfolioData.projects]
            .sort((a, b) => b.date.localeCompare(a.date))
            .forEach(p => {
                showcaseContainer.innerHTML += createFullWidthCard(p.title, p.workplace, p.description, '', p.image, p.date);
            });
    }
});
