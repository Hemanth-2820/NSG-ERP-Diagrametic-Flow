/**
 * NSG ERP Diagrammatic Flow — Navigation Engine
 * Simple, clean navigation between 13 section pages.
 */

document.addEventListener('DOMContentLoaded', () => {

  const navBtns = document.querySelectorAll('.nav-btn');
  const pages = document.querySelectorAll('.flow-page');

  /**
   * Switch to a page by ID
   */
  function showPage(pageId) {
    pages.forEach(p => p.classList.remove('active'));
    navBtns.forEach(b => b.classList.remove('active'));

    const targetPage = document.getElementById(pageId);
    if (targetPage) {
      targetPage.classList.add('active');
      // Scroll main content area to top
      document.getElementById('main').scrollTo({ top: 0, behavior: 'smooth' });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    const targetBtn = document.querySelector(`[data-page="${pageId}"]`);
    if (targetBtn) {
      targetBtn.classList.add('active');
      // Scroll navbar to show active button
      targetBtn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  }

  // Nav button clicks
  navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const pageId = btn.getAttribute('data-page');
      if (pageId) showPage(pageId);
    });
  });

  // Overview module card clicks (data-goto attribute)
  document.querySelectorAll('[data-goto]').forEach(card => {
    card.addEventListener('click', () => {
      const pageId = card.getAttribute('data-goto');
      if (pageId) showPage(pageId);
    });
    // Make keyboard accessible
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const pageId = card.getAttribute('data-goto');
        if (pageId) showPage(pageId);
      }
    });
  });

  // Default: show overview
  showPage('brief');

  // ── ROLE SIDEBAR DATA DICTIONARY ──
  const roleSidebars = {
    ceo: {
      badge: "CEO / Admin",
      badgeColor: "rgba(251,191,36,0.15)",
      textColor: "var(--ceo)",
      menu: [
        {
          group: "Dashboard",
          items: ["Executive Overview", "KPI Metrics", "Pending Approvals", "Alerts & Escalations", "SLA Failsafe Monitor"],
          desc: "Executive command center compiling company headcount, overall project status, late attendance logs, and critical blocker escalations.",
          pipeline: ["ESS Punch In", "Data Aggregate", "Escalation Watch", "CEO KPI Draw"],
          explainer: [
            "Employees daily punch-ins, timesheets, and tasks updates are logged in real-time.",
            "System aggregates attendance metrics and highlights anomalies or blocker escalations.",
            "CEO reviews executive KPI dashboard and responds to high-level blockers or approvals."
          ],
          rules: [
            { title: "👑 Read-Only Dashboard Enforced", desc: "CEO has absolute read-only visibility of raw logs to avoid accidental audit tampering." },
            { title: "⚡ Alerts & Escalations Hub", desc: "Critical flags from failsafe triggers (like 48h TL leave default skips) bubble up here instantly." },
            { title: "🔔 Global Top Bar", desc: "CEO portal includes global search and actionable notification bells." }
          ]
        },
        {
          group: "Company Setup",
          items: ["Company Profile", "Departments", "Designations", "Working Hours", "Holiday Calendar"],
          desc: "Configure organizational branches, setup work shift matrices, and define designations reporting pathways.",
          pipeline: ["Create Company Profile", "Add Department Nodes", "Establish Designations", "Set Global Holiday Calendar"],
          explainer: [
            "CEO enters corporate credentials, office locations, and operational profile.",
            "Creates distinct departments (e.g. IT, HR, Sales, Finance) and designation trees.",
            "Defines global shifts, late grace thresholds, and uploads holiday calendars."
          ],
          rules: [
            { title: "🏢 Organizational Hierarchies", desc: "Sets reporting relationships crucial for RBAC permission inheritance." },
            { title: "📅 Official Calendars Setup", desc: "Master calendars set here automatically influence LOP payroll deductions." }
          ]
        },
        {
          group: "People",
          items: ["All Employees", "Add Employee", "Role & Permissions", "Delegation Settings"],
          desc: "Review company-wide directories, assign organizational permissions, and manage backup delegations.",
          pipeline: ["Talent Candidate Sourced", "Collect PAN/Aadhaar", "Assign RBAC Role Matrix", "Setup Backup Delegation"],
          explainer: [
            "HR uploads candidate documents and registers verified profiles in All Employees.",
            "CEO reviews role allocations and confirms permission security layers (RBAC).",
            "Configures backup deputy admin overrides to handle leaves coverages."
          ],
          rules: [
            { title: "🛡️ Access Isolation", desc: "No employee can view details of another; TL has strictly team-scoped views." },
            { title: "🔄 Backup Delegation Overrides", desc: "Enables CEO to assign proxy approval rights to secondary administrators during out-of-office spells." }
          ]
        },
        {
          group: "Finance",
          items: ["Salary Structures", "Budget Approvals", "Payroll Summary", "Statutory Compliance", "Predictive Cost Forecasting (BI)"],
          desc: "Execute payroll runs, setup salary grids, verify PT/TDS compliance, and project financial forecasts.",
          pipeline: ["HR Compiles Ledger (Maker)", "Run Statutory Deductions", "CEO Verify & Release (Checker)", "Cost Forecast Computed"],
          explainer: [
            "HR calculates employee salary sheets and deducts unpaid leave variables (Maker).",
            "Compliance engine calculates statutory taxes (PF, ESIC, Professional Tax, TDS).",
            "CEO reviews consolidated payroll ledger and authorizes bank file release (Checker)."
          ],
          rules: [
            { title: "⚖️ Strict Maker-Checker", desc: "CEO acts as final release checker; HR acts as payroll maker. Prevents unauthorized payroll release." },
            { title: "🔒 Month Close Freeze", desc: "Closing the monthly financials freezes all attendance, leaves, and salary structures." },
            { title: "📈 Predictive Cost Forecasting", desc: "Forecasts overall payroll liabilities (factoring in proposed appraisal increments) and attrition risks." }
          ]
        },
        {
          group: "Approvals",
          items: ["Payroll Approve", "Budget Requests", "Resignation Approvals", "Policy Changes"],
          desc: "Approve bulk leave overrides, corporate budget changes, and employee exit resignations.",
          pipeline: ["TL/HR Escalation Request", "Verify Audit Logs", "CEO Bulk Signoff", "Database Status Commit"],
          explainer: [
            "HR or TL escalates exceptional approval queries (e.g. out-of-bounds budgets or notices overrides).",
            "CEO audits request parameters and inspects system logs directly.",
            "Executes batch bulk sign-offs to immediately commit changes to the active database."
          ],
          rules: [
            { title: "⚡ Bulk Action Approvals", desc: "Designed for high-speed executive oversight. Single-click batch approvals available for timesheets and leaves." }
          ]
        },
        {
          group: "Projects",
          items: ["All Projects", "Project Sign-Off", "Sprint Overview"],
          desc: "Monitor client billing deliverables, Agile sprints, and final milestone sign-offs.",
          pipeline: ["Contract Signed", "Sprint Milestones Set", "TL Sprints Dispatch", "CEO Final Client Billing Sync"],
          explainer: [
            "TL creates sprint backlogs, allocates story points, and assigns developer task cards.",
            "System matches developer logged timesheets directly to project deliverables.",
            "CEO verifies milestone compliance and signs off projects to auto-generate client invoices."
          ],
          rules: [
            { title: "📈 Real-time Velocity Check", desc: "Automatically synchronizes logged timesheet hours with client project invoice templates." }
          ]
        },
        {
          group: "Reports",
          items: ["Headcount Report", "Payroll Cost", "Attendance Summary", "Leave Trends", "Project Status"],
          desc: "Download complete CSV spreadsheets for attrition trends, statutory taxes, and sprint velocities.",
          pipeline: ["Select Metrics Set", "Aggregate Historical Database", "Draw Charts & Trends", "Download Signed PDF"],
          explainer: [
            "CEO selects desired report type (e.g. headcount growth or monthly salary payouts).",
            "Historical database aggregates details and draws cost/attrition charts.",
            "Outputs digitally signed compliance PDFs and raw CSV spreadsheets."
          ],
          rules: [
            { title: "📂 Immutable PDF Exports", desc: "All reports carry digital signatures and are archived automatically in the system vault." }
          ]
        },
        {
          group: "Settings",
          items: ["RBAC Permissions", "Audit Logs", "Notification Rules", "System Config", "External Audit Portal"],
          desc: "Manage security session timeouts, view audit trail registries, update config files, and grant restricted access to auditors.",
          pipeline: ["System Config Open", "Make Security Adjustment", "Write Audit Trail Log", "Global Security Reloaded"],
          explainer: [
            "CEO opens system configuration settings to modify sessions timeout or permissions matrices.",
            "System logs exact edits in the immutable audit trail database.",
            "External tax or labor auditors log into their secure, read-only Compliance Portal."
          ],
          rules: [
            { title: "📜 Append-Only Audit Logs", desc: "Logs user ID, IP address, timestamp, old value, and new value. Strict write-once, delete-blocked setup." },
            { title: "🔐 External Audit Portal", desc: "A secure, read-only restricted gateway for external auditors to inspect TDS and ESI/PF challans directly without internal access." }
          ]
        },
        {
          group: "Announcements",
          items: ["Post Announcement", "View Announcements"],
          desc: "Broadcast company-wide announcements with mandatory read receipts.",
          pipeline: ["CEO Drafts Message", "Target Department scope", "Push Notification Alert", "Track Read Receipts"],
          explainer: [
            "CEO drafts corporate news, target milestones, or company-wide notifications.",
            "Filters recipients scope by branch, designation level, or specific department.",
            "Dispatches message, raising mobile alerts and tracking mandatory read receipts."
          ],
          rules: [
            { title: "📢 Broad Reach Gates", desc: "CEO can broadcast globally or isolate targets by specific department lists." }
          ]
        },
        {
          group: "Strategy & OKRs",
          items: ["Company OKRs Setup", "Cascade Sprint Goals", "Milestones Board"],
          desc: "Set quarterly business priorities and cascade company OKRs directly down to Team Lead sprint targets.",
          pipeline: ["CEO Sets Objective", "Define Key Results Metrics", "Cascade to TL sprint backlog", "Live Completion Tracking"],
          explainer: [
            "CEO establishes company strategic priorities and measurable Key Results.",
            "Objectives automatically populate in TL backlog templates as sprint parent items.",
            "Monitors live progress milestones directly linked to developers' daily timesheet codes."
          ],
          rules: [
            { title: "🎯 Strategic Objectives Cascading", desc: "Aligns high-level business goals directly with technical developer deliverables. Keeps sprints aligned." }
          ]
        },
        {
          group: "Messaging & Meet",
          items: ["Direct Messages", "Department Chat Rooms", "Video Call Center", "Screen Share Channel"],
          desc: "Collaborate via live WebRTC video calling, secure instant chat rooms, and real-time screen sharing.",
          pipeline: ["Dynamic Channel Build", "RBAC Member Join", "Start Video/Screen Share", "Client Token Invite"],
          explainer: [
            "CEO launches dynamic chat rooms or initiates peer-to-peer secure messages.",
            "Starts end-to-end video huddle sessions or broadcasts town-hall meetings.",
            "Invites external consultants/clients using single-session WebRTC token links."
          ],
          rules: [
            { title: "💬 Department Chat Rooms", desc: "Dynamic chat rooms synced with the department hierarchy automatically adding verified members." },
            { title: "🎥 WebRTC Video Call Center", desc: "Founder-level town-halls or dynamic huddles. Enforces absolute end-to-end privacy controls." }
          ]
        }
      ]
    },
    hr: {
      badge: "HR Manager",
      badgeColor: "rgba(248,113,113,0.15)",
      textColor: "var(--hr)",
      menu: [
        {
          group: "Dashboard",
          items: ["HR Overview", "Pending Actions", "New Joiners", "Upcoming Exits", "Grievance SLA Watchdog"],
          desc: "Operations desk compiling current attrition stats, pending onboarding audits, and exit procedures lists.",
          pipeline: ["New Joinees Registered", "Verify Doc Submissions", "Probation Track Checked", "Daily Action List Active"],
          explainer: [
            "HR accesses talent dashboard displaying active rosters and probation counts.",
            "Reviews daily pending action checklists (onboarding audits and exit clearances).",
            "System tracks open grievance tickets, timing them against the compliance SLA."
          ],
          rules: [
            { title: "🛡️ Operations Oversight", desc: "Provides high-level talent summaries while respecting strict salary visibility boundaries." },
            { title: "🚨 Grievance SLA Watchdog", desc: "Unresolved complaints are timed; exceeding the 5-day SLA automatically escalates the alert to the CEO Dashboard." }
          ]
        },
        {
          group: "Recruitment",
          items: ["Candidates", "Interview Schedule", "Offer Letters", "Rejection Pipeline"],
          desc: "Manage Candidate ATS trackers, screen schedules, and dispatch official offer letters.",
          pipeline: ["Resume Sourced", "Trigger TL Review", "Approve Salary Scale", "Offer Sent via Portal"],
          explainer: [
            "HR parses candidate resumes, scheduling technical panels with Team Leads.",
            "Calculates proposed compensation packages, routing salary structures to CEO.",
            "Dispatches e-offer letters, tracking signatures and creating onboarding folders."
          ],
          rules: [
            { title: "⚡ Dynamic Candidate Portals", desc: "Selected candidates automatically receive a restricted guest login to upload PAN/Aadhaar files." }
          ]
        },
        {
          group: "Employees",
          items: ["Employee List", "Add Employee", "Documents Vault", "Probation Tracker"],
          desc: "Manage the absolute employee registry, verify statutory profiles, and track probation confirmations.",
          pipeline: ["Verify Document Uploads", "Approve Probation Reviews", "Lateral Transfers Review", "NOC Exit Generation"],
          explainer: [
            "HR audits mandatory profile documents (PAN, Aadhaar, degree proofs).",
            "Manages lateral transfers, instantly updating designation lines and TL reporting hierarchies.",
            "Tracks probationary dates, prompting leads for appraisals scorecards."
          ],
          rules: [
            { title: "🔒 Document Vault Integrity", desc: "Uploads are scanned for malware and locked in the secure department bucket." }
          ]
        },
        {
          group: "Onboarding",
          items: ["Checklist Templates", "Active Onboardings", "Pending Items", "Dynamic E-Signatures"],
          desc: "Establish onboarding tasks templates, day-1 checklist completions, and track electronic contracts signatures.",
          pipeline: ["Create Checklist Templates", "Assign Checklist to Candidate", "Execute Adobe/DocuSign E-Sign", "Confirm System Onboarding"],
          explainer: [
            "HR builds standard tasks lists (NDA upload, bank declarations, asset receipts).",
            "Candidate logs in via guest portal to execute digital signatures on agreements.",
            "HR verifies task completion, unlocking their full Employee ESS portal on day 1."
          ],
          rules: [
            { title: "📋 Standard Templates", desc: "Ensures legal compliance checklists are strictly completed by every new joiner before day-1 payroll sync." },
            { title: "✍️ Dynamic E-Signatures Integration", desc: "Automates sending and verification of NDAs and employment agreements directly in candidate panels." }
          ]
        },
        {
          group: "Attendance",
          items: ["Attendance Register", "Exceptions", "Missed Punch Requests", "Shift Management"],
          desc: "Monitor late arrivals logs, punch-out errors exceptions, and assign monthly shift rosters.",
          pipeline: ["Clock In Sync", "Exception Flagged", "TL Punch Review", "HR Deduction Register"],
          explainer: [
            "System aggregates daily check-in logs, highlighting punch errors exceptions.",
            "Developer submits regularizations which are routed to TL approvals.",
            "Unresolved punch discrepancies are compiled by HR to deduct LOP wages."
          ],
          rules: [
            { title: "🕐 Shift Grace Margin", desc: "Enforces a standard 15-minute grace period. Late entries automatically impact timesheets." }
          ]
        },
        {
          group: "Leave",
          items: ["Leave Policy Config", "Leave Balances", "Leave Applications", "Year-End Reset"],
          desc: "Configure sick/casual/paid leave accruals, review balances, and manage year-end resets.",
          pipeline: ["Apply Leave (ESS)", "TL Overlaps Check", "Approve Leave", "System Deduction Registered"],
          explainer: [
            "HR configures annual leaves buckets allocations (e.g. 12 CL, 12 SL, 18 EL).",
            "Employees apply via ESS, TL verifies calendar overlaps, and system logs approval.",
            "Balances subtract dynamically, and leftover EL balances roll over at year-end."
          ],
          rules: [
            { title: "🏖️ Deductions Sequencing", desc: "Leaves are subtracted in standard order (Casual → Sick → Earned) to protect employee balances." }
          ]
        },
        {
          group: "Payroll",
          items: ["Run Payroll", "Review Payslips", "Loans & Advances", "Expense Claims", "TDS Declarations"],
          desc: "Maker payroll engine processing gross-to-net pay, PF/ESIC deductions, and investment proofs reviews.",
          pipeline: ["Fetch Month Attendance", "Calculate Statutory Deductions", "HR Maker Ledger Signed", "Escalate to CEO (Checker)"],
          explainer: [
            "HR freezes attendance cards at month-end and computes gross salaries.",
            "Compliance engine calculates EPF, ESIC, Professional Tax, and TDS deductions.",
            "HR generates Maker Payroll Ledger, signing the file and escalating to the CEO."
          ],
          rules: [
            { title: "💰 Maker-Checker Enforced", desc: "HR operates as the Maker. The compiled salary cannot be released without the final CEO Checker sign-off." },
            { title: "🚫 Strict Self-Exclusion", desc: "HR managers are blocked from compiling or verifying their own personal payroll files." }
          ]
        },
        {
          group: "Appraisals",
          items: ["Review Cycles", "Increment Proposals", "Promotion Flow"],
          desc: "Conduct annual PMS reviews, propose increment bounds, and route promotions approvals.",
          pipeline: ["TL Appraisals Logged", "HR Appraisal Review", "Submit Increment Propose", "CEO Budget Approval Gate"],
          explainer: [
            "HR initializes the appraisals review cycle, requesting TL scorecards.",
            "Consolidates performance feedback, preparing salary increment percentages.",
            "Submits promotion list to CEO budget authorizations before updating payroll grids."
          ],
          rules: [
            { title: "📈 PMS-Payroll Integration", desc: "Approved appraisals increments automatically feed into the next monthly payroll run." }
          ]
        },
        {
          group: "Exits",
          items: ["Resignation Tracker", "FnF Calculator", "Asset Return", "NOC Generation", "Dynamic E-Signatures"],
          desc: "Coordinate resignation notices, calculate final leave encashments, verify hardware assets returns, and dispatch digital NOC papers.",
          pipeline: ["Resignation Logged", "Asset Return Verified", "Compile Final Ledger (FnF)", "E-Sign Exit Release NOC"],
          explainer: [
            "Employee logs resignation, triggering the notice period countdown.",
            "Coordination of hardware handovers (laptops return verified in stock inventory).",
            "HR computes Full & Final Settlement payroll sheet and e-signs exit NOC release."
          ],
          rules: [
            { title: "❌ Strict Exit System Lock", desc: "Confirming exit clearance automatically revokes internal login rights on the final working day." }
          ]
        },
        {
          group: "Reports",
          items: ["Headcount", "Attrition", "Payroll Summary", "Leave Report", "Compliance Report"],
          desc: "Generate monthly attrition ratios, headcount distributions, and PF/ESI compliance files.",
          pipeline: ["Select Historical Parameters", "Query Database", "Render HR Reports Charts", "Export Signed PDF"],
          explainer: [
            "HR filters target reports parameters (attrition trends or department headcount).",
            "Queries database records to compile graphs and trends sheets.",
            "Exports signed PDF reports to compliance audit cabinets."
          ],
          rules: [
            { title: "📂 Legal Integrity", desc: "Compliance PDF reports are secured in the audit locker." }
          ]
        },
        {
          group: "Settings",
          items: ["Leave Policy", "Salary Structures", "Holiday Calendar"],
          desc: "Modify baseline leave accrual parameters, salary brackets, and corporate holiday registers.",
          pipeline: ["Settings Panel Open", "Update Rule Configuration", "Apply Sandbox Test", "Global Policy Publish"],
          explainer: [
            "HR opens settings to update shift graces parameters or salary grades thresholds.",
            "Tests updated rules inside sandbox environment to avoid live database conflicts.",
            "Publishes master parameters, logging changes in the immutable audit trail."
          ],
          rules: [
            { title: "🧪 Sandbox Environment Required", desc: "All base salary grids and leave changes must be tested in a sandbox before live deployment." }
          ]
        },
        {
          group: "Learning & L&D",
          items: ["Training Tracks Setup", "Mandatory Inductions", "Compliance Quizzes", "Probation L&D Lock"],
          desc: "Establish employee learning curricula, compile training quizzes, and set L&D locks for probation confirm.",
          pipeline: ["Assign Training Curricula", "Employee Completes Modules", "Track Pass Grades Quiz", "Unlock Probation Review"],
          explainer: [
            "HR designs training tracks (e.g. information security compliance and code standards).",
            "Registers mandatory courses assigned automatically to new joiners.",
            "Monitors test grades; completing training is required to clear probation review."
          ],
          rules: [
            { title: "🎓 Mandatory L&D Gates", desc: "Employee must successfully pass corporate training quizzes before system lets HR approve probation confirmations." }
          ]
        },
        {
          group: "Messaging & Meet",
          items: ["Direct Messages", "Department Chat Rooms", "Video Call Center", "Screen Share Channel"],
          desc: "Conduct secure HR operations, recruit video interviews, and peer chat reviews.",
          pipeline: ["Dynamic Channel Build", "RBAC Member Join", "Start Video/Screen Share", "Client Token Invite"],
          explainer: [
            "HR opens chat lines with candidates or schedules technical panels.",
            "WebRTC video screening rooms are automatically created and emailed.",
            "Closes recruitment meeting, archiving logs and dynamically deleting interview call rooms."
          ],
          rules: [
            { title: "💬 Confidential Rooms", desc: "Syncs HR chats automatically. Candidate screening video rooms are dynamically deleted post-interview." }
          ]
        }
      ]
    },
    tl: {
      badge: "Team Lead (TL)",
      badgeColor: "rgba(96,165,250,0.15)",
      textColor: "var(--tl)",
      menu: [
        {
          group: "Dashboard",
          items: ["Team Overview", "Today's Absent", "Pending Approvals", "Sprint Status"],
          desc: "Command board tracking active developer attendance, current blockers, and pending timesheet reviews.",
          pipeline: ["Punch In Sync", "Verify Presence Grid", "Check Active Blockers", "Daily Sprints Review"],
          explainer: [
            "TL opens Team Lead Dashboard, reviewing today's active team presence.",
            "Audits pending timesheet corrections alerts and leave approvals queues.",
            "Tracks active sprint progress tickets, focusing on items flagged with blockers."
          ],
          rules: [
            { title: "🚫 Strict Salary Block", desc: "TL sidebar is completely isolated from financial and salary models. No payroll options visible." }
          ]
        },
        {
          group: "Team",
          items: ["My Team Members", "Team Availability Calendar", "Workload View", "Skill Matrix & Resource Allocation"],
          desc: "Monitor developer availability calendars, task capacities, workloads balance, and assign team skills arrays.",
          pipeline: ["Retrieve Team Roster", "Check Skill Matrix Data", "Analyze Task Load Map", "Adjust Resource Sprints"],
          explainer: [
            "TL checks team members directory to audit workload capacity and task metrics.",
            "Reviews skills matrix (React, AWS, Python) to allocate tasks to developers.",
            "Reviews team leave calendars overlap warnings to prevent coverage drops."
          ],
          rules: [
            { title: "👥 Capacity Control", desc: "Automatically alerts the TL during leave reviews if team capacity drops below 70%." },
            { title: "🔍 Skill Matrix & Resource Matching", desc: "A searchable index of developer competencies (e.g. AWS, React) helping TL allocate tasks based on skills." }
          ]
        },
        {
          group: "Projects",
          items: ["My Projects", "Create Sprint", "Task Board (Kanban)", "Milestones", "Budget Status"],
          desc: "Manage developer backlogs, allocate milestone targets, and track active sprint progress boards.",
          pipeline: ["Define Agile Sprint", "Reroute Backlogs Tickets", "Developer Sprints Board Active", "Milestone Progress Sync"],
          explainer: [
            "TL sets up sprint objectives, allocating story points and backlog tasks.",
            "Assigns tickets, launching the active Kanban sprints board.",
            "Monitors milestone progress, sync'ing developers' timesheets to invoicing metrics."
          ],
          rules: [
            { title: "📊 Kanban Gates", desc: "Sprint tasks require distinct story points. Submitting empty task descriptions is blocked." }
          ]
        },
        {
          group: "Tasks",
          items: ["Assign Task", "Task List", "Rejected Tasks", "Subtasks", "Peer Review PR Review Gates"],
          desc: "Dispatch priority task cards, monitor subtask milestones, manage task re-submissions, and enforce pull request review gates.",
          pipeline: ["Task Ticket Crafted", "Allocate to Developer", "PR Review SLA Check", "Task Marked Completed"],
          explainer: [
            "TL crafts task ticket details, prioritizing subtasks and assigning them.",
            "Developer writes code, raising a pull request and trigger the PR Review Gate.",
            "TL or peer developers review code, signing off within the 24-hour review SLA."
          ],
          rules: [
            { title: "🔒 Incomplete Submissions Block", desc: "Developers cannot close sprint tickets without linking their peer code review sign-off." },
            { title: "⚡ Peer Review SLA Failsafe", desc: "Sets a strict 24-hour SLA on code reviews. Unresolved PRs trigger system reminders to backup leads." }
          ]
        },
        {
          group: "Approvals",
          items: ["Leave Requests", "Timesheet Review", "WFH Requests", "Attendance Corrections"],
          desc: "Verify team leave applications, punch regularizations, and remote WFH requests.",
          pipeline: ["ESS Punch Correction Request", "Check GPS Location Tags", "TL Approve / Reject Action", "Timecard Adjusted"],
          explainer: [
            "Developer submits punch corrections or leave regularizations via ESS.",
            "TL audits punch details, checking GPS coordinates and reasons.",
            "TL executes Approve or Reject action within the strict 48-hour failsafe window."
          ],
          rules: [
            { title: "⏱️ Failsafe Escalation", desc: "TL has exactly 48 hours to act on leave and correction requests. Unresolved requests auto-escalate to HR." }
          ]
        },
        {
          group: "Attendance",
          items: ["Team Attendance View", "Late Arrivals", "Missed Punches"],
          desc: "Audit daily team late arrivals, missing check-outs, and punches anomalies.",
          pipeline: ["Sync Shift Register", "Identify Exception Flag", "Push Correction Alert to Developer", "Time Card Verified"],
          explainer: [
            "System aggregates team shift times, flagging late clock-ins or missed check-outs.",
            "TL audits attendance log, checking remote developers' GPS tag logs.",
            "Flags corrections prompts sent directly to employee dashboard huddles."
          ],
          rules: [
            { title: "📍 GPS Location Audits", desc: "Punch adjustments inspect GPS logs for off-site staff, highlighting coordinates out of standard bounds." }
          ]
        },
        {
          group: "Timesheets",
          items: ["Team Timesheets", "Approve / Reject", "Pending Submissions", "Git-Commit Audit Tracker"],
          desc: "Audit weekly timesheets hours, sign-off completions, and cross-reference Git history files.",
          pipeline: ["Developer Timesheet Logs Submitted", "Verify Minimum 8h daily limit", "Audit Git Commit timestamps", "TL Sign-off Commit"],
          explainer: [
            "Developers submit weekly timesheets logs containing minimum 8 hours per day.",
            "Audit engine cross-references hours against GitHub commit histories to flag discrepancies.",
            "TL signs off timesheets, locking records and escalating them to HR payroll compilations."
          ],
          rules: [
            { title: "📊 8-Hour Daily Threshold", desc: "System blocks submission if logged daily timesheet hours sum to less than 8 hours." },
            { title: "💻 Git-Commit Audit Auto-Match", desc: "Cross-references developer timesheets against actual IDE/GitHub activity to identify inconsistent entries." }
          ]
        },
        {
          group: "Reports",
          items: ["Sprint Velocity", "Team Productivity", "Task Completion Rate", "Leave Calendar"],
          desc: "Download developer sprint velocity charts, task output indexes, and holiday projections.",
          pipeline: ["Select Sprint Target", "Compile Story Points Data", "Draw Sprint Velocity Curve", "Download Signed PDF"],
          explainer: [
            "TL selects desired team reports options (e.g. active sprint velocity or completed story points).",
            "Database aggregates data, plotting velocity curves and completion metrics.",
            "Generates team performance dashboards, exporting report sheets to CEO logs."
          ],
          rules: [
            { title: "📈 Velocity Analytics", desc: "Tracks developer story points completion to predict sprint timeline slippages." }
          ]
        },
        {
          group: "Escalations",
          items: ["Raise Blocker", "View Escalated Items", "Peer Review SLA Failsafe"],
          desc: "Escalate delivery blocker tickets to secondary admin panels or CEOs.",
          pipeline: ["Developer Logs Blocker", "TL Review Dependencies", "Raise Executive Blocker Alert", "CEO Intervenes Gate"],
          explainer: [
            "Developer flags task blocker alert directly inside their ESS portal.",
            "TL audits task blocking issue, trying to resolve dependencies.",
            "Escalates blockers to the CEO dashboard, prompting quick project interventions."
          ],
          rules: [
            { title: "🚨 Blocker Priority", desc: "Blocked tickets automatically flash glowing borders on the CEO dashboard until cleared." }
          ]
        },
        {
          group: "Messaging & Meet",
          items: ["Direct Messages", "Department Chat Rooms", "Video Call Center", "Screen Share Channel"],
          desc: "Coordinate sprint standups, pair-programming huddles, and task debugging screen shares.",
          pipeline: ["Standup Channel Active", "Developer Joins Standup", "Screen Share Review Gate", "Log Meeting Notes"],
          explainer: [
            "TL opens Agile standup video channel, inviting active sprint developers.",
            "Conducts pair-programming reviews, utilizing dynamic screen share panels.",
            "Records meeting milestones, sync'ing standup notes to project logs."
          ],
          rules: [
            { title: "🎥 Agile Standups", desc: "Standup video calls can be launched in 1-click directly from the Active Sprints dashboard." },
            { title: "💻 Screen Share Peer Review", desc: "Conduct pair programming reviews directly in-app, synchronized with GitHub/GitLab logs." }
          ]
        }
      ]
    },
    emp: {
      badge: "Employee (ESS)",
      badgeColor: "rgba(52,211,153,0.15)",
      textColor: "var(--emp)",
      menu: [
        {
          group: "Dashboard",
          items: ["My Overview", "Today's Tasks", "My Pending Actions", "Notifications"],
          desc: "Personal console displaying welcome greetings, active daily sprint assignments, and notification bells.",
          pipeline: ["User Authentication Gate", "2FA OTP Verify", "ESS Panel Active", "Check Pending Actions"],
          explainer: [
            "Employee logs in, verifying credentials via secure 2FA authentication gates.",
            "ESS Welcome Dashboard loads, displaying assigned daily tasks lists.",
            "Audits notification bells for updates (e.g. timesheets correction requests or leave approvals)."
          ],
          rules: [
            { title: "🔒 Self-Scoped Access Only", desc: "Security rules permanently restrict Employee ESS portal visibility to their own records only. No access to other profiles." }
          ]
        },
        {
          group: "Attendance",
          items: ["Clock In / Clock Out", "My Attendance Log", "WFH Request", "Missed Punch Request"],
          desc: "Execute daily clock-in punched entries, verify logs, and request remote WFH slips.",
          pipeline: ["Open Clockin ESS Screen", "GPS Coordinates Check", "Clock-in Registered", "Grace Period Checklist Checked"],
          explainer: [
            "Employee opens attendance punch screen, allowing browser location checks.",
            "Executes punch-in, registering GPS tags and verification hashes.",
            "Checks shift late grace limits; submits punch corrections for forgotten punch-outs."
          ],
          rules: [
            { title: "📍 GPS Location Consent", desc: "Clock-ins require browser location access. Off-bounds punch entries automatically raise an HR audit exception." }
          ]
        },
        {
          group: "Leave",
          items: ["Apply Leave", "My Leave Balance", "Leave History", "Leave Calendar"],
          desc: "Review sick/casual leave balances, track applications status, and inspect holiday lists.",
          pipeline: ["Apply Leave Request", "Overlap Warning Checks", "Verify Leaves Balance", "Forward to TL Approval Portal"],
          explainer: [
            "Employee audits active leave balances (Casual, Sick, or Earned leaves).",
            "Drafts leave request, checking team availability overlap warnings.",
            "Submits request; system routes details directly to TL approvals console."
          ],
          rules: [
            { title: "🏖️ Balanced Allocations", desc: "Leaves are subtracted in Casual → Sick → Earned sequence to prevent unpaid LOP triggers." }
          ]
        },
        {
          group: "Tasks",
          items: ["My Tasks", "Task Progress", "Submit Task", "Rejected Tasks (resubmit)"],
          desc: "Track assigned sprint tickets, modify progress scales, and resubmit rejected task cards.",
          pipeline: ["Pick Assigned Task", "Update Work In Progress", "Peer Review PR Review Check", "Mark Completed Task"],
          explainer: [
            "Employee reviews assigned sprint tasks cards, updating progress scales.",
            "Finishes coding work, raising a pull request and requesting peer code review.",
            "Resubmits tasks rejected by reviews, checking comments and re-routing PR gates."
          ],
          rules: [
            { title: "🏃‍♂️ Agile Tickets Tracking", desc: "Sprints logs must be updated daily. Incomplete task progress locks timesheets." }
          ]
        },
        {
          group: "Timesheet",
          items: ["Log Hours", "Weekly Timesheet", "Timesheet History", "Rejected Timesheets"],
          desc: "Log daily work hours per task and submit weekly timesheets.",
          pipeline: ["Log Daily Task Hours (Min 8h)", "Assign to Sprint ID", "Weekly Timesheet Compiled", "Submit to TL Review Gate"],
          explainer: [
            "Employee opens weekly timesheet grid, logging minimum 8 hours per day.",
            "Links logged hours directly to active sprint ticket IDs.",
            "Submits completed timesheet to TL review gates, monitoring approvals status."
          ],
          rules: [
            { title: "📊 8-Hour Daily Threshold", desc: "Submissions below 8 hours per day are automatically blocked by system validation filters." }
          ]
        },
        {
          group: "Payroll",
          items: ["My Payslips", "Salary Breakdown", "TDS / Investment Declaration", "Loan Application", "Tax & HRA Calculator"],
          desc: "Print monthly payslips PDFs, upload investment tax declarations (80C), apply for advances, and estimate monthly TDS tax reductions.",
          pipeline: ["Select Month Payslip", "Decrypt PDF Password", "Estimate Savings Deductions", "TDS Tax Forecast Computed"],
          explainer: [
            "Employee accesses secure payslips cabinet, downloading password-protected PDFs.",
            "Declares savings allocations (HRA rent proofs, PPF bills, life policies).",
            "Models investment configurations in HRA calculator to reduce TDS tax deductions."
          ],
          rules: [
            { title: "🔒 Secured PDF Passwords", desc: "Payslip PDF downloads require security decryption passwords (e.g. first 4 letters of name + date of birth)." },
            { title: "💰 Interactive Tax & HRA Calculator", desc: "Helps employees model rent slips and insurance declarations to immediately reduce active monthly salary deductions." }
          ]
        },
        {
          group: "Expenses",
          items: ["Submit Claim", "My Claims", "Reimbursement Status"],
          desc: "Submit travel/reimbursement claim files, attach receipts, and check reimbursement trackers.",
          pipeline: ["Upload Expense Claim Receipt", "Declare Expenses Amount", "TL Verification", "HR Ledger Dispatch"],
          explainer: [
            "Employee drafts expense claim, selecting categories (e.g. travel or client dinner).",
            "Uploads invoice receipts (PDF/Image proofs), submitting claims.",
            "Tracks approvals steps (TL verify → HR audit → Payslip disbursement)."
          ],
          rules: [
            { title: "🧾 PDF Receipt Requirement", desc: "Claims require clear PDF/Image attachments of invoice receipts. Generic claims are automatically rejected." }
          ]
        },
        {
          group: "Profile",
          items: ["Personal Details", "Bank Account", "Documents", "Emergency Contact", "Profile Photo"],
          desc: "Manage bank particulars, upload verification documents, and add contact details.",
          pipeline: ["Profile Screen Edit", "Update Bank Particulars", "Upload Doc Proofs", "HR Profile Approved"],
          explainer: [
            "Employee reviews personal file (emergency contacts, residential address, profile photo).",
            "Modifies bank details or uploads documentation proofs (PAN, Aadhaar updates).",
            "System raises HR approvals alarms before bank changes lock in database."
          ],
          rules: [
            { title: "🔒 Write-Lock on Bank Data", desc: "Modifying bank account data requires HR verification and sends an immediate security alert to the CEO." }
          ]
        },
        {
          group: "Resignation",
          items: ["Submit Resignation", "Notice Period Tracker", "Exit Checklist"],
          desc: "Submit formal resignation, track notice days, and review exit clearances checklists.",
          pipeline: ["Submit Resignation Request", "TL Task Handover Checklist", "NOC Clearance Audits", "Exit Day Account Lock"],
          explainer: [
            "Employee logs formal resignation, initiating notice periods tracks.",
            "Completes task handover checklists, assigning backlogs to secondary developers.",
            "Coordinates hardware returns to trigger HR FnF settlement clearance NOCs."
          ],
          rules: [
            { title: "❌ Notice Account Lock", desc: "Employee login credentials are automatically disabled at 18:00 on the final work day." }
          ]
        },
        {
          group: "Help",
          items: ["Raise IT Ticket", "HR Grievance Chat Room", "FAQs"],
          desc: "Submit IT hardware support tickets or report complaints directly to secure HR chat lines.",
          pipeline: ["Open Support Ticket", "Initiate Direct Secure Chat Window", "Resolve Blocker", "Track Resolution SLA"],
          explainer: [
            "Employee opens help desk portal to browse FAQs or raise IT support tickets.",
            "Initiates private huddle lines with HR to register grievance complaints.",
            "Tracks ticket progress SLAs, messaging agents for resolution details."
          ],
          rules: [
            { title: "⚡ Grievance SLA Alerts", desc: "Unresolved grievance complaints automatically raise flags on the HR Dashboard." },
            { title: "💬 Instant Secure Grievance Chat", desc: "Direct WebRTC-powered huddle channel linking employee privately with active HR resolving officers." }
          ]
        },
        {
          group: "Asset Requests",
          items: ["Request Hardware Upgrade", "Charger/Screen Request", "Asset Handover NOC"],
          desc: "Submit hardware upgrade slips, track charger/badge requests, and obtain equipment handover NOCs.",
          pipeline: ["Submit Upgrade Request", "TL Resource Approval", "HR Stock Release", "Sign Receipt NOC"],
          explainer: [
            "Employee opens asset request console, selecting desired hardware upgrades.",
            "Submits upgrades ticket, routing request to TL delivery review boards.",
            "Obtains stock receipt NOCs, sync'd with the exits clearance inventory checklist."
          ],
          rules: [
            { title: "💻 Asset tracking NOCs", desc: "Asset handovers here dynamically sync with the Exits hardware checklists for final working day confirmation." }
          ]
        },
        {
          group: "Messaging & Meet",
          items: ["Direct Messages", "Department Chat Rooms", "Video Call Center", "Screen Share Channel"],
          desc: "Connect with peer developers, join department rooms, and screen share for debugging.",
          pipeline: ["Dynamic Channel Build", "RBAC Member Join", "Start Video/Screen Share", "Peer Invite"],
          explainer: [
            "Employee checks active department chat rooms or messages peers.",
            "Launches instant standup video huddles with developers or TLs.",
            "Screen shares in WebRTC channels to debug codebase blockers."
          ],
          rules: [
            { title: "💬 Standup Huddles", desc: "Collaborate instantly via dynamic 1-click video calls with peer developers or TL managers." }
          ]
        }
      ]
    }
  };

  const sidebarMockup = document.getElementById('portalSidebar');
  const sidebarUserBadge = document.getElementById('sidebarUserBadge');
  const sidebarMenuList = document.getElementById('sidebarMenuList');
  const roleTabs = document.querySelectorAll('.role-tab');
  const workspacePanel = document.getElementById('portalWorkspacePanel');

  const workspaceTitle = document.getElementById('workspaceTitle');
  const workspaceDesc = document.getElementById('workspaceDesc');
  const workspaceBadge = document.getElementById('workspaceBadge');
  const workspaceItemsList = document.getElementById('workspaceItemsList');
  const workspacePipeline = document.getElementById('workspacePipeline');
  const workspaceRules = document.getElementById('workspaceRules');
  const workspaceExplainer = document.getElementById('workspaceExplainer');

  function renderSidebar(role) {
    if (!sidebarMockup || !sidebarMenuList) return;

    // Set mockup role attribute
    sidebarMockup.setAttribute('data-active-role', role);

    // Set badge text & colors
    const roleData = roleSidebars[role];
    sidebarUserBadge.textContent = roleData.badge;
    sidebarUserBadge.style.background = roleData.badgeColor;
    sidebarUserBadge.style.color = roleData.textColor;

    // Clear and populate menu
    sidebarMenuList.innerHTML = '';

    let isFirstItem = true;

    roleData.menu.forEach((item, index) => {
      if (item.group) {
        // Group Header Clickable Category
        const itemEl = document.createElement('div');
        itemEl.className = `sidebar-menu-item${isFirstItem ? ' active' : ''}`;

        let badgeHtml = '';
        if (role === 'ceo' && item.group === 'Finance') {
          badgeHtml = `<span class="item-badge pending">Checker</span>`;
        } else if (role === 'hr' && item.group === 'Payroll') {
          badgeHtml = `<span class="item-badge alert">Maker</span>`;
        } else if (role === 'tl' && item.group === 'Approvals') {
          badgeHtml = `<span class="item-badge alert">Action</span>`;
        } else if (role === 'emp' && item.group === 'Dashboard') {
          badgeHtml = `<span class="item-badge new">Online</span>`;
        }

        // Pick an icon based on category group
        let icon = "📁";
        if (item.group === 'Dashboard') icon = "📊";
        else if (item.group === 'Company Setup' || item.group === 'Settings') icon = "⚙️";
        else if (item.group === 'People' || item.group === 'Employees' || item.group === 'Team') icon = "👥";
        else if (item.group === 'Finance' || item.group === 'Payroll' || item.group === 'Expenses') icon = "💰";
        else if (item.group === 'Approvals') icon = "✅";
        else if (item.group === 'Projects') icon = "📁";
        else if (item.group === 'Tasks' || item.group === 'Timesheet' || item.group === 'Timesheets') icon = "👨‍💻";
        else if (item.group === 'Reports') icon = "📈";
        else if (item.group === 'Announcements') icon = "📢";
        else if (item.group === 'Recruitment') icon = "🗂️";
        else if (item.group === 'Onboarding') icon = "📋";
        else if (item.group === 'Leave') icon = "🏖️";
        else if (item.group === 'Attendance') icon = "🕐";
        else if (item.group === 'Appraisals') icon = "⭐";
        else if (item.group === 'Exits' || item.group === 'Resignation') icon = "🚪";
        else if (item.group === 'Help' || item.group === 'Escalations') icon = "🚨";
        else if (item.group === 'Messaging & Meet') icon = "💬";

        itemEl.innerHTML = `
          <div class="item-left">
            <span class="item-icon">${icon}</span>
            <span style="font-weight:700;">${item.group}</span>
          </div>
          ${badgeHtml}
        `;

        // Listen to sidebar clicks
        itemEl.addEventListener('click', () => {
          document.querySelectorAll('.sidebar-menu-item').forEach(el => el.classList.remove('active'));
          itemEl.classList.add('active');
          renderWorkspaceCategory(role, item);
        });

        sidebarMenuList.appendChild(itemEl);

        if (isFirstItem) {
          renderWorkspaceCategory(role, item);
          isFirstItem = false;
        }
      }
    });
  }

  // Dynamic Role Actor badge highlights parser for Plain-English explainers
  function highlightRoles(text) {
    let html = text;
    // Apply safe role boundaries placeholder tokens to avoid nesting / attribute replacement bugs
    html = html.replace(/\bHR Manager\b/g, '__HR_START__HR Manager__HR_END__');
    html = html.replace(/\bEmployee ESS\b/g, '__EMP_START__Employee ESS__EMP_END__');
    html = html.replace(/\bCEO \/ Admin\b/ig, '__CEO_START__CEO / Admin__CEO_END__');
    html = html.replace(/\bTeam Lead\b/g, '__TL_START__Team Lead__TL_END__');
    html = html.replace(/\b(CEO|Admin)\b/g, '__CEO_START__$1__CEO_END__');
    html = html.replace(/\b(HR1|HR2|HR)\b/g, '__HR_START__$1__HR_END__');
    html = html.replace(/\b(TLs|TL)\b/g, '__TL_START__$1__TL_END__');
    html = html.replace(/\b(Employees|Employee|ESS|Developer|Developers|Staff|staff|new joiners|new joiner|candidate|candidates)\b/g, '__EMP_START__$1__EMP_END__');
    html = html.replace(/\b(System|ERP|database|compliance engine|system|watchdog|failsafe)\b/g, '__SYS_START__$1__SYS_END__');

    // Convert safe placeholders into premium visual actor pill HTML structures
    html = html.replace(/__CEO_START__(.*?)__CEO_END__/g, '<span class="actor-badge-inline ceo">👑 $1</span>');
    html = html.replace(/__HR_START__(.*?)__HR_END__/g, '<span class="actor-badge-inline hr">🧑‍💼 $1</span>');
    html = html.replace(/__TL_START__(.*?)__TL_END__/g, '<span class="actor-badge-inline tl">👨‍💻 $1</span>');
    html = html.replace(/__EMP_START__(.*?)__EMP_END__/g, '<span class="actor-badge-inline emp">👷 $1</span>');
    html = html.replace(/__SYS_START__(.*?)__SYS_END__/g, '<span class="actor-badge-inline sys">🔐 $1</span>');

    return html;
  }

  const zeroDoubtSummaries = {
    "Dashboard": "Your central radar. You see what's happening live, but cannot edit raw logs—maintaining absolute, immutable data integrity.",
    "Company Setup": "The corporate skeleton. Configured first to define departments and reporting lines so the system knows how to route approvals.",
    "People": "Profile isolation. HR adds staff, CEO confirms permissions. Employees can strictly see only their own files—absolute privacy.",
    "Employees": "Profile isolation. HR adds staff, CEO confirms permissions. Employees can strictly see only their own files—absolute privacy.",
    "Team": "Capacity control. TLs monitor workload maps and availability calendars. Leaves are co-approved, alerting TLs if team capacity drops below 70%.",
    "Finance": "Maker-Checker lock. HR compiles the payroll ledger (Maker), but only the CEO can approve and release the actual bank file (Checker). No self-approvals!",
    "Payroll": "Maker-Checker lock. HR compiles the payroll ledger (Maker), but only the CEO can approve and release the actual bank file (Checker). No self-approvals!",
    "Expenses": "Receipt verification. Expense claims require verified PDF invoices. Approved claims are automatically bundled into the employee's next payslip.",
    "Approvals": "Failsafe timing. Every request has a 48-hour deadline. If a TL doesn't respond, the system automatically escalates it to HR to prevent operational delays.",
    "Projects": "Linked work. Agile sprints and tasks tie directly to developer timesheets, which auto-calculates project velocity and client billing.",
    "Tasks": "Quality gates. Developers submit tasks linked to peer-review pull requests. Sprints require story points—no empty task logs.",
    "Timesheet": "Git-backed audit. Logs require a minimum of 8 daily hours, which are automatically matched with actual GitHub activity to stop false logging.",
    "Timesheets": "Git-backed audit. Logs require a minimum of 8 daily hours, which are automatically matched with actual GitHub activity to stop false logging.",
    "Reports": "Audit-ready exports. Data is aggregated into encrypted, immutable PDFs with digital signature verification.",
    "Settings": "Sandboxed safety. Any security change or salary structural edit is first tested in a sandbox, then logged forever in the immutable audit trail.",
    "Announcements": "Global alerts. Post crucial notices and track read-receipts. No employee can claim they missed an update.",
    "Strategy & OKRs": "Goal cascade. The CEO sets high-level goals, which automatically cascade into TL sprint targets. Developers work on what matters.",
    "Messaging & Meet": "Secure collab. Dynamic WebRTC channels link teams instantly. External clients can join via temporary token links.",
    "Recruitment": "Streamlined hiring. Sourcing is managed by HR, technical panels are run by TL, and selected candidates get a self-service upload portal.",
    "Onboarding": "Zero day-1 manual labor. Candidates sign legal NDAs digitally, upload compliance proofs, and auto-unlock their ESS portal on day 1.",
    "Leave": "Automated sequencing. Employees apply in ESS, TL verifies overlap alerts. Over 5 days auto-triggers HR co-approval. Leftovers roll over or encash.",
    "Attendance": "Geofenced punches. Clock-ins use GPS to verify location. Out-of-bounds check-ins trigger exception flags for HR review.",
    "Appraisals": "Integrated PMS. TL performance scorecards propose percentage increments which, after CEO sign-off, automatically adjust payroll sheets.",
    "Exits": "Secure offboarding. Resignations trigger notice period countdowns and asset recovery tickets. The system auto-deactivates access at 18:00 on the final day.",
    "Resignation": "Secure offboarding. Resignations trigger notice period countdowns and asset recovery tickets. The system auto-deactivates access at 18:00 on the final day.",
    "Learning & L&D": "Locked milestones. Training tracks are assigned on onboarding, and passing compliance quizzes is required to clear probation review.",
    "Escalations": "Blocker visibility. If a task is blocked, it glows with a high-priority border on the CEO dashboard until resolved.",
    "Profile": "Write-lock safety. Modifying bank account numbers locks the account and alerts the CEO immediately to prevent payroll fraud.",
    "Help": "SLA tracker. Grievance tickets have a 5-day SLA. If unresolved, they escalate directly to the CEO radar.",
    "Asset Requests": "Hardware registry. Upgrades require TL validation and dynamically sync with exit checklists so no hardware leaves the company."
  };

  function renderWorkspaceCategory(role, item) {
    if (!workspaceTitle || !workspaceDesc || !workspaceBadge || !workspaceItemsList || !workspacePipeline || !workspaceRules || !workspaceExplainer) return;

    // Set Header Info
    let icon = "📁";
    if (item.group === 'Dashboard') icon = "📊";
    else if (item.group === 'Company Setup' || item.group === 'Settings') icon = "⚙️";
    else if (item.group === 'People' || item.group === 'Employees' || item.group === 'Team') icon = "👥";
    else if (item.group === 'Finance' || item.group === 'Payroll' || item.group === 'Expenses') icon = "💰";
    else if (item.group === 'Approvals') icon = "✅";
    else if (item.group === 'Projects') icon = "📁";
    else if (item.group === 'Tasks' || item.group === 'Timesheet' || item.group === 'Timesheets') icon = "👨‍💻";
    else if (item.group === 'Reports') icon = "📈";
    else if (item.group === 'Announcements') icon = "📢";
    else if (item.group === 'Recruitment') icon = "🗂️";
    else if (item.group === 'Onboarding') icon = "📋";
    else if (item.group === 'Leave') icon = "🏖️";
    else if (item.group === 'Attendance') icon = "🕐";
    else if (item.group === 'Appraisals') icon = "⭐";
    else if (item.group === 'Exits' || item.group === 'Resignation') icon = "🚪";
    else if (item.group === 'Help' || item.group === 'Escalations') icon = "🚨";
    else if (item.group === 'Messaging & Meet') icon = "💬";

    workspaceTitle.innerHTML = `${icon} ${item.group} Portal View`;
    workspaceDesc.textContent = `Detailed blueprint and actionable modules for ${item.group}. ${item.desc}`;

    // Set Badge based on active role
    const roleData = roleSidebars[role];
    workspaceBadge.textContent = roleData.badge;
    workspaceBadge.style.background = roleData.badgeColor;
    workspaceBadge.style.color = roleData.textColor;
    workspaceBadge.style.borderColor = roleData.textColor;

    // Populate Menu Items list
    workspaceItemsList.innerHTML = '';
    item.items.forEach(menuItem => {
      const card = document.createElement('div');
      card.style.padding = '8px 12px';
      card.style.background = 'rgba(255,255,255,0.03)';
      card.style.border = '1px solid var(--border)';
      card.style.borderRadius = '6px';
      card.style.fontSize = '11.5px';
      card.style.fontWeight = '600';
      card.style.color = '#fff';
      card.style.display = 'flex';
      card.style.alignItems = 'center';
      card.style.gap = '8px';
      card.innerHTML = `<span style="color:${roleData.textColor}">•</span> ${menuItem}`;
      workspaceItemsList.appendChild(card);
    });

    // Populate Visual Flow diagram pipeline
    workspacePipeline.innerHTML = '';
    item.pipeline.forEach((step, index) => {
      const stepEl = document.createElement('div');
      stepEl.className = 'pipeline-step';

      const arrowHtml = index < item.pipeline.length - 1 ? `<div class="step-arrow" style="margin: 0 8px; color:var(--text3);">→</div>` : '';
      stepEl.innerHTML = `
        <div class="step-bubble" style="--step-color:${roleData.textColor}; background:color-mix(in srgb, ${roleData.textColor} 10%, transparent); border:1.5px solid ${roleData.textColor}; border-radius:8px; padding:8px 12px; font-size:11px; font-weight:600; color:${roleData.textColor}; text-align:center; min-width:120px;">
          ${step}
        </div>
        ${arrowHtml}
      `;
      workspacePipeline.appendChild(stepEl);
    });

    // Populate Rules Cards
    workspaceRules.innerHTML = '';
    item.rules.forEach(rule => {
      const ruleCard = document.createElement('div');
      ruleCard.className = 'portal-rule-card';
      ruleCard.style.borderLeftColor = roleData.textColor;
      ruleCard.innerHTML = `
        <h4 style="color:${roleData.textColor}; font-size:12px; font-weight:700; margin-bottom:4px;">${rule.title}</h4>
        <p style="color:var(--text2); font-size:11px; line-height:1.4;">${rule.desc}</p>
      `;
      workspaceRules.appendChild(ruleCard);
    });

    // Populate Plain-English Explainer step timeline & Zero-Doubt Core Box
    if (item.explainer) {
      let explainerHtml = `<div class="explainer-container">`;
      explainerHtml += `<div class="explainer-timeline">`;

      item.explainer.forEach((stepText, idx) => {
        const highlightedText = highlightRoles(stepText);
        explainerHtml += `
          <div class="explainer-step" style="--step-color: ${roleData.textColor}">
            <div class="explainer-step-dot" style="--step-color: ${roleData.textColor}"></div>
            <div class="explainer-step-title" style="--step-color: ${roleData.textColor}">Step ${idx + 1}</div>
            <div class="explainer-step-text">${highlightedText}</div>
          </div>
        `;
      });

      explainerHtml += `</div>`; // Close timeline

      // Get the Zero Doubt bottom-line description or use fallback description
      const summaryText = zeroDoubtSummaries[item.group] || item.desc;
      explainerHtml += `
        <div class="zero-doubt-box" style="--box-color: ${roleData.textColor}; --box-color-trans: color-mix(in srgb, ${roleData.textColor} 8%, transparent)">
          <div class="zero-doubt-header" style="--box-color: ${roleData.textColor}">
            <span>💡</span> ZERO CONFUSION — THE BOTTOM LINE
          </div>
          <div class="zero-doubt-content">
            ${highlightRoles(summaryText)}
          </div>
        </div>
      `;

      explainerHtml += `</div>`; // Close container
      workspaceExplainer.innerHTML = explainerHtml;
    } else {
      workspaceExplainer.innerHTML = `<p style="color:var(--text3); font-size:11.5px;">No custom flow guide defined for this category.</p>`;
    }
  }

  // Setup tab switcher for roles
  roleTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      roleTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const selectedRole = tab.getAttribute('data-role');
      renderSidebar(selectedRole);
    });
  });

  // Initial render
  renderSidebar('ceo');

  // Highlight fbox nodes on hover with a subtle pulse animation
  document.querySelectorAll('.fbox').forEach(box => {
    box.addEventListener('mouseenter', () => {
      box.style.transition = 'all 0.18s ease';
    });
  });

  // Table row hover effect (already handled by CSS)
  // Pipeline track horizontal scroll on drag
  document.querySelectorAll('.pipeline').forEach(pipeline => {
    let isDown = false;
    let startX;
    let scrollLeft;

    pipeline.addEventListener('mousedown', (e) => {
      isDown = true;
      pipeline.style.cursor = 'grabbing';
      startX = e.pageX - pipeline.offsetLeft;
      scrollLeft = pipeline.scrollLeft;
    });
    pipeline.addEventListener('mouseleave', () => {
      isDown = false;
      pipeline.style.cursor = 'grab';
    });
    pipeline.addEventListener('mouseup', () => {
      isDown = false;
      pipeline.style.cursor = 'grab';
    });
    pipeline.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - pipeline.offsetLeft;
      const walk = (x - startX) * 1.5;
      pipeline.scrollLeft = scrollLeft - walk;
    });

    pipeline.style.cursor = 'grab';
    pipeline.style.overflowX = 'auto';
    pipeline.style.overflowY = 'hidden';
  });

  console.log('✅ NSG ERP Diagrammatic Flow loaded — 12 sections + Dev Spec ready.');
});

/* ══════════════════════════════════════════════════════════════
   DEV SPEC ENGINE — Developer Specification Blueprint
   Reads from devSpecDatabase (devspec-data.js) and renders all
   5 spec sections dynamically for the selected role + module.
══════════════════════════════════════════════════════════════ */

(function initDevSpec() {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', _boot);
  } else {
    _boot();
  }

  function _boot() {
    if (!document.getElementById('devspec') || typeof devSpecDatabase === 'undefined') return;

    let currentRole = 'ceo';
    let currentModule = null;

    const roleColors = {
      ceo: { color: 'hsl(45,100%,70%)', bg: 'hsla(45,100%,55%,0.12)', border: 'hsl(45,100%,55%)' },
      hr: { color: 'hsl(0,80%,75%)', bg: 'hsla(0,80%,60%,0.12)', border: 'hsl(0,80%,60%)' },
      tl: { color: 'hsl(210,80%,75%)', bg: 'hsla(210,80%,55%,0.12)', border: 'hsl(210,80%,55%)' },
      emp: { color: 'hsl(150,70%,70%)', bg: 'hsla(150,70%,45%,0.12)', border: 'hsl(150,70%,45%)' }
    };

    const roleLabels = {
      ceo: '👑 CEO / Admin', hr: '🧑‍💼 HR Manager',
      tl: '👨‍💻 Team Lead', emp: '👷 Employee (ESS)'
    };

    const moduleIcons = {
      'Dashboard': '📊', 'Company Setup': '🏢', 'People': '👥', 'Finance': '💰', 'Approvals': '✅',
      'Projects': '📁', 'Reports': '📈', 'Settings': '⚙️', 'Announcements': '📢',
      'Strategy & OKRs': '🎯', 'Messaging & Meet': '💬', 'Recruitment': '🔍',
      'Employees': '🗂️', 'Onboarding': '🎓', 'Attendance': '🕐', 'Leave': '🏖️',
      'Payroll': '💳', 'Appraisals': '⭐', 'Exits': '🚪', 'Learning & L&D': '📚',
      'Team': '👥', 'Tasks': '📋', 'Timesheets': '⏱️', 'Escalations': '🚨',
      'Timesheet': '⏱️', 'Expenses': '🧾', 'Profile': '👤', 'Resignation': '📝',
      'Help': '🆘', 'Asset Requests': '💻'
    };

    // Role tab switcher
    document.querySelectorAll('.devspec-role-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.devspec-role-tab').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentRole = btn.dataset.role;
        currentModule = null;
        renderSidebar(currentRole);
        showEmptyState();
      });
    });

    // Initial render
    renderSidebar('ceo');

    function renderSidebar(role) {
      const list = document.getElementById('devspecSidebarList');
      const data = devSpecDatabase[role];
      if (!list || !data) return;
      const modules = Object.keys(data);
      list.innerHTML = modules.map((mod, i) => {
        const icon = moduleIcons[mod] || '📄';
        const spec = data[mod];
        const count = ((spec.uiComponents || []).length) + ((spec.apiEndpoints || []).length);
        return `<div class="devspec-nav-item" data-module="${mod}">
          <span class="nav-icon">${icon}</span>
          <span>${mod}</span>
          <span class="nav-count">${count}</span>
        </div>`;
      }).join('');
      list.querySelectorAll('.devspec-nav-item').forEach(item => {
        item.addEventListener('click', () => {
          list.querySelectorAll('.devspec-nav-item').forEach(n => n.classList.remove('active'));
          item.classList.add('active');
          currentModule = item.dataset.module;
          renderSpec(currentRole, currentModule);
        });
      });
    }

    function showEmptyState() {
      document.getElementById('devspecEmpty').style.display = 'flex';
      ['specUIComponents', 'specDBSchema', 'specAPIEndpoints', 'specConnections', 'specPermissions']
        .forEach(id => { const el = document.getElementById(id); if (el) el.style.display = 'none'; });
      document.getElementById('devspecWsTitle').textContent = 'Developer Specification';
      document.getElementById('devspecBreadcrumb').textContent = 'Select a module from the left panel';
      const badge = document.getElementById('devspecWsRoleBadge');
      if (badge) { badge.textContent = ''; badge.style.cssText = ''; }
    }

    function renderSpec(role, moduleName) {
      const data = devSpecDatabase[role];
      if (!data || !data[moduleName]) return;
      const spec = data[moduleName];
      const rc = roleColors[role];

      document.getElementById('devspecBreadcrumb').textContent = roleLabels[role] + ' \u2192 ' + moduleName;
      document.getElementById('devspecWsTitle').textContent = (moduleIcons[moduleName] || '\ud83d\udcc4') + ' ' + moduleName;
      const badge = document.getElementById('devspecWsRoleBadge');
      badge.textContent = roleLabels[role];
      badge.style.color = rc.color;
      badge.style.borderColor = rc.border;
      badge.style.background = rc.bg;

      document.getElementById('devspecEmpty').style.display = 'none';

      renderUIComponents(spec.uiComponents || []);
      renderDBSchema(spec.dbSchema || []);
      renderAPIEndpoints(spec.apiEndpoints || []);
      renderConnections(spec.connections || []);
      renderPermissions(spec.permissions || []);
    }

    // Section 1: UI Components
    function renderUIComponents(components) {
      const sec = document.getElementById('specUIComponents');
      const body = document.getElementById('specUIComponentsBody');
      if (!components.length) { sec.style.display = 'none'; return; }
      sec.style.display = 'block';
      body.innerHTML = components.map((c, i) =>
        `<div class="ui-comp-card">
          <div class="ui-comp-num">${i + 1}</div>
          <div class="ui-comp-name">${c.name}<span class="ui-comp-type-badge">${c.type}</span></div>
          <div class="ui-comp-props">${c.props}</div>
        </div>`).join('');
    }

    // Section 2: Database Schema
    function renderDBSchema(tables) {
      const sec = document.getElementById('specDBSchema');
      const body = document.getElementById('specDBSchemaBody');
      if (!tables.length) { sec.style.display = 'none'; return; }
      sec.style.display = 'block';
      body.innerHTML = tables.map(t =>
        `<div class="db-table-block">
          <div class="db-table-name">\ud83d\uddc4 ${t.table}<span>TABLE</span></div>
          <table class="db-fields-table">
            <thead><tr><th>Column Name</th><th>Data Type</th></tr></thead>
            <tbody>${t.fields.map((f, i) =>
          `<tr><td>${f}</td><td>${renderTypeChip(t.types[i] || '')}</td></tr>`
        ).join('')}</tbody>
          </table>
        </div>`).join('');
    }

    function renderTypeChip(typeStr) {
      return typeStr.split(' ').map(p =>
        `<span class="field-chip ${getChipClass(p)}">${p}</span>`
      ).join(' ');
    }

    function getChipClass(t) {
      if (t === 'PK') return 'chip-pk';
      if (t.startsWith('FK')) return 'chip-fk';
      if (t.startsWith('VARCHAR')) return 'chip-varchar';
      if (t === 'INT' || t === 'BIGINT') return 'chip-int';
      if (t === 'DATETIME' || t === 'DATE' || t === 'TIME') return 'chip-datetime';
      if (t === 'BOOL' || t === 'BOOLEAN') return 'chip-bool';
      if (t.startsWith('ENUM')) return 'chip-enum';
      if (t.startsWith('DECIMAL')) return 'chip-decimal';
      if (t.startsWith('JSON')) return 'chip-json';
      if (t === 'TEXT') return 'chip-text';
      if (t.startsWith('TINYINT')) return 'chip-tinyint';
      if (t === 'YEAR') return 'chip-year';
      return 'chip-varchar';
    }

    // Section 3: API Endpoints
    function renderAPIEndpoints(endpoints) {
      const sec = document.getElementById('specAPIEndpoints');
      const body = document.getElementById('specAPIEndpointsBody');
      if (!endpoints.length) { sec.style.display = 'none'; return; }
      sec.style.display = 'block';
      body.innerHTML = endpoints.map(ep =>
        `<div class="api-card">
          <div class="api-card-top">
            <span class="method-badge method-${ep.method.toLowerCase()}">${ep.method}</span>
            <span class="api-route">${ep.route}</span>
          </div>
          <div class="api-desc">${ep.desc}</div>
        </div>`).join('');
    }

    // Section 4: Cross-Module Connections
    function renderConnections(connections) {
      const sec = document.getElementById('specConnections');
      const body = document.getElementById('specConnectionsBody');
      if (!connections.length) { sec.style.display = 'none'; return; }
      sec.style.display = 'block';

      function getRoleFromLabel(label) {
        const l = label.toLowerCase();
        if (l.includes('ceo') || l.includes('admin') || l.includes('strategic') || l.includes('company') || l.includes('setup') || l.includes('finance') || l.includes('announcement') || l.includes('okr')) return 'ceo';
        if (l.includes('hr') || l.includes('onboard') || l.includes('recruit') || l.includes('appraisal') || l.includes('exit')) return 'hr';
        if (l.includes('tl') || l.includes('lead') || l.includes('sprint') || l.includes('task') || l.includes('escalat') || l.includes('team')) return 'tl';
        if (l.includes('emp') || l.includes('ess') || l.includes('timesheet') || l.includes('leave') || l.includes('payroll') || l.includes('expense') || l.includes('profile')) return 'emp';
        return 'sys';
      }

      function getIconFromLabel(label) {
        const l = label.toLowerCase();
        if (l.includes('dashboard')) return '📊';
        if (l.includes('setup') || l.includes('company')) return '🏢';
        if (l.includes('people') || l.includes('employees')) return '👥';
        if (l.includes('finance') || l.includes('payroll') || l.includes('statutory') || l.includes('tds')) return '💰';
        if (l.includes('approval')) return '✅';
        if (l.includes('project')) return '📁';
        if (l.includes('task') || l.includes('timesheet') || l.includes('code')) return '👨‍💻';
        if (l.includes('report')) return '📈';
        if (l.includes('settings') || l.includes('rbac') || l.includes('audit')) return '⚙️';
        if (l.includes('announcement')) return '📢';
        if (l.includes('onboard')) return '📋';
        if (l.includes('recruitment') || l.includes('ats')) return '🔍';
        if (l.includes('leave')) return '🏖️';
        if (l.includes('attendance')) return '🕐';
        if (l.includes('appraisal')) return '⭐';
        if (l.includes('exit') || l.includes('resignation') || l.includes('settle') || l.includes('fnf')) return '🚪';
        if (l.includes('help') || l.includes('escalat') || l.includes('blocker')) return '🚨';
        if (l.includes('messaging') || l.includes('chat') || l.includes('meet') || l.includes('huddle')) return '💬';
        return '🔐';
      }

      const dirIcons = { incoming: '⬅️', outgoing: '➡️', bidirectional: '↔️', self: '🔄' };
      body.innerHTML = connections.map(c => {
        const rawDir = (c.dir || 'outgoing').replace(/[^a-z]/gi, '').toLowerCase();
        const dirKey = ['incoming', 'outgoing', 'bidirectional', 'self'].includes(rawDir) ? rawDir : 'outgoing';

        let fromLabel = c.from || 'System';
        let toLabel = c.to || 'Module';

        if (c.from.includes('→')) {
          const parts = c.from.split('→');
          fromLabel = parts[0].trim();
          toLabel = parts[1].trim();
        }

        const roleFrom = getRoleFromLabel(fromLabel);
        const roleTo = getRoleFromLabel(toLabel);
        const iconFrom = getIconFromLabel(fromLabel);
        const iconTo = getIconFromLabel(toLabel);

        return `<div class="conn-diagram-row dir-${dirKey}">
          <div class="conn-node" data-role="${roleFrom}">
            <span class="node-icon">${iconFrom}</span>
            <span class="node-text">${fromLabel}</span>
          </div>
          
          <div class="conn-line-container">
            <div class="conn-line-label">${c.label}</div>
            <div class="conn-svg-line-wrap">
              <svg class="conn-svg-line" viewBox="0 0 100 10" preserveAspectRatio="none">
                <line x1="0" y1="5" x2="100" y2="5" stroke="var(--border2)" stroke-width="2" stroke-dasharray="3 3" />
                <circle class="pulse-packet" cx="0" cy="5" r="4" />
              </svg>
            </div>
            <div class="conn-line-dir dir-badge-${dirKey}">${dirIcons[dirKey]} ${dirKey}</div>
          </div>

          <div class="conn-node" data-role="${roleTo}">
            <span class="node-icon">${iconTo}</span>
            <span class="node-text">${toLabel}</span>
          </div>
        </div>`;
      }).join('');
    }

    // Section 5: Permission Matrix
    function renderPermissions(permissions) {
      const sec = document.getElementById('specPermissions');
      const body = document.getElementById('specPermissionsBody');
      if (!permissions.length) { sec.style.display = 'none'; return; }
      sec.style.display = 'block';
      const rows = permissions.map(p =>
        `<tr>
          <td class="perm-action">${p.action}</td>
          <td class="${permCls(p.ceo)}">${p.ceo}</td>
          <td class="${permCls(p.hr)}">${p.hr}</td>
          <td class="${permCls(p.tl)}">${p.tl}</td>
          <td class="${permCls(p.emp)}">${p.emp}</td>
        </tr>`).join('');
      body.innerHTML = `<table class="perm-matrix-table">
        <thead><tr>
          <th>Action</th>
          <th class="col-ceo">\ud83d\udc51 CEO</th>
          <th class="col-hr">\ud83e\uddd1\u200d\ud83d\udcbc HR</th>
          <th class="col-tl">\ud83d\udc68\u200d\ud83d\udcbb TL</th>
          <th class="col-emp">\ud83d\udc77 Employee</th>
        </tr></thead>
        <tbody>${rows}</tbody>
      </table>`;
    }

    function permCls(val) {
      const v = (val || '').toString().trim();
      if (!v || v === '\u274c' || v.toLowerCase().startsWith('block') || v.toLowerCase() === 'no') return 'perm-no';
      if (v === '\u2705' || v.toLowerCase().startsWith('\u2705') || v.toLowerCase() === 'yes') return 'perm-yes';
      return 'perm-partial';
    }
  }
})();

/* ══════════════════════════════════════════════════════════════
   FRONTEND SPEC ENGINE — Figma Specification Blueprint
   Reads from frontendSpecDatabase (frontend-data.js) and renders
   all 8 visual sections dynamically for selected role + screen.
══════════════════════════════════════════════════════════════ */

(function initFrontendSpec() {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', _boot);
  } else {
    _boot();
  }

  function _boot() {
    if (!document.getElementById('frontendspec') || typeof frontendSpecDatabase === 'undefined') return;

    let currentRole = 'ceo';
    let currentModule = null;

    const roleColors = {
      ceo: { color: 'hsl(45,100%,70%)', bg: 'hsla(45,100%,55%,0.12)', border: 'hsl(45,100%,55%)' },
      hr: { color: 'hsl(0,80%,75%)', bg: 'hsla(0,80%,60%,0.12)', border: 'hsl(0,80%,60%)' },
      tl: { color: 'hsl(210,80%,75%)', bg: 'hsla(210,80%,55%,0.12)', border: 'hsl(210,80%,55%)' },
      emp: { color: 'hsl(150,70%,70%)', bg: 'hsla(150,70%,45%,0.12)', border: 'hsl(150,70%,45%)' }
    };

    const roleLabels = {
      ceo: '👑 CEO / Admin', hr: '🧑‍💼 HR Manager',
      tl: '👨‍💻 Team Lead', emp: '👷 Employee (ESS)'
    };

    const moduleIcons = {
      'Dashboard': '📊', 'Company Setup': '🏢', 'People': '👥', 'Finance': '💰', 'Approvals': '✅',
      'Projects': '📁', 'Reports': '📈', 'Settings': '⚙️', 'Announcements': '📢',
      'Strategy & OKRs': '🎯', 'Messaging & Meet': '💬', 'Recruitment': '🔍',
      'Employees': '🗂️', 'Onboarding': '🎓', 'Attendance': '🕐', 'Leave': '🏖️',
      'Payroll': '💳', 'Appraisals': '⭐', 'Exits': '🚪', 'Learning & L&D': '📚',
      'Team': '👥', 'Tasks': '📋', 'Timesheets': '⏱️', 'Escalations': '🚨',
      'Timesheet': '⏱️', 'Expenses': '🧾', 'Profile': '👤', 'Resignation': '📝',
      'Help': '🆘', 'Asset Requests': '💻'
    };

    // Role tab switcher
    document.querySelectorAll('.frontendspec-role-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.frontendspec-role-tab').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentRole = btn.dataset.role;
        currentModule = null;
        renderSidebar(currentRole);
        showEmptyState();
      });
    });

    // Initial render
    renderSidebar('ceo');

    function renderSidebar(role) {
      const list = document.getElementById('frontendspecSidebarList');
      const data = frontendSpecDatabase[role];
      if (!list || !data) return;
      const modules = Object.keys(data);
      list.innerHTML = modules.map((mod, i) => {
        const icon = moduleIcons[mod] || '📄';
        const spec = data[mod];
        const count = 8; // Always 8 visual sections per screen
        return `<div class="frontendspec-nav-item" data-module="${mod}">
          <span class="nav-icon">${icon}</span>
          <span>${mod}</span>
          <span class="nav-count">${count}</span>
        </div>`;
      }).join('');
      list.querySelectorAll('.frontendspec-nav-item').forEach(item => {
        item.addEventListener('click', () => {
          list.querySelectorAll('.frontendspec-nav-item').forEach(n => n.classList.remove('active'));
          item.classList.add('active');
          currentModule = item.dataset.module;
          renderSpec(currentRole, currentModule);
        });
      });
    }

    function showEmptyState() {
      document.getElementById('frontendspecEmpty').style.display = 'flex';
      ['fspecWireframe', 'fspecComponents', 'fspecTokens', 'fspecStates', 'fspecInteractions', 'fspecFormFields', 'fspecResponsive', 'fspecBuildNotes']
        .forEach(id => { const el = document.getElementById(id); if (el) el.style.display = 'none'; });
      document.getElementById('frontendspecWsTitle').textContent = 'Frontend Specification';
      document.getElementById('frontendspecBreadcrumb').textContent = 'Select a screen from the left panel';
      const badge = document.getElementById('frontendspecWsRoleBadge');
      if (badge) { badge.textContent = ''; badge.style.cssText = ''; }
    }

    function renderSpec(role, moduleName) {
      const data = frontendSpecDatabase[role];
      if (!data || !data[moduleName]) return;
      const spec = data[moduleName];
      const rc = roleColors[role];

      document.getElementById('frontendspecBreadcrumb').textContent = roleLabels[role] + ' \u2192 ' + moduleName;
      document.getElementById('frontendspecWsTitle').textContent = (moduleIcons[moduleName] || '\ud83d\udcc4') + ' ' + moduleName;
      const badge = document.getElementById('frontendspecWsRoleBadge');
      badge.textContent = roleLabels[role];
      badge.style.color = rc.color;
      badge.style.borderColor = rc.border;
      badge.style.background = rc.bg;

      document.getElementById('frontendspecEmpty').style.display = 'none';

      renderWireframe(spec.wireframe, role);
      renderComponents(spec.components || []);
      renderTokens(spec.tokens || {});
      renderStates(spec.states || []);
      renderInteractions(spec.interactions || []);
      renderFormFields(spec.formFields || []);
      renderResponsive(spec.responsive || []);
      renderBuildNotes(spec.buildNotes || []);
    }

    // Section 1: Screen Layout Wireframe
    function renderWireframe(wf, role) {
      const sec = document.getElementById('fspecWireframe');
      const body = document.getElementById('fspecWireframeBody');
      if (!wf) { sec.style.display = 'none'; return; }
      sec.style.display = 'block';

      let gridStyle = '';
      if (wf.gridTemplate) {
        gridStyle = `style="grid-template: ${wf.gridTemplate.replace(/\n/g, ' ').replace(/"/g, "'")};"`;
      } else {
        gridStyle = `style="grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));"`;
      }

      // Dynamically define brand theme variables based on role for an incredibly premium cohesive look
      let colorStyle = '';
      if (role === 'ceo') {
        colorStyle = `--wf-bg: hsla(45,100%,55%,0.05); --wf-border: hsla(45,100%,55%,0.3); --wf-text: hsl(45,100%,80%); --wf-bg-hover: hsla(45,100%,55%,0.12); --wf-shadow: hsla(45,100%,55%,0.2);`;
      } else if (role === 'hr') {
        colorStyle = `--wf-bg: hsla(0,80%,60%,0.05); --wf-border: hsla(0,80%,60%,0.3); --wf-text: hsl(0,80%,80%); --wf-bg-hover: hsla(0,80%,60%,0.12); --wf-shadow: hsla(0,80%,60%,0.2);`;
      } else if (role === 'tl') {
        colorStyle = `--wf-bg: hsla(210,80%,55%,0.05); --wf-border: hsla(210,80%,55%,0.3); --wf-text: hsl(210,80%,80%); --wf-bg-hover: hsla(210,80%,55%,0.12); --wf-shadow: hsla(210,80%,55%,0.2);`;
      } else if (role === 'emp') {
        colorStyle = `--wf-bg: hsla(150,70%,45%,0.05); --wf-border: hsla(150,70%,45%,0.3); --wf-text: hsl(150,70%,75%); --wf-bg-hover: hsla(150,70%,45%,0.12); --wf-shadow: hsla(150,70%,45%,0.2);`;
      }

      let zonesHtml = (wf.zones || []).map(z => `
        <div class="wireframe-zone-box" style="${wf.gridTemplate ? 'grid-area: ' + z.area + ';' : ''}">
          <div class="zone-header">
            <span class="zone-label">${z.label}</span>
            <span class="zone-type-badge">${z.type}</span>
          </div>
          <div class="zone-note">${z.note}</div>
          <div class="zone-grid-area-badge">grid-area: ${z.area}</div>
        </div>
      `).join('');

      body.innerHTML = `
        <div class="wireframe-preview-container" style="${colorStyle}">
          <div class="wireframe-info"><strong>Layout Pattern:</strong> ${wf.description}</div>
          <div class="wireframe-grid-visual" ${gridStyle}>
            ${zonesHtml}
          </div>
        </div>
      `;
    }

    // Section 2: Component Architecture
    function renderComponents(components) {
      const sec = document.getElementById('fspecComponents');
      const body = document.getElementById('fspecComponentsBody');
      if (!components.length) { sec.style.display = 'none'; return; }
      sec.style.display = 'block';

      // ── RENDER DYNAMIC COMPONENT TREE DIAGRAM ──
      let treeHtml = '';
      const rootComp = components.find(c => c.type === 'Page');
      if (rootComp) {
        function buildTreeText(comp, prefix = '', isLast = true) {
          const branch = prefix ? (isLast ? '└── ' : '├── ') : '';
          let str = `<div class="tree-branch-line">${prefix}${branch}<span class="tree-node-name">&lt;${comp.name} /&gt;</span> <span class="tree-node-type-badge">${comp.type}</span></div>`;

          const childNames = comp.children || [];
          childNames.forEach((cName, idx) => {
            const cleanName = cName.split(' ')[0]; // Handle "KpiCard x4" -> "KpiCard"
            const isChildLast = idx === childNames.length - 1;
            const nextPrefix = prefix + (prefix ? (isLast ? '    ' : '│   ') : '');

            const childObj = components.find(item => item.name === cleanName);
            if (childObj) {
              str += buildTreeText(childObj, nextPrefix, isChildLast);
            } else {
              const childBranch = isChildLast ? '└── ' : '├── ';
              str += `<div class="tree-branch-line">${nextPrefix}${childBranch}<span class="tree-node-leaf-name">&lt;${cName} /&gt;</span></div>`;
            }
          });
          return str;
        }

        treeHtml = `
          <div class="comp-tree-container" style="margin-bottom: 20px;">
            <div class="comp-tree-title">📐 Diagrammatic React Component Tree</div>
            <div class="comp-tree-body">
              ${buildTreeText(rootComp, '', true)}
            </div>
          </div>
        `;
      }

      // Render default component detail cards
      let cardsHtml = components.map(c => {
        let hooksHtml = (c.hooks || []).map(h => `<span class="comp-arch-chip">${h}</span>`).join(' ');
        let propsHtml = (c.props || []).map(p => `<span class="comp-arch-chip">${p}</span>`).join(' ');
        let childrenHtml = (c.children || []).map(ch => `<span class="comp-arch-chip">${ch}</span>`).join(' ');

        return `
          <div class="comp-arch-card">
            <div class="comp-arch-header">
              <span class="comp-arch-name">&lt;${c.name} /&gt;</span>
              <span class="comp-arch-type">${c.type}</span>
            </div>
            <div class="comp-arch-file">📄 ${c.file}</div>
            <div class="comp-arch-meta-grid">
              ${c.props && c.props.length ? `<div class="comp-arch-meta-item"><strong>Props / Interface</strong><div>${propsHtml}</div></div>` : ''}
              ${c.hooks && c.hooks.length ? `<div class="comp-arch-meta-item"><strong>Hooks &amp; Mutations</strong><div>${hooksHtml}</div></div>` : ''}
              ${c.children && c.children.length ? `<div class="comp-arch-meta-item"><strong>Children Components</strong><div>${childrenHtml}</div></div>` : ''}
            </div>
          </div>
        `;
      }).join('');

      body.innerHTML = treeHtml + cardsHtml;
    }

    // Section 3: Design Tokens
    function renderTokens(tokens) {
      const sec = document.getElementById('fspecTokens');
      const body = document.getElementById('fspecTokensBody');
      if (!tokens.colors && !tokens.typography && !tokens.spacing) { sec.style.display = 'none'; return; }
      sec.style.display = 'block';

      let colorsHtml = (tokens.colors || []).map(t => {
        let parts = t.split(':');
        let varName = (parts[0] || '').trim();
        let varVal = (parts[1] || '').trim();
        return `
          <div class="token-color-item">
            <div class="token-color-swatch" style="background: ${varVal || '#fff'}"></div>
            <div class="token-color-info">
              <span class="token-color-var">${varName}</span>
              <span class="token-color-val">${varVal}</span>
            </div>
          </div>
        `;
      }).join('');

      // ── RENDER LIVE TYPOGRAPHY TOKEN SAMPLES ──
      let typographyHtml = (tokens.typography || []).map(t => {
        let size = '13px';
        let weight = '400';
        let textTransform = 'none';
        let letterSpacing = 'normal';
        let previewText = 'Live Design Preview';

        if (t.toLowerCase().includes('px')) {
          const match = t.match(/(\d+)px/);
          if (match) size = match[1] + 'px';
        }
        if (t.toLowerCase().includes('weight')) {
          const match = t.match(/(\d+)\s*weight/);
          if (match) weight = match[1];
        } else {
          const match = t.match(/\b([3-9]00)\b/);
          if (match) weight = match[1];
        }
        if (t.toLowerCase().includes('uppercase')) {
          textTransform = 'uppercase';
          previewText = 'UPPERCASE PREVIEW';
        }
        if (t.toLowerCase().includes('letter-spacing')) {
          const match = t.match(/letter-spacing:\s*([0-9.]+\s*[a-z%]+)/);
          if (match) letterSpacing = match[1];
        }

        const label = t.split(':')[0] || 'Text';
        if (label.toLowerCase().includes('kpi') || label.toLowerCase().includes('gross') || label.toLowerCase().includes('value') || label.toLowerCase().includes('ctc') || label.toLowerCase().includes('payroll')) {
          previewText = '₹85,250.00';
        } else if (label.toLowerCase().includes('header') || label.toLowerCase().includes('title') || label.toLowerCase().includes('heading')) {
          previewText = 'Visual Page Header';
        } else if (label.toLowerCase().includes('tab') || label.toLowerCase().includes('chip') || label.toLowerCase().includes('label')) {
          previewText = 'ACTIVE PRESENCE';
        }

        return `
          <div class="token-generic-item">
            <div class="token-typography-label">${t}</div>
            <div class="token-typography-preview" style="font-size: ${size}; font-weight: ${weight}; text-transform: ${textTransform}; letter-spacing: ${letterSpacing}; color: var(--text); padding-top: 4px; font-family: 'Inter', sans-serif;">
              ${previewText}
            </div>
          </div>
        `;
      }).join('');

      let spacingHtml = (tokens.spacing || []).map(t => `
        <div class="token-generic-item">${t}</div>
      `).join('');

      body.innerHTML = `
        <div class="token-grid">
          <div class="token-col">
            <div class="token-col-title">\ud83c\udfa8 Color Palette</div>
            ${colorsHtml || '<div class="token-generic-item">No color tokens defined</div>'}
          </div>
          <div class="token-col">
            <div class="token-col-title">\ud83d\udcdd Typography Scale</div>
            ${typographyHtml || '<div class="token-generic-item">No typography tokens defined</div>'}
          </div>
          <div class="token-col">
            <div class="token-col-title">\u2194\ufe0f Spacing &amp; Layout</div>
            ${spacingHtml || '<div class="token-generic-item">No spacing tokens defined</div>'}
          </div>
        </div>
      `;
    }

    // Section 4: States & Loading
    function renderStates(states) {
      const sec = document.getElementById('fspecStates');
      const body = document.getElementById('fspecStatesBody');
      if (!states.length) { sec.style.display = 'none'; return; }
      sec.style.display = 'block';

      body.innerHTML = states.map((s, idx) => `
        <div class="state-card">
          <div class="state-icon-box">${idx + 1}</div>
          <div class="state-info">
            <div class="state-title-line">
              <span class="state-comp-name">&lt;${s.component} /&gt;</span>
              <span class="state-badge">${s.state}</span>
            </div>
            <div class="state-visual">${s.visual}</div>
          </div>
        </div>
      `).join('');
    }

    // Section 5: Interactions & Animations
    function renderInteractions(interactions) {
      const sec = document.getElementById('fspecInteractions');
      const body = document.getElementById('fspecInteractionsBody');
      if (!interactions.length) { sec.style.display = 'none'; return; }
      sec.style.display = 'block';

      body.innerHTML = interactions.map(i => `
        <div class="interaction-card">
          <div class="interaction-trigger">${i.trigger}</div>
          <div class="interaction-details">
            <div class="interaction-detail-box">
              <strong>Animation Spec</strong>
              <span class="interaction-flow-arrow">${i.animation}</span>
            </div>
            <div class="interaction-detail-box">
              <strong>Expected Behavior</strong>
              <div>${i.behavior}</div>
            </div>
          </div>
        </div>
      `).join('');
    }

    // Section 6: Form Fields & Validation
    function renderFormFields(fields) {
      const sec = document.getElementById('fspecFormFields');
      const body = document.getElementById('fspecFormFieldsBody');
      if (!fields.length) { sec.style.display = 'none'; return; }
      sec.style.display = 'block';

      let rows = fields.map(f => `
        <tr>
          <td class="form-field-name">${f.name}</td>
          <td><span class="form-field-type">${f.type}</span></td>
          <td><span class="form-field-val">${f.validation}</span></td>
          <td>${f.placeholder || '-'}</td>
          <td>${f.options && f.options.length ? f.options.map(o => `<span class="comp-arch-chip">${o}</span>`).join(' ') : '-'}</td>
        </tr>
      `).join('');

      body.innerHTML = `
        <table class="form-fields-table">
          <thead>
            <tr>
              <th>Field Key</th>
              <th>Control Type</th>
              <th>Zod Validation Rules</th>
              <th>Placeholder Spec</th>
              <th>Options / Config</th>
            </tr>
          </thead>
          <tbody>
            ${rows}
          </tbody>
        </table>
      `;
    }

    // Section 7: Responsive Breakpoints
    function renderResponsive(responsive) {
      const sec = document.getElementById('fspecResponsive');
      const body = document.getElementById('fspecResponsiveBody');
      if (!responsive.length) { sec.style.display = 'none'; return; }
      sec.style.display = 'block';

      body.innerHTML = responsive.map(r => `
        <div class="responsive-card">
          <div class="responsive-bp">\ud83d\udcf1 ${r.bp}</div>
          <div class="responsive-layout-desc">${r.layout}</div>
        </div>
      `).join('');
    }

    // Section 8: Build Notes & Patterns
    function renderBuildNotes(notes) {
      const sec = document.getElementById('fspecBuildNotes');
      const body = document.getElementById('fspecBuildNotesBody');
      if (!notes.length) { sec.style.display = 'none'; return; }
      sec.style.display = 'block';

      body.innerHTML = notes.map(n => `
        <div class="build-note-item">
          <span class="build-note-icon">\u2714\ufe0f</span>
          <span>${n}</span>
        </div>
      `).join('');
    }

  }
})();
