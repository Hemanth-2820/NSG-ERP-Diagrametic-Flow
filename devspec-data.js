/**
 * NSG ERP — Developer Specification Database
 * Complete technical spec for all 4 roles × 46 sidebar categories.
 * Used by the Dev Spec tab to render Figma-style developer blueprints.
 */

const devSpecDatabase = {

  /* ═══════════════════════════════════════════
     ROLE: CEO / ADMIN  (11 categories)
  ═══════════════════════════════════════════ */
  ceo: {

    "Dashboard": {
      uiComponents: [
        { name: "KPI Metrics Card Grid", type: "Card Grid (4 cols)", props: "total_employees, monthly_payroll_cost, active_projects, open_escalations — each with trend indicator (↑↓)" },
        { name: "Pending Approvals Queue", type: "List Table", props: "columns: type, requested_by, department, submitted_at, [Approve] [Reject] action buttons" },
        { name: "SLA Failsafe Monitor Bar", type: "Progress Bar List", props: "request_id, type, hours_remaining (color: green>24h, amber<24h, red<4h), escalation_level" },
        { name: "Escalation Alert Panel", type: "Alert Banner Stack", props: "severity badge (CRITICAL/HIGH/MEDIUM), source_module, triggered_at, link_to_record CTA" },
        { name: "Global Top Search Bar", type: "Search Input + Dropdown", props: "searches employees, payslips, projects, tasks — shows categorised results with jump-to link" },
        { name: "Notification Bell", type: "Icon Button + Overlay Panel", props: "unread_count badge, notification list (type, message, time, mark_read action)" },
        { name: "Attendance Heatmap Widget", type: "Heatmap Grid", props: "date × department matrix, color coded by attendance %" }
      ],
      dbSchema: [
        { table: "kpi_snapshots", fields: ["id", "snapshot_date", "total_headcount", "monthly_payroll_cost", "active_projects", "open_escalations", "created_at"], types: ["PK", "DATE", "INT", "DECIMAL(12,2)", "INT", "INT", "DATETIME"] },
        { table: "escalation_queue", fields: ["id", "source_module", "source_record_id", "triggered_by", "triggered_at", "severity", "status", "assigned_to", "resolved_at"], types: ["PK", "VARCHAR(50)", "INT", "FK→users", "DATETIME", "ENUM(CRITICAL,HIGH,MEDIUM)", "ENUM(OPEN,RESOLVED)", "FK→users", "DATETIME"] },
        { table: "notifications", fields: ["id", "user_id", "type", "message", "link", "is_read", "created_at"], types: ["PK", "FK→users", "VARCHAR(50)", "TEXT", "VARCHAR(255)", "BOOL", "DATETIME"] }
      ],
      apiEndpoints: [
        { method: "GET", route: "/api/ceo/dashboard/kpis", desc: "Fetch live KPI snapshot — headcount, payroll cost, active projects, open escalations" },
        { method: "GET", route: "/api/ceo/dashboard/pending-approvals", desc: "All items awaiting CEO sign-off, sorted by urgency" },
        { method: "GET", route: "/api/ceo/dashboard/escalations?status=OPEN", desc: "Open escalations from all modules, sorted by severity" },
        { method: "POST", route: "/api/approvals/bulk-action", desc: "Bulk approve/reject multiple queued items. Body: { ids[], action: 'approve'|'reject', reason? }" },
        { method: "GET", route: "/api/notifications/:userId", desc: "Fetch notification feed for logged-in CEO" },
        { method: "PATCH", route: "/api/notifications/:id/read", desc: "Mark a single notification as read" }
      ],
      connections: [
        { from: "CEO Dashboard", to: "Payroll → Finance", label: "Pending Approvals pulls payroll checker tasks", dir: "incoming" },
        { from: "TL Approvals → 48h Failsafe", to: "CEO Dashboard", label: "Auto-escalates unresolved TL items to CEO escalation panel after 48h", dir: "incoming" },
        { from: "CEO Dashboard", to: "Reports → All Reports", label: "KPI metric cards source data from aggregated reports engine", dir: "outgoing" },
        { from: "HR → Grievance SLA", to: "CEO Dashboard", label: "Unresolved grievances >5 days appear in CEO escalation panel", dir: "incoming" },
        { from: "CEO Dashboard → Bulk Approve", to: "Payroll, Leave, Budget modules", label: "CEO bulk sign-off commits status changes to all target modules simultaneously", dir: "outgoing" }
      ],
      permissions: [
        { action: "View KPI Metrics", ceo: "✅ Full", hr: "❌", tl: "❌", emp: "❌" },
        { action: "View All Escalations", ceo: "✅ Full", hr: "Own Dept", tl: "Own Team", emp: "❌" },
        { action: "Bulk Approve Actions", ceo: "✅ Full", hr: "❌", tl: "❌", emp: "❌" },
        { action: "View Payroll Pending", ceo: "✅ Full", hr: "❌", tl: "❌", emp: "❌" },
        { action: "Dismiss Escalation", ceo: "✅ Full", hr: "❌", tl: "❌", emp: "❌" }
      ]
    },

    "Company Setup": {
      uiComponents: [
        { name: "Company Profile Form", type: "Multi-section Form", props: "company_name, logo_upload, GST_number, CIN, registered_address, financial_year_start, default_currency" },
        { name: "Departments Tree Manager", type: "Tree View + CRUD Panel", props: "dept_name, dept_code, parent_dept (nesting up to 3 levels), dept_head (FK→users), is_active toggle" },
        { name: "Designations List", type: "Table + Inline Edit", props: "designation_name, grade_level, department, reports_to (FK→designations), is_active" },
        { name: "Working Hours Config", type: "Form + Shift Cards", props: "shift_name, start_time, end_time, grace_minutes (late), work_days (multi-select), is_default toggle" },
        { name: "Holiday Calendar Upload", type: "Calendar View + CSV Import", props: "holiday_date, holiday_name, holiday_type (national/optional), applicable_states[]" }
      ],
      dbSchema: [
        { table: "company_profile", fields: ["id", "name", "logo_url", "gst_number", "cin", "registered_address", "financial_year_start", "default_currency", "updated_by", "updated_at"], types: ["PK", "VARCHAR(255)", "VARCHAR(500)", "VARCHAR(20)", "VARCHAR(25)", "TEXT", "TINYINT(1-12)", "VARCHAR(5)", "FK→users", "DATETIME"] },
        { table: "departments", fields: ["id", "name", "code", "parent_id", "dept_head_id", "is_active", "created_at"], types: ["PK", "VARCHAR(100)", "VARCHAR(20)", "FK→departments", "FK→users", "BOOL", "DATETIME"] },
        { table: "designations", fields: ["id", "name", "grade_level", "department_id", "reports_to_id", "is_active"], types: ["PK", "VARCHAR(100)", "TINYINT", "FK→departments", "FK→designations", "BOOL"] },
        { table: "shifts", fields: ["id", "name", "start_time", "end_time", "grace_minutes", "work_days", "is_default", "is_active"], types: ["PK", "VARCHAR(50)", "TIME", "TIME", "TINYINT", "JSON[]", "BOOL", "BOOL"] },
        { table: "holidays", fields: ["id", "holiday_date", "name", "type", "applicable_states", "created_by"], types: ["PK", "DATE", "VARCHAR(100)", "ENUM(national,optional)", "JSON[]", "FK→users"] }
      ],
      apiEndpoints: [
        { method: "GET", route: "/api/company/profile", desc: "Fetch company profile details" },
        { method: "PUT", route: "/api/company/profile", desc: "Update company profile. Writes audit log entry automatically." },
        { method: "GET", route: "/api/company/departments", desc: "Fetch full department tree with nested children" },
        { method: "POST", route: "/api/company/departments", desc: "Create new department node. Body: { name, code, parent_id?, dept_head_id }" },
        { method: "PUT", route: "/api/company/departments/:id", desc: "Update department. Also cascades RBAC permission re-evaluation." },
        { method: "DELETE", route: "/api/company/departments/:id", desc: "Soft-delete department. Blocked if active employees are assigned." },
        { method: "GET", route: "/api/company/shifts", desc: "Fetch all shift configurations" },
        { method: "POST", route: "/api/company/shifts", desc: "Create new shift configuration" },
        { method: "GET", route: "/api/company/holidays?year=YYYY", desc: "Fetch holiday calendar for a given year" },
        { method: "POST", route: "/api/company/holidays/import", desc: "Bulk import holidays from CSV file" }
      ],
      connections: [
        { from: "Company Setup → Departments", to: "HR → Add Employee", label: "Dept list populates department dropdown in employee creation form", dir: "outgoing" },
        { from: "Company Setup → Shifts", to: "Attendance Module", label: "Shift timings define grace periods, punch-in windows, and OT thresholds", dir: "outgoing" },
        { from: "Company Setup → Holiday Calendar", to: "Leave Module + Payroll", label: "Holidays auto-excluded from LOP deductions and available leave balance calculations", dir: "outgoing" },
        { from: "Company Setup → Designations", to: "RBAC → People → Roles", label: "Designation hierarchy defines approval routing paths and reporting chains", dir: "outgoing" }
      ],
      permissions: [
        { action: "View Company Profile", ceo: "✅ Full", hr: "✅ Read-only", tl: "❌", emp: "❌" },
        { action: "Edit Company Profile", ceo: "✅ Full", hr: "❌", tl: "❌", emp: "❌" },
        { action: "Add/Edit Department", ceo: "✅ Full", hr: "❌", tl: "❌", emp: "❌" },
        { action: "Configure Shifts", ceo: "✅ Full", hr: "✅ Partial", tl: "❌", emp: "❌" },
        { action: "Upload Holiday Calendar", ceo: "✅ Full", hr: "✅ Full", tl: "❌", emp: "❌" }
      ]
    },

    "People": {
      uiComponents: [
        { name: "All Employees Directory", type: "Data Table + Search + Filters", props: "emp_id, name, department, designation, email, status(active/inactive), join_date — with export CSV button" },
        { name: "Add Employee Wizard", type: "Multi-step Form (5 steps)", props: "Step1: Personal Info | Step2: Job Details | Step3: Bank Details | Step4: Documents Upload | Step5: Role Assignment" },
        { name: "RBAC Role & Permissions Panel", type: "Role Matrix Table + Toggle Switches", props: "permission_group, module, can_view, can_edit, can_approve, can_export — per role" },
        { name: "Delegation Settings Form", type: "Form + Date Picker", props: "delegator (FK→users), delegate (FK→users), from_date, to_date, scope (ALL/specific module list[])" }
      ],
      dbSchema: [
        { table: "employees", fields: ["id", "emp_id", "user_id", "department_id", "designation_id", "manager_id", "employment_type", "join_date", "status", "probation_end_date", "created_by"], types: ["PK", "VARCHAR(20) UNIQUE", "FK→users", "FK→departments", "FK→designations", "FK→employees", "ENUM(full_time,part_time,contract)", "DATE", "ENUM(active,inactive,on_notice)", "DATE", "FK→users"] },
        { table: "rbac_permissions", fields: ["id", "role", "module", "can_view", "can_edit", "can_approve", "can_export"], types: ["PK", "ENUM(ceo,hr,tl,emp)", "VARCHAR(50)", "BOOL", "BOOL", "BOOL", "BOOL"] },
        { table: "delegations", fields: ["id", "delegator_id", "delegate_id", "from_date", "to_date", "scope_modules", "is_active", "created_by"], types: ["PK", "FK→users", "FK→users", "DATE", "DATE", "JSON[]", "BOOL", "FK→users"] }
      ],
      apiEndpoints: [
        { method: "GET", route: "/api/employees?dept=&status=&search=", desc: "Fetch paginated employee directory with filters" },
        { method: "POST", route: "/api/employees", desc: "Create new employee. Triggers welcome email + temp password generation automatically." },
        { method: "GET", route: "/api/employees/:id", desc: "Fetch single employee full profile" },
        { method: "PUT", route: "/api/employees/:id/role", desc: "Update employee RBAC role assignment. Logs change in audit trail." },
        { method: "GET", route: "/api/rbac/permissions/:role", desc: "Fetch all permission settings for a given role" },
        { method: "PUT", route: "/api/rbac/permissions/:role", desc: "Update permission matrix for a role. CEO-only endpoint." },
        { method: "POST", route: "/api/delegations", desc: "Create a delegation rule. Body: { delegator_id, delegate_id, from_date, to_date, scope_modules[] }" }
      ],
      connections: [
        { from: "People → Add Employee", to: "HR → Onboarding → Checklist", label: "Creating employee auto-triggers onboarding checklist assignment", dir: "outgoing" },
        { from: "People → RBAC Roles", to: "All Modules (system-wide)", label: "Role assignment controls what sidebar items are visible and editable across the entire ERP", dir: "outgoing" },
        { from: "People → Delegation Settings", to: "Approvals Module (all roles)", label: "Active delegation gives delegate user proxy approval rights within defined scope and date range", dir: "outgoing" },
        { from: "HR → Recruitment → Offer Accepted", to: "People → Add Employee", label: "Accepted offer letter auto-populates the Add Employee form with candidate data", dir: "incoming" }
      ],
      permissions: [
        { action: "View All Employees", ceo: "✅ Full", hr: "✅ Full", tl: "Own Team", emp: "❌" },
        { action: "Add Employee", ceo: "✅ Full", hr: "✅ Full", tl: "❌", emp: "❌" },
        { action: "Edit RBAC Permissions", ceo: "✅ Full", hr: "❌", tl: "❌", emp: "❌" },
        { action: "Set Delegation", ceo: "✅ Full", hr: "❌", tl: "❌", emp: "❌" },
        { action: "Deactivate Employee", ceo: "✅ Full", hr: "✅ Full", tl: "❌", emp: "❌" }
      ]
    },

    "Finance": {
      uiComponents: [
        { name: "Salary Structure Builder", type: "Form + Component Table", props: "structure_name, components[]: {name, type(fixed/variable/statutory), calculation_type(flat/% of basic), value, is_taxable, is_visible_on_payslip}" },
        { name: "Budget Requests Inbox", type: "List Table + Action Buttons", props: "request_id, requested_by, dept, amount, purpose, status, [Approve] [Reject] [Request Info]" },
        { name: "Payroll Summary Dashboard", type: "Summary Cards + Data Table", props: "month_selector, total_gross, total_deductions, total_net, employee_count — drill-down table per employee" },
        { name: "Statutory Compliance Tracker", type: "Checklist Cards + Status Chips", props: "PF/ESIC/PT/TDS — due_date, filing_status(pending/filed/overdue), challan_amount, upload_proof" },
        { name: "Predictive BI Cost Chart", type: "Line Chart + Forecast Panel", props: "12-month payroll trend, projected_cost next 3 months factoring proposed increments, attrition_risk heatmap by dept" }
      ],
      dbSchema: [
        { table: "salary_structures", fields: ["id", "name", "department_id", "is_default", "components", "created_by", "created_at"], types: ["PK", "VARCHAR(100)", "FK→departments", "BOOL", "JSON[]", "FK→users", "DATETIME"] },
        { table: "salary_components", fields: ["id", "structure_id", "name", "type", "calc_type", "value", "is_taxable", "is_payslip_visible"], types: ["PK", "FK→salary_structures", "VARCHAR(100)", "ENUM(fixed,variable,statutory)", "ENUM(flat,percentage)", "DECIMAL(10,2)", "BOOL", "BOOL"] },
        { table: "budget_requests", fields: ["id", "dept_id", "requested_by", "amount", "purpose", "status", "ceo_comment", "approved_at", "created_at"], types: ["PK", "FK→departments", "FK→users", "DECIMAL(12,2)", "TEXT", "ENUM(pending,approved,rejected)", "TEXT", "DATETIME", "DATETIME"] },
        { table: "statutory_filings", fields: ["id", "type", "period", "due_date", "challan_amount", "status", "filed_by", "filed_at", "proof_url"], types: ["PK", "ENUM(PF,ESIC,PT,TDS)", "VARCHAR(10)", "DATE", "DECIMAL(12,2)", "ENUM(pending,filed,overdue)", "FK→users", "DATETIME", "VARCHAR(500)"] }
      ],
      apiEndpoints: [
        { method: "GET", route: "/api/finance/salary-structures", desc: "Fetch all salary structure templates" },
        { method: "POST", route: "/api/finance/salary-structures", desc: "Create new salary structure. Body: { name, department_id, components[] }" },
        { method: "GET", route: "/api/finance/budget-requests?status=pending", desc: "Fetch pending budget approval requests for CEO" },
        { method: "POST", route: "/api/finance/budget-requests/:id/approve", desc: "CEO approves a budget request. Body: { comment? }" },
        { method: "GET", route: "/api/finance/payroll-summary?month=MM&year=YYYY", desc: "Fetch payroll cost summary for a given month" },
        { method: "GET", route: "/api/finance/statutory-compliance", desc: "Fetch statutory filing status for current and past 3 months" },
        { method: "GET", route: "/api/finance/bi/cost-forecast", desc: "Fetch 3-month payroll cost forecast with attrition risk data" }
      ],
      connections: [
        { from: "Finance → Salary Structures", to: "HR → Payroll → Run Payroll", label: "Salary structure assigned to employee defines gross salary computation formula", dir: "outgoing" },
        { from: "Finance → Budget Approvals", to: "TL → Projects → Budget Status", label: "Approved budget allocations reflect in TL project budget ceiling", dir: "outgoing" },
        { from: "HR → Payroll (Maker)", to: "Finance → Payroll Summary (Checker)", label: "HR-compiled payroll ledger awaits CEO finance checker sign-off before bank release", dir: "incoming" },
        { from: "Finance → Statutory Compliance", to: "External: PF/ESIC/TDS Portals", label: "Filing challans are submitted to government portals and proof stored internally", dir: "outgoing" },
        { from: "HR → Appraisals → Approved Increments", to: "Finance → Salary Structures", label: "Approved appraisal increments automatically update base salary in the assigned structure", dir: "incoming" }
      ],
      permissions: [
        { action: "View Salary Structures", ceo: "✅ Full", hr: "✅ Full", tl: "❌", emp: "❌" },
        { action: "Create/Edit Salary Structure", ceo: "✅ Full", hr: "❌", tl: "❌", emp: "❌" },
        { action: "Approve Budget Requests", ceo: "✅ Full", hr: "❌", tl: "❌", emp: "❌" },
        { action: "View Payroll Summary", ceo: "✅ Full", hr: "✅ Own Run", tl: "❌", emp: "❌" },
        { action: "View Statutory Compliance", ceo: "✅ Full", hr: "✅ Full", tl: "❌", emp: "❌" },
        { action: "View BI Forecast", ceo: "✅ Full", hr: "❌", tl: "❌", emp: "❌" }
      ]
    },

    "Approvals": {
      uiComponents: [
        { name: "Unified Approvals Inbox", type: "Tabbed Table (Payroll | Budget | Resignation | Policy)", props: "request_type, requestee, dept, submitted_at, urgency_badge, [Approve] [Reject] [View Details]" },
        { name: "Approval Detail Drawer", type: "Slide-out Side Panel", props: "full request details, audit trail of previous actions, comment box, approve/reject CTA" },
        { name: "Bulk Action Toolbar", type: "Checkbox Table + Action Bar", props: "select_all, selected_count, [Bulk Approve] [Bulk Reject] with confirmation modal" },
        { name: "Policy Change Reviewer", type: "Diff Viewer Panel", props: "old_value vs new_value highlighted diff, proposed_by, effective_date, [Approve] [Reject]" }
      ],
      dbSchema: [
        { table: "approval_requests", fields: ["id", "type", "source_module", "source_record_id", "requested_by", "submitted_at", "status", "actioned_by", "actioned_at", "comment", "escalation_level"], types: ["PK", "ENUM(payroll,budget,resignation,policy,leave,expense)", "VARCHAR(50)", "INT", "FK→users", "DATETIME", "ENUM(pending,approved,rejected,escalated)", "FK→users", "DATETIME", "TEXT", "TINYINT"] }
      ],
      apiEndpoints: [
        { method: "GET", route: "/api/approvals?type=&status=pending", desc: "Fetch CEO approval inbox filtered by type" },
        { method: "POST", route: "/api/approvals/:id/approve", desc: "Approve a request. Triggers downstream status update in source module." },
        { method: "POST", route: "/api/approvals/:id/reject", desc: "Reject with mandatory comment. Body: { comment }" },
        { method: "POST", route: "/api/approvals/bulk", desc: "Bulk approve/reject. Body: { ids[], action, comment? }" },
        { method: "GET", route: "/api/approvals/:id/audit-trail", desc: "Fetch full action history for a specific approval record" }
      ],
      connections: [
        { from: "HR → Payroll (Maker Submission)", to: "CEO Approvals → Payroll Approve", label: "HR-locked payroll file lands in CEO approvals inbox as a checker task", dir: "incoming" },
        { from: "TL → Projects → Budget Request", to: "CEO Approvals → Budget Requests", label: "TL budget overrun or new resource request flows to CEO approvals", dir: "incoming" },
        { from: "Employee → Resignation → Submit", to: "CEO Approvals → Resignation Approvals", label: "Resignation with early relieving request escalates to CEO for approval", dir: "incoming" },
        { from: "CEO Approvals → Approved", to: "Source Module (Payroll/Budget/HR Exits)", label: "Approval confirmation commits status change and triggers downstream automation", dir: "outgoing" }
      ],
      permissions: [
        { action: "View Approval Inbox", ceo: "✅ Full", hr: "Own Requests", tl: "Own Requests", emp: "❌" },
        { action: "Approve/Reject Payroll", ceo: "✅ Checker Only", hr: "❌", tl: "❌", emp: "❌" },
        { action: "Approve Resignations", ceo: "✅ Full", hr: "✅ Partial", tl: "❌", emp: "❌" },
        { action: "Bulk Approve", ceo: "✅ Full", hr: "❌", tl: "❌", emp: "❌" }
      ]
    },

    "Projects": {
      uiComponents: [
        { name: "All Projects List", type: "Card Grid / Table Toggle", props: "project_name, client, dept, status_badge(active/completed/on_hold), budget_used%, start_date, deadline, TL_assigned" },
        { name: "Project Sign-Off Panel", type: "Form + Milestone Checklist", props: "milestone_list with completion checkboxes, client_sign_off_upload, CEO_digital_sign, invoice_generation_trigger" },
        { name: "Sprint Overview Dashboard", type: "Kanban Columns (role: read-only for CEO)", props: "columns: To Do | In Progress | In Review | Done — with story point counters and velocity chart" }
      ],
      dbSchema: [
        { table: "projects", fields: ["id", "name", "client", "department_id", "tl_id", "budget", "budget_used", "status", "start_date", "deadline", "ceo_signoff_at", "created_at"], types: ["PK", "VARCHAR(200)", "VARCHAR(200)", "FK→departments", "FK→users", "DECIMAL(12,2)", "DECIMAL(12,2)", "ENUM(active,completed,on_hold,cancelled)", "DATE", "DATE", "DATETIME", "DATETIME"] },
        { table: "project_milestones", fields: ["id", "project_id", "title", "due_date", "status", "completed_at"], types: ["PK", "FK→projects", "VARCHAR(200)", "DATE", "ENUM(pending,completed,overdue)", "DATETIME"] }
      ],
      apiEndpoints: [
        { method: "GET", route: "/api/projects?status=&dept=", desc: "Fetch all projects with status filters" },
        { method: "GET", route: "/api/projects/:id/milestones", desc: "Fetch milestone checklist for a project" },
        { method: "POST", route: "/api/projects/:id/signoff", desc: "CEO signs off project. Triggers invoice generation. Body: { signature_token, comment? }" },
        { method: "GET", route: "/api/projects/:id/sprints", desc: "Fetch sprint overview for a project (CEO read-only)" }
      ],
      connections: [
        { from: "CEO → Strategy & OKRs → Set Objectives", to: "Projects → Sprint Overview", label: "OKR objectives cascade as sprint parent goals visible in sprint planning", dir: "outgoing" },
        { from: "TL → Projects → Sprints & Milestones", to: "CEO → Projects → Sign-Off", label: "All milestones completed triggers CEO sign-off prompt", dir: "incoming" },
        { from: "CEO → Projects → Sign-Off", to: "Finance → Client Invoice Generation", label: "CEO sign-off auto-generates client invoice from approved billable hours", dir: "outgoing" },
        { from: "Employee → Timesheet → Logged Hours", to: "CEO → Projects → Budget Used %", label: "Billable hours logged against project update the budget_used in real-time", dir: "incoming" }
      ],
      permissions: [
        { action: "View All Projects", ceo: "✅ Full", hr: "❌", tl: "Own Projects", emp: "Own Tasks only" },
        { action: "Sign-Off Project", ceo: "✅ Full", hr: "❌", tl: "❌", emp: "❌" },
        { action: "View Sprint Board", ceo: "✅ Read-only", hr: "❌", tl: "✅ Full Edit", emp: "Own tasks" }
      ]
    },

    "Reports": {
      uiComponents: [
        { name: "Report Type Selector", type: "Tab Navigation", props: "tabs: Headcount | Payroll Cost | Attendance Summary | Leave Trends | Project Status | Attrition" },
        { name: "Filter Panel", type: "Collapsible Filter Bar", props: "date_range picker, department multi-select, designation filter, export format (PDF/CSV/XLSX)" },
        { name: "Chart Visualizer", type: "Line + Bar + Pie Charts (Chart.js)", props: "dynamic based on selected report type, with drill-down click events" },
        { name: "Data Table Preview", type: "Paginated Table", props: "column config per report type, sortable headers, row highlight on hover" },
        { name: "Export & Schedule Button", type: "Button + Modal", props: "download now or schedule recurring email delivery (daily/weekly/monthly)" }
      ],
      dbSchema: [
        { table: "report_schedules", fields: ["id", "report_type", "frequency", "recipients", "last_sent_at", "next_send_at", "created_by"], types: ["PK", "VARCHAR(50)", "ENUM(daily,weekly,monthly)", "JSON[]", "DATETIME", "DATETIME", "FK→users"] },
        { table: "report_exports", fields: ["id", "report_type", "parameters", "export_format", "generated_by", "generated_at", "file_url"], types: ["PK", "VARCHAR(50)", "JSON", "ENUM(PDF,CSV,XLSX)", "FK→users", "DATETIME", "VARCHAR(500)"] }
      ],
      apiEndpoints: [
        { method: "GET", route: "/api/reports/headcount?dept=&from=&to=", desc: "Headcount report with joining and exit trends" },
        { method: "GET", route: "/api/reports/payroll-cost?month=&year=", desc: "Monthly payroll cost breakdown by department" },
        { method: "GET", route: "/api/reports/attendance-summary?from=&to=&dept=", desc: "Attendance % summary across departments" },
        { method: "GET", route: "/api/reports/leave-trends?year=", desc: "Leave utilisation trends by type and department" },
        { method: "POST", route: "/api/reports/export", desc: "Generate and download report. Body: { type, params, format }" },
        { method: "POST", route: "/api/reports/schedule", desc: "Schedule recurring report email. Body: { type, frequency, recipients[] }" }
      ],
      connections: [
        { from: "Reports → Payroll Cost", to: "Finance → Payroll Summary", label: "Data sourced from monthly payroll run records", dir: "incoming" },
        { from: "Reports → Attendance Summary", to: "Attendance Module → attendance_logs", label: "Aggregated from daily punch-in/out records", dir: "incoming" },
        { from: "Reports → Leave Trends", to: "Leave Module → leave_requests", label: "Aggregated from approved/rejected leave records", dir: "incoming" },
        { from: "Reports → Headcount", to: "People → employees table", label: "Headcount sourced from employee status and joining dates", dir: "incoming" }
      ],
      permissions: [
        { action: "View Headcount Report", ceo: "✅ Full", hr: "✅ Full", tl: "Own Dept", emp: "❌" },
        { action: "View Payroll Cost Report", ceo: "✅ Full", hr: "✅ Full", tl: "❌", emp: "❌" },
        { action: "Export All Reports", ceo: "✅ Full", hr: "✅ Partial", tl: "Own Dept", emp: "❌" },
        { action: "Schedule Report Emails", ceo: "✅ Full", hr: "✅ Full", tl: "❌", emp: "❌" }
      ]
    },

    "Settings": {
      uiComponents: [
        { name: "RBAC Permissions Matrix Editor", type: "Editable Grid Table", props: "rows: modules, cols: roles — toggle switches for view/edit/approve/export per cell" },
        { name: "Audit Logs Viewer", type: "Searchable Immutable Table", props: "timestamp, user_id, user_name, action_type, module, old_value, new_value, ip_address — NO delete/edit buttons" },
        { name: "Notification Rules Configurator", type: "Rule Cards + Toggle", props: "event_trigger, notification_type(email/in-app/whatsapp), recipient_role, delay_minutes" },
        { name: "System Config Panel", type: "Key-Value Form", props: "session_timeout_minutes, max_login_attempts, otp_expiry_seconds, payroll_cutoff_day, leave_accrual_day" },
        { name: "External Audit Portal Access Manager", type: "User Table + Invite Form", props: "auditor_email, access_scope(TDS_records/PF_filings/payslips), valid_from, valid_to, [Revoke Access]" }
      ],
      dbSchema: [
        { table: "audit_logs", fields: ["id", "user_id", "action_type", "module", "record_id", "old_value", "new_value", "ip_address", "created_at"], types: ["PK", "FK→users", "VARCHAR(50)", "VARCHAR(50)", "INT", "JSON", "JSON", "VARCHAR(45)", "DATETIME"] },
        { table: "system_config", fields: ["key", "value", "updated_by", "updated_at"], types: ["VARCHAR(100) PK", "TEXT", "FK→users", "DATETIME"] },
        { table: "notification_rules", fields: ["id", "event_trigger", "channel", "recipient_role", "delay_minutes", "is_active"], types: ["PK", "VARCHAR(100)", "ENUM(email,in_app,whatsapp)", "ENUM(ceo,hr,tl,emp)", "TINYINT", "BOOL"] },
        { table: "external_auditors", fields: ["id", "email", "access_scope", "valid_from", "valid_to", "invited_by", "is_active"], types: ["PK", "VARCHAR(255)", "JSON[]", "DATE", "DATE", "FK→users", "BOOL"] }
      ],
      apiEndpoints: [
        { method: "GET", route: "/api/settings/audit-logs?module=&user=&from=&to=", desc: "Fetch immutable audit log entries. No write endpoints — append-only." },
        { method: "GET", route: "/api/settings/system-config", desc: "Fetch all system configuration key-value pairs" },
        { method: "PUT", route: "/api/settings/system-config", desc: "Update system config. CEO-only. Each change creates an audit_log entry." },
        { method: "GET", route: "/api/settings/notification-rules", desc: "Fetch all notification rules" },
        { method: "PUT", route: "/api/settings/notification-rules/:id", desc: "Enable/disable or update a notification rule" },
        { method: "POST", route: "/api/settings/external-auditors/invite", desc: "Invite external auditor with scoped read-only access" },
        { method: "DELETE", route: "/api/settings/external-auditors/:id/revoke", desc: "Revoke external auditor access immediately" }
      ],
      connections: [
        { from: "Settings → RBAC", to: "All Modules (system-wide)", label: "RBAC matrix changes immediately affect visible sidebar items and API access for all users", dir: "outgoing" },
        { from: "All Modules (every action)", to: "Settings → Audit Logs", label: "Every create/update/delete action across the entire ERP appends an immutable record here", dir: "incoming" },
        { from: "Settings → Notification Rules", to: "All Approval Flows", label: "Notification delivery for leave, payroll, expense approvals is governed by rules set here", dir: "outgoing" }
      ],
      permissions: [
        { action: "View Audit Logs", ceo: "✅ Full", hr: "Own Module Logs", tl: "❌", emp: "❌" },
        { action: "Edit System Config", ceo: "✅ Full", hr: "❌", tl: "❌", emp: "❌" },
        { action: "Edit RBAC Matrix", ceo: "✅ Full", hr: "❌", tl: "❌", emp: "❌" },
        { action: "Invite External Auditor", ceo: "✅ Full", hr: "❌", tl: "❌", emp: "❌" },
        { action: "Configure Notifications", ceo: "✅ Full", hr: "✅ Partial", tl: "❌", emp: "❌" }
      ]
    },

    "Announcements": {
      uiComponents: [
        { name: "Compose Announcement Form", type: "Rich Text Editor + Target Selector", props: "title, body (WYSIWYG), target_scope (ALL / dept_ids[] / designation_ids[]), priority(normal/urgent), schedule_at?" },
        { name: "Read Receipt Tracker", type: "Table + Progress Bar", props: "announcement_id, total_recipients, read_count, unread_list (employee names), % read progress bar" },
        { name: "Announcements History Feed", type: "Card Feed List", props: "title, posted_at, posted_by, target_scope, read_receipt_summary, [View Details]" }
      ],
      dbSchema: [
        { table: "announcements", fields: ["id", "title", "body", "target_scope", "priority", "scheduled_at", "published_at", "created_by"], types: ["PK", "VARCHAR(255)", "TEXT", "JSON(all/dept_ids[]/desig_ids[])", "ENUM(normal,urgent)", "DATETIME", "DATETIME", "FK→users"] },
        { table: "announcement_receipts", fields: ["id", "announcement_id", "user_id", "read_at"], types: ["PK", "FK→announcements", "FK→users", "DATETIME"] }
      ],
      apiEndpoints: [
        { method: "POST", route: "/api/announcements", desc: "Create and publish announcement. Body: { title, body, target_scope, priority, scheduled_at? }" },
        { method: "GET", route: "/api/announcements", desc: "Fetch all announcements (CEO sees all; employees see only targeted ones)" },
        { method: "GET", route: "/api/announcements/:id/receipts", desc: "Fetch read receipt data — who read, who hasn't" },
        { method: "POST", route: "/api/announcements/:id/read", desc: "Mark announcement as read by logged-in user" }
      ],
      connections: [
        { from: "CEO → Announcements → Publish", to: "Employee Dashboard → Notifications", label: "Push notification dispatched to all targeted employees' dashboards and email", dir: "outgoing" },
        { from: "CEO → Announcements → Read Receipts", to: "Audit Logs", label: "Read receipt tracking logged per user per announcement", dir: "outgoing" }
      ],
      permissions: [
        { action: "Post Announcement", ceo: "✅ Full", hr: "✅ Dept-scoped", tl: "✅ Team-scoped", emp: "❌" },
        { action: "View All Announcements", ceo: "✅ Full", hr: "Own + Targeted", tl: "Targeted only", emp: "Targeted only" },
        { action: "View Read Receipts", ceo: "✅ Full", hr: "Own Posts", tl: "Own Posts", emp: "❌" }
      ]
    },

    "Strategy & OKRs": {
      uiComponents: [
        { name: "OKR Creation Form", type: "Nested Form", props: "objective_title, description, key_results[]: {title, target_value, unit, owner_id, due_date}" },
        { name: "OKR Progress Board", type: "Card Grid with Progress Bars", props: "objective_title, overall_progress%, key_results with individual progress bars, status badge(on_track/at_risk/behind)" },
        { name: "OKR → Sprint Cascade Mapper", type: "Drag-and-Drop Link Panel", props: "link OKR key_result to TL sprint goals — shows cascade status and linked sprint IDs" },
        { name: "Milestones Board", type: "Kanban (Q1/Q2/Q3/Q4 columns)", props: "milestone cards with completion status, linked OKR, owner, due_date" }
      ],
      dbSchema: [
        { table: "okr_objectives", fields: ["id", "title", "description", "quarter", "year", "owner_id", "status", "created_at"], types: ["PK", "VARCHAR(255)", "TEXT", "TINYINT(1-4)", "YEAR", "FK→users", "ENUM(on_track,at_risk,behind,completed)", "DATETIME"] },
        { table: "okr_key_results", fields: ["id", "objective_id", "title", "target_value", "current_value", "unit", "owner_id", "due_date"], types: ["PK", "FK→okr_objectives", "VARCHAR(255)", "DECIMAL(10,2)", "DECIMAL(10,2)", "VARCHAR(50)", "FK→users", "DATE"] },
        { table: "okr_sprint_links", fields: ["id", "key_result_id", "sprint_id", "linked_by", "linked_at"], types: ["PK", "FK→okr_key_results", "FK→sprints", "FK→users", "DATETIME"] }
      ],
      apiEndpoints: [
        { method: "GET", route: "/api/okrs?quarter=&year=", desc: "Fetch all OKRs with progress for selected quarter" },
        { method: "POST", route: "/api/okrs", desc: "Create new OKR with key results. Body: { title, description, quarter, year, key_results[] }" },
        { method: "PUT", route: "/api/okrs/key-results/:id/progress", desc: "Update key result progress. Body: { current_value }" },
        { method: "POST", route: "/api/okrs/cascade", desc: "Link a key result to a TL sprint. Body: { key_result_id, sprint_id }" }
      ],
      connections: [
        { from: "CEO → Strategy & OKRs → Key Results", to: "TL → Projects → Sprint Planning", label: "OKR key results cascade as parent sprint goals visible in TL sprint creation form", dir: "outgoing" },
        { from: "TL → Projects → Sprint Completion", to: "CEO → OKRs → Progress Board", label: "Sprint story point completions automatically update linked key result progress %", dir: "incoming" }
      ],
      permissions: [
        { action: "Create OKRs", ceo: "✅ Full", hr: "❌", tl: "❌", emp: "❌" },
        { action: "View OKR Board", ceo: "✅ Full", hr: "✅ Read-only", tl: "✅ Linked KRs only", emp: "❌" },
        { action: "Update KR Progress", ceo: "✅ Full", hr: "❌", tl: "✅ Own KRs", emp: "❌" },
        { action: "Link OKR to Sprint", ceo: "✅ Full", hr: "❌", tl: "✅ Own sprints", emp: "❌" }
      ]
    },

    "Messaging & Meet": {
      uiComponents: [
        { name: "Direct Messages Panel", type: "Chat UI (WhatsApp-style)", props: "contact_list (filtered by RBAC), message_thread, message_input, file_attach, emoji picker, read_receipt ticks" },
        { name: "Department Chat Rooms", type: "Channel List + Chat Window", props: "auto-created per department, member list auto-synced with HR employee data, pinned messages, @mentions" },
        { name: "Video Call Center", type: "WebRTC Room Launcher", props: "create_room, room_name, invite_members_selector, join_link (guest token for external), start_video, mute, screen_share" },
        { name: "Meeting Recordings Archive", type: "Table List", props: "meeting_name, date, duration, participants, recording_url (access-controlled), [Download]" }
      ],
      dbSchema: [
        { table: "chat_messages", fields: ["id", "room_id", "sender_id", "message", "attachment_url", "is_read", "sent_at"], types: ["PK", "FK→chat_rooms", "FK→users", "TEXT", "VARCHAR(500)", "BOOL", "DATETIME"] },
        { table: "chat_rooms", fields: ["id", "name", "type", "department_id", "created_by", "is_active"], types: ["PK", "VARCHAR(100)", "ENUM(direct,department,group)", "FK→departments", "FK→users", "BOOL"] },
        { table: "video_sessions", fields: ["id", "room_name", "host_id", "start_time", "end_time", "participants", "recording_url", "guest_token"], types: ["PK", "VARCHAR(100)", "FK→users", "DATETIME", "DATETIME", "JSON[]", "VARCHAR(500)", "VARCHAR(100)"] }
      ],
      apiEndpoints: [
        { method: "GET", route: "/api/chat/rooms", desc: "Fetch all accessible chat rooms for logged-in user" },
        { method: "GET", route: "/api/chat/rooms/:id/messages?cursor=", desc: "Fetch paginated chat messages with cursor-based pagination" },
        { method: "POST", route: "/api/chat/rooms/:id/messages", desc: "Send a message. Body: { message, attachment_url? }" },
        { method: "POST", route: "/api/video/sessions", desc: "Create new video session. Returns room_url and guest_token." },
        { method: "GET", route: "/api/video/sessions/:id/recording", desc: "Fetch recording URL (access-controlled by role)" }
      ],
      connections: [
        { from: "CEO → Messaging", to: "HR → Messaging", label: "Cross-role direct messages and department rooms are shared channels", dir: "bidirectional" },
        { from: "TL → Video Call → Standup", to: "TL → Projects → Sprint Board", label: "1-click standup launch directly from active sprint dashboard", dir: "incoming" },
        { from: "HR → Messaging → ATS Interview Room", to: "HR → Recruitment → Candidates", label: "Interview video room token auto-generated and linked to candidate record", dir: "outgoing" }
      ],
      permissions: [
        { action: "Send Direct Messages", ceo: "✅ All users", hr: "✅ All users", tl: "✅ Own team", emp: "✅ Own team" },
        { action: "Create Department Room", ceo: "✅ Full", hr: "✅ Own dept", tl: "❌", emp: "❌" },
        { action: "Start Video Call", ceo: "✅ Full", hr: "✅ Full", tl: "✅ Full", emp: "✅ Full" },
        { action: "Invite External Guest", ceo: "✅ Full", hr: "✅ Full", tl: "✅ Full", emp: "❌" },
        { action: "Access Recordings", ceo: "✅ All", hr: "✅ HR rooms", tl: "✅ Own rooms", emp: "❌" }
      ]
    }
  },

  /* ═══════════════════════════════════════════
     ROLE: HR MANAGER  (13 categories)
  ═══════════════════════════════════════════ */
  hr: {

    "Dashboard": {
      uiComponents: [
        { name: "HR Action Overview Cards", type: "Summary Card Row", props: "open_onboardings, pending_exits, active_recruitments, unresolved_grievances — with SLA countdown badges" },
        { name: "New Joiners This Month", type: "Mini Table", props: "name, joining_date, department, onboarding_status badge, [View Checklist]" },
        { name: "Upcoming Exits List", type: "Mini Table", props: "name, last_working_day, notice_period_days_remaining, fnf_status badge" },
        { name: "Grievance SLA Watchdog", type: "Alert List", props: "ticket_id, employee, days_open, SLA_status(within/breached), [Resolve] CTA — red border if breached" }
      ],
      dbSchema: [
        { table: "hr_dashboard_summary", fields: ["id", "snapshot_date", "open_onboardings", "pending_exits", "active_recruitments", "unresolved_grievances"], types: ["PK", "DATE", "INT", "INT", "INT", "INT"] }
      ],
      apiEndpoints: [
        { method: "GET", route: "/api/hr/dashboard/summary", desc: "Fetch HR dashboard action counts and SLA watchdog items" },
        { method: "GET", route: "/api/hr/dashboard/new-joiners?month=&year=", desc: "Fetch employees joining this month with onboarding status" },
        { method: "GET", route: "/api/hr/dashboard/upcoming-exits?days=30", desc: "Fetch employees whose last working day is within N days" },
        { method: "GET", route: "/api/hr/dashboard/grievances?status=unresolved", desc: "Fetch open grievance tickets with SLA countdown" }
      ],
      connections: [
        { from: "HR Dashboard → Grievance Watchdog", to: "CEO Dashboard → Escalations", label: "Grievances >5 days unresolved automatically appear in CEO escalation panel", dir: "outgoing" },
        { from: "HR → Recruitment → New Hire", to: "HR Dashboard → New Joiners", label: "Newly hired employees appear in New Joiners widget on joining date", dir: "incoming" },
        { from: "Employee → Resignation → Submitted", to: "HR Dashboard → Upcoming Exits", label: "Accepted resignations with confirmed LWD appear in exits widget", dir: "incoming" }
      ],
      permissions: [
        { action: "View HR Dashboard", ceo: "✅ Summary only", hr: "✅ Full", tl: "❌", emp: "❌" },
        { action: "View Grievance Watchdog", ceo: "✅ Escalated only", hr: "✅ Full", tl: "❌", emp: "❌" }
      ]
    },

    "Recruitment": {
      uiComponents: [
        { name: "Candidate ATS Pipeline Board", type: "Kanban (Applied → Screening → Interview → Offer → Joined)", props: "candidate_name, role, source, stage_badge, days_in_stage, [Move Stage] [Reject]" },
        { name: "Interview Schedule Calendar", type: "Calendar View + Scheduling Form", props: "candidate_id, interviewer_id (TL), date_time, mode(in-person/video), video_link(auto-generated WebRTC token)" },
        { name: "Offer Letter Generator", type: "Template Editor + Form", props: "template_selector, fill_fields: {name, designation, dept, salary, joining_date, CTC_breakup}, digital_sign, send_via_email" },
        { name: "Rejection Pipeline", type: "Filtered List", props: "rejected candidates with rejection_reason, [Reconsider] option within 30 days" }
      ],
      dbSchema: [
        { table: "candidates", fields: ["id", "name", "email", "phone", "role_applied", "source", "resume_url", "current_stage", "created_at"], types: ["PK", "VARCHAR(100)", "VARCHAR(255)", "VARCHAR(20)", "VARCHAR(100)", "ENUM(referral,job_board,linkedin,direct)", "VARCHAR(500)", "ENUM(applied,screening,interview,offer,joined,rejected)", "DATETIME"] },
        { table: "interview_schedules", fields: ["id", "candidate_id", "interviewer_id", "scheduled_at", "mode", "video_room_token", "feedback", "outcome"], types: ["PK", "FK→candidates", "FK→users", "DATETIME", "ENUM(in_person,video)", "VARCHAR(100)", "TEXT", "ENUM(pending,pass,fail)"] },
        { table: "offer_letters", fields: ["id", "candidate_id", "template_id", "offer_data", "status", "sent_at", "accepted_at", "signed_url"], types: ["PK", "FK→candidates", "FK→offer_templates", "JSON", "ENUM(draft,sent,accepted,rejected)", "DATETIME", "DATETIME", "VARCHAR(500)"] }
      ],
      apiEndpoints: [
        { method: "GET", route: "/api/recruitment/candidates?stage=", desc: "Fetch candidates filtered by pipeline stage" },
        { method: "POST", route: "/api/recruitment/candidates", desc: "Add new candidate. Body: { name, email, role_applied, source, resume_url }" },
        { method: "PUT", route: "/api/recruitment/candidates/:id/stage", desc: "Move candidate to next pipeline stage. Body: { stage, notes? }" },
        { method: "POST", route: "/api/recruitment/interviews", desc: "Schedule interview. Auto-generates WebRTC token if mode=video. Body: { candidate_id, interviewer_id, scheduled_at, mode }" },
        { method: "POST", route: "/api/recruitment/offer-letters", desc: "Generate and send offer letter. Body: { candidate_id, template_id, offer_data }" },
        { method: "POST", route: "/api/recruitment/candidates/:id/convert-to-employee", desc: "Convert accepted candidate to employee record. Triggers onboarding checklist." }
      ],
      connections: [
        { from: "HR → Recruitment → Interview Schedule", to: "TL → Tasks → Interviewer Assignment", label: "Scheduled interview appears as a task in the assigned TL's task list", dir: "outgoing" },
        { from: "HR → Recruitment → Offer Accepted", to: "People → Add Employee", label: "Auto-populates employee creation form with candidate data on offer acceptance", dir: "outgoing" },
        { from: "HR → Recruitment → Video Interview", to: "Messaging & Meet → Video Sessions", label: "Interview WebRTC room created and token stored in video_sessions table", dir: "outgoing" },
        { from: "HR → Recruitment → Offer Letter → Salary", to: "Finance → Salary Structures", label: "CTC in offer letter references CEO-defined salary structure", dir: "incoming" }
      ],
      permissions: [
        { action: "View Candidate Pipeline", ceo: "✅ Read-only", hr: "✅ Full", tl: "Interviewer only", emp: "❌" },
        { action: "Add/Move Candidates", ceo: "❌", hr: "✅ Full", tl: "❌", emp: "❌" },
        { action: "Send Offer Letter", ceo: "✅ Full", hr: "✅ Full", tl: "❌", emp: "❌" },
        { action: "Convert to Employee", ceo: "✅ Full", hr: "✅ Full", tl: "❌", emp: "❌" }
      ]
    },

    "Employees": {
      uiComponents: [
        { name: "Employee Registry Table", type: "Data Table + Filters + Export", props: "emp_id, photo, name, dept, designation, email, status, join_date — searchable, sortable, exportable CSV" },
        { name: "Employee Profile Card", type: "Detailed Profile Page", props: "personal info, job info, bank details (masked), documents vault, attendance summary, leave balance, payroll history tabs" },
        { name: "Documents Vault", type: "File Manager Grid", props: "document_type, file_name, upload_date, status(verified/pending), [View] [Download] — malware-scanned on upload" },
        { name: "Probation Tracker", type: "List with countdown", props: "employee_name, joining_date, probation_end_date, days_remaining, L&D_completion status, [Confirm] [Extend] [Terminate]" }
      ],
      dbSchema: [
        { table: "employee_documents", fields: ["id", "employee_id", "doc_type", "file_url", "uploaded_at", "verified_by", "verified_at", "status"], types: ["PK", "FK→employees", "ENUM(pan,aadhaar,degree,bank_proof,offer_letter)", "VARCHAR(500)", "DATETIME", "FK→users", "DATETIME", "ENUM(pending,verified,rejected)"] },
        { table: "probation_records", fields: ["id", "employee_id", "start_date", "end_date", "status", "extended_to", "actioned_by", "notes"], types: ["PK", "FK→employees", "DATE", "DATE", "ENUM(ongoing,confirmed,extended,terminated)", "DATE", "FK→users", "TEXT"] }
      ],
      apiEndpoints: [
        { method: "GET", route: "/api/employees", desc: "Fetch employee directory with filters" },
        { method: "GET", route: "/api/employees/:id/documents", desc: "Fetch all documents for an employee" },
        { method: "POST", route: "/api/employees/:id/documents", desc: "Upload a document. Triggers malware scan. Body: multipart/form-data {doc_type, file}" },
        { method: "PUT", route: "/api/employees/:id/documents/:docId/verify", desc: "Mark document as verified. Body: { status: 'verified'|'rejected', notes? }" },
        { method: "GET", route: "/api/hr/probation?status=ongoing", desc: "Fetch employees currently on probation" },
        { method: "POST", route: "/api/hr/probation/:id/action", desc: "Confirm, extend, or terminate probation. Body: { action, extended_to?, notes }" }
      ],
      connections: [
        { from: "HR → Employees → Probation Confirm", to: "HR → Learning & L&D → Training Completion", label: "L&D module completion status is prerequisite for enabling the Confirm Probation button", dir: "incoming" },
        { from: "HR → Employees → Documents Vault", to: "Payroll → TDS Declarations", label: "Investment proof documents uploaded here are referenced during TDS calculation", dir: "outgoing" },
        { from: "Recruitment → Candidate Converted", to: "HR → Employees → New Record", label: "New employee record created automatically from converted candidate data", dir: "incoming" }
      ],
      permissions: [
        { action: "View Employee List", ceo: "✅ Full", hr: "✅ Full", tl: "Own Team", emp: "❌" },
        { action: "View Employee Profile", ceo: "✅ Full", hr: "✅ Full", tl: "Own Team (no salary)", emp: "Own Profile" },
        { action: "Verify Documents", ceo: "❌", hr: "✅ Full", tl: "❌", emp: "❌" },
        { action: "Confirm/Extend Probation", ceo: "✅ Full", hr: "✅ Full", tl: "❌", emp: "❌" }
      ]
    },

    "Onboarding": {
      uiComponents: [
        { name: "Onboarding Checklist Template Builder", type: "Drag-and-Drop Task List Editor", props: "task_name, assigned_to_role, due_on_day (relative to joining date), is_mandatory, requires_e_sign" },
        { name: "Active Onboardings Board", type: "Card Grid per New Joiner", props: "employee_name, joining_date, tasks_completed/total progress bar, next_pending_task, [View Full Checklist]" },
        { name: "Pending Items Tracker", type: "Filtered Table", props: "employee, task_name, assigned_to, due_date, days_overdue — sortable by overdue severity" },
        { name: "E-Signature Portal", type: "PDF Viewer + DocuSign/Adobe Integration", props: "document_name, signatory, status(pending/signed/expired), [Resend Request]" }
      ],
      dbSchema: [
        { table: "onboarding_templates", fields: ["id", "name", "department_id", "tasks"], types: ["PK", "VARCHAR(100)", "FK→departments", "JSON[]"] },
        { table: "onboarding_instances", fields: ["id", "employee_id", "template_id", "started_at", "completed_at", "status"], types: ["PK", "FK→employees", "FK→onboarding_templates", "DATETIME", "DATETIME", "ENUM(in_progress,completed,overdue)"] },
        { table: "onboarding_tasks", fields: ["id", "instance_id", "task_name", "assigned_to", "due_date", "is_mandatory", "requires_esign", "completed_at", "status"], types: ["PK", "FK→onboarding_instances", "VARCHAR(200)", "FK→users", "DATE", "BOOL", "BOOL", "DATETIME", "ENUM(pending,completed,overdue)"] },
        { table: "esignature_requests", fields: ["id", "employee_id", "document_name", "document_url", "signed_url", "status", "sent_at", "signed_at"], types: ["PK", "FK→employees", "VARCHAR(200)", "VARCHAR(500)", "VARCHAR(500)", "ENUM(pending,signed,expired)", "DATETIME", "DATETIME"] }
      ],
      apiEndpoints: [
        { method: "POST", route: "/api/onboarding/instances", desc: "Create onboarding instance for a new employee. Auto-assigns tasks from template. Body: { employee_id, template_id }" },
        { method: "GET", route: "/api/onboarding/instances/:id", desc: "Fetch full checklist for a specific onboarding instance" },
        { method: "PUT", route: "/api/onboarding/tasks/:id/complete", desc: "Mark onboarding task as completed" },
        { method: "POST", route: "/api/onboarding/esign/send", desc: "Send e-sign request for a document. Body: { employee_id, document_name, document_url }" },
        { method: "GET", route: "/api/onboarding/pending", desc: "Fetch all pending/overdue onboarding tasks across all active instances" }
      ],
      connections: [
        { from: "Recruitment → Candidate → Converted to Employee", to: "HR → Onboarding → Auto Instance Created", label: "Employee creation auto-triggers onboarding checklist instance assignment", dir: "incoming" },
        { from: "Onboarding → All Tasks Completed", to: "People → Employee Status → Active", label: "Completing all mandatory tasks + e-signs unlocks full Employee ESS portal access", dir: "outgoing" },
        { from: "Onboarding → E-Signature", to: "Messaging & Meet → Email Delivery", label: "E-sign requests sent via email using notification engine", dir: "outgoing" }
      ],
      permissions: [
        { action: "Create Onboarding Template", ceo: "❌", hr: "✅ Full", tl: "❌", emp: "❌" },
        { action: "View Active Onboardings", ceo: "✅ Summary", hr: "✅ Full", tl: "❌", emp: "Own only" },
        { action: "Complete Onboarding Tasks", ceo: "❌", hr: "✅ Full", tl: "Assigned tasks", emp: "Own tasks" },
        { action: "Send E-Sign Requests", ceo: "❌", hr: "✅ Full", tl: "❌", emp: "❌" }
      ]
    },

    "Attendance": {
      uiComponents: [
        { name: "Attendance Register Table", type: "Date × Employee Grid", props: "rows: employees, cols: dates — cells show status badge (Present/Absent/WFH/Leave/Holiday) with punch times" },
        { name: "Exceptions Flagging List", type: "Filtered Alert Table", props: "employee, date, exception_type(late_arrival/missed_punchout/early_exit), clock_in, clock_out, [Raise Correction]" },
        { name: "Missed Punch Requests Inbox", type: "List with Approve/Reject", props: "employee, date, requested_time, reason, supporting_photo? — [Approve] [Reject]" },
        { name: "Shift Roster Manager", type: "Calendar + Assignment Table", props: "shift dropdown per employee per week, bulk assign option, conflict detection (overlapping shifts)" }
      ],
      dbSchema: [
        { table: "attendance_logs", fields: ["id", "employee_id", "date", "clock_in", "clock_out", "work_mode", "is_late", "gps_lat_in", "gps_lng_in", "gps_lat_out", "gps_lng_out", "exception_flag"], types: ["PK", "FK→employees", "DATE", "DATETIME", "DATETIME", "ENUM(office,wfh,field)", "BOOL", "DECIMAL(10,8)", "DECIMAL(11,8)", "DECIMAL(10,8)", "DECIMAL(11,8)", "ENUM(none,late,missed_punchout,early_exit)"] },
        { table: "attendance_corrections", fields: ["id", "employee_id", "correction_date", "requested_clock_in", "requested_clock_out", "reason", "photo_url", "status", "reviewed_by", "reviewed_at"], types: ["PK", "FK→employees", "DATE", "DATETIME", "DATETIME", "TEXT", "VARCHAR(500)", "ENUM(pending,approved,rejected)", "FK→users", "DATETIME"] }
      ],
      apiEndpoints: [
        { method: "GET", route: "/api/attendance?dept=&from=&to=", desc: "Fetch attendance register for a department and date range" },
        { method: "GET", route: "/api/attendance/exceptions?dept=&from=&to=", desc: "Fetch flagged attendance exceptions" },
        { method: "GET", route: "/api/attendance/corrections?status=pending", desc: "Fetch pending punch correction requests (post-TL approval)" },
        { method: "PUT", route: "/api/attendance/corrections/:id/approve", desc: "HR approves escalated punch correction. Updates attendance_log record." },
        { method: "POST", route: "/api/attendance/shift-assignments", desc: "Assign shift to employees. Body: { employee_ids[], shift_id, from_date, to_date }" }
      ],
      connections: [
        { from: "Employee → Attendance → Clock In/Out", to: "HR → Attendance → Register", label: "Every employee punch is recorded in attendance_logs and visible in HR register in real-time", dir: "incoming" },
        { from: "HR → Attendance → Approved Corrections", to: "Payroll → LOP Deductions", label: "Approved or rejected corrections update the attendance record used in payroll LOP calculation", dir: "outgoing" },
        { from: "Company Setup → Shifts", to: "HR → Attendance → Grace Calculation", label: "Grace period configured in shifts table determines what counts as 'late' in exception flagging", dir: "incoming" }
      ],
      permissions: [
        { action: "View Attendance Register", ceo: "✅ Summary", hr: "✅ Full All", tl: "Own Team", emp: "Own only" },
        { action: "Approve Punch Corrections", ceo: "✅ Full", hr: "✅ Full", tl: "✅ First-level", emp: "❌" },
        { action: "Assign Shifts", ceo: "❌", hr: "✅ Full", tl: "Suggest only", emp: "❌" }
      ]
    },

    "Leave": {
      uiComponents: [
        { name: "Leave Policy Configurator", type: "Form + Type Cards", props: "leave_type(CL/SL/EL/ML/PL), accrual_rule(monthly/yearly), max_balance, carryover_days, encashable_days, applicable_from_probation" },
        { name: "Leave Balances Table", type: "Employee × Leave Type Grid", props: "employee name, CL balance, SL balance, EL balance, used/total chips, [Manual Adjust] button (HR only)" },
        { name: "Leave Applications Inbox", type: "List with Detail Drawer", props: "employee, leave_type, from_date, to_date, days, reason, status badge, TL_approval_status, [Final Approve/Reject]" },
        { name: "Year-End Reset Panel", type: "Config Form + Preview", props: "lapse_types[], carryover_cap, encashment_calc_preview, [Execute Reset] button with confirmation modal" }
      ],
      dbSchema: [
        { table: "leave_policies", fields: ["id", "type", "accrual_rule", "max_balance", "carryover_days", "encashable_days", "applicable_after_probation", "is_active"], types: ["PK", "ENUM(CL,SL,EL,ML,PL,CompOff)", "ENUM(monthly,yearly,onetime)", "TINYINT", "TINYINT", "TINYINT", "BOOL", "BOOL"] },
        { table: "leave_balances", fields: ["id", "employee_id", "leave_type", "total_days", "used_days", "available_days", "year"], types: ["PK", "FK→employees", "VARCHAR(10)", "DECIMAL(5,1)", "DECIMAL(5,1)", "DECIMAL(5,1)", "YEAR"] },
        { table: "leave_requests", fields: ["id", "employee_id", "leave_type", "from_date", "to_date", "days", "reason", "status", "tl_approved_at", "hr_approved_at", "approved_by"], types: ["PK", "FK→employees", "VARCHAR(10)", "DATE", "DATE", "DECIMAL(5,1)", "TEXT", "ENUM(pending,tl_approved,hr_approved,rejected,cancelled)", "DATETIME", "DATETIME", "FK→users"] }
      ],
      apiEndpoints: [
        { method: "GET", route: "/api/leave/policies", desc: "Fetch all leave type policies" },
        { method: "PUT", route: "/api/leave/policies/:type", desc: "Update leave policy configuration. Sandboxed test before publish." },
        { method: "GET", route: "/api/leave/balances?employee_id=&year=", desc: "Fetch leave balance for employee" },
        { method: "GET", route: "/api/leave/requests?status=tl_approved", desc: "Fetch leave requests at HR approval stage" },
        { method: "POST", route: "/api/leave/requests/:id/hr-approve", desc: "HR approves TL-approved leave. Deducts from balance." },
        { method: "POST", route: "/api/leave/year-end-reset", desc: "Execute year-end leave reset. Body: { year, lapse_types[], carryover_cap }" }
      ],
      connections: [
        { from: "Employee → Leave → Apply", to: "TL → Approvals → Leave Requests", label: "Leave application routed to TL approval queue first", dir: "outgoing" },
        { from: "TL → Leave → Approved (>5 days)", to: "HR → Leave → Applications Inbox", label: "Leaves exceeding 5 days or escalated requests come to HR for co-approval", dir: "incoming" },
        { from: "HR → Leave → Approved Deductions", to: "Payroll → LOP Calculation", label: "Unpaid/LWP leaves approved here are factored into monthly payroll deductions", dir: "outgoing" },
        { from: "Company Setup → Holiday Calendar", to: "HR → Leave → Balance Calculation", label: "Public holidays are excluded from leave day counting during balance deductions", dir: "incoming" }
      ],
      permissions: [
        { action: "Configure Leave Policy", ceo: "✅ Full", hr: "✅ Full", tl: "❌", emp: "❌" },
        { action: "View All Balances", ceo: "✅ Full", hr: "✅ Full", tl: "Own team", emp: "Own only" },
        { action: "Approve Leave (HR stage)", ceo: "✅ Full", hr: "✅ Full", tl: "❌", emp: "❌" },
        { action: "Execute Year-End Reset", ceo: "✅ Full", hr: "✅ Full", tl: "❌", emp: "❌" }
      ]
    },

    "Payroll": {
      uiComponents: [
        { name: "Payroll Run Dashboard", type: "Stepper Wizard (5 steps)", props: "Step1: Lock Attendance | Step2: Apply Deductions | Step3: Review Ledger | Step4: Maker Sign-Off | Step5: Send to CEO Checker" },
        { name: "Employee Payslip Preview Table", type: "Data Table + Row Expand", props: "emp_id, name, gross, deductions_total, net — expand to see full CTC breakup" },
        { name: "Loans & Advances Manager", type: "Table + Issue Form", props: "employee, loan_amount, emi_amount, tenure_months, outstanding_balance, auto_deduct toggle" },
        { name: "Expense Claims Processor", type: "List with Review Action", props: "employee, claim_date, amount, category, receipt_preview, TL_approved badge, [Add to Payslip] [Reimburse Separately]" },
        { name: "TDS Declaration Viewer", type: "Table + Document Preview", props: "employee, declaration_type(80C/HRA/LIC), declared_amount, proof_status(pending/verified), impact_on_tds amount" }
      ],
      dbSchema: [
        { table: "payroll_runs", fields: ["id", "month", "year", "status", "maker_id", "maker_signed_at", "checker_id", "checker_signed_at", "bank_transfer_at"], types: ["PK", "TINYINT", "YEAR", "ENUM(draft,maker_signed,checker_approved,bank_transferred)", "FK→users", "DATETIME", "FK→users", "DATETIME", "DATETIME"] },
        { table: "payslips", fields: ["id", "payroll_run_id", "employee_id", "gross", "deductions", "net", "pdf_url", "delivered_at"], types: ["PK", "FK→payroll_runs", "FK→employees", "DECIMAL(12,2)", "JSON", "DECIMAL(12,2)", "VARCHAR(500)", "DATETIME"] },
        { table: "salary_loans", fields: ["id", "employee_id", "loan_amount", "emi_amount", "tenure", "disbursed_at", "outstanding_balance", "status"], types: ["PK", "FK→employees", "DECIMAL(10,2)", "DECIMAL(10,2)", "TINYINT", "DATETIME", "DECIMAL(10,2)", "ENUM(active,closed)"] },
        { table: "expense_claims", fields: ["id", "employee_id", "claim_date", "amount", "category", "receipt_url", "tl_approval", "hr_approval", "payroll_run_id", "status"], types: ["PK", "FK→employees", "DATE", "DECIMAL(10,2)", "VARCHAR(50)", "VARCHAR(500)", "ENUM(pending,approved,rejected)", "ENUM(pending,approved)", "FK→payroll_runs", "ENUM(pending,reimbursed,added_to_payslip)"] },
        { table: "tds_declarations", fields: ["id", "employee_id", "financial_year", "declaration_type", "declared_amount", "proof_url", "verified_by", "verified_at"], types: ["PK", "FK→employees", "VARCHAR(10)", "ENUM(80C,HRA,80D,LIC,NPS)", "DECIMAL(10,2)", "VARCHAR(500)", "FK→users", "DATETIME"] }
      ],
      apiEndpoints: [
        { method: "POST", route: "/api/payroll/runs", desc: "Initialize a new payroll run for a month. Body: { month, year }" },
        { method: "POST", route: "/api/payroll/runs/:id/lock-attendance", desc: "Lock attendance data for payroll computation. No further corrections after this." },
        { method: "POST", route: "/api/payroll/runs/:id/compute", desc: "Run salary computation engine — applies deductions, LOP, loans, TDS." },
        { method: "POST", route: "/api/payroll/runs/:id/maker-sign", desc: "HR maker signs off the payroll ledger. Sends to CEO checker queue." },
        { method: "GET", route: "/api/payroll/runs/:id/payslips", desc: "Fetch all computed payslips for a payroll run" },
        { method: "GET", route: "/api/payroll/loans?employee_id=&status=active", desc: "Fetch active salary loans/advances" },
        { method: "POST", route: "/api/payroll/tds-declarations/:id/verify", desc: "HR verifies TDS investment proof. Body: { status, notes? }" }
      ],
      connections: [
        { from: "Attendance Module → Daily Logs", to: "HR → Payroll → Lock Attendance Step", label: "Monthly attendance records are frozen into payroll run at the lock-attendance step", dir: "incoming" },
        { from: "Leave Module → Approved Leaves (LWP)", to: "HR → Payroll → Deduction Calculation", label: "Unpaid leave days are converted to per-day deduction amount in payroll compute", dir: "incoming" },
        { from: "HR → Payroll → Maker Sign-Off", to: "CEO → Approvals → Payroll Checker", label: "Signed payroll ledger appears in CEO Finance approvals inbox as checker task", dir: "outgoing" },
        { from: "CEO → Finance → Checker Approve", to: "HR → Payroll → Bank Transfer", label: "CEO approval unlocks bank file generation and payslip delivery", dir: "incoming" },
        { from: "HR → Payroll Self", to: "BLOCK: Cannot compute own payslip", label: "SECURITY: System blocks HR from computing or verifying their own salary record", dir: "self" },
        { from: "Finance → Salary Structures", to: "HR → Payroll → Gross Computation", label: "Employee salary structure template defines CTC components for gross calculation", dir: "incoming" }
      ],
      permissions: [
        { action: "Initialize Payroll Run", ceo: "❌", hr: "✅ Maker only", tl: "❌", emp: "❌" },
        { action: "Lock Attendance for Payroll", ceo: "❌", hr: "✅ Full", tl: "❌", emp: "❌" },
        { action: "Compute Payroll", ceo: "❌", hr: "✅ Maker only", tl: "❌", emp: "❌" },
        { action: "Maker Sign-Off", ceo: "❌", hr: "✅ (not own payslip)", tl: "❌", emp: "❌" },
        { action: "Checker Approve/Release", ceo: "✅ Only", hr: "❌", tl: "❌", emp: "❌" },
        { action: "View All Payslips", ceo: "✅ Full", hr: "✅ Full", tl: "❌", emp: "Own only" }
      ]
    },

    "Appraisals": {
      uiComponents: [
        { name: "Review Cycle Manager", type: "Config Form + Cycle Timeline", props: "cycle_name, review_period(annual/bi-annual/quarterly), start_date, end_date, self_assessment_deadline, tl_review_deadline" },
        { name: "TL Scorecard Collector", type: "Table + Status Chips", props: "employee, tl_name, scorecard_status(pending/submitted), [View Scorecard] [Send Reminder]" },
        { name: "Increment Proposal Builder", type: "Table + Edit Form", props: "employee, current_ctc, proposed_ctc, increment%, performance_band, effective_date — [Submit to CEO for Approval]" },
        { name: "Promotion Flow Tracker", type: "List + Approval Chain", props: "employee, current_designation, proposed_designation, TL_recommendation, HR_review, CEO_approval badge" }
      ],
      dbSchema: [
        { table: "appraisal_cycles", fields: ["id", "name", "period", "start_date", "end_date", "self_deadline", "tl_review_deadline", "status"], types: ["PK", "VARCHAR(100)", "ENUM(annual,bi_annual,quarterly)", "DATE", "DATE", "DATE", "DATE", "ENUM(draft,active,completed)"] },
        { table: "appraisal_scorecards", fields: ["id", "cycle_id", "employee_id", "reviewer_id", "performance_band", "ratings", "comments", "submitted_at"], types: ["PK", "FK→appraisal_cycles", "FK→employees", "FK→users", "ENUM(A,B,C,D)", "JSON", "TEXT", "DATETIME"] },
        { table: "increment_proposals", fields: ["id", "cycle_id", "employee_id", "current_ctc", "proposed_ctc", "increment_pct", "effective_date", "status", "approved_by"], types: ["PK", "FK→appraisal_cycles", "FK→employees", "DECIMAL(10,2)", "DECIMAL(10,2)", "DECIMAL(5,2)", "DATE", "ENUM(draft,pending_ceo,approved,rejected)", "FK→users"] }
      ],
      apiEndpoints: [
        { method: "POST", route: "/api/appraisals/cycles", desc: "Create new appraisal cycle. Body: { name, period, start_date, end_date, deadlines }" },
        { method: "GET", route: "/api/appraisals/scorecards?cycle_id=&status=pending", desc: "Fetch TL scorecards pending submission for a cycle" },
        { method: "POST", route: "/api/appraisals/increments", desc: "Submit increment proposals to CEO for budget approval. Body: { cycle_id, proposals[] }" },
        { method: "GET", route: "/api/appraisals/increments?cycle_id=&status=approved", desc: "Fetch CEO-approved increments to update payroll" }
      ],
      connections: [
        { from: "TL → Tasks → Performance Scorecards", to: "HR → Appraisals → Scorecard Collector", label: "TL submits performance ratings which HR consolidates into increment proposals", dir: "incoming" },
        { from: "HR → Appraisals → Increment Proposals", to: "CEO → Finance → Budget Approvals", label: "Proposed increments submitted to CEO for budget sign-off before payroll update", dir: "outgoing" },
        { from: "CEO → Approved Increments", to: "Finance → Salary Structures → Auto-Update", label: "Approved increments automatically update the employee's assigned salary structure", dir: "incoming" }
      ],
      permissions: [
        { action: "Create Appraisal Cycle", ceo: "❌", hr: "✅ Full", tl: "❌", emp: "❌" },
        { action: "Submit TL Scorecard", ceo: "❌", hr: "❌", tl: "✅ Own Team", emp: "❌" },
        { action: "Submit Increment Proposals", ceo: "❌", hr: "✅ Full", tl: "❌", emp: "❌" },
        { action: "Approve Increments", ceo: "✅ Full", hr: "❌", tl: "❌", emp: "❌" }
      ]
    },

    "Exits": {
      uiComponents: [
        { name: "Resignation Tracker", type: "List Table", props: "employee, submitted_date, last_working_day, notice_period_days, reason, status badge(pending_approval/in_notice/cleared)" },
        { name: "FnF Calculator", type: "Computation Form + Summary Table", props: "earned_salary_till_LWD, leave_encashment (EL days × per_day_salary), pending_reimbursements, loan_deductions, gratuity → net_fnf_amount" },
        { name: "Asset Return Checklist", type: "Checklist Items Table", props: "asset_name, serial_number, issued_date, return_status(pending/returned/damaged), [Mark Returned]" },
        { name: "NOC Generation", type: "Document Template + E-Sign", props: "auto-filled NOC template with employee details, last_date, HR_signature (digital), [Send to Employee]" }
      ],
      dbSchema: [
        { table: "resignations", fields: ["id", "employee_id", "submitted_at", "last_working_day", "notice_period_days", "reason", "status", "approved_by", "approved_at"], types: ["PK", "FK→employees", "DATETIME", "DATE", "TINYINT", "TEXT", "ENUM(pending,approved,early_relief_requested,completed)", "FK→users", "DATETIME"] },
        { table: "fnf_settlements", fields: ["id", "resignation_id", "earned_salary", "leave_encashment", "pending_reimbursements", "loan_deductions", "gratuity", "net_amount", "status", "paid_at"], types: ["PK", "FK→resignations", "DECIMAL(10,2)", "DECIMAL(10,2)", "DECIMAL(10,2)", "DECIMAL(10,2)", "DECIMAL(10,2)", "DECIMAL(10,2)", "ENUM(computed,approved,paid)", "DATETIME"] }
      ],
      apiEndpoints: [
        { method: "GET", route: "/api/hr/exits?status=", desc: "Fetch resignations filtered by status" },
        { method: "POST", route: "/api/hr/exits/:id/approve", desc: "Approve resignation and confirm LWD. Body: { last_working_day, comment? }" },
        { method: "POST", route: "/api/hr/fnf/:resignation_id/compute", desc: "Auto-compute FnF settlement figures" },
        { method: "POST", route: "/api/hr/exits/:id/noc-generate", desc: "Generate and dispatch NOC document via e-sign. Triggers employee portal access revocation on LWD." }
      ],
      connections: [
        { from: "Employee → Resignation → Submit", to: "HR → Exits → Resignation Tracker", label: "Submitted resignation appears in HR exits tracker for review and approval", dir: "incoming" },
        { from: "HR → Exits → FnF Calculator", to: "Payroll → Final Settlement Payslip", label: "Approved FnF amount processed as a special payroll run for the exit month", dir: "outgoing" },
        { from: "HR → Exits → Asset Return Checklist", to: "Employee → Asset Requests → Return NOC", label: "Assets listed here sync with the Asset Requests module return checklist", dir: "outgoing" },
        { from: "HR → Exits → NOC Generated + LWD", to: "System → Auto: Deactivate Login at 18:00", label: "NOC generation on LWD triggers automated employee account deactivation at 18:00", dir: "outgoing" }
      ],
      permissions: [
        { action: "View Resignation Tracker", ceo: "✅ Full", hr: "✅ Full", tl: "Own Team", emp: "Own only" },
        { action: "Approve Resignation", ceo: "✅ Full", hr: "✅ Full", tl: "❌", emp: "❌" },
        { action: "Compute FnF", ceo: "❌", hr: "✅ Full", tl: "❌", emp: "❌" },
        { action: "Generate NOC", ceo: "❌", hr: "✅ Full", tl: "❌", emp: "❌" }
      ]
    },

    "Reports": {
      uiComponents: [
        { name: "Report Selector", type: "Tab Navigation", props: "Headcount | Attrition | Payroll Summary | Leave Report | Compliance Report" },
        { name: "Attrition Report", type: "Chart + Table", props: "attrition_rate%, dept breakdown, voluntary_vs_involuntary chart, avg_tenure_months, top_exit_reasons word cloud" },
        { name: "Compliance Report Builder", type: "Form + Preview", props: "compliance_type(PF/ESIC/TDS), period_selector, auto-generated challan summary, [Export Signed PDF]" }
      ],
      dbSchema: [
        { table: "attrition_records", fields: ["id", "employee_id", "exit_date", "reason", "tenure_months", "department_id", "was_voluntary"], types: ["PK", "FK→employees", "DATE", "TEXT", "TINYINT", "FK→departments", "BOOL"] }
      ],
      apiEndpoints: [
        { method: "GET", route: "/api/hr/reports/attrition?from=&to=&dept=", desc: "Fetch attrition report data" },
        { method: "GET", route: "/api/hr/reports/headcount?as_of=", desc: "Headcount snapshot as of a given date" },
        { method: "GET", route: "/api/hr/reports/leave-utilization?year=&type=", desc: "Leave utilization report by type and department" },
        { method: "POST", route: "/api/hr/reports/compliance/export", desc: "Generate signed compliance PDF. Body: { type, period }" }
      ],
      connections: [
        { from: "HR → Exits → Resigned Employees", to: "HR → Reports → Attrition", label: "Exit records feed into attrition rate and trend calculations", dir: "incoming" },
        { from: "Payroll → payroll_runs", to: "HR → Reports → Payroll Summary", label: "Monthly payroll run records aggregated for payroll cost reports", dir: "incoming" }
      ],
      permissions: [
        { action: "View Attrition Report", ceo: "✅ Full", hr: "✅ Full", tl: "Own dept", emp: "❌" },
        { action: "Export Compliance PDF", ceo: "✅ Full", hr: "✅ Full", tl: "❌", emp: "❌" }
      ]
    },

    "Settings": {
      uiComponents: [
        { name: "Leave Policy Quick Config", type: "Card Tiles + Edit Modal", props: "leave_type, accrual_count, carryover_limit — sandbox test before publish toggle" },
        { name: "Salary Structure Viewer", type: "Read-only Cards", props: "HR can view but not modify salary structures — link to CEO Finance for edits" },
        { name: "Holiday Calendar Editor", type: "Calendar + Add/Edit Form", props: "add new holiday, edit existing, delete — changes apply globally" }
      ],
      dbSchema: [],
      apiEndpoints: [
        { method: "GET", route: "/api/settings/leave-policies", desc: "Fetch leave policy config for HR review" },
        { method: "GET", route: "/api/settings/salary-structures", desc: "Read-only fetch — HR cannot edit, redirects to CEO finance" },
        { method: "PUT", route: "/api/company/holidays/:id", desc: "HR edits holiday calendar entry" }
      ],
      connections: [
        { from: "HR → Settings → Leave Policy Change", to: "Leave Module → Policy Engine", label: "Policy update goes through sandbox test before affecting live leave balances", dir: "outgoing" }
      ],
      permissions: [
        { action: "Edit Leave Policy", ceo: "✅ Full", hr: "✅ Sandbox-first", tl: "❌", emp: "❌" },
        { action: "Edit Salary Structure", ceo: "✅ Full", hr: "❌ (View only)", tl: "❌", emp: "❌" },
        { action: "Edit Holiday Calendar", ceo: "✅ Full", hr: "✅ Full", tl: "❌", emp: "❌" }
      ]
    },

    "Learning & L&D": {
      uiComponents: [
        { name: "Training Track Builder", type: "Course Creation Form + Module List", props: "track_name, department, modules[]: {title, content_url, duration_mins, has_quiz}" },
        { name: "Mandatory Induction Assigner", type: "Toggle Table", props: "employee_type vs training_track assignment matrix, auto-assign on new joiner creation" },
        { name: "Quiz & Compliance Tracker", type: "Employee Progress Table", props: "employee, track, modules_completed/total, quiz_score, pass_status, [Send Reminder]" },
        { name: "Probation L&D Lock Indicator", type: "Status Badge on Probation Panel", props: "Shows L&D completion as prerequisite gate — probation confirm button disabled until all required tracks passed" }
      ],
      dbSchema: [
        { table: "training_tracks", fields: ["id", "name", "department_id", "is_mandatory_for_new_joiners", "modules"], types: ["PK", "VARCHAR(100)", "FK→departments", "BOOL", "JSON[]"] },
        { table: "employee_training_progress", fields: ["id", "employee_id", "track_id", "modules_completed", "quiz_score", "passed", "completed_at"], types: ["PK", "FK→employees", "FK→training_tracks", "TINYINT", "DECIMAL(5,2)", "BOOL", "DATETIME"] }
      ],
      apiEndpoints: [
        { method: "POST", route: "/api/lnd/tracks", desc: "Create new training track. Body: { name, department_id, modules[], is_mandatory }" },
        { method: "GET", route: "/api/lnd/progress?employee_id=&track_id=", desc: "Fetch training progress for an employee" },
        { method: "POST", route: "/api/lnd/quiz-submit", desc: "Submit quiz answers. Body: { employee_id, track_id, module_id, answers[] }. Returns score and pass status." },
        { method: "GET", route: "/api/lnd/probation-gate/:employee_id", desc: "Check if employee has passed all mandatory L&D tracks — returns boolean gate status" }
      ],
      connections: [
        { from: "HR → Onboarding → Employee Created", to: "HR → L&D → Auto-Assign Mandatory Tracks", label: "New employee creation triggers auto-assignment of mandatory onboarding training tracks", dir: "incoming" },
        { from: "HR → L&D → Quiz Passed (all mandatory)", to: "HR → Employees → Probation → Enable Confirm Button", label: "Completing required training tracks is the prerequisite gate for probation confirmation", dir: "outgoing" }
      ],
      permissions: [
        { action: "Create Training Tracks", ceo: "❌", hr: "✅ Full", tl: "❌", emp: "❌" },
        { action: "View Employee Progress", ceo: "✅ Summary", hr: "✅ Full", tl: "Own team", emp: "Own only" },
        { action: "Submit Quiz", ceo: "❌", hr: "❌", tl: "❌", emp: "✅ Own only" }
      ]
    },

    "Messaging & Meet": {
      uiComponents: [
        { name: "HR Department Chat Room", type: "Channel Chat UI", props: "auto-populated with all HR role users, pinned HR policies, @mention support" },
        { name: "Candidate Interview Video Room", type: "WebRTC Room + Token", props: "auto-generated guest link for candidate — 1-time token, expires after interview ends" },
        { name: "Direct Messages", type: "DM Chat Panel", props: "search user, open DM thread, file sharing, read receipts" }
      ],
      dbSchema: [
        { table: "chat_rooms", fields: ["id", "name", "type", "department_id", "created_by", "is_active"], types: ["PK", "VARCHAR(100)", "ENUM(direct,department,group,interview)", "FK→departments", "FK→users", "BOOL"] }
      ],
      apiEndpoints: [
        { method: "POST", route: "/api/video/sessions/interview", desc: "Create interview video room. Returns guest_token for candidate. Body: { candidate_id, interviewer_id, scheduled_at }" }
      ],
      connections: [
        { from: "HR → Recruitment → Schedule Interview", to: "HR → Messaging → Auto-Create Interview Room", label: "Scheduling a video interview auto-generates WebRTC room with guest token", dir: "outgoing" }
      ],
      permissions: [
        { action: "Create Interview Room", ceo: "❌", hr: "✅ Full", tl: "❌", emp: "❌" },
        { action: "View HR Chat Room", ceo: "❌", hr: "✅ Full", tl: "❌", emp: "❌" }
      ]
    }
  },

  /* ═══════════════════════════════════════════
     ROLE: TEAM LEAD (10 categories)
  ═══════════════════════════════════════════ */
  tl: {

    "Dashboard": {
      uiComponents: [
        { name: "Team Presence Grid", type: "Avatar Grid with Status Dots", props: "team member avatars — online(green), WFH(blue), on_leave(yellow), absent(red), offline(grey)" },
        { name: "Sprint Status Widget", type: "Progress Ring + Task Counters", props: "active_sprint_name, story_points completed/total, tasks: todo/in_progress/blocked/done count, velocity trend" },
        { name: "Pending Approvals Counter", type: "Badge List", props: "leave_requests_count, timesheet_corrections_count, wfh_requests_count — [Review All] CTA" },
        { name: "Today's Absent Alert", type: "Alert Card List", props: "absent team members without approved leave — [Notify HR] CTA for unexplained absences" }
      ],
      dbSchema: [
        { table: "team_presence", fields: ["id", "employee_id", "team_id", "status", "updated_at"], types: ["PK", "FK→employees", "FK→teams", "ENUM(online,wfh,on_leave,absent,offline)", "DATETIME"] }
      ],
      apiEndpoints: [
        { method: "GET", route: "/api/tl/dashboard/team-presence?team_id=", desc: "Fetch real-time team presence status" },
        { method: "GET", route: "/api/tl/dashboard/sprint-status?sprint_id=", desc: "Fetch active sprint progress and task counters" },
        { method: "GET", route: "/api/tl/dashboard/pending-approvals", desc: "Fetch all pending items in TL approval queue" },
        { method: "GET", route: "/api/tl/dashboard/absent-no-leave", desc: "Fetch team members absent today without approved leave" }
      ],
      connections: [
        { from: "Employee → Attendance → No Clock-in", to: "TL → Dashboard → Absent Alert", label: "Auto-detected absences without leave approval appear on TL dashboard within 1 hour of shift start", dir: "incoming" },
        { from: "TL → Dashboard → Pending Approvals", to: "TL → Approvals → Full Inbox", label: "Dashboard counter is a shortcut preview — full details in Approvals tab", dir: "outgoing" }
      ],
      permissions: [
        { action: "View Team Dashboard", ceo: "✅ All teams", hr: "❌", tl: "✅ Own team", emp: "❌" },
        { action: "View Sprint Status", ceo: "✅ All", hr: "❌", tl: "✅ Own sprints", emp: "Own tasks only" }
      ]
    },

    "Team": {
      uiComponents: [
        { name: "My Team Members List", type: "Profile Card Grid", props: "photo, name, designation, current_task, utilization_bar(%), skills_tags" },
        { name: "Team Availability Calendar", type: "Monthly Calendar Grid", props: "approved_leaves highlighted, WFH days, public holidays — overlap warnings when >30% of team absent same day" },
        { name: "Workload View", type: "Horizontal Bar Chart per Member", props: "employee_name, tasks_assigned count, estimated_hours, actual_hours — color bar: green<80%, amber 80-100%, red>100%" },
        { name: "Skill Matrix Table", type: "Employee × Skill Grid", props: "skill_name (React/Node/AWS/Python/SQL), proficiency (1-5 rating) — sortable to find best fit for task assignment" }
      ],
      dbSchema: [
        { table: "team_members", fields: ["id", "team_id", "employee_id", "role_in_team", "joined_team_at"], types: ["PK", "FK→teams", "FK→employees", "VARCHAR(50)", "DATE"] },
        { table: "skill_matrix", fields: ["id", "employee_id", "skill_name", "proficiency_level", "verified_by", "verified_at"], types: ["PK", "FK→employees", "VARCHAR(100)", "TINYINT(1-5)", "FK→users", "DATETIME"] }
      ],
      apiEndpoints: [
        { method: "GET", route: "/api/tl/team/:team_id/members", desc: "Fetch team members with current task and utilization" },
        { method: "GET", route: "/api/tl/team/:team_id/availability?month=&year=", desc: "Fetch team availability calendar with leave and WFH data" },
        { method: "GET", route: "/api/tl/team/:team_id/workload", desc: "Fetch workload distribution across team members" },
        { method: "GET", route: "/api/tl/team/:team_id/skills", desc: "Fetch skill matrix for the team" },
        { method: "PUT", route: "/api/tl/skills/:id/proficiency", desc: "Update employee skill proficiency rating" }
      ],
      connections: [
        { from: "Leave Module → Approved Leaves", to: "TL → Team → Availability Calendar", label: "Approved leaves automatically marked on team availability calendar", dir: "incoming" },
        { from: "TL → Team → Skill Matrix", to: "TL → Tasks → Assign Task", label: "Skill matrix guides TL when assigning tasks — suggested assignees based on skill match", dir: "outgoing" }
      ],
      permissions: [
        { action: "View Team Members", ceo: "✅ All teams", hr: "✅ All", tl: "✅ Own team only", emp: "❌" },
        { action: "View Skill Matrix", ceo: "✅ Read-only", hr: "✅ Read-only", tl: "✅ Full", emp: "Own skills" },
        { action: "View Workload Chart", ceo: "✅ All", hr: "❌", tl: "✅ Own team", emp: "❌" }
      ]
    },

    "Projects": {
      uiComponents: [
        { name: "My Projects Board", type: "Card Grid + Status Filters", props: "project_name, client, status_badge, sprint_count, budget_used%, deadline — [Open] [Create Sprint]" },
        { name: "Create Sprint Form", type: "Form + Backlog List", props: "sprint_name, goal, start_date, end_date, story_points_target, backlog_items[] drag-to-sprint, OKR parent link" },
        { name: "Kanban Task Board", type: "Drag-and-Drop Kanban", props: "columns: To Do | In Progress | Code Review | Testing | Done — task cards with assignee avatar, story_points, priority badge, blocker_flag" },
        { name: "Milestones Timeline", type: "Gantt-style Timeline", props: "milestone_name, due_date, status, progress_bar, linked_tasks count" }
      ],
      dbSchema: [
        { table: "sprints", fields: ["id", "project_id", "name", "goal", "start_date", "end_date", "story_points_target", "story_points_completed", "status", "okr_key_result_id"], types: ["PK", "FK→projects", "VARCHAR(200)", "TEXT", "DATE", "DATE", "TINYINT", "TINYINT", "ENUM(planning,active,completed,cancelled)", "FK→okr_key_results"] },
        { table: "sprint_tasks", fields: ["id", "sprint_id", "title", "description", "assignee_id", "story_points", "priority", "status", "pr_url", "blocked_reason", "created_by"], types: ["PK", "FK→sprints", "VARCHAR(200)", "TEXT", "FK→users", "TINYINT", "ENUM(low,medium,high,critical)", "ENUM(todo,in_progress,code_review,testing,done)", "VARCHAR(500)", "TEXT", "FK→users"] }
      ],
      apiEndpoints: [
        { method: "GET", route: "/api/tl/projects?status=active", desc: "Fetch TL's active projects" },
        { method: "POST", route: "/api/tl/sprints", desc: "Create new sprint. Body: { project_id, name, goal, start_date, end_date, sp_target, okr_key_result_id? }" },
        { method: "GET", route: "/api/tl/sprints/:id/board", desc: "Fetch Kanban board tasks for a sprint" },
        { method: "PUT", route: "/api/tl/tasks/:id/status", desc: "Move task to new Kanban column. Body: { status }" },
        { method: "PUT", route: "/api/tl/tasks/:id/blocker", desc: "Flag task as blocked. Body: { blocked_reason }. Triggers CEO escalation panel." }
      ],
      connections: [
        { from: "CEO → OKRs → Key Results", to: "TL → Projects → Sprint → OKR Link", label: "OKR key results appear as optional parent goals when creating a sprint", dir: "incoming" },
        { from: "TL → Kanban → Task Blocked", to: "CEO → Dashboard → Escalation Panel", label: "Setting blocker_reason on a task immediately flags it in CEO escalation panel", dir: "outgoing" },
        { from: "Employee → Timesheet → Hours Logged per Task", to: "TL → Projects → Budget Used %", label: "Billable hours from employee timesheets update project budget utilization in real-time", dir: "incoming" },
        { from: "TL → Sprints → All Milestones Done", to: "CEO → Projects → Sign-Off Queue", label: "Sprint/milestone completion prompts CEO project sign-off workflow", dir: "outgoing" }
      ],
      permissions: [
        { action: "View Projects", ceo: "✅ All", hr: "❌", tl: "✅ Own only", emp: "Tasks only" },
        { action: "Create Sprint", ceo: "❌", hr: "❌", tl: "✅ Full", emp: "❌" },
        { action: "Move Kanban Tasks", ceo: "❌", hr: "❌", tl: "✅ Full", emp: "✅ Own tasks" },
        { action: "Flag Blocker", ceo: "❌", hr: "❌", tl: "✅ Full", emp: "✅ Own tasks" }
      ]
    },

    "Tasks": {
      uiComponents: [
        { name: "Task Creation Form", type: "Rich Form", props: "title, description, assignee (FK→team_members), story_points, priority, sprint_id, subtasks[], acceptance_criteria, labels[]" },
        { name: "Task List View", type: "Grouped List (by sprint/assignee/priority)", props: "task_title, assignee avatar, priority badge, status chip, story_points, due_date, [Edit] [Reassign]" },
        { name: "Rejected Tasks Queue", type: "Filtered List", props: "task_title, rejection_reason, rejected_by, rejected_at, resubmit_deadline — [Reopen & Edit]" },
        { name: "PR Review Gates Panel", type: "PR List + Review Action", props: "task_title, pr_url, author, opened_at, hours_since_open (red if >24h), [Approve PR] [Request Changes]" }
      ],
      dbSchema: [
        { table: "task_reviews", fields: ["id", "task_id", "reviewer_id", "pr_url", "review_status", "review_comment", "reviewed_at"], types: ["PK", "FK→sprint_tasks", "FK→users", "VARCHAR(500)", "ENUM(pending,approved,changes_requested)", "TEXT", "DATETIME"] }
      ],
      apiEndpoints: [
        { method: "POST", route: "/api/tl/tasks", desc: "Create task and assign. Body: { sprint_id, title, description, assignee_id, story_points, priority, subtasks[] }" },
        { method: "GET", route: "/api/tl/tasks/rejected?sprint_id=", desc: "Fetch tasks rejected in review" },
        { method: "GET", route: "/api/tl/tasks/pr-review-pending", desc: "Fetch all tasks with open PRs pending review — includes hours_since_open for SLA monitoring" },
        { method: "POST", route: "/api/tl/tasks/reviews", desc: "Submit PR review. Body: { task_id, pr_url, review_status, comment? }" }
      ],
      connections: [
        { from: "TL → Tasks → Assign Task", to: "Employee → Tasks → My Tasks", label: "Assigned tasks appear immediately in employee's My Tasks dashboard with push notification", dir: "outgoing" },
        { from: "Employee → Tasks → Submit + PR Link", to: "TL → Tasks → PR Review Gates", label: "Employee PR submission routes task to TL's PR review panel", dir: "incoming" },
        { from: "TL → Tasks → PR Review (>24h overdue)", to: "System → Auto: Send Reminder to TL + Backup Lead", label: "Unanswered PR review after 24h triggers automated failsafe reminder to TL and backup lead", dir: "outgoing" }
      ],
      permissions: [
        { action: "Create Tasks", ceo: "❌", hr: "❌", tl: "✅ Full", emp: "❌" },
        { action: "Review PRs", ceo: "❌", hr: "❌", tl: "✅ Full", emp: "✅ Peer review" },
        { action: "Reassign Tasks", ceo: "❌", hr: "❌", tl: "✅ Full", emp: "❌" },
        { action: "Close/Reject Tasks", ceo: "❌", hr: "❌", tl: "✅ Full", emp: "❌" }
      ]
    },

    "Approvals": {
      uiComponents: [
        { name: "Leave Approval Inbox", type: "List with Calendar Conflict Check", props: "employee, leave_type, from-to dates, days, reason, team_availability_overlap_warning — [Approve] [Reject]" },
        { name: "Timesheet Review Panel", type: "Weekly Grid per Employee", props: "employee, Mon-Sun hours per task, total_hours, git_commits_matching badge — [Approve] [Reject with Reason]" },
        { name: "WFH Requests List", type: "Simple Approve/Reject List", props: "employee, date, reason, home_location verified badge — [Approve] [Reject]" },
        { name: "Attendance Corrections Queue", type: "Detail Card List", props: "employee, correction_date, requested_times, reason, photo_evidence?, GPS_coords — [Approve] [Reject] within 48h SLA badge" }
      ],
      dbSchema: [],
      apiEndpoints: [
        { method: "GET", route: "/api/tl/approvals/leave?status=pending", desc: "Fetch pending leave requests for TL's team" },
        { method: "POST", route: "/api/tl/approvals/leave/:id", desc: "Approve or reject leave. Body: { action: 'approve'|'reject', comment? }. >5 days auto-forwards to HR." },
        { method: "GET", route: "/api/tl/approvals/timesheets?status=pending", desc: "Fetch weekly timesheets pending TL review" },
        { method: "POST", route: "/api/tl/approvals/timesheets/:id", desc: "Approve or reject timesheet. Body: { action, rejection_reason? }" },
        { method: "GET", route: "/api/tl/approvals/corrections?status=pending", desc: "Fetch attendance corrections pending TL action within 48h" },
        { method: "POST", route: "/api/tl/approvals/corrections/:id", desc: "Approve or reject attendance correction. Body: { action, comment? }" }
      ],
      connections: [
        { from: "Employee → Leave → Apply", to: "TL → Approvals → Leave Inbox", label: "Employee leave application appears in TL approval inbox with real-time push notification", dir: "incoming" },
        { from: "TL → Approvals → Leave (>5 days approved)", to: "HR → Leave → HR Co-Approval Inbox", label: "Leaves over 5 consecutive days auto-forwarded to HR for second approval", dir: "outgoing" },
        { from: "TL → Approvals → No Action (48h)", to: "HR → Attendance / Leave → Auto-Escalated", label: "FAILSAFE: Any TL approval item untouched for 48 hours auto-escalates to HR", dir: "outgoing" },
        { from: "Employee → Timesheet → Submit", to: "TL → Approvals → Timesheet Review", label: "Employee weekly timesheet submission routes to TL review queue", dir: "incoming" }
      ],
      permissions: [
        { action: "Approve Leave", ceo: "✅ All", hr: "✅ All", tl: "✅ Own team (<5 days)", emp: "❌" },
        { action: "Approve Timesheets", ceo: "✅ All", hr: "Exceptions only", tl: "✅ Own team", emp: "❌" },
        { action: "Approve Attendance Correction", ceo: "✅ All", hr: "✅ All", tl: "✅ Own team (first level)", emp: "❌" }
      ]
    },

    "Attendance": {
      uiComponents: [
        { name: "Team Attendance Register", type: "Date × Team Member Grid (read-only for TL)", props: "daily status per team member — Present/Absent/WFH/Leave/Holiday with punch times" },
        { name: "Late Arrivals Report", type: "Flagged List", props: "employee, date, scheduled_start, actual_clock_in, minutes_late, cumulative_lates_this_month" },
        { name: "Missed Punches List", type: "Alert List", props: "employee, date, missing_clock_type (in/out), [Notify Employee to Submit Correction]" }
      ],
      dbSchema: [],
      apiEndpoints: [
        { method: "GET", route: "/api/tl/attendance?team_id=&from=&to=", desc: "Fetch team attendance register for a date range" },
        { method: "GET", route: "/api/tl/attendance/late-arrivals?team_id=&month=", desc: "Fetch late arrival instances for the team" },
        { method: "GET", route: "/api/tl/attendance/missed-punches?team_id=", desc: "Fetch team members with missed punch entries" }
      ],
      connections: [
        { from: "Employee → Clock In/Out", to: "TL → Attendance → Team Register", label: "All employee punches visible in real-time in TL's team attendance view", dir: "incoming" },
        { from: "TL → Attendance → Missed Punches", to: "TL → Approvals → Corrections Queue", label: "TL can trigger correction reminder — employee submits regularization which returns to TL approvals", dir: "outgoing" }
      ],
      permissions: [
        { action: "View Team Attendance", ceo: "✅ All", hr: "✅ All", tl: "✅ Own team", emp: "❌" },
        { action: "Notify Missed Punch", ceo: "❌", hr: "✅ Full", tl: "✅ Own team", emp: "❌" }
      ]
    },

    "Timesheets": {
      uiComponents: [
        { name: "Team Timesheets Table", type: "Data Table (employee × week)", props: "employee, week_of, total_hours, status badge (draft/submitted/approved/rejected), [Review]" },
        { name: "Timesheet Detail Reviewer", type: "Day-by-Day Grid", props: "Mon-Sun daily view, task entries per day with hours, task_id reference, git_commit badge (matched/unmatched), [Approve] [Reject with Comment]" },
        { name: "Git-Commit Audit Panel", type: "Side-by-side Comparison", props: "claimed_hours vs git_commit_timestamps per day — mismatch highlighted in red for TL investigation" }
      ],
      dbSchema: [
        { table: "timesheets", fields: ["id", "employee_id", "week_start", "week_end", "total_hours", "status", "submitted_at", "reviewed_by", "reviewed_at", "rejection_reason"], types: ["PK", "FK→employees", "DATE", "DATE", "DECIMAL(5,1)", "ENUM(draft,submitted,approved,rejected)", "DATETIME", "FK→users", "DATETIME", "TEXT"] },
        { table: "timesheet_entries", fields: ["id", "timesheet_id", "date", "task_id", "hours_logged", "description", "git_commit_hash"], types: ["PK", "FK→timesheets", "DATE", "FK→sprint_tasks", "DECIMAL(4,1)", "TEXT", "VARCHAR(40)"] }
      ],
      apiEndpoints: [
        { method: "GET", route: "/api/tl/timesheets?team_id=&week=&status=submitted", desc: "Fetch submitted timesheets for TL team" },
        { method: "GET", route: "/api/tl/timesheets/:id/detail", desc: "Fetch detailed timesheet with entries and git audit data" },
        { method: "POST", route: "/api/tl/timesheets/:id/approve", desc: "Approve timesheet. Triggers payroll inclusion flag." },
        { method: "POST", route: "/api/tl/timesheets/:id/reject", desc: "Reject timesheet. Body: { rejection_reason }. Employee gets notification to resubmit." },
        { method: "GET", route: "/api/tl/timesheets/git-audit?employee_id=&date=", desc: "Fetch GitHub/GitLab commit timestamps for cross-reference with claimed hours" }
      ],
      connections: [
        { from: "Employee → Timesheet → Submit", to: "TL → Timesheets → Review Queue", label: "Submitted timesheets appear in TL review list with pending status", dir: "incoming" },
        { from: "TL → Timesheets → Approved", to: "HR → Payroll → Billable Hours Input", label: "TL-approved timesheet hours are included in HR's payroll computation as billable time", dir: "outgoing" },
        { from: "GitHub/GitLab API", to: "TL → Timesheets → Git-Commit Audit", label: "External GitHub API provides commit timestamps used to validate claimed timesheet hours", dir: "incoming" }
      ],
      permissions: [
        { action: "View Team Timesheets", ceo: "✅ All", hr: "✅ All", tl: "✅ Own team", emp: "Own only" },
        { action: "Approve/Reject Timesheets", ceo: "✅ All", hr: "Exceptions", tl: "✅ Own team", emp: "❌" },
        { action: "View Git Audit Data", ceo: "✅ Read-only", hr: "❌", tl: "✅ Own team", emp: "❌" }
      ]
    },

    "Reports": {
      uiComponents: [
        { name: "Sprint Velocity Chart", type: "Line Chart", props: "X: sprints, Y: story_points_completed — actual vs planned trend, with velocity average line" },
        { name: "Team Productivity Table", type: "Data Table", props: "employee, tasks_assigned, tasks_completed, completion_rate%, avg_hours_per_task, on_time_rate%" },
        { name: "Task Completion Rate Widget", type: "Donut Chart + Summary", props: "completed/in_progress/overdue/blocked task counts with percentages" },
        { name: "Leave Calendar Export", type: "Calendar View + CSV Export", props: "team members' approved leaves for a month/quarter — useful for capacity planning" }
      ],
      dbSchema: [],
      apiEndpoints: [
        { method: "GET", route: "/api/tl/reports/velocity?project_id=", desc: "Fetch sprint velocity data for all sprints in a project" },
        { method: "GET", route: "/api/tl/reports/productivity?team_id=&from=&to=", desc: "Fetch team productivity metrics" },
        { method: "GET", route: "/api/tl/reports/task-completion?sprint_id=", desc: "Fetch task completion breakdown for a sprint" }
      ],
      connections: [
        { from: "TL → Reports → Velocity", to: "CEO → Projects → Sprint Overview", label: "Velocity data sourced from same sprint records viewed by CEO in projects", dir: "incoming" }
      ],
      permissions: [
        { action: "View Team Productivity Report", ceo: "✅ All", hr: "❌", tl: "✅ Own team", emp: "❌" },
        { action: "Export Leave Calendar", ceo: "✅ All", hr: "✅ All", tl: "✅ Own team", emp: "❌" }
      ]
    },

    "Escalations": {
      uiComponents: [
        { name: "Raise Blocker Form", type: "Quick Form", props: "task_id (link), blocker_description, blocking_dependencies[], severity(medium/high/critical), [Submit to CEO Dashboard]" },
        { name: "Escalated Items Tracker", type: "List Table", props: "blocker_title, sprint_task_link, submitted_at, severity_badge, CEO_viewed badge, resolution_status, [Mark Resolved]" },
        { name: "Peer Review SLA Monitor", type: "Alert List", props: "PR task_title, assignee, opened_at, hours_pending — items >24h highlighted red with auto-reminder sent status" }
      ],
      dbSchema: [
        { table: "blockers", fields: ["id", "task_id", "raised_by", "description", "severity", "status", "resolved_at", "resolution_notes"], types: ["PK", "FK→sprint_tasks", "FK→users", "TEXT", "ENUM(medium,high,critical)", "ENUM(open,acknowledged,resolved)", "DATETIME", "TEXT"] }
      ],
      apiEndpoints: [
        { method: "POST", route: "/api/tl/blockers", desc: "Raise a blocker for a task. Auto-pushes to CEO escalation panel. Body: { task_id, description, severity, dependencies[] }" },
        { method: "GET", route: "/api/tl/blockers?status=open", desc: "Fetch open blockers raised by this TL" },
        { method: "PUT", route: "/api/tl/blockers/:id/resolve", desc: "Mark blocker resolved. Body: { resolution_notes }" }
      ],
      connections: [
        { from: "TL → Escalations → Raise Blocker", to: "CEO → Dashboard → Escalation Panel", label: "Submitted blocker immediately appears with glowing border in CEO escalation panel", dir: "outgoing" },
        { from: "TL → Tasks → PR (>24h unreviewed)", to: "TL → Escalations → Peer Review SLA Alert", label: "System auto-flags PR reviews exceeding 24h SLA to TL escalation monitor", dir: "incoming" }
      ],
      permissions: [
        { action: "Raise Blocker", ceo: "❌", hr: "❌", tl: "✅ Full", emp: "Own tasks" },
        { action: "View Escalated Items", ceo: "✅ All", hr: "❌", tl: "✅ Own blockers", emp: "❌" },
        { action: "Resolve Blocker", ceo: "✅ Full", hr: "❌", tl: "✅ Own blockers", emp: "❌" }
      ]
    },

    "Messaging & Meet": {
      uiComponents: [
        { name: "Standup Channel", type: "Dedicated Video Room per Sprint", props: "1-click launch from sprint dashboard, auto-records, meeting notes attached to sprint" },
        { name: "Team Chat Room", type: "Department-level Channel", props: "auto-populated with team members, sprint discussion threads, code snippet sharing" },
        { name: "Screen Share Debug Panel", type: "WebRTC Screen Share", props: "one-click screen share launch from task detail — linked to task_id for context" }
      ],
      dbSchema: [],
      apiEndpoints: [
        { method: "POST", route: "/api/video/sessions/standup", desc: "Launch sprint standup session. Body: { sprint_id }. Returns room_url." }
      ],
      connections: [
        { from: "TL → Projects → Sprint Board", to: "TL → Messaging → Standup Launch", label: "Standup video call launched with 1-click directly from active sprint board", dir: "incoming" }
      ],
      permissions: [
        { action: "Launch Standup Room", ceo: "❌", hr: "❌", tl: "✅ Full", emp: "❌" },
        { action: "Join Standup", ceo: "✅ As observer", hr: "❌", tl: "✅ Full", emp: "✅ Own team" }
      ]
    }
  },

  /* ═══════════════════════════════════════════
     ROLE: EMPLOYEE ESS (12 categories)
  ═══════════════════════════════════════════ */
  emp: {

    "Dashboard": {
      uiComponents: [
        { name: "Welcome Banner", type: "Personalized Header", props: "employee_name, today_date, greeting_by_time, quick_action_buttons: [Clock In] [Apply Leave] [Log Hours]" },
        { name: "My Today's Tasks", type: "Task Cards Row", props: "task_title, sprint_name, priority_badge, status, [Update Progress]" },
        { name: "Pending Actions Alert", type: "Action Checklist", props: "items: timesheet_due, leave_balance_low, document_pending, announcement_unread — with deep links" },
        { name: "Notification Feed", type: "Notification Panel", props: "type_icon, message, time_ago, is_read — with [Mark All Read]" }
      ],
      dbSchema: [],
      apiEndpoints: [
        { method: "GET", route: "/api/emp/dashboard/summary", desc: "Fetch personalized dashboard data for logged-in employee" },
        { method: "GET", route: "/api/emp/dashboard/tasks/today", desc: "Fetch today's assigned tasks" },
        { method: "GET", route: "/api/emp/dashboard/pending-actions", desc: "Fetch employee's pending action items list" }
      ],
      connections: [
        { from: "TL → Tasks → Assign Task", to: "Employee → Dashboard → Today's Tasks", label: "Newly assigned tasks appear on employee dashboard with push notification", dir: "incoming" },
        { from: "Payroll → Payslip Generated", to: "Employee → Dashboard → Notification", label: "Payslip availability triggers notification on employee dashboard", dir: "incoming" }
      ],
      permissions: [
        { action: "View Own Dashboard", ceo: "❌", hr: "❌", tl: "❌", emp: "✅ Own only" },
        { action: "View Quick Actions", ceo: "❌", hr: "❌", tl: "❌", emp: "✅ Own only" }
      ]
    },

    "Attendance": {
      uiComponents: [
        { name: "Clock In / Clock Out Button", type: "Large CTA Button + GPS Status", props: "current_time display, GPS_status badge (obtained/denied), [Clock In] / [Clock Out] — disabled if already done" },
        { name: "My Attendance Log Table", type: "Monthly Calendar Table", props: "date, clock_in, clock_out, work_hours, status badge (Present/Late/Absent/WFH/Leave), exception_flag badge" },
        { name: "WFH Request Form", type: "Date Picker + Form", props: "wfh_date, reason, home_location_lat, home_location_lng (auto-captured), [Submit for TL Approval]" },
        { name: "Missed Punch Correction Form", type: "Form", props: "date, missed_type (clock_in/clock_out), requested_time, reason, photo_evidence_upload, [Submit]" }
      ],
      dbSchema: [],
      apiEndpoints: [
        { method: "POST", route: "/api/emp/attendance/clock-in", desc: "Record clock-in with GPS coordinates. Body: { gps_lat, gps_lng }. Returns attendance_log_id." },
        { method: "POST", route: "/api/emp/attendance/clock-out", desc: "Record clock-out with GPS. Body: { gps_lat, gps_lng, attendance_log_id }" },
        { method: "GET", route: "/api/emp/attendance?month=&year=", desc: "Fetch employee's own monthly attendance log" },
        { method: "POST", route: "/api/emp/attendance/wfh-request", desc: "Submit WFH request. Body: { date, reason, home_lat, home_lng }" },
        { method: "POST", route: "/api/emp/attendance/correction", desc: "Submit punch correction. Body: { date, missed_type, requested_time, reason, photo_url? }" }
      ],
      connections: [
        { from: "Employee → Attendance → Clock In", to: "TL → Dashboard → Team Presence", label: "Employee clock-in updates real-time presence grid on TL dashboard", dir: "outgoing" },
        { from: "Employee → Attendance → Correction Submit", to: "TL → Approvals → Corrections Queue", label: "Correction request sent to TL review queue with 48h SLA timer", dir: "outgoing" },
        { from: "HR → Shifts → Assigned Shift", to: "Employee → Attendance → Grace Period", label: "Employee's assigned shift defines clock-in window and grace period", dir: "incoming" }
      ],
      permissions: [
        { action: "Clock In/Out", ceo: "❌", hr: "❌", tl: "❌", emp: "✅ Own only" },
        { action: "View Own Attendance", ceo: "❌", hr: "✅ All", tl: "Own team", emp: "✅ Own only" },
        { action: "Submit Correction", ceo: "❌", hr: "❌", tl: "❌", emp: "✅ Own only" }
      ]
    },

    "Leave": {
      uiComponents: [
        { name: "Leave Balance Dashboard", type: "Balance Cards", props: "CL: used/total, SL: used/total, EL: used/total — with [Apply Leave] CTA button on each" },
        { name: "Apply Leave Form", type: "Date Range Picker + Form", props: "leave_type dropdown, from_date, to_date, days_auto_calculated, reason, [Check Team Calendar] overlap button, [Submit]" },
        { name: "Leave History Table", type: "Data Table", props: "applied_date, leave_type, from-to, days, status badge (pending/approved/rejected), approver_name, [Cancel if Pending]" },
        { name: "Team Leave Calendar", type: "Calendar Read-only View", props: "team members' approved leaves shown — helps employee check before applying" }
      ],
      dbSchema: [],
      apiEndpoints: [
        { method: "GET", route: "/api/emp/leave/balance", desc: "Fetch current leave balance for logged-in employee" },
        { method: "POST", route: "/api/emp/leave/apply", desc: "Apply for leave. Body: { leave_type, from_date, to_date, reason }. Auto-routes to TL approval." },
        { method: "GET", route: "/api/emp/leave/history", desc: "Fetch employee's own leave history" },
        { method: "DELETE", route: "/api/emp/leave/:id/cancel", desc: "Cancel a pending leave request. Not allowed after TL approval." },
        { method: "GET", route: "/api/emp/leave/team-calendar?month=&year=", desc: "Fetch team leave calendar for overlap awareness" }
      ],
      connections: [
        { from: "Employee → Leave → Apply", to: "TL → Approvals → Leave Inbox", label: "Leave application routes to TL approval queue with push notification", dir: "outgoing" },
        { from: "TL/HR → Leave → Approved", to: "Employee → Leave → History + Balance Update", label: "Approval deducts balance and updates history status to approved", dir: "incoming" },
        { from: "HR → Leave → Policy Config", to: "Employee → Leave → Balance Calculation", label: "Leave balance totals are driven by HR policy accrual rules", dir: "incoming" }
      ],
      permissions: [
        { action: "Apply Leave", ceo: "❌", hr: "❌", tl: "❌", emp: "✅ Own only" },
        { action: "View Own Balance", ceo: "❌", hr: "✅ All", tl: "Own team", emp: "✅ Own only" },
        { action: "Cancel Leave Request", ceo: "❌", hr: "❌", tl: "❌", emp: "✅ If pending only" }
      ]
    },

    "Tasks": {
      uiComponents: [
        { name: "My Tasks List", type: "Grouped Card List (by sprint/priority)", props: "task_title, sprint_name, story_points, priority_badge, status_chip, [Update Status] [Add PR Link] [Flag Blocker]" },
        { name: "Task Progress Updater", type: "Modal / Inline Edit", props: "status selector, progress_notes, pr_url input, hours_worked — [Save Update]" },
        { name: "Submit Task Form", type: "Form", props: "task_id, pr_url (required), completion_notes, [Submit for Review]" },
        { name: "Rejected Tasks Resubmission", type: "List with Review Comments", props: "task_title, rejection_reason, reviewer_comment — [Re-open and Edit] [Submit New PR]" }
      ],
      dbSchema: [],
      apiEndpoints: [
        { method: "GET", route: "/api/emp/tasks?sprint_id=&status=", desc: "Fetch employee's own assigned tasks" },
        { method: "PUT", route: "/api/emp/tasks/:id/progress", desc: "Update task status and progress. Body: { status, notes?, pr_url? }" },
        { method: "POST", route: "/api/emp/tasks/:id/submit", desc: "Submit task for review. Body: { pr_url, completion_notes }. Triggers TL PR review gate." },
        { method: "GET", route: "/api/emp/tasks/rejected", desc: "Fetch tasks rejected in code review" }
      ],
      connections: [
        { from: "Employee → Tasks → Submit PR", to: "TL → Tasks → PR Review Gates", label: "PR submission routes task to TL review panel and triggers 24h SLA timer", dir: "outgoing" },
        { from: "Employee → Tasks → Flag Blocker", to: "TL → Escalations → Raise Blocker", label: "Employee-flagged blocker populates TL escalation form for TL to elevate to CEO", dir: "outgoing" },
        { from: "Employee → Tasks → Hours Logged", to: "Employee → Timesheet → Log Hours", label: "Hours worked on tasks should match timesheet entries — git-audit cross-checks both", dir: "outgoing" }
      ],
      permissions: [
        { action: "View Own Tasks", ceo: "❌", hr: "❌", tl: "✅ All team tasks", emp: "✅ Own only" },
        { action: "Update Task Status", ceo: "❌", hr: "❌", tl: "✅ All", emp: "✅ Own only" },
        { action: "Submit PR / Task", ceo: "❌", hr: "❌", tl: "❌", emp: "✅ Own only" },
        { action: "Flag Blocker", ceo: "❌", hr: "❌", tl: "✅ Full", emp: "✅ Own tasks" }
      ]
    },

    "Timesheet": {
      uiComponents: [
        { name: "Weekly Timesheet Grid", type: "Day × Task Entry Grid", props: "Mon-Sun columns, task rows with [+ Add Task Row], hours_input per cell, total per day auto-sum, min 8h/day validation" },
        { name: "Task Link Picker", type: "Searchable Dropdown", props: "search active sprint tasks — links hours to specific task_id for git-audit cross-reference" },
        { name: "Submit Timesheet Button", type: "CTA Button with Validation", props: "disabled if any day <8h, confirmation modal before submit, once submitted: locked until TL action" },
        { name: "Timesheet History", type: "Paginated List", props: "week, total_hours, status badge, [View Details] — rejected ones show rejection_reason and [Resubmit]" }
      ],
      dbSchema: [],
      apiEndpoints: [
        { method: "GET", route: "/api/emp/timesheets?week=", desc: "Fetch timesheet for a specific week" },
        { method: "POST", route: "/api/emp/timesheets", desc: "Create/update timesheet entries. Body: { week_start, entries[]: { date, task_id, hours, description } }" },
        { method: "POST", route: "/api/emp/timesheets/:id/submit", desc: "Submit weekly timesheet for TL review. Validates 8h minimum per day." },
        { method: "GET", route: "/api/emp/timesheets/history", desc: "Fetch timesheet submission history" }
      ],
      connections: [
        { from: "Employee → Timesheet → Submit", to: "TL → Timesheets → Review Queue", label: "Submitted timesheet appears in TL review queue with pending status", dir: "outgoing" },
        { from: "TL → Timesheets → Approved", to: "HR → Payroll → Billable Hours", label: "Approved timesheets contribute billable hours to payroll run computation", dir: "outgoing" },
        { from: "Employee → Tasks → Active Sprint Tasks", to: "Employee → Timesheet → Task Link Picker", label: "Only tasks assigned to employee in active sprints appear in timesheet task dropdown", dir: "incoming" }
      ],
      permissions: [
        { action: "Submit Timesheet", ceo: "❌", hr: "❌", tl: "❌", emp: "✅ Own only" },
        { action: "View Own Timesheet", ceo: "❌", hr: "✅ All", tl: "Own team", emp: "✅ Own only" },
        { action: "Edit Submitted Timesheet", ceo: "❌", hr: "❌", tl: "❌", emp: "❌ Locked until rejected" }
      ]
    },

    "Payroll": {
      uiComponents: [
        { name: "Payslip Cabinet", type: "Month-Year Selector + Payslip Card List", props: "month, year, gross, net, status_badge (paid), [Download PDF] (password-protected)" },
        { name: "Salary CTC Breakdown", type: "Earnings vs Deductions Split View", props: "earnings table + deductions table, net_take_home highlighted, YTD totals" },
        { name: "TDS / Investment Declaration Form", type: "Multi-section Form", props: "sections: 80C (PPF/ELSS/LIC), HRA (rent_receipts upload), 80D (medical), other — with total_declared_amount and estimated_TDS impact calculator" },
        { name: "Loan Application Form", type: "Form", props: "loan_amount, purpose, repayment_months, monthly_emi_auto_calculated, [Submit for Approval]" },
        { name: "Tax & HRA Calculator Tool", type: "Interactive Calculator", props: "input: gross_salary, HRA, rent_paid, city_type — output: HRA_exemption, taxable_salary, estimated_TDS — live recalculation on input change" }
      ],
      dbSchema: [],
      apiEndpoints: [
        { method: "GET", route: "/api/emp/payslips", desc: "Fetch employee's payslip history" },
        { method: "GET", route: "/api/emp/payslips/:id/download", desc: "Download password-protected payslip PDF. Password: first4letters_of_name + DOB_ddmmyyyy" },
        { method: "POST", route: "/api/emp/tds-declarations", desc: "Submit annual TDS investment declaration. Body: { financial_year, declarations[]: {type, amount, proof_url} }" },
        { method: "POST", route: "/api/emp/loans/apply", desc: "Apply for salary loan/advance. Body: { amount, purpose, tenure_months }" },
        { method: "GET", route: "/api/emp/payroll/hra-calculator?gross=&hra=&rent=&city_type=", desc: "Calculate HRA exemption and TDS impact — no auth required (calculator tool)" }
      ],
      connections: [
        { from: "HR → Payroll → Payslip Generated", to: "Employee → Payroll → Payslip Cabinet", label: "Generated payslips appear in employee payslip cabinet with download availability", dir: "incoming" },
        { from: "Employee → Payroll → TDS Declaration + Proof", to: "HR → Payroll → TDS Verification", label: "Submitted investment proofs routed to HR for verification before TDS adjustment", dir: "outgoing" },
        { from: "Employee → Payroll → Loan Application", to: "CEO/HR → Finance → Loan Approval", label: "Loan application routes to CEO/HR approval queue before disbursement", dir: "outgoing" }
      ],
      permissions: [
        { action: "View Own Payslips", ceo: "❌", hr: "✅ All", tl: "❌", emp: "✅ Own only" },
        { action: "Submit TDS Declaration", ceo: "❌", hr: "❌", tl: "❌", emp: "✅ Own only" },
        { action: "Apply for Loan", ceo: "❌", hr: "❌", tl: "❌", emp: "✅ Own only" },
        { action: "View Others' Payslips", ceo: "✅ All", hr: "✅ All", tl: "❌", emp: "❌ BLOCKED" }
      ]
    },

    "Expenses": {
      uiComponents: [
        { name: "Submit Expense Claim Form", type: "Form", props: "expense_date, category (travel/meal/accommodation/client_entertainment/other), amount, description, receipt_upload (PDF/JPG — required)" },
        { name: "My Claims History", type: "Data Table", props: "date, category, amount, receipt_preview, TL_status badge, HR_status badge, payroll_inclusion status, [Cancel if Pending]" },
        { name: "Reimbursement Status Tracker", type: "Progress Steps", props: "Step1: TL Review → Step2: HR Audit → Step3: Added to Payslip / Direct Reimbursement" }
      ],
      dbSchema: [],
      apiEndpoints: [
        { method: "POST", route: "/api/emp/expenses", desc: "Submit expense claim. Body: multipart/form-data { date, category, amount, description, receipt_file }" },
        { method: "GET", route: "/api/emp/expenses", desc: "Fetch employee's own expense claims history" },
        { method: "DELETE", route: "/api/emp/expenses/:id", desc: "Cancel pending expense claim. Not allowed after TL approval." }
      ],
      connections: [
        { from: "Employee → Expenses → Submit", to: "TL → Approvals → Expense Verification", label: "Submitted expense claim routes to TL for first-level approval", dir: "outgoing" },
        { from: "TL → Approved Expense", to: "HR → Payroll → Expense Claims Processor", label: "TL-approved expenses queued for HR to include in next payslip or reimburse separately", dir: "outgoing" }
      ],
      permissions: [
        { action: "Submit Expense Claim", ceo: "❌", hr: "❌", tl: "❌", emp: "✅ Own only" },
        { action: "View Own Claims", ceo: "❌", hr: "✅ All", tl: "Own team", emp: "✅ Own only" },
        { action: "Cancel Pending Claim", ceo: "❌", hr: "❌", tl: "❌", emp: "✅ If pending only" }
      ]
    },

    "Profile": {
      uiComponents: [
        { name: "Personal Details Form", type: "Editable Form", props: "name (read-only), DOB, gender, address, emergency_contact_name, emergency_contact_phone, [Save]" },
        { name: "Bank Account Update Form", type: "Form with Verification Warning", props: "account_number (masked display), IFSC, bank_name, account_type — [Update] triggers HR verification and CEO security alert" },
        { name: "Documents Upload Section", type: "File Upload Cards", props: "doc_type chips: PAN/Aadhaar/Degree/Other — upload_status badge, [Upload New Version], HR_verified indicator" },
        { name: "Profile Photo Uploader", type: "Avatar Image Uploader", props: "current_photo display, [Upload Photo] — auto-cropped to 1:1, max 2MB" }
      ],
      dbSchema: [
        { table: "user_profiles", fields: ["id", "user_id", "dob", "gender", "address", "emergency_contact_name", "emergency_contact_phone", "profile_photo_url"], types: ["PK", "FK→users", "DATE", "ENUM(male,female,other)", "TEXT", "VARCHAR(100)", "VARCHAR(20)", "VARCHAR(500)"] },
        { table: "bank_accounts", fields: ["id", "employee_id", "account_number", "ifsc", "bank_name", "account_type", "verified_by", "verified_at"], types: ["PK", "FK→employees", "VARCHAR(20)", "VARCHAR(11)", "VARCHAR(100)", "ENUM(savings,current)", "FK→users", "DATETIME"] }
      ],
      apiEndpoints: [
        { method: "GET", route: "/api/emp/profile", desc: "Fetch own employee profile" },
        { method: "PUT", route: "/api/emp/profile", desc: "Update personal details. Bank fields excluded — separate endpoint." },
        { method: "PUT", route: "/api/emp/profile/bank", desc: "Update bank account. Triggers HR verification alert and CEO security notification." },
        { method: "POST", route: "/api/emp/profile/photo", desc: "Upload profile photo. Body: multipart/form-data { photo }" }
      ],
      connections: [
        { from: "Employee → Profile → Bank Account Update", to: "CEO → Settings → Security Alert", label: "Any bank account change triggers an immediate security notification to CEO dashboard", dir: "outgoing" },
        { from: "Employee → Profile → Bank Update", to: "HR → Employees → Verification Queue", label: "Bank update request placed in HR verification queue before change takes effect in payroll", dir: "outgoing" }
      ],
      permissions: [
        { action: "View Own Profile", ceo: "❌", hr: "✅ All (no bank)", tl: "Own team (no bank)", emp: "✅ Own full" },
        { action: "Edit Personal Details", ceo: "❌", hr: "✅ All", tl: "❌", emp: "✅ Own (non-critical)" },
        { action: "Update Bank Account", ceo: "❌", hr: "❌", tl: "❌", emp: "✅ Own + triggers verification" }
      ]
    },

    "Resignation": {
      uiComponents: [
        { name: "Submit Resignation Form", type: "Formal Form", props: "resignation_date, reason (optional), last_working_day_requested, [Submit Formal Resignation] with double-confirmation modal" },
        { name: "Notice Period Tracker", type: "Progress Bar + Calendar", props: "days_served/total_notice_days, expected_LWD, [Request Early Relieving] button, countdown timer" },
        { name: "Exit Checklist", type: "Checklist Cards", props: "task: handover_tasks, laptop_return, access_card_return, knowledge_transfer_doc upload — [Mark Complete]" }
      ],
      dbSchema: [],
      apiEndpoints: [
        { method: "POST", route: "/api/emp/resignation", desc: "Submit resignation. Body: { resignation_date, reason?, requested_lwd }. Auto-creates exit checklist." },
        { method: "GET", route: "/api/emp/resignation/status", desc: "Fetch own resignation and notice period status" },
        { method: "POST", route: "/api/emp/resignation/early-relief", desc: "Request early relieving. Routes to CEO approval." },
        { method: "PUT", route: "/api/emp/resignation/exit-checklist/:task_id", desc: "Mark exit checklist task as complete" }
      ],
      connections: [
        { from: "Employee → Resignation → Submit", to: "HR → Exits → Resignation Tracker", label: "Submitted resignation appears in HR exits tracker immediately", dir: "outgoing" },
        { from: "Employee → Resignation → Checklist Complete", to: "HR → Exits → FnF Calculator → Trigger", label: "Completing all exit checklist items triggers HR to compute the FnF settlement", dir: "outgoing" },
        { from: "HR → Exits → NOC Generated on LWD", to: "System → Auto: Deactivate at 18:00 on LWD", label: "Account auto-deactivated on LWD at 18:00 — initiated by NOC generation step", dir: "incoming" }
      ],
      permissions: [
        { action: "Submit Resignation", ceo: "❌", hr: "❌", tl: "❌", emp: "✅ Own only" },
        { action: "View Own Resignation Status", ceo: "❌", hr: "✅ All", tl: "Own team", emp: "✅ Own only" },
        { action: "Request Early Relieving", ceo: "❌", hr: "❌", tl: "❌", emp: "✅ Own only" }
      ]
    },

    "Help": {
      uiComponents: [
        { name: "Raise IT Ticket Form", type: "Form", props: "issue_type (hardware/software/access/network), description, priority(low/medium/high), screenshot_upload, [Submit Ticket]" },
        { name: "HR Grievance Chat Room", type: "Secure Private Chat", props: "direct 1-to-1 with assigned HR officer — private, not visible to TL or CEO, SLA_timer badge showing resolution deadline" },
        { name: "My Tickets List", type: "Data Table", props: "ticket_id, type, submitted_date, status badge (open/in_progress/resolved), days_open, [View] [Add Comment]" },
        { name: "FAQ Knowledge Base", type: "Searchable Card Grid", props: "category filters (Leave/Payroll/Attendance/IT), searchable Q&A cards, [Was this helpful?] feedback" }
      ],
      dbSchema: [
        { table: "support_tickets", fields: ["id", "employee_id", "type", "description", "priority", "screenshot_url", "status", "assigned_to", "resolved_at", "sla_deadline"], types: ["PK", "FK→employees", "ENUM(IT,HR_grievance,facilities)", "TEXT", "ENUM(low,medium,high)", "VARCHAR(500)", "ENUM(open,in_progress,resolved)", "FK→users", "DATETIME", "DATETIME"] }
      ],
      apiEndpoints: [
        { method: "POST", route: "/api/emp/support/tickets", desc: "Submit IT or HR support ticket. Body: { type, description, priority, screenshot_url? }" },
        { method: "GET", route: "/api/emp/support/tickets", desc: "Fetch employee's own ticket history" },
        { method: "POST", route: "/api/emp/support/tickets/:id/comment", desc: "Add follow-up comment on own ticket" }
      ],
      connections: [
        { from: "Employee → Help → HR Grievance Chat", to: "HR → Dashboard → Grievance SLA Watchdog", label: "Open grievance tickets monitored by HR with 5-day SLA. Breach escalates to CEO.", dir: "outgoing" },
        { from: "Employee → Help → IT Ticket", to: "IT Support Team → Ticket Queue", label: "IT tickets routed to IT support team assignment queue", dir: "outgoing" }
      ],
      permissions: [
        { action: "Submit Support Ticket", ceo: "❌", hr: "❌", tl: "❌", emp: "✅ Own only" },
        { action: "View Own Tickets", ceo: "❌", hr: "✅ All (HR tickets)", tl: "❌", emp: "✅ Own only" },
        { action: "Start HR Grievance Chat", ceo: "❌", hr: "✅ Respond only", tl: "❌", emp: "✅ Own only" }
      ]
    },

    "Asset Requests": {
      uiComponents: [
        { name: "Request Hardware Form", type: "Form", props: "asset_type (laptop/monitor/phone/charger/headset/other), reason, urgency, [Submit for TL Approval]" },
        { name: "My Asset Requests List", type: "Data Table", props: "request_date, asset_type, status badge (pending_tl/pending_hr_stock/fulfilled/rejected), fulfillment_date" },
        { name: "Asset Handover NOC", type: "Document View + E-Sign", props: "asset list issued, serial numbers, [Sign Receipt NOC] — signed NOC stored for exit clearance verification" }
      ],
      dbSchema: [
        { table: "asset_requests", fields: ["id", "employee_id", "asset_type", "reason", "urgency", "status", "tl_approved_at", "hr_fulfilled_at", "noc_signed_at"], types: ["PK", "FK→employees", "VARCHAR(100)", "TEXT", "ENUM(low,medium,high)", "ENUM(pending,tl_approved,fulfilled,rejected)", "DATETIME", "DATETIME", "DATETIME"] },
        { table: "employee_assets", fields: ["id", "employee_id", "asset_type", "asset_tag", "serial_number", "issued_date", "returned_date", "condition_on_return"], types: ["PK", "FK→employees", "VARCHAR(100)", "VARCHAR(50)", "VARCHAR(100)", "DATE", "DATE", "ENUM(good,damaged,lost)"] }
      ],
      apiEndpoints: [
        { method: "POST", route: "/api/emp/assets/request", desc: "Submit asset request. Body: { asset_type, reason, urgency }" },
        { method: "GET", route: "/api/emp/assets/requests", desc: "Fetch own asset request history" },
        { method: "GET", route: "/api/emp/assets/issued", desc: "Fetch all assets currently issued to employee" },
        { method: "POST", route: "/api/emp/assets/:id/sign-noc", desc: "Digitally sign asset handover NOC" }
      ],
      connections: [
        { from: "Employee → Asset Requests → Signed NOC", to: "HR → Exits → Asset Return Checklist", label: "Signed asset NOC records appear in exit checklist for verification during FnF process", dir: "outgoing" },
        { from: "Employee → Asset Request → Submit", to: "TL → Approvals → Asset Request Queue", label: "Asset request routed to TL for urgency approval before HR stocks it", dir: "outgoing" }
      ],
      permissions: [
        { action: "Submit Asset Request", ceo: "❌", hr: "❌", tl: "❌", emp: "✅ Own only" },
        { action: "Approve Asset Request (TL)", ceo: "❌", hr: "✅ Fulfill from stock", tl: "✅ Approve/reject", emp: "❌" },
        { action: "Sign Asset NOC", ceo: "❌", hr: "❌", tl: "❌", emp: "✅ Own only" }
      ]
    },

    "Messaging & Meet": {
      uiComponents: [
        { name: "Team Chat Room", type: "Channel Chat UI", props: "team members auto-populated, message threads, file sharing, @mentions, read receipts" },
        { name: "Direct Messages", type: "1-to-1 Chat Panel", props: "search team members, open DM thread — cannot DM outside own team or HR" },
        { name: "Video Huddle Button", type: "Quick Launch CTA", props: "1-click peer video huddle within team — WebRTC room created automatically, no scheduling needed" }
      ],
      dbSchema: [],
      apiEndpoints: [
        { method: "GET", route: "/api/emp/chat/rooms", desc: "Fetch chat rooms accessible to employee (own team + HR grievance)" },
        { method: "POST", route: "/api/video/sessions/huddle", desc: "Start quick peer video huddle. Body: { invite_user_ids[] }. Returns room_url." }
      ],
      connections: [
        { from: "Employee → Messaging → Grievance Chat", to: "HR → Messaging → Respond", label: "Private grievance chat room is visible only to employee and assigned HR officer", dir: "bidirectional" }
      ],
      permissions: [
        { action: "Chat in Team Room", ceo: "❌", hr: "❌", tl: "✅ Own team room", emp: "✅ Own team room" },
        { action: "Start Video Huddle", ceo: "❌", hr: "❌", tl: "✅ Full", emp: "✅ With team only" },
        { action: "Access HR Grievance Room", ceo: "❌", hr: "✅ Respond", tl: "❌", emp: "✅ Initiate" }
      ]
    }
  }
};


// Dynamically attach high-fidelity Functional Specifications & Business Rules to all spec modules
(function injectFunctionalSpecs() {
  const specsMap = {
    "Leave": [
      {
        title: "📋 Leave Types & Accruals",
        type: "table",
        headers: ["Leave Type", "Legally Required", "Accrual", "Status"],
        rows: [
          ["Casual Leave (CL)", "Yes", "Monthly", "Present"],
          ["Sick Leave (SL)", "Yes", "Monthly", "Present"],
          ["Earned Leave (EL) / PL", "Yes", "Monthly", "Present"],
          ["Half-Day Leave", "Yes", "On demand", "To Be Added"],
          ["Maternity Leave (26 weeks)", "Legally Mandatory India", "N/A", "To Be Added"],
          ["Paternity Leave", "Yes", "N/A", "To Be Added"],
          ["Comp-Off (Compensatory)", "Yes", "After holiday/OT work", "Partial"],
          ["Leave Encashment", "Yes (Payroll process)", "N/A", "Move to Payroll"]
        ]
      },
      {
        title: "⚠️ 48-Hour SLA Watchdog Escalation",
        type: "list",
        items: [
          "Any leave request pending with the Team Lead for >48 hours is automatically flagged.",
          "System logs an escalation event in the audit trail and auto-forwards the request to HR Manager's co-approval inbox.",
          "A real-time notification alert is sent to the HR Manager for final resolution."
        ]
      }
    ],
    "Attendance": [
      {
        title: "🕐 Shift & Late Grace Rules",
        type: "table",
        headers: ["Rule", "Threshold", "Penalty", "Status"],
        rows: [
          ["Late Arrival Grace", "15 minutes from shift start", "None", "Present"],
          ["Late Punch Penalty", "3 late punchouts in a month", "0.5 LOP Deduction", "Present"],
          ["WFH Punch Validation", "Geofencing & IP validation", "Needs TL Approval", "Present"],
          ["Missed Punch Regularization", "Submit within 48 hours", "Marked Absent if missed", "Present"]
        ]
      }
    ],
    "Payroll": [
      {
        title: "💰 Statutory Deductions & Math Rules",
        type: "table",
        headers: ["Deduction Type", "Employee Share", "Employer Share", "Rule Status"],
        rows: [
          ["EPF (Provident Fund)", "12% of Basic Salary", "12% (3.67% EPF + 8.33% EPS)", "Present"],
          ["ESIC (Health)", "0.75% of Gross Salary", "3.25% of Gross Salary", "Present"],
          ["Professional Tax (PT)", "Slab-based (e.g., 200 INR/mo)", "N/A", "Present"],
          ["TDS (Income Tax)", "Slab-based automated withholding", "N/A", "Present"],
          ["LOP deduction", "Basic/Days * LWP Days", "N/A", "Present"]
        ]
      }
    ],
    "Timesheet": [
      {
        title: "📋 Timesheet Lock & Submission Parameters",
        type: "table",
        headers: ["Operation", "Lock Date / Constraint", "Rejection Loop Window", "Status"],
        rows: [
          ["Weekly Timesheet Submission", "Every Sunday at 23:59", "Locked automatically", "Present"],
          ["Rejection Correction", "Within 48 hours of rejection", "Must resubmit within 48h", "Present"],
          ["Budget Burn Alert", "SLA breaches >80% threshold", "Auto-alert CEO", "Present"]
        ]
      }
    ],
    "Timesheets": [
      {
        title: "📋 Timesheet Lock & Submission Parameters",
        type: "table",
        headers: ["Operation", "Lock Date / Constraint", "Rejection Loop Window", "Status"],
        rows: [
          ["Weekly Timesheet Submission", "Every Sunday at 23:59", "Locked automatically", "Present"],
          ["Rejection Correction", "Within 48 hours of rejection", "Must resubmit within 48h", "Present"],
          ["Budget Burn Alert", "SLA breaches >80% threshold", "Auto-alert CEO", "Present"]
        ]
      }
    ],
    "Dashboard": [
      {
        title: "🔐 Authentication & Session Guidelines",
        type: "list",
        items: [
          "Password complexity: minimum 8 characters, 1 uppercase, 1 symbol, 1 digit.",
          "OTP/2FA setup required for all users on first-time login.",
          "Session inactivity timeout kicks in automatically after 15 minutes."
        ]
      }
    ],
    "Company Setup": [
      {
        title: "🏢 CEO System Setup Checklist Flow",
        type: "list",
        items: [
          "First-Time Onboarding Setup order must be followed strictly: Company Profile -> Departments -> Designations -> Working Hours -> Leave Policy -> Salary Structures -> Add Employees.",
          "All items require immutable audit logging on creation/modification."
        ]
      }
    ],
    "People": [
      {
        title: "👤 People Directory & RBAC rules",
        type: "list",
        items: [
          "Granular role permissions: Senior HR vs Junior HR permissions must be configurable.",
          "Sensitive data (salaries, bank accounts) hidden by default for TL and Employee."
        ]
      }
    ],
    "Approvals": [
      {
        title: "✅ Approval Flows & SLA escalation",
        type: "list",
        items: [
          "Maker-Checker payroll lock: the HR Maker compiling payroll cannot approve the final run (CEO checker only).",
          "Leaves exceeding 5 days require dual approvals (TL first, HR second).",
          "Any approval item untouched for 48 hours is automatically escalated to HR/CEO."
        ]
      }
    ],
    "Projects": [
      {
        title: "📁 Sprint and Project controls",
        type: "list",
        items: [
          "Active sprint budgets and allocations must be cross-verified against CEO approvals.",
          "Sprint velocity averages are auto-calculated using story point achievements."
        ]
      }
    ],
    "Reports": [
      {
        title: "📊 Report Generation & SLA monitor",
        type: "list",
        items: [
          "Attrition rate, headcount trends, and SLA breach summaries are generated dynamically.",
          "All reports are read-only and restricted based on role departments."
        ]
      }
    ],
    "Settings": [
      {
        title: "⚙️ System Configuration Rules",
        type: "list",
        items: [
          "Granular RBAC access variables can only be modified by the CEO/Admin.",
          "Audit logs table is completely immutable and visible only to CEO."
        ]
      }
    ],
    "Announcements": [
      {
        title: "📢 Corporate Announcements Broadcasting",
        type: "list",
        items: [
          "Announcements are visible globally to all logged-in employees.",
          "Read receipts and cumulative reach metric averages are calculated automatically."
        ]
      }
    ],
    "Strategy & OKRs": [
      {
        title: "🎯 OKR Alignment Guidelines",
        type: "list",
        items: [
          "CEO defines corporate strategic goals. Department heads align key results.",
          "Goal metrics are integrated directly into employee productivity scores."
        ]
      }
    ],
    "Messaging & Meet": [
      {
        title: "💬 Communication & Video mechanics",
        type: "list",
        items: [
          "Dynamic WebRTC call rooms and screen share panels are integrated inside the active sprint dashboard.",
          "ATS interview rooms are secured using automatically generated access tokens."
        ]
      }
    ],
    "Recruitment": [
      {
        title: "🔍 Candidate ATS Pipeline Rules",
        type: "list",
        items: [
          "Candidates must transition sequentially: Applied -> Screening -> Interview -> Offer -> Joined.",
          "Offer letter CTC generation references the salary structure matrix defined by the CEO."
        ]
      }
    ],
    "Employees": [
      {
        title: "🧑‍💼 Documents Verification Rules",
        type: "list",
        items: [
          "All uploaded documents in the vault are checked for malware automatically.",
          "Documents must be verified by HR before probation confirmation can be executed."
        ]
      }
    ],
    "Onboarding": [
      {
        title: "📋 New Hire Onboarding Workflow",
        type: "list",
        items: [
          "Onboarding checklist is auto-generated relative to employee designation on offer acceptance.",
          "All onboarding task completions must be co-signed with digital signatures."
        ]
      }
    ],
    "Appraisals": [
      {
        title: "⭐ Appraisal Scoring Cycles",
        type: "list",
        items: [
          "Annual, bi-annual, and quarterly appraisal cycles are defined by HR.",
          "TL performance ratings compile automatically into increment proposals for CEO budget review."
        ]
      }
    ],
    "Exits": [
      {
        title: "🚪 Exit clearance checklists",
        type: "list",
        items: [
          "Exit notice generates automated asset checklists.",
          "NOC sign-off from IT is mandatory before FnF calculation is unlocked.",
          "Login portal access is automatically revoked at 18:00 on the last working day."
        ]
      }
    ],
    "Learning & L&D": [
      {
        title: "📚 L&D Training Prerequisites",
        type: "list",
        items: [
          "Mandatory training courses are defined based on designations.",
          "Successful completion is required to unlock probation confirmation."
        ]
      }
    ],
    "Team": [
      {
        title: "👥 Team Management constraints",
        type: "list",
        items: [
          "TL can manage daily tasks and availability profiles for their direct team only.",
          "Compensation values are entirely hidden from all TL team lists."
        ]
      }
    ],
    "Tasks": [
      {
        title: "📋 Sprint Task review parameters",
        type: "list",
        items: [
          "Sprint tasks follow a strict workflow: Backlog -> In Progress -> Code Review -> QA -> Done.",
          "Unreviewed PR tasks exceeding 24h trigger failsafe alerts automatically."
        ]
      }
    ],
    "Escalations": [
      {
        title: "🚨 Blocker escalation paths",
        type: "list",
        items: [
          "TL-submitted blockers trigger glowing alert panels on the CEO dashboard in real-time.",
          "Pending PR reviews >24h are escalated to TL dashboard for immediate peer-review reassignment."
        ]
      }
    ],
    "Expenses": [
      {
        title: "🧾 Expense Claims verification",
        type: "list",
        items: [
          "Uploading clean proof of receipt image is mandatory.",
          "Receipts are verified automatically using OCR before submitting for TL approval."
        ]
      }
    ],
    "Profile": [
      {
        title: "👤 Profile update permissions",
        type: "list",
        items: [
          "Personal detail updates are locked, requiring HR verification of documentation proofs.",
          "Bank detail updates are masked and masked logs recorded in audit."
        ]
      }
    ],
    "Resignation": [
      {
        title: "📝 Resignation submission guide",
        type: "list",
        items: [
          "Employee resignation submission triggers automated exit task boards for TL/HR.",
          "Last working day calculation is locked to statutory notice period default parameters."
        ]
      }
    ],
    "Help": [
      {
        title: "🆘 Employee Support desk",
        type: "list",
        items: [
          "IT tickets and general grievance requests are routed to specific help desks.",
          "Support SLA breaches automatically alert HR lead managers."
        ]
      }
    ],
    "Asset Requests": [
      {
        title: "💻 Asset Request workflows",
        type: "list",
        items: [
          "Hardware requests require TL justification before stock fulfillment.",
          "Digital e-signature NOC must be signed by employee on handover."
        ]
      }
    ]
  };

  for (let role in devSpecDatabase) {
    for (let module in devSpecDatabase[role]) {
      if (specsMap[module]) {
        devSpecDatabase[role][module].functionalSpecs = specsMap[module];
      }
    }
  }
})();
