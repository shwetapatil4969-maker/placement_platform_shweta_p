
// Heuristic keywords mapping
const SKILL_KEYWORDS = {
    'Core CS': ['DSA', 'Data Structures', 'Algorithms', 'OOP', 'Object Oriented', 'DBMS', 'Database Management', 'OS', 'Operating Systems', 'Networks', 'Computer Networks', 'System Design', 'Distributed Systems'],
    'Languages': ['Java', 'Python', 'JavaScript', 'TypeScript', 'C++', 'C#', 'Golang', 'Go ', 'Rust', 'Ruby', 'Swift', 'Kotlin', 'PHP'],
    'Web': ['React', 'Next.js', 'Node.js', 'Express', 'Vue', 'Angular', 'HTML', 'CSS', 'Tailwind', 'Redux', 'REST', 'GraphQL', 'API'],
    'Data': ['SQL', 'NoSQL', 'MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Cassandra', 'Elasticsearch', 'Kafka'],
    'Cloud/DevOps': ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'CI/CD', 'Jenkins', 'GitHub Actions', 'Terraform', 'Linux', 'Bash', 'Shell'],
    'Testing': ['Selenium', 'Cypress', 'Playwright', 'Jest', 'Mocha', 'JUnit', 'PyTest', 'TDD', 'Unit Testing']
};

const KNOWN_ENTERPRISES = [
    'google', 'amazon', 'microsoft', 'meta', 'apple', 'netflix',
    'tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'capgemini',
    'ibm', 'oracle', 'cisco', 'intel', 'adobe', 'salesforce',
    'deloitte', 'pwc', 'kpmg', 'ey', 'goldman sachs', 'jpmorgan'
];

export const generateCompanyIntel = (company, extractedSkills) => {
    const normalizedCompany = company.toLowerCase();
    const isEnterprise = KNOWN_ENTERPRISES.some(ent => normalizedCompany.includes(ent));

    const size = isEnterprise ? 'Enterprise (2000+)' : 'Startup / Mid-size (<200)';
    const industry = isEnterprise ? 'Technology Services / Product' : 'Product / Growth Stage';

    let focus = 'Balanced mix of problem solving and development skills.';
    if (isEnterprise) {
        focus = 'Strong emphasis on Data Structures, Algorithms, and Core CS Fundamentals. Scalability matters.';
    } else {
        focus = 'Practical problem solving, speed of delivery, and depth in specific tech stacks (e.g., React, Node).';
    }

    // Round Mapping
    let rounds = [];

    if (isEnterprise) {
        rounds.push({
            name: 'Round 1: Online Assessment',
            type: 'Aptitude + Coding',
            desc: 'Expect 2-3 DSA problems (Array/String/DP) and logical reasoning MCQs.',
            why: 'Filters candidates on basic problem-solving speed.'
        });
        rounds.push({
            name: 'Round 2: Technical Interview I',
            type: 'DSA + Core CS',
            desc: 'Live coding on Trees/Graphs. Questions on OS/DBMS concepts.',
            why: 'Validates deep understanding of computer science basics.'
        });
        rounds.push({
            name: 'Round 3: Technical Interview II',
            type: 'System Design / Projects',
            desc: 'High-level design of a component or deep dive into your resume projects.',
            why: 'Tests ability to build scalable and maintainable systems.'
        });
    } else {
        // Startup / Mid-size
        rounds.push({
            name: 'Round 1: Practical Assignment',
            type: 'Take-home / Machine Coding',
            desc: 'Build a small feature or API based on the job description stack.',
            why: 'Proves you can write production-ready code.'
        });

        const hasWeb = extractedSkills['Web'] && extractedSkills['Web'].length > 0;
        const hasData = extractedSkills['Data'] && extractedSkills['Data'].length > 0;

        let techFocus = 'Stack Depth';
        if (hasWeb) techFocus = 'Frontend/Backend Architecture';
        else if (hasData) techFocus = 'Database & Schema Design';

        rounds.push({
            name: 'Round 2: Tech Deep Dive',
            type: 'Pair Programming',
            desc: `Discussion on ${techFocus} and live debugging/optimization.`,
            why: 'Assesses hands-on expertise and collaboration skills.'
        });

        rounds.push({
            name: 'Round 3: Founder / Culture',
            type: 'Culture Fit',
            desc: 'Discussion on product vision, ownership, and adaptability.',
            why: 'Ensures alignment with company mission and pace.'
        });
    }

    // Final round is common
    rounds.push({
        name: 'Final Round: HR / Managerial',
        type: 'Behavioral',
        desc: 'Salary negotiation, behavioral questions (STAR method).',
        why: 'Final sanity check and offer rollout.'
    });

    return { size, industry, focus, rounds };
};

export const analyzeJD = (jdText, company = '', role = '') => {
    const extractedSkills = {};
    let totalDetected = 0;
    const lowerJD = jdText.toLowerCase();

    // 1. Extract Skills
    Object.entries(SKILL_KEYWORDS).forEach(([category, keywords]) => {
        const found = keywords.filter(keyword => {
            // Simple exact match or boundary match could be better, but includes is robust for variations
            // Adding spaces to avoid partial matches like 'Go' in 'Google'
            const regex = new RegExp(`\\b${keyword.replace('+', '\\+')}\\b`, 'i');
            return regex.test(jdText);
        });

        if (found.length > 0) {
            extractedSkills[category] = found;
            totalDetected += found.length;
        }
    });

    // Fallback if no skills detected
    if (totalDetected === 0) {
        extractedSkills['General'] = ['General Fresher Stack (Aptitude, Basics, Soft Skills)'];
    }

    // 2. Generate Output: Checklist
    const checklist = [
        { roundTitle: 'Round 1', items: ['Aptitude (Quants, Logical, Verbal)', 'Resume Screening', 'Basic Programming MCQs'] },
        { roundTitle: 'Round 2', items: ['Data Structures & Algorithms (Arrays, Strings, Linked Lists)', 'Core CS Concepts (OOPs, DBMS)', 'Live Coding'] },
        { roundTitle: 'Round 3', items: ['Advanced DSA (Trees, Graphs, DP)', 'System Design (LLD)', 'Project Deep Dive'] },
        { roundTitle: 'Round 4', items: ['Behavioral Questions', 'Situation-based Questions', 'Culture Fit', 'Salary Negotiation'] }
    ];

    // Customize Round 3 based on stack
    if (extractedSkills['Web']) checklist[2].items.push('Web Tech (React/Node) Deep Dive');
    if (extractedSkills['Data']) checklist[2].items.push('Database Schema Design & Queries');
    if (extractedSkills['Cloud/DevOps']) checklist[2].items.push('Deployment & Scalability Discussions');

    // 3. Generate Output: 7-Day Plan
    const plan7Days = [];
    plan7Days.push({ day: 'Day 1-2', focus: 'Basics & Core CS', tasks: ['Revise OOPs concepts (Polymorphism, Inheritance)', 'DBMS Normalization & SQL Basics', 'OS (Process, Threads, Deadlocks)'] });
    plan7Days.push({ day: 'Day 3-4', focus: 'DSA & Coding', tasks: ['Solve 10 LeetCode Mediums', 'Revise Array & String patterns', 'Practice Linked List reversals'] });

    if (extractedSkills['Web'] || extractedSkills['Languages']) {
        plan7Days.push({ day: 'Day 5', focus: 'Project & Technical Stack', tasks: ['Prepare Project Architecture diagram', 'Revise strictly: ' + (extractedSkills['Web'] || extractedSkills['Languages']).slice(0, 3).join(', ')] });
    } else {
        plan7Days.push({ day: 'Day 5', focus: 'Project & Resume', tasks: ['Prepare Project Architecture diagram', 'Walkthrough your resume projects'] });
    }

    plan7Days.push({ day: 'Day 6', focus: 'Mock Interviews', tasks: ['1 hr Peer Mock', 'Review behavioral answers (STAR method)'] });
    plan7Days.push({ day: 'Day 7', focus: 'Final Polish', tasks: ['Review weak areas', 'Company research', 'Rest & Mindset'] });

    // 4. Generate Output: 10 Likely Questions
    let questions = [];

    if (extractedSkills['Data']) questions.push('Explain indexing in Databases and when it helps versus hurts performance.');
    if (extractedSkills['Web']?.some(s => /React|Next/i.test(s))) questions.push('Explain the Virtual DOM and how React handles state updates.');
    if (extractedSkills['Core CS']) questions.push('What are the ACID properties in a database?');
    if (extractedSkills['Cloud/DevOps']) questions.push('What is the difference between a Container and a Virtual Machine?');

    // Fill rest with generics based on role
    const generics = [
        'Tell me about your most challenging project.',
        'How do you handle a disagreement with a team member?',
        'What happens when you type a URL in the browser and hit enter?',
        'Reverse a Linked List (or explain the logic).',
        'Explain Polymorphism with a real-world example.',
        'What is the difference between TCP and UDP?',
        'Find the duplicate number in an array of N+1 integers.'
    ];

    questions = [...questions, ...generics].slice(0, 10);

    // 5. Calculate Readiness Score
    let score = 35; // Base
    score += Object.keys(extractedSkills).length * 5; // +5 per category
    if (score > 35 + 30) score = 35 + 30; // Max 30 from categories

    if (company && company.length > 2) score += 10;
    if (role && role.length > 2) score += 10;
    if (jdText.length > 800) score += 10;

    if (score > 100) score = 100;

    const companyIntel = generateCompanyIntel(company, extractedSkills);

    // Map company intel rounds to strict schema
    const roundMapping = companyIntel.rounds.map(r => ({
        roundTitle: r.name,
        focusAreas: [r.type, r.desc],
        whyItMatters: r.why
    }));

    // Initialize confidence map
    const skillConfidenceMap = {};
    Object.values(extractedSkills).flat().forEach(skill => {
        skillConfidenceMap[skill] = 'practice';
    });

    return {
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        company: company || "",
        role: role || "",
        jdText,
        extractedSkills: {
            coreCS: extractedSkills['Core CS'] || [],
            languages: extractedSkills['Languages'] || [],
            web: extractedSkills['Web'] || [],
            data: extractedSkills['Data'] || [],
            cloud: extractedSkills['Cloud/DevOps'] || [],
            testing: extractedSkills['Testing'] || [],
            other: extractedSkills['General'] || []
        },
        roundMapping,
        checklist,
        plan7Days,
        questions,
        companyIntel,
        baseScore: score,
        finalScore: score,
        skillConfidenceMap
    };
};
