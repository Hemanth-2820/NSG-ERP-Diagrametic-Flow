/**
 * NSG ERP — Frontend Specification Database
 * Complete Figma-style frontend developer guide for all 46 modules.
 * Covers: wireframe zones, component tree, design tokens, states,
 * interactions, form fields, responsive rules, and build notes.
 */

const frontendSpecDatabase = {

  /* ═══════════════════════════════════════════
     CEO / ADMIN  — 11 Modules
  ═══════════════════════════════════════════ */
  ceo: {

    "Dashboard": {
      wireframe: {
        description: "Executive command center. Sticky top bar + 4-zone responsive grid.",
        gridTemplate: `"kpi  kpi  kpi  kpi" 128px
                       "appr appr esc  esc" 1fr
                       "heat heat heat heat" 180px / 1fr 1fr 1fr 1fr`,
        zones: [
          { id: "kpi", label: "KPI Cards Row", type: "card", area: "kpi", note: "4 metric cards — headcount, payroll, projects, escalations" },
          { id: "appr", label: "Pending Approvals", type: "list", area: "appr", note: "Scrollable approval queue with action buttons" },
          { id: "esc", label: "Escalation Panel", type: "alert", area: "esc", note: "Alert banners stacked — color-coded by severity" },
          { id: "heat", label: "Attendance Heatmap", type: "chart", area: "heat", note: "Dept × date matrix, color by attendance %" }
        ]
      },
      components: [
        { name: "CeoDashboard", file: "src/pages/ceo/Dashboard.jsx", type: "Page", hooks: ["useQuery('/api/ceo/dashboard/kpis')", "useQuery('/api/ceo/dashboard/escalations')"], children: ["KpiStrip", "DashMainGrid", "AttendanceHeatmap"] },
        { name: "KpiStrip", file: "src/components/ceo/KpiStrip.jsx", type: "Section", hooks: [], children: ["KpiCard x4"] },
        { name: "KpiCard", file: "src/components/ceo/KpiCard.jsx", type: "Widget", hooks: [], props: ["value:number", "label:string", "trend:'up'|'down'|'flat'", "trendValue:number", "icon:string", "linkTo:string"] },
        { name: "PendingApprovalsPanel", file: "src/components/ceo/PendingApprovals.jsx", type: "Section", hooks: ["useQuery('/api/ceo/dashboard/pending-approvals')", "useState(selectedIds)", "useMutation(bulkApprove)"], children: ["ApprovalListItem", "BulkActionBar"] },
        { name: "ApprovalListItem", file: "src/components/ceo/ApprovalListItem.jsx", type: "Card", props: ["id", "type", "requestedBy", "dept", "submittedAt", "urgency", "onApprove", "onReject"] },
        { name: "EscalationPanel", file: "src/components/ceo/EscalationPanel.jsx", type: "Section", hooks: ["useQuery('/api/ceo/dashboard/escalations')"], children: ["EscalationBanner"] },
        { name: "EscalationBanner", file: "src/components/ceo/EscalationBanner.jsx", type: "Card", props: ["severity:'CRITICAL'|'HIGH'|'MEDIUM'", "sourceModule", "message", "triggeredAt", "linkTo"] },
        { name: "AttendanceHeatmap", file: "src/components/shared/Heatmap.jsx", type: "Chart", hooks: ["useQuery('/api/attendance/heatmap')"], props: ["data:HeatmapData[]", "labelX:string[]", "labelY:string[]"] }
      ],
      tokens: {
        colors: ["--kpi-card-bg: hsl(240,22%,11%)", "--kpi-value-color: hsl(265,80%,80%)", "--escalation-critical: hsl(0,80%,55%)", "--escalation-high: hsl(35,90%,60%)", "--escalation-medium: hsl(200,80%,55%)", "--approval-hover-bg: hsl(240,20%,14%)", "--heatmap-0: hsl(240,20%,13%)", "--heatmap-100: hsl(150,70%,45%)"],
        typography: ["KPI value: 28px / 800 weight / tabular-nums", "KPI label: 11px / 600 / uppercase / letter-spacing:0.1em", "Approval item name: 13px / 600", "Escalation message: 12.5px / 500", "Heatmap axis: 10px / 500"],
        spacing: ["KPI card padding: 20px 24px", "Grid gap between zones: 16px", "Approval item padding: 12px 16px", "Section header: margin-bottom 12px"]
      },
      states: [
        { component: "KpiCard", state: "loading", visual: "Skeleton pulse animation — 60px × 28px shimmer block + 11px label shimmer" },
        { component: "KpiCard", state: "populated", visual: "Large bold number + trend arrow badge (green ↑ / red ↓)" },
        { component: "PendingApprovalsPanel", state: "empty", visual: "Centered green ✅ icon + 'All caught up!' text + confetti microanimation" },
        { component: "PendingApprovalsPanel", state: "bulk-select", visual: "Checkboxes animate in on each item — action toolbar slides up from bottom" },
        { component: "EscalationBanner", state: "CRITICAL", visual: "Red glowing left border (box-shadow) + pulsing red dot + bold text" },
        { component: "EscalationBanner", state: "HIGH", visual: "Amber left border + static amber dot" },
        { component: "EscalationBanner", state: "resolved", visual: "Dimmed opacity 0.4 + strikethrough text + [Resolved] chip" },
        { component: "AttendanceHeatmap", state: "loading", visual: "Skeleton grid with shimmer effect across the matrix" }
      ],
      interactions: [
        { trigger: "Click KPI Card", animation: "scale(0.97) → 300ms ease → navigate with fade", behavior: "Navigates to relevant full report page" },
        { trigger: "Hover ApprovalListItem", animation: "background transitions from transparent to --approval-hover-bg (200ms)", behavior: "[Approve]/[Reject] buttons slide in from right (translateX(-40px→0)" },
        { trigger: "Click [Approve]", animation: "button scale(0.95) → spinner → green tick", behavior: "Optimistic removal: item slides up (translateY) + fadeOut 300ms, toast notification fires" },
        { trigger: "Click [Bulk Approve]", animation: "Confirm modal slides up (slideUp 250ms)", behavior: "Checkboxes appear on all items, action toolbar appears" },
        { trigger: "Hover Heatmap Cell", animation: "scale(1.4) 150ms + tooltip fadeIn", behavior: "Tooltip shows: Dept Name, Date, Attendance %" }
      ],
      formFields: [],
      responsive: [
        { bp: "≥1280px (Desktop)", layout: "Full 4-col KPI strip + 2-col main (Approvals|Escalations) + full heatmap" },
        { bp: "768–1279px (Tablet)", layout: "KPI cards 2×2 grid, Approvals and Escalations stack vertically, heatmap scrollable-x" },
        { bp: "<768px (Mobile)", layout: "KPI cards horizontal scroll, single column, heatmap hidden (replaced by simple % stat)" }
      ],
      buildNotes: [
        "Use TanStack Query (React Query) for all API calls — automatic caching and refetch on focus",
        "KPI cards: use `Intl.NumberFormat` for currency values with compact notation (1.2M)",
        "Escalation panel: use `useWebSocket` hook to receive real-time CRITICAL alerts without polling",
        "Heatmap: build with CSS Grid — do NOT use a chart library for this, it's a pure CSS grid for performance",
        "Bulk approve: use Optimistic Updates in TanStack Query — remove from UI immediately, roll back on error",
        "Attendance heatmap: load lazily below the fold using Intersection Observer"
      ]
    },

    "Company Setup": {
      wireframe: {
        description: "Multi-section configuration screen. Left nav tabs + right content panel.",
        gridTemplate: `"tabs content" 1fr / 200px 1fr`,
        zones: [
          { id: "tabs", label: "Config Tab Navigator", type: "sidebar", area: "tabs", note: "Tabs: Company Profile | Departments | Designations | Working Hours | Holidays" },
          { id: "content", label: "Config Content Panel", type: "form", area: "content", note: "Changes based on active tab — form, tree, or calendar" }
        ]
      },
      components: [
        { name: "CompanySetupPage", file: "src/pages/ceo/CompanySetup.jsx", type: "Page", hooks: ["useState(activeTab)"], children: ["SetupTabNav", "SetupContentPanel"] },
        { name: "SetupTabNav", file: "src/components/ceo/setup/SetupTabNav.jsx", type: "Nav", hooks: [], props: ["tabs:Tab[]", "activeTab", "onTabChange"] },
        { name: "CompanyProfileForm", file: "src/components/ceo/setup/CompanyProfile.jsx", type: "Form", hooks: ["useForm()", "useMutation(updateProfile)", "useState(logoPreview)"], children: ["LogoUploader", "AddressAutocomplete", "FormField x8"] },
        { name: "DepartmentTree", file: "src/components/ceo/setup/DeptTree.jsx", type: "Tree", hooks: ["useQuery('/api/company/departments')", "useState(expandedIds)", "useMutation(createDept)"], children: ["DeptTreeNode"] },
        { name: "DeptTreeNode", file: "src/components/ceo/setup/DeptTreeNode.jsx", type: "Node", hooks: [], props: ["dept:Dept", "level:number", "isExpanded", "children:Dept[]", "onAdd", "onEdit", "onDelete"] },
        { name: "ShiftConfigCard", file: "src/components/ceo/setup/ShiftCard.jsx", type: "Card", hooks: [], props: ["shift:Shift", "isDefault", "onEdit", "onSetDefault"] },
        { name: "HolidayCalendar", file: "src/components/ceo/setup/HolidayCalendar.jsx", type: "Calendar", hooks: ["useQuery('/api/company/holidays')", "useState(selectedYear)"], children: ["CalendarGrid", "HolidayModal"] }
      ],
      tokens: {
        colors: ["--tab-active-border: hsl(265,80%,60%)", "--tab-active-bg: hsl(265,40%,18%)", "--tree-node-hover: hsl(240,20%,14%)", "--tree-connector-line: hsl(240,20%,25%)", "--form-input-bg: hsl(240,22%,11%)", "--form-input-border: hsl(240,20%,28%)", "--form-input-focus: hsl(265,80%,60%)"],
        typography: ["Tab label: 13px / 600", "Section heading: 15px / 700", "Form label: 12px / 600 / uppercase / color: text3", "Input value: 14px / 400", "Tree node dept name: 13px / 600"],
        spacing: ["Tab nav width: 200px", "Content panel padding: 28px", "Form field margin-bottom: 18px", "Tree indent per level: 20px", "Section separator: margin 32px 0"]
      },
      states: [
        { component: "DeptTree", state: "empty", visual: "Illustration + 'Add your first department' CTA button" },
        { component: "DeptTreeNode", state: "hover", visual: "Background tints + [+Add Child] [Edit] [Delete] icons animate in from right" },
        { component: "CompanyProfileForm", state: "unsaved", visual: "Yellow 'Unsaved changes' sticky banner at top + save button pulses" },
        { component: "CompanyProfileForm", state: "saving", visual: "Submit button shows spinner, all fields disabled" },
        { component: "CompanyProfileForm", state: "saved", visual: "Green checkmark animation + 'Saved at HH:MM' timestamp" }
      ],
      interactions: [
        { trigger: "Click Tab", animation: "Tab indicator slides to new tab (translateX, 250ms ease)", behavior: "Content fades out → fades in (200ms cross-fade)" },
        { trigger: "Click [+] on Tree Node", animation: "Child node slides down and fades in (150ms)", behavior: "Inline form appears below parent node for new dept name" },
        { trigger: "Click [Delete Dept]", animation: "Confirmation tooltip appears (scale 0→1)", behavior: "Shows impact warning if active employees assigned" },
        { trigger: "Upload Company Logo", animation: "Drop zone pulses with border-dash animation on drag", behavior: "Preview renders immediately, 2MB max, auto-crop to 200×200px" }
      ],
      formFields: [
        { name: "company_name", label: "Company Name", type: "text", validation: "required|min:2|max:200", placeholder: "NSG Technologies Pvt Ltd" },
        { name: "gst_number", label: "GST Number", type: "text", validation: "required|pattern:GST_REGEX", placeholder: "27XXXXX1234X1ZX" },
        { name: "cin", label: "CIN", type: "text", validation: "required|length:21", placeholder: "U74900MH2010PTC123456" },
        { name: "registered_address", label: "Registered Address", type: "textarea", validation: "required|max:500", placeholder: "Full registered office address" },
        { name: "financial_year_start", label: "Financial Year Start", type: "select", validation: "required", options: ["April (recommended)", "January", "July"] },
        { name: "default_currency", label: "Default Currency", type: "select", validation: "required", options: ["INR ₹", "USD $", "EUR €"] }
      ],
      responsive: [
        { bp: "≥1280px", layout: "Fixed 200px left nav + fluid right content panel" },
        { bp: "768–1279px", layout: "Left nav collapses to icon-only (40px) + tooltip labels on hover" },
        { bp: "<768px", layout: "Left nav becomes horizontal scrollable tab bar at top, content below" }
      ],
      buildNotes: [
        "Department tree: build as recursive component — DeptTreeNode renders itself for children (max 3 levels deep)",
        "Use React Hook Form + Zod for form validation — schema-first validation",
        "Logo upload: use browser File API for preview, then FormData multipart POST",
        "Holiday calendar: use `date-fns` for date math — do not use moment.js",
        "Tab routing: use React Router sub-routes: `/ceo/setup/:tab` so browser back works",
        "Unsaved changes: use `beforeunload` event listener + React Router `prompt` to warn before leaving"
      ]
    },

    "Finance": {
      wireframe: {
        description: "Finance hub with horizontal sub-tabs. Each tab has a distinct layout.",
        gridTemplate: `"subtabs subtabs subtabs" 48px
                       "content content content" 1fr / 1fr 1fr 1fr`,
        zones: [
          { id: "subtabs", label: "Finance Sub-Tabs", type: "tabs", area: "subtabs", note: "Salary Structures | Budget Requests | Payroll Summary | Statutory | BI Forecast" },
          { id: "content", label: "Dynamic Tab Content", type: "mixed", area: "content", note: "Changes per sub-tab: card builder / list / summary table / checklist / chart" }
        ]
      },
      components: [
        { name: "FinancePage", file: "src/pages/ceo/Finance.jsx", type: "Page", hooks: ["useState(activeSubTab)"], children: ["FinanceSubTabs", "SalaryStructureBuilder", "BudgetRequestsList", "PayrollSummaryView", "StatutoryTracker", "BiCostForecast"] },
        { name: "SalaryStructureBuilder", file: "src/components/ceo/finance/SalaryBuilder.jsx", type: "Builder", hooks: ["useFieldArray(components)", "useMutation(saveStructure)"], children: ["ComponentRow", "AddComponentBtn", "TotalCalculator"] },
        { name: "ComponentRow", file: "src/components/ceo/finance/ComponentRow.jsx", type: "TableRow", hooks: [], props: ["index", "name", "type", "calcType", "value", "isTaxable", "onRemove", "onEdit"] },
        { name: "BudgetRequestsList", file: "src/components/ceo/finance/BudgetList.jsx", type: "List", hooks: ["useQuery('/api/finance/budget-requests')", "useMutation(approveBudget)"], children: ["BudgetRequestCard"] },
        { name: "BiCostForecast", file: "src/components/ceo/finance/BIChart.jsx", type: "Chart", hooks: ["useQuery('/api/finance/bi/cost-forecast')"], children: ["LineChart", "ForecastPanel", "AttritionHeatmap"] }
      ],
      tokens: {
        colors: ["--salary-component-row-bg: hsl(240,20%,12%)", "--budget-amount-color: hsl(150,70%,60%)", "--forecast-positive: hsl(150,70%,50%)", "--forecast-negative: hsl(0,70%,55%)", "--statutory-filed: hsl(150,70%,50%)", "--statutory-pending: hsl(35,90%,60%)", "--statutory-overdue: hsl(0,70%,55%)"],
        typography: ["Payroll gross total: 22px / 800 / tabular-nums", "Component amount: 14px / 600 / tabular-nums", "Budget requested: 16px / 700 / color: --budget-amount", "BI chart axis: 10px / 500"],
        spacing: ["Component row height: 52px", "Sub-tab height: 48px", "Builder padding: 24px", "Chart height: 300px"]
      },
      states: [
        { component: "SalaryStructureBuilder", state: "editing", visual: "Inline row editor expands — field inputs with focus rings appear" },
        { component: "BudgetRequestCard", state: "approved", visual: "Green tick badge + 'Approved by CEO on [date]' — row dimmed slightly" },
        { component: "BiCostForecast", state: "loading", visual: "Chart skeleton — animated line SVG shimmer" },
        { component: "StatutoryTracker", state: "overdue", visual: "Red pulsing border + 'OVERDUE' chip + days-overdue counter" }
      ],
      interactions: [
        { trigger: "Add Salary Component", animation: "Row slides in from top (translateY(-20px)→0, 200ms)", behavior: "New empty row appears at top of component list" },
        { trigger: "Drag to Reorder Row", animation: "Row lifts (box-shadow grows) + others shift with 150ms transition", behavior: "Custom drag-and-drop reordering of salary components" },
        { trigger: "Approve Budget", animation: "Button spinner → green tick → row moves to Approved section (150ms)", behavior: "Optimistic update — section counter increments" }
      ],
      formFields: [
        { name: "structure_name", label: "Structure Name", type: "text", validation: "required|unique", placeholder: "Senior Developer Structure" },
        { name: "component_name", label: "Component Name", type: "text", validation: "required", placeholder: "Basic Salary / HRA / Special Allowance" },
        { name: "component_type", label: "Type", type: "select", validation: "required", options: ["Fixed", "Variable", "Statutory"] },
        { name: "calc_type", label: "Calculation", type: "select", validation: "required", options: ["Flat Amount", "% of Basic", "% of Gross"] },
        { name: "value", label: "Amount / %", type: "number", validation: "required|min:0", placeholder: "25000 or 40" },
        { name: "is_taxable", label: "Taxable?", type: "toggle", validation: "", placeholder: "" }
      ],
      responsive: [
        { bp: "≥1280px", layout: "Sub-tabs horizontal + full-width content builder" },
        { bp: "768–1279px", layout: "Sub-tabs horizontal scroll, builder in 1-col" },
        { bp: "<768px", layout: "Sub-tabs become dropdown selector, components stack" }
      ],
      buildNotes: [
        "Salary builder: use `useFieldArray` from React Hook Form for dynamic component rows",
        "Drag-to-reorder: use @dnd-kit/sortable — lightweight and accessible",
        "BI forecast chart: use Recharts LineChart — supports gradients and custom tooltips",
        "Real-time total calculation: use `useWatch` from RHF to watch all component values",
        "Budget approval: use Optimistic Updates so UI updates instantly before server confirms"
      ]
    },

    "Approvals": {
      wireframe: {
        description: "Tabbed approval inbox with detail drawer. Tab per approval type.",
        gridTemplate: `"filter filter filter" 56px
                       "list   list   drawer" 1fr / 1fr 1fr 420px`,
        zones: [
          { id: "filter", label: "Type Filter Tabs + Bulk Toolbar", type: "tabs", area: "filter", note: "Tabs: All | Payroll | Budget | Resignation | Policy" },
          { id: "list", label: "Approval Request List", type: "list", area: "list", note: "Sortable table — urgency sort, date sort, with select checkboxes" },
          { id: "drawer", label: "Detail Slide-out Drawer", type: "sidebar", area: "drawer", note: "Slides in from right on row click — full detail + action buttons" }
        ]
      },
      components: [
        { name: "ApprovalsPage", file: "src/pages/ceo/Approvals.jsx", type: "Page", hooks: ["useState(activeType)", "useState(selectedIds)", "useState(openDrawerId)"], children: ["ApprovalTypeTabs", "ApprovalTable", "ApprovalDetailDrawer"] },
        { name: "ApprovalTable", file: "src/components/ceo/approvals/Table.jsx", type: "Table", hooks: ["useQuery('/api/approvals')", "useMutation(bulkAction)"], children: ["ApprovalRow"] },
        { name: "ApprovalRow", file: "src/components/ceo/approvals/Row.jsx", type: "TableRow", hooks: [], props: ["id", "type", "requestedBy", "dept", "urgency", "submittedAt", "status", "isSelected", "onSelect", "onClick"] },
        { name: "ApprovalDetailDrawer", file: "src/components/ceo/approvals/Drawer.jsx", type: "Drawer", hooks: ["useQuery('/api/approvals/:id')", "useQuery('/api/approvals/:id/audit-trail')", "useMutation(approve)", "useMutation(reject)"], children: ["AuditTrailTimeline", "CommentBox"] },
        { name: "AuditTrailTimeline", file: "src/components/shared/AuditTimeline.jsx", type: "Timeline", hooks: [], props: ["events:AuditEvent[]"] }
      ],
      tokens: {
        colors: ["--urgency-critical: hsl(0,80%,55%)", "--urgency-high: hsl(35,90%,60%)", "--urgency-normal: hsl(240,15%,55%)", "--drawer-bg: hsl(240,22%,10%)", "--drawer-border: hsl(265,40%,35%)", "--audit-timeline-line: hsl(240,20%,25%)"],
        typography: ["Approval type chip: 10px / 700 / uppercase", "Requestee name: 13px / 600", "Urgency badge: 10px / 800 / uppercase", "Audit event: 12px / 400", "Comment input: 13px / 400"],
        spacing: ["Drawer width: 420px", "Row height: 56px", "Drawer padding: 24px", "Audit event gap: 16px"]
      },
      states: [
        { component: "ApprovalTable", state: "bulk-select", visual: "Checkbox column slides in from left — select-all header checkbox appears" },
        { component: "ApprovalTable", state: "empty", visual: "'All clear ✅' illustration + 'No pending approvals' text" },
        { component: "ApprovalDetailDrawer", state: "open", visual: "Slides in from right (translateX: 420px→0, 300ms ease-out)" },
        { component: "ApprovalDetailDrawer", state: "closed", visual: "translateX 0→420px + backdrop fades out" }
      ],
      interactions: [
        { trigger: "Click table row", animation: "Drawer slides in from right (300ms ease-out)", behavior: "Selected row highlights, drawer populates with detail data" },
        { trigger: "Click [Approve] in drawer", animation: "Button → spinner → green tick (400ms)", behavior: "Drawer closes, row disappears from table with slide-up animation, success toast" },
        { trigger: "Press Escape", animation: "Drawer slides back out (250ms)", behavior: "Drawer closes, row deselects" },
        { trigger: "Drag column header", animation: "Column highlights + reorder indicator line", behavior: "Sortable columns — sort state persists in localStorage" }
      ],
      formFields: [
        { name: "reject_comment", label: "Rejection Reason", type: "textarea", validation: "required|min:10", placeholder: "Please explain the reason for rejection..." }
      ],
      responsive: [
        { bp: "≥1280px", layout: "3-col: filter + full list + 420px drawer (side-by-side)" },
        { bp: "768–1279px", layout: "Drawer becomes full-screen modal overlay instead of side panel" },
        { bp: "<768px", layout: "Drawer becomes bottom sheet (90vh), table rows simplified" }
      ],
      buildNotes: [
        "Drawer: use `Headless UI` Dialog or build with CSS transforms — NOT a library-provided sidebar",
        "Keyboard: Esc closes drawer, Arrow keys navigate rows, Space toggles selection",
        "Infinite scroll on approval list using Intersection Observer + TanStack Query cursor pagination",
        "Audit trail: use CSS custom counter for timeline numbered events",
        "Bulk select: use a Set() for selectedIds state — O(1) lookup performance"
      ]
    },

    "Projects": {
      wireframe: {
        description: "Project overview with toggle between Card Grid and Kanban views.",
        gridTemplate: `"toolbar toolbar" 56px
                       "cards   cards  " 1fr / 1fr 1fr`,
        zones: [
          { id: "toolbar", label: "Search + View Toggle + Filter", type: "toolbar", area: "toolbar", note: "Search bar, [Card View] [Table View] toggle, status filter chips" },
          { id: "cards", label: "Project Cards Grid / Sprint Board", type: "card", area: "cards", note: "Grid: 3-col project cards. Kanban: 4-col sprint board (CEO read-only)" }
        ]
      },
      components: [
        { name: "ProjectsPage", file: "src/pages/ceo/Projects.jsx", type: "Page", hooks: ["useState(viewMode:'card'|'kanban')", "useQuery('/api/projects')"], children: ["ProjectsToolbar", "ProjectCardGrid", "ProjectSignoffModal"] },
        { name: "ProjectCard", file: "src/components/shared/ProjectCard.jsx", type: "Card", hooks: [], props: ["project:Project", "onSignoff", "readOnly:boolean"] },
        { name: "BudgetUsageBar", file: "src/components/shared/BudgetBar.jsx", type: "Widget", hooks: [], props: ["used:number", "total:number", "currency:string"] },
        { name: "ProjectSignoffModal", file: "src/components/ceo/SignoffModal.jsx", type: "Modal", hooks: ["useMutation(signoff)", "useState(confirmed)"], children: ["MilestoneChecklist", "DigitalSignature"] },
        { name: "SprintBoardReadOnly", file: "src/components/ceo/SprintBoard.jsx", type: "Kanban", hooks: ["useQuery('/api/projects/:id/sprints')"], children: ["KanbanColumn x4", "TaskCard"] }
      ],
      tokens: {
        colors: ["--project-active: hsl(150,70%,50%)", "--project-on-hold: hsl(35,90%,60%)", "--project-completed: hsl(240,15%,45%)", "--budget-ok: hsl(150,70%,50%)", "--budget-warning: hsl(35,90%,60%)", "--budget-critical: hsl(0,70%,55%)", "--kanban-col-bg: hsl(240,20%,10%)"],
        typography: ["Project name: 15px / 700", "Client name: 12px / 500 / italic", "Budget used %: 13px / 700", "Deadline: 11px / 500", "Kanban column title: 12px / 700 / uppercase"],
        spacing: ["Card grid: 3 cols, gap 16px", "Card padding: 20px", "Budget bar height: 6px", "Kanban col width: 220px", "Sprint board gap: 12px"]
      },
      states: [
        { component: "ProjectCard", state: "budget-critical", visual: "Budget bar turns red + pulsing animation + 'Over budget' badge" },
        { component: "ProjectCard", state: "deadline-soon", visual: "Deadline text turns amber with ⚠️ icon — within 7 days" },
        { component: "SignoffModal", state: "signing", visual: "Digital signature canvas appears — finger/mouse draw signature" }
      ],
      interactions: [
        { trigger: "Toggle Card/Kanban", animation: "Content fades out/in with view switching (200ms)", behavior: "CEO sees Sprint board as read-only — no drag capabilities" },
        { trigger: "Click [Sign Off]", animation: "Modal scales up from center (transform: scale(0.95→1), 250ms)", behavior: "Milestone checklist + digital signature capture canvas" },
        { trigger: "Hover Budget Bar", animation: "Tooltip scales up from bar midpoint", behavior: "Shows exact: ₹X of ₹Y used (Z%)" }
      ],
      formFields: [],
      responsive: [
        { bp: "≥1280px", layout: "3-col project card grid, full Kanban with 4 columns" },
        { bp: "768–1279px", layout: "2-col card grid, Kanban with horizontal scroll" },
        { bp: "<768px", layout: "1-col cards, Kanban collapses to accordion-style columns" }
      ],
      buildNotes: [
        "Card view / Kanban toggle: store preference in localStorage per project",
        "Budget bar: pure CSS with custom property --budget-pct controlling the fill width",
        "Project sign-off: digital signature using `react-signature-canvas` library",
        "Kanban for CEO is READ-ONLY — disable pointer-events on drag handles",
        "Sprint board: use `@dnd-kit/core` for TL drag — disable for CEO role"
      ]
    },

    "Reports": {
      wireframe: {
        description: "Report explorer with left type selector, filter bar, and chart + table.",
        gridTemplate: `"typebar typebar typebar" 56px
                       "filters filters filters" 52px
                       "chart   chart   chart  " 320px
                       "table   table   table  " 1fr / 1fr 1fr 1fr`,
        zones: [
          { id: "typebar", label: "Report Type Tabs", type: "tabs", area: "typebar", note: "Headcount | Payroll Cost | Attendance | Leave Trends | Project Status | Attrition" },
          { id: "filters", label: "Filter Bar", type: "toolbar", area: "filters", note: "Date range picker + Dept multi-select + Export button" },
          { id: "chart", label: "Chart Visualizer", type: "chart", area: "chart", note: "Switches between Line/Bar/Pie based on report type" },
          { id: "table", label: "Data Table Preview", type: "table", area: "table", note: "Paginated data table matching the chart — download row" }
        ]
      },
      components: [
        { name: "ReportsPage", file: "src/pages/ceo/Reports.jsx", type: "Page", hooks: ["useState(reportType)", "useState(filters)", "useQuery('/api/reports/')"], children: ["ReportTypeTabs", "FilterBar", "ChartVisualizer", "ReportDataTable", "ExportButton"] },
        { name: "FilterBar", file: "src/components/shared/FilterBar.jsx", type: "Toolbar", hooks: ["useState(dateRange)", "useState(selectedDepts)"], props: ["onFiltersChange"] },
        { name: "DateRangePicker", file: "src/components/shared/DateRangePicker.jsx", type: "Input", hooks: [], props: ["from", "to", "onChange"] },
        { name: "ChartVisualizer", file: "src/components/shared/ChartVisualizer.jsx", type: "Chart", hooks: [], props: ["type:'line'|'bar'|'pie'", "data", "xKey", "yKeys", "colors"] },
        { name: "ReportDataTable", file: "src/components/shared/DataTable.jsx", type: "Table", hooks: ["useState(page)", "useState(sort)"], props: ["columns", "data", "pagination", "onSort", "onExport"] }
      ],
      tokens: {
        colors: ["--chart-primary: hsl(265,70%,65%)", "--chart-secondary: hsl(150,70%,55%)", "--chart-tertiary: hsl(35,90%,60%)", "--chart-grid-line: hsla(240,20%,50%,0.15)", "--filter-chip-active: hsl(265,60%,40%)", "--table-even-row: hsla(240,20%,11%,0.5)"],
        typography: ["Chart axis: 10px / 500 / color: text3", "Chart tooltip value: 14px / 700", "Table header: 11px / 700 / uppercase", "Table cell: 13px / 400", "Filter label: 12px / 600"],
        spacing: ["Chart height: 320px", "Filter bar height: 52px", "Table row height: 48px", "Filter chip padding: 6px 14px"]
      },
      states: [
        { component: "ChartVisualizer", state: "loading", visual: "Skeleton: animated SVG line path with dashed stroke shimmer" },
        { component: "ChartVisualizer", state: "no-data", visual: "Empty chart area with 'No data for selected period' + adjust-filter CTA" },
        { component: "ExportButton", state: "exporting", visual: "Spinner → progress bar → file download starts → checkmark" }
      ],
      interactions: [
        { trigger: "Switch report type tab", animation: "Chart transitions: fade out current → fade in new (300ms)", behavior: "Data refetches with new endpoint, table columns re-configure" },
        { trigger: "Hover chart data point", animation: "Tooltip fades in (150ms) at cursor position", behavior: "Tooltip shows exact values with date context" },
        { trigger: "Click table column sort", animation: "Sort icon rotates 180° (200ms)", behavior: "Data re-sorts clientside if loaded, else refetch with sort param" }
      ],
      formFields: [],
      responsive: [
        { bp: "≥1280px", layout: "Full chart (320px) + full table below" },
        { bp: "768–1279px", layout: "Chart 240px, table with horizontal scroll, filter bar wraps" },
        { bp: "<768px", layout: "Chart 200px, table simplified with fewer columns, filter as modal" }
      ],
      buildNotes: [
        "All charts: use `Recharts` — ResponsiveContainer makes them fill parent width automatically",
        "Date range picker: use `react-day-picker` with range mode",
        "Export: trigger `Blob` download from API response — track progress with ReadableStream",
        "Dept multi-select: use `react-select` with `isMulti` and custom dark theme",
        "Memoize chart data transformation with `useMemo` to avoid re-renders on scroll",
        "Store filter state in URL params (`useSearchParams`) so reports are shareable"
      ]
    },

    "Settings": {
      wireframe: {
        description: "Settings with left category nav. Audit log is the most critical — immutable table.",
        gridTemplate: `"nav content" 1fr / 240px 1fr`,
        zones: [
          { id: "nav", label: "Settings Category Nav", type: "sidebar", area: "nav", note: "RBAC | Audit Logs | Notifications | System Config | External Auditors" },
          { id: "content", label: "Settings Content", type: "mixed", area: "content", note: "Changes per category — matrix editor / immutable table / rule cards / key-value form" }
        ]
      },
      components: [
        { name: "SettingsPage", file: "src/pages/ceo/Settings.jsx", type: "Page", hooks: ["useState(activeCategory)"], children: ["SettingsCategoryNav", "RbacMatrix", "AuditLogViewer", "NotificationRules", "SystemConfig", "ExternalAuditors"] },
        { name: "RbacMatrix", file: "src/components/ceo/settings/RbacMatrix.jsx", type: "Table", hooks: ["useQuery('/api/rbac/permissions')", "useMutation(updateRbac)"], children: ["RbacCell"] },
        { name: "AuditLogViewer", file: "src/components/ceo/settings/AuditLog.jsx", type: "Table", hooks: ["useInfiniteQuery('/api/settings/audit-logs')", "useState(filters)"], children: ["AuditLogRow"] },
        { name: "NotificationRuleCard", file: "src/components/ceo/settings/NotifCard.jsx", type: "Card", hooks: [], props: ["rule:NotifRule", "onToggle", "onEdit"] }
      ],
      tokens: {
        colors: ["--rbac-yes: hsl(150,70%,50%)", "--rbac-no: hsl(0,70%,55%)", "--audit-row-hover: hsl(240,20%,14%)", "--audit-changed-highlight: hsla(35,90%,55%,0.1)", "--notif-active: hsl(265,70%,60%)"],
        typography: ["Audit log timestamp: 11px / 500 / monospace", "Audit action: 12px / 600", "Audit old/new value: 11px / 400 / monospace / color: text3", "RBAC module name: 12px / 600", "Toggle switch label: 13px / 500"],
        spacing: ["Audit table row: 44px", "RBAC matrix cell: 56px × 56px", "Category nav width: 240px", "Rule card padding: 16px"]
      },
      states: [
        { component: "AuditLogViewer", state: "filtered", visual: "Active filter chips appear above table + row count updates" },
        { component: "RbacMatrix", state: "editing", visual: "Toggle switches activate — modified cells get amber border" },
        { component: "RbacMatrix", state: "saving", visual: "All toggles freeze (pointer-events: none) + saving spinner in header" }
      ],
      interactions: [
        { trigger: "Toggle RBAC permission", animation: "Toggle switch animates (200ms spring)", behavior: "Cell turns amber (unsaved) — [Save Changes] button activates in header" },
        { trigger: "Scroll Audit Log", animation: "Infinite scroll: new rows slide in at bottom", behavior: "Load 50 more records when near bottom — no pagination buttons" },
        { trigger: "Filter Audit Log", animation: "Filter tag appears (scale 0→1, 150ms)", behavior: "Table refetches with filter params, row count badge updates" }
      ],
      formFields: [],
      responsive: [
        { bp: "≥1280px", layout: "Fixed 240px nav + fluid content" },
        { bp: "<1280px", layout: "Nav collapses to icon + label accordion" }
      ],
      buildNotes: [
        "Audit log: use TanStack Query `useInfiniteQuery` + Intersection Observer for infinite scroll",
        "RBAC matrix: debounce the save mutation by 1000ms — don't fire on every toggle",
        "Audit log table: NEVER add delete/edit buttons — enforce in both UI and API layer",
        "RBAC toggles: use Optimistic Updates — revert on API error with toast notification",
        "Audit log export: stream CSV using `ReadableStream` for large exports"
      ]
    },

    "Announcements": {
      wireframe: {
        description: "Compose panel on left, announcement feed + receipt tracker on right.",
        gridTemplate: `"compose feed" 1fr / 400px 1fr`,
        zones: [
          { id: "compose", label: "Compose Announcement", type: "form", area: "compose", note: "Rich text editor + audience selector + priority toggle + schedule option" },
          { id: "feed", label: "Posted Announcements", type: "list", area: "feed", note: "Chronological card feed with read receipt % per announcement" }
        ]
      },
      components: [
        { name: "AnnouncementsPage", file: "src/pages/ceo/Announcements.jsx", type: "Page", hooks: [], children: ["ComposePanel", "AnnouncementFeed"] },
        { name: "ComposePanel", file: "src/components/ceo/ComposePanel.jsx", type: "Form", hooks: ["useForm()", "useMutation(postAnnouncement)", "useState(audienceScope)"], children: ["RichTextEditor", "AudienceSelector", "PriorityToggle", "ScheduleInput"] },
        { name: "RichTextEditor", file: "src/components/shared/RichTextEditor.jsx", type: "Editor", hooks: [], props: ["value", "onChange", "placeholder"] },
        { name: "AudienceSelector", file: "src/components/ceo/AudienceSelector.jsx", type: "Select", hooks: ["useQuery('/api/company/departments')"], props: ["value", "onChange"] },
        { name: "AnnouncementCard", file: "src/components/ceo/AnnouncementCard.jsx", type: "Card", hooks: [], props: ["announcement:Announcement", "onViewReceipts"] },
        { name: "ReadReceiptDrawer", file: "src/components/ceo/ReadReceiptDrawer.jsx", type: "Drawer", hooks: ["useQuery('/api/announcements/:id/receipts')"], children: ["ReadProgressBar", "UnreadListTable"] }
      ],
      tokens: {
        colors: ["--urgent-badge-bg: hsl(0,80%,20%)", "--urgent-badge-border: hsl(0,80%,50%)", "--receipt-bar-bg: hsl(240,20%,18%)", "--receipt-bar-fill: hsl(150,70%,50%)", "--compose-border: hsl(240,20%,28%)", "--editor-toolbar-bg: hsl(240,22%,11%)"],
        typography: ["Announcement title: 15px / 700", "Announcement body: 13px / 400 / line-height 1.7", "Read % text: 12px / 700 / tabular-nums", "Posted date: 11px / 400 / text3", "Priority badge: 10px / 800 / uppercase"],
        spacing: ["Compose panel width: 400px", "Card padding: 20px", "Feed gap: 12px", "Receipt bar height: 8px"]
      },
      states: [
        { component: "ComposePanel", state: "sending", visual: "All inputs freeze + submit button shows spinner + progress indicator" },
        { component: "ComposePanel", state: "sent", visual: "Success animation (checkmark draw) → panel resets to empty after 2s" },
        { component: "AnnouncementCard", state: "urgent", visual: "Red left border + 'URGENT' pill badge at top right of card" }
      ],
      interactions: [
        { trigger: "Select Audience", animation: "Scope pills animate in below selector (stagger 50ms each)", behavior: "Shows affected count: 'Sending to 47 people'" },
        { trigger: "Click [View Receipts]", animation: "Drawer slides in from right (300ms)", behavior: "Receipt drawer shows % read + list of who hasn't read yet" },
        { trigger: "Post Announcement", animation: "Card appears at top of feed with slide-down + fadeIn (300ms)", behavior: "New card is highlighted briefly in blue then normalizes" }
      ],
      formFields: [
        { name: "title", label: "Announcement Title", type: "text", validation: "required|max:255", placeholder: "Important Policy Update — April 2025" },
        { name: "body", label: "Announcement Body", type: "richtext", validation: "required|min:10", placeholder: "Write your announcement here..." },
        { name: "priority", label: "Priority", type: "toggle", validation: "", placeholder: "Normal / Urgent" },
        { name: "scheduled_at", label: "Schedule For", type: "datetime-local", validation: "future_date", placeholder: "Leave blank to post immediately" }
      ],
      responsive: [
        { bp: "≥1280px", layout: "Side-by-side: 400px compose + fluid feed" },
        { bp: "768–1279px", layout: "Compose collapses to floating [+] FAB button — modal on click" },
        { bp: "<768px", layout: "Feed only — compose via FAB modal" }
      ],
      buildNotes: [
        "Rich text editor: use `TipTap` with StarterKit — lightweight, headless, fully customizable",
        "Audience multi-select: build custom component — NOT react-select (for better keyboard UX)",
        "Scheduled post: use `datetime-local` input, validate that time is in the future",
        "Read receipts: poll every 30s while drawer is open (TanStack Query refetchInterval)"
      ]
    },

    "Strategy & OKRs": {
      wireframe: {
        description: "OKR board with quarter selector. Left: objectives list. Right: progress detail.",
        gridTemplate: `"qselect qselect" 52px
                       "okrlist okrdetail" 1fr / 340px 1fr`,
        zones: [
          { id: "qselect", label: "Quarter + Year Selector", type: "toolbar", area: "qselect", note: "Q1/Q2/Q3/Q4 toggle + year picker + OKR progress ring overview" },
          { id: "okrlist", label: "Objectives List", type: "list", area: "okrlist", note: "Each objective with overall % progress ring + status badge" },
          { id: "okrdetail", label: "Key Results Detail Panel", type: "section", area: "okrdetail", note: "Selected OKR's key results with progress bars + cascade link status" }
        ]
      },
      components: [
        { name: "OKRPage", file: "src/pages/ceo/OKRs.jsx", type: "Page", hooks: ["useState(quarter)", "useState(year)", "useState(selectedOkrId)", "useQuery('/api/okrs')"], children: ["QuarterSelector", "OkrList", "OkrDetail"] },
        { name: "OkrObjectiveCard", file: "src/components/ceo/okr/OkrCard.jsx", type: "Card", hooks: [], props: ["objective:OkrObjective", "isSelected", "onClick"] },
        { name: "ProgressRing", file: "src/components/shared/ProgressRing.jsx", type: "SVG", hooks: [], props: ["progress:number (0-100)", "color:string", "size:number", "strokeWidth:number"] },
        { name: "KeyResultBar", file: "src/components/ceo/okr/KRBar.jsx", type: "Section", hooks: ["useMutation(updateKRProgress)"], props: ["kr:KeyResult", "cascadeSprintId?:number"] },
        { name: "CascadeMapper", file: "src/components/ceo/okr/CascadeMapper.jsx", type: "Form", hooks: ["useQuery('/api/tl/sprints')", "useMutation(cascadeLink)"], props: ["keyResultId", "onLinked"] }
      ],
      tokens: {
        colors: ["--okr-on-track: hsl(150,70%,50%)", "--okr-at-risk: hsl(35,90%,60%)", "--okr-behind: hsl(0,70%,55%)", "--okr-completed: hsl(265,70%,60%)", "--kr-bar-bg: hsl(240,20%,15%)", "--cascade-link-color: hsl(210,80%,60%)"],
        typography: ["Objective title: 14px / 700", "Progress %: 20px / 800 inside ring (SVG text)", "KR title: 13px / 600", "KR current/target: 12px / 700 / tabular-nums", "Status badge: 10px / 700 / uppercase"],
        spacing: ["Objectives list width: 340px", "Progress ring size: 64px", "KR progress bar height: 8px", "KR row gap: 16px"]
      },
      states: [
        { component: "OkrObjectiveCard", state: "at-risk", visual: "Amber border + ⚠️ icon + pulsing amber status chip" },
        { component: "OkrObjectiveCard", state: "completed", visual: "Green checkmark + opacity slightly reduced — history mode" },
        { component: "KeyResultBar", state: "updating", visual: "Input field appears in-place for entering current_value — inline edit mode" }
      ],
      interactions: [
        { trigger: "Click Objective", animation: "Detail panel slides in with translateX animation (250ms)", behavior: "Selected card gets active border, detail populates" },
        { trigger: "Update KR Progress", animation: "Bar fill transitions to new width with ease (500ms)", behavior: "% and status recalculate live, ring updates simultaneously" },
        { trigger: "Link OKR to Sprint", animation: "Cascade badge appears on KR row (scale 0→1, 200ms)", behavior: "Sprint ID stored, cascade link badge shows sprint name" }
      ],
      formFields: [
        { name: "objective_title", label: "Objective Title", type: "text", validation: "required|max:255", placeholder: "Launch Client Portal MVP by Q3" },
        { name: "quarter", label: "Quarter", type: "select", validation: "required", options: ["Q1", "Q2", "Q3", "Q4"] },
        { name: "kr_title", label: "Key Result", type: "text", validation: "required", placeholder: "Achieve 95% test coverage" },
        { name: "target_value", label: "Target Value", type: "number", validation: "required|min:0", placeholder: "100" },
        { name: "unit", label: "Unit", type: "text", validation: "required", placeholder: "% / tasks / users / $" }
      ],
      responsive: [
        { bp: "≥1280px", layout: "340px objective list + fluid detail panel" },
        { bp: "<1280px", layout: "Objectives become horizontal scroll row, detail panel full width" }
      ],
      buildNotes: [
        "Progress ring: SVG circle with `stroke-dasharray` and `stroke-dashoffset` driven by progress prop",
        "Animate progress ring: use `requestAnimationFrame` to count up from previous value to new value",
        "OKR cascade link to sprint: use a searchable `Combobox` (Headless UI) to search sprint names",
        "Inline KR edit: double-click to activate, Enter or blur to save, Escape to cancel"
      ]
    },

    "People": {
      wireframe: {
        description: "Employee directory with search/filter and profile side panel.",
        gridTemplate: `"search search" 60px
                       "table  profile" 1fr / 1fr 380px`,
        zones: [
          { id: "search", label: "Search + Filter Bar", type: "toolbar", area: "search", note: "Global search + Dept filter + Status filter + [+ Add Employee] + [Export CSV]" },
          { id: "table", label: "Employee Data Table", type: "table", area: "table", note: "Paginated table — photo, name, dept, designation, status badge, join date" },
          { id: "profile", label: "Employee Profile Side Panel", type: "sidebar", area: "profile", note: "Slides open on row click — tabs: Info | Documents | Leave Balance | Payroll" }
        ]
      },
      components: [
        { name: "PeoplePage", file: "src/pages/ceo/People.jsx", type: "Page", hooks: ["useQuery('/api/employees')", "useState(selectedId)", "useState(filters)"], children: ["EmployeeSearchBar", "EmployeeTable", "EmployeeProfilePanel"] },
        { name: "EmployeeTable", file: "src/components/shared/EmployeeTable.jsx", type: "Table", hooks: ["useState(page)", "useState(sort)"], children: ["EmployeeRow", "AvatarCell", "StatusChip"] },
        { name: "EmployeeProfilePanel", file: "src/components/shared/EmployeeProfile.jsx", type: "Panel", hooks: ["useQuery('/api/employees/:id')", "useState(activeTab)"], children: ["ProfileInfoTab", "DocumentsTab", "LeaveBalanceTab"] },
        { name: "RBACRoleDropdown", file: "src/components/ceo/RbacRoleDropdown.jsx", type: "Select", hooks: ["useMutation(updateRole)"], props: ["employeeId", "currentRole", "onChanged"] }
      ],
      tokens: {
        colors: ["--status-active: hsl(150,70%,50%)", "--status-inactive: hsl(240,15%,40%)", "--status-notice: hsl(35,90%,60%)", "--avatar-fallback-bg: hsl(265,40%,30%)", "--profile-panel-bg: hsl(240,22%,9%)", "--tab-active-underline: hsl(265,80%,60%)"],
        typography: ["Employee name: 13px / 600", "Designation: 12px / 400 / text3", "Status badge: 10px / 700 / uppercase", "Join date: 11px / 400", "Profile heading: 16px / 700"],
        spacing: ["Table row height: 60px", "Avatar size: 36px", "Profile panel width: 380px", "Profile tab height: 44px"]
      },
      states: [
        { component: "EmployeeTable", state: "loading", visual: "Skeleton rows: animated shimmer for avatar circle + 3 text bars" },
        { component: "EmployeeTable", state: "no-results", visual: "'No employees match your search' + clear-filter CTA" },
        { component: "EmployeeProfilePanel", state: "open", visual: "Slides in from right — translateX(380px→0) in 300ms" }
      ],
      interactions: [
        { trigger: "Click Employee Row", animation: "Profile panel slides in from right (300ms)", behavior: "Selected row gets blue-left border highlight" },
        { trigger: "Change RBAC Role", animation: "Dropdown closes with pop animation", behavior: "Confirmation modal: 'This will affect this user's access immediately. Confirm?'" },
        { trigger: "Click [Export CSV]", animation: "Button → spinner → download starts", behavior: "Downloads employees.csv with current filter applied" }
      ],
      formFields: [
        { name: "first_name", label: "First Name", type: "text", validation: "required|max:50", placeholder: "Arjun" },
        { name: "last_name", label: "Last Name", type: "text", validation: "required|max:50", placeholder: "Sharma" },
        { name: "email", label: "Work Email", type: "email", validation: "required|email|unique", placeholder: "arjun@nsgtech.com" },
        { name: "department_id", label: "Department", type: "select", validation: "required", placeholder: "Select department" },
        { name: "designation_id", label: "Designation", type: "select", validation: "required", placeholder: "Select designation" },
        { name: "join_date", label: "Joining Date", type: "date", validation: "required|not_future", placeholder: "" },
        { name: "emp_type", label: "Employment Type", type: "radio", validation: "required", options: ["Full-time", "Part-time", "Contract"] }
      ],
      responsive: [
        { bp: "≥1280px", layout: "Full table + 380px profile side panel" },
        { bp: "768–1279px", layout: "Profile panel becomes full modal overlay" },
        { bp: "<768px", layout: "Table simplified (3 cols: avatar/name/status), profile as bottom sheet" }
      ],
      buildNotes: [
        "Table virtualization: use `TanStack Virtual` for large employee lists (10k+) — renders only visible rows",
        "Avatar: show initials as fallback if no photo — colorize bg based on employee ID hash",
        "CSV export: generate clientside with Papa Parse if data already loaded, else stream from API",
        "Profile panel: lazy-load each tab content — only fetch documents when Documents tab is clicked"
      ]
    },

    "Messaging & Meet": {
      wireframe: {
        description: "Chat split view — left: room list + right: chat window. Video call as overlay.",
        gridTemplate: `"rooms messages" 1fr / 280px 1fr`,
        zones: [
          { id: "rooms", label: "Room List + DM Search", type: "sidebar", area: "rooms", note: "Search bar + DM contacts + Department rooms list with unread count badges" },
          { id: "messages", label: "Chat Window", type: "chat", area: "messages", note: "Message bubbles (sent/received) + input bar + attachment + emoji + video call btn" }
        ]
      },
      components: [
        { name: "MessagingPage", file: "src/pages/shared/Messaging.jsx", type: "Page", hooks: ["useState(activeRoomId)", "useWebSocket(chat)"], children: ["RoomListPanel", "ChatWindow"] },
        { name: "RoomListPanel", file: "src/components/shared/RoomList.jsx", type: "Panel", hooks: ["useQuery('/api/chat/rooms')", "useState(searchQuery)"], children: ["RoomItem"] },
        { name: "ChatWindow", file: "src/components/shared/ChatWindow.jsx", type: "Section", hooks: ["useInfiniteQuery(messages)", "useWebSocket(messages)", "useState(draft)", "useRef(scrollBottom)"], children: ["MessageBubble", "ChatInputBar"] },
        { name: "MessageBubble", file: "src/components/shared/MessageBubble.jsx", type: "Widget", hooks: [], props: ["message:Message", "isSelf:boolean", "showAvatar:boolean"] },
        { name: "ChatInputBar", file: "src/components/shared/ChatInputBar.jsx", type: "Form", hooks: ["useState(draft)", "useState(attachment)"], props: ["onSend", "roomId"] },
        { name: "VideoCallOverlay", file: "src/components/shared/VideoCall.jsx", type: "Overlay", hooks: ["useWebRTC(roomId)", "useState(isMuted)", "useState(isCamOn)", "useState(isScreenShare)"], children: ["VideoTrack", "CallControls"] }
      ],
      tokens: {
        colors: ["--sent-bubble-bg: hsl(265,50%,25%)", "--recv-bubble-bg: hsl(240,20%,14%)", "--room-active: hsl(265,40%,18%)", "--unread-badge: hsl(0,80%,55%)", "--online-dot: hsl(150,70%,50%)", "--video-controls-bg: hsla(240,25%,8%,0.9)"],
        typography: ["Message text: 13px / 400 / line-height 1.6", "Timestamp: 10px / 400 / text3", "Room name: 13px / 600", "Unread badge: 10px / 800", "Chat input: 13px / 400"],
        spacing: ["Room list width: 280px", "Message bubble max-width: 72%", "Input bar height: 56px", "Bubble padding: 10px 14px", "Message gap: 4px (same sender), 12px (different sender)"]
      },
      states: [
        { component: "MessageBubble", state: "sending", visual: "Slightly transparent (opacity: 0.7) + single grey tick" },
        { component: "MessageBubble", state: "sent", visual: "Single grey tick appears" },
        { component: "MessageBubble", state: "read", visual: "Double blue tick" },
        { component: "RoomItem", state: "unread", visual: "Bold room name + unread count badge + slight blue-left border" },
        { component: "VideoCallOverlay", state: "active", visual: "Full-screen dark overlay with video tiles + floating controls bar" }
      ],
      interactions: [
        { trigger: "Send message", animation: "Bubble appears at bottom with scale(0.9→1) + fadeIn (100ms)", behavior: "Scroll to bottom instantly, optimistic render before server confirms" },
        { trigger: "Click [Start Video]", animation: "Overlay fades in (300ms), video tiles appear", behavior: "WebRTC room created, peer connection established" },
        { trigger: "Hover message", animation: "Emoji reaction bar appears above bubble (scale 0→1, 150ms)", behavior: "Shows 6 quick reactions + '...' for full emoji picker" }
      ],
      formFields: [],
      responsive: [
        { bp: "≥1280px", layout: "280px room list + fluid chat window side-by-side" },
        { bp: "768–1279px", layout: "Room list collapses to icon strip (56px) + tooltip room names" },
        { bp: "<768px", layout: "Room list is separate screen (back button to return), chat is full screen" }
      ],
      buildNotes: [
        "WebSocket: use `socket.io-client` — connect on mount, disconnect on unmount (cleanup in useEffect return)",
        "Message list: use `TanStack Virtual` for windowed rendering — chat can have 10k+ messages",
        "Auto-scroll: only auto-scroll to bottom if user is already at bottom (check scrollTop + clientHeight vs scrollHeight)",
        "Video: use `simple-peer` (WebRTC wrapper) or raw RTCPeerConnection — signaling via WebSocket",
        "Emoji picker: use `emoji-picker-element` (tiny, web component based, native emoji rendering)",
        "File upload: drag-and-drop on chat window using HTML5 DnD events — show progress bar in bubble"
      ]
    }

  }, // end ceo


  /* ═══════════════════════════════════════════
     HR MANAGER — 13 Modules
  ═══════════════════════════════════════════ */
  hr: {

    "Dashboard": {
      wireframe: {
        description: "HR action center — SLA watchdogs and quick-access trays.",
        gridTemplate: `"actions  actions  actions  actions" 110px
                       "joiners  joiners  exits    exits  " 260px
                       "grievance grievance tickets tickets" 1fr / 1fr 1fr 1fr 1fr`,
        zones: [
          { id: "actions", label: "Action Count Cards", type: "card", area: "actions", note: "Open Onboardings | Pending Exits | Active Recruitments | Unresolved Grievances" },
          { id: "joiners", label: "New Joiners This Month", type: "table", area: "joiners", note: "Mini table: name, joining date, dept, onboarding status bar" },
          { id: "exits", label: "Upcoming Exits (30 days)", type: "table", area: "exits", note: "Mini table: name, LWD, notice days remaining, FnF status" },
          { id: "grievance", label: "Grievance SLA Watchdog", type: "alert", area: "grievance", note: "Alert list — red border if SLA breached (>5 days open)" }
        ]
      },
      components: [
        { name: "HrDashboard", file: "src/pages/hr/Dashboard.jsx", type: "Page", hooks: ["useQuery('/api/hr/dashboard/summary')"], children: ["HrActionCards", "NewJoinersTable", "UpcomingExitsTable", "GrievanceSlaList"] },
        { name: "HrActionCard", file: "src/components/hr/HrActionCard.jsx", type: "Card", props: ["count:number", "label:string", "icon:string", "status:'ok'|'warning'|'critical'", "linkTo:string"] },
        { name: "GrievanceSlaList", file: "src/components/hr/GrievanceSla.jsx", type: "List", hooks: ["useQuery('/api/hr/dashboard/grievances')"], children: ["GrievanceSlaItem"] }
      ],
      tokens: {
        colors: ["--sla-ok: hsl(150,70%,50%)", "--sla-breach: hsl(0,70%,55%)", "--sla-warning: hsl(35,90%,60%)", "--joiner-status-bar: hsl(265,70%,60%)"],
        typography: ["Action count: 28px / 800", "Card label: 12px / 600 / uppercase", "Grievance ticket ID: 11px / 600 / monospace", "SLA days: 12px / 700 / color varies by status"],
        spacing: ["Action card min-width: 160px", "Mini table row: 44px", "Grievance item padding: 12px 16px", "Section gap: 16px"]
      },
      states: [
        { component: "GrievanceSlaItem", state: "breached", visual: "Red glowing border (box-shadow 0 0 0 2px red) + 'SLA BREACHED' badge + pulsing red dot" },
        { component: "GrievanceSlaItem", state: "warning", visual: "Amber border + 'Due soon' amber badge" }
      ],
      interactions: [
        { trigger: "Click Action Card", animation: "scale(0.97) → navigate", behavior: "Goes to relevant module (e.g. Onboardings page)" },
        { trigger: "Click [Resolve] on Grievance", animation: "Item slides up and removes from list (300ms)", behavior: "Resolves ticket, SLA counter stops" }
      ],
      formFields: [],
      responsive: [
        { bp: "≥1280px", layout: "4-col action cards + 2-col joiners/exits + full grievance list" },
        { bp: "<768px", layout: "Stacked sections, action cards 2×2, tables simplified" }
      ],
      buildNotes: [
        "Poll HR dashboard every 60s using TanStack Query `refetchInterval: 60000`",
        "SLA countdown: calculate server-side (days_open) and color-code clientside",
        "Grievance chat: navigate to Messaging tab with pre-selected grievance room"
      ]
    },

    "Recruitment": {
      wireframe: {
        description: "ATS Kanban pipeline + detail panel for selected candidate.",
        gridTemplate: `"toolbar toolbar toolbar toolbar toolbar" 56px
                       "applied screening interview offer joined" 1fr / 1fr 1fr 1fr 1fr 1fr`,
        zones: [
          { id: "toolbar", label: "Search + Add Candidate", type: "toolbar", area: "toolbar", note: "Search by name/role, [+ Add Candidate] button, source filter chips" },
          { id: "applied", label: "Applied", type: "kanban", area: "applied", note: "Kanban column — candidate cards" },
          { id: "screening", label: "Screening", type: "kanban", area: "screening", note: "Kanban column" },
          { id: "interview", label: "Interview", type: "kanban", area: "interview", note: "Kanban column + interview schedule badge" },
          { id: "offer", label: "Offer Sent", type: "kanban", area: "offer", note: "Kanban column + offer status badge" },
          { id: "joined", label: "Joined", type: "kanban", area: "joined", note: "Kanban column — converts to employee" }
        ]
      },
      components: [
        { name: "RecruitmentPage", file: "src/pages/hr/Recruitment.jsx", type: "Page", hooks: ["useQuery('/api/recruitment/candidates')", "useState(selectedId)"], children: ["RecruitmentToolbar", "AtsKanbanBoard", "CandidateDetailDrawer"] },
        { name: "AtsKanbanBoard", file: "src/components/hr/AtsKanban.jsx", type: "Kanban", hooks: ["useMutation(moveCandidate)"], children: ["KanbanColumn", "CandidateCard"] },
        { name: "CandidateCard", file: "src/components/hr/CandidateCard.jsx", type: "Card", hooks: [], props: ["candidate:Candidate", "onOpen", "onReject"] },
        { name: "CandidateDetailDrawer", file: "src/components/hr/CandidateDrawer.jsx", type: "Drawer", hooks: ["useQuery('/api/recruitment/candidates/:id')", "useMutation(updateStage)", "useMutation(scheduleInterview)", "useMutation(generateOffer)"], children: ["ResumeViewer", "InterviewScheduler", "OfferLetterBuilder"] },
        { name: "OfferLetterBuilder", file: "src/components/hr/OfferLetterBuilder.jsx", type: "Form", hooks: ["useForm()", "useState(template)", "useMutation(sendOffer)"], children: ["TemplatePicker", "SalaryBreakupTable", "EsignGate"] }
      ],
      tokens: {
        colors: ["--stage-applied: hsl(240,20%,15%)", "--stage-interview: hsl(210,60%,20%)", "--stage-offer: hsl(265,40%,20%)", "--stage-joined: hsl(150,50%,18%)", "--days-in-stage-warning: hsl(35,90%,60%)", "--candidate-card-border: hsl(240,20%,28%)"],
        typography: ["Candidate name: 13px / 700", "Role applied: 12px / 400 / text3", "Days in stage: 10px / 600 / color varies", "Stage column title: 11px / 700 / uppercase", "Stage count badge: 11px / 700"],
        spacing: ["Kanban column width: min 180px / flex 1", "Candidate card padding: 12px 14px", "Card gap within column: 8px", "Column header height: 44px"]
      },
      states: [
        { component: "CandidateCard", state: "stale", visual: "'⚠️ X days in stage' amber badge — warn if >7 days in one stage" },
        { component: "AtsKanbanBoard", state: "dragging", visual: "Source card becomes semi-transparent (opacity: 0.5), target column highlights" },
        { component: "OfferLetterBuilder", state: "sending", visual: "Overlay spinner on the document preview + progress bar" }
      ],
      interactions: [
        { trigger: "Drag candidate card", animation: "Card lifts (scale 1.03, box-shadow grows) while dragging", behavior: "Drop on new column moves candidate to that stage + API call" },
        { trigger: "Click [Schedule Interview]", animation: "Modal slides up (slideUp 250ms)", behavior: "Calendar + time slot picker + interviewer assignment dropdown" },
        { trigger: "Click [Generate Offer]", animation: "Document preview animates in (fadeIn 300ms)", behavior: "Pre-filled offer letter from template — editable before sending" }
      ],
      formFields: [
        { name: "candidate_name", label: "Candidate Name", type: "text", validation: "required", placeholder: "Priya Menon" },
        { name: "email", label: "Email", type: "email", validation: "required|email", placeholder: "priya@gmail.com" },
        { name: "role_applied", label: "Role Applied For", type: "text", validation: "required", placeholder: "Senior Frontend Developer" },
        { name: "source", label: "Source", type: "select", validation: "required", options: ["LinkedIn", "Job Board", "Referral", "Direct Walk-in"] },
        { name: "resume_url", label: "Resume", type: "file", validation: "required|pdf|max:5mb", placeholder: "" }
      ],
      responsive: [
        { bp: "≥1280px", layout: "5-col Kanban (all stages visible) + 420px drawer" },
        { bp: "768–1279px", layout: "Kanban horizontally scrollable — 3 stages visible at once" },
        { bp: "<768px", layout: "Kanban becomes accordion per stage — tap to expand" }
      ],
      buildNotes: [
        "Kanban drag: use `@dnd-kit/core` + `@dnd-kit/sortable` — supports touch/mobile",
        "Resume viewer: use `react-pdf` (PDF.js wrapper) to render PDF inline in drawer",
        "Offer letter preview: render HTML template to a `<div>` then use `html2pdf.js` for PDF generation",
        "Candidate stage transition: show confirmation dialog if moving backwards (e.g. Interview → Applied)",
        "Interview room: auto-generate WebRTC token on interview schedule creation"
      ]
    },

    "Attendance": {
      wireframe: {
        description: "Attendance register as a date × employee grid with filter controls.",
        gridTemplate: `"controls controls controls" 56px
                       "register register register" 1fr / 1fr 1fr 1fr`,
        zones: [
          { id: "controls", label: "Dept + Month Filter + Exception Toggle", type: "toolbar", area: "controls", note: "Dept dropdown + Month picker + [Show Exceptions Only] toggle + CSV export" },
          { id: "register", label: "Attendance Register Grid", type: "table", area: "register", note: "Sticky first col (employee names) + horizontal scroll for dates" }
        ]
      },
      components: [
        { name: "HrAttendancePage", file: "src/pages/hr/Attendance.jsx", type: "Page", hooks: ["useState(dept)", "useState(month)", "useQuery('/api/attendance')"], children: ["AttendanceToolbar", "AttendanceRegisterGrid", "ExceptionsList", "CorrectionInbox"] },
        { name: "AttendanceRegisterGrid", file: "src/components/hr/AttendanceGrid.jsx", type: "Grid", hooks: ["useState(filterMode)"], children: ["AttendanceCellMatrix"] },
        { name: "AttendanceCell", file: "src/components/hr/AttendanceCell.jsx", type: "Cell", hooks: [], props: ["status:'P'|'A'|'L'|'WFH'|'H'", "clockIn?", "clockOut?", "exceptionFlag?", "onClick"] },
        { name: "CorrectionInbox", file: "src/components/hr/CorrectionInbox.jsx", type: "List", hooks: ["useQuery('/api/attendance/corrections?status=pending')", "useMutation(approveCorrection)"], children: ["CorrectionCard"] }
      ],
      tokens: {
        colors: ["--status-P: hsl(150,60%,25%)", "--status-A: hsl(0,60%,22%)", "--status-L: hsl(35,70%,22%)", "--status-WFH: hsl(210,60%,22%)", "--status-H: hsl(240,20%,18%)", "--exception-flag: hsl(0,80%,60%)", "--cell-hover: hsl(265,40%,20%)"],
        typography: ["Cell status letter: 11px / 700 / uppercase", "Clock time: 9px / 400 / monospace", "Employee name: 12px / 600", "Date header: 11px / 600", "Exception flag icon: 12px red"],
        spacing: ["Grid cell: 52px × 52px", "Employee name col: 160px", "Date header height: 36px", "Row height: 52px"]
      },
      states: [
        { component: "AttendanceCell", state: "exception", visual: "Orange border + ⚠️ icon overlay on cell — hover reveals exception type tooltip" },
        { component: "AttendanceCell", state: "hover", visual: "Cell scales 1.05 + tooltip: punch-in/out times + exception detail" }
      ],
      interactions: [
        { trigger: "Click exception cell", animation: "Detail popover appears above cell (fadeIn 150ms)", behavior: "Shows: clock-in, clock-out, exception type, [Flag for Correction] option" },
        { trigger: "Approve punch correction", animation: "Card slides up (150ms) + success toast", behavior: "Updates attendance_log, affects payroll deduction calculation" },
        { trigger: "Scroll horizontally on grid", animation: "Sticky first column stays fixed", behavior: "Employee names stay visible while dates scroll" }
      ],
      formFields: [],
      responsive: [
        { bp: "≥1280px", layout: "Full grid visible — 31 day columns + employee name col" },
        { bp: "<1280px", layout: "Grid horizontally scrollable — 7 days visible at once minimum" }
      ],
      buildNotes: [
        "Attendance grid: use CSS Grid with `position: sticky; left: 0` on the employee name column",
        "Performance: virtualize BOTH rows (employees) and columns (dates) using TanStack Virtual for grids",
        "Export: build CSV clientside from loaded grid data using Papa Parse",
        "Cell status colors: define as CSS custom properties — one prop per status type for easy theming"
      ]
    },

    "Payroll": {
      wireframe: {
        description: "Multi-step payroll wizard with step progress bar.",
        gridTemplate: `"stepper stepper stepper stepper stepper" 80px
                       "content content content content sidebar" 1fr / 1fr 1fr 1fr 1fr 300px`,
        zones: [
          { id: "stepper", label: "5-Step Progress Bar", type: "stepper", area: "stepper", note: "Step 1: Lock Attendance → 2: Apply Deductions → 3: Review Ledger → 4: Maker Sign → 5: Send to CEO" },
          { id: "content", label: "Step Content Area", type: "form", area: "content", note: "Changes per step: lock button / deduction preview / payslip table / sign panel" },
          { id: "sidebar", label: "Payroll Summary Sidebar", type: "sidebar", area: "sidebar", note: "Running totals: gross / deductions / net / employee count — updates live per step" }
        ]
      },
      components: [
        { name: "PayrollRunPage", file: "src/pages/hr/Payroll.jsx", type: "Page", hooks: ["useQuery('/api/payroll/runs')", "useState(activeStep)", "useState(payrollRunId)"], children: ["PayrollStepper", "PayrollStepContent", "PayrollSummarySidebar"] },
        { name: "PayrollStepper", file: "src/components/hr/PayrollStepper.jsx", type: "Stepper", hooks: [], props: ["currentStep:1|2|3|4|5", "steps:Step[]", "canAdvance:boolean"] },
        { name: "PayrollLedgerTable", file: "src/components/hr/PayrollLedger.jsx", type: "Table", hooks: ["useQuery('/api/payroll/runs/:id/payslips')", "useState(expandedEmpId)"], children: ["LedgerRow", "ExpandedPayslipDetail"] },
        { name: "MakerSignoffPanel", file: "src/components/hr/MakerSignoff.jsx", type: "Form", hooks: ["useMutation(makerSign)", "useState(confirmChecked)"], children: ["SummaryStats", "DeclarationCheckbox", "SignoffButton"] }
      ],
      tokens: {
        colors: ["--step-done: hsl(150,70%,50%)", "--step-active: hsl(265,80%,60%)", "--step-pending: hsl(240,20%,30%)", "--gross-color: hsl(265,70%,70%)", "--deduction-color: hsl(0,70%,60%)", "--net-color: hsl(150,70%,60%)", "--maker-sign-bg: hsl(240,22%,10%)"],
        typography: ["Step label: 12px / 600", "Step number: 14px / 800", "Ledger employee name: 13px / 600", "Ledger gross: 13px / 700 / tabular-nums", "Net salary: 14px / 800 / color: --net-color", "Payslip section heading: 11px / 700 / uppercase"],
        spacing: ["Stepper height: 80px", "Step circle: 32px diameter", "Ledger row: 52px", "Expand row: variable", "Sidebar width: 300px", "Summary stat height: 60px"]
      },
      states: [
        { component: "PayrollStepper", state: "step-done", visual: "Circle becomes filled green + checkmark icon + step line turns green" },
        { component: "PayrollStepper", state: "step-active", visual: "Circle highlighted with purple glow + step label bold" },
        { component: "MakerSignoffPanel", state: "not-confirmed", visual: "Sign-off button disabled + greyed — checkbox must be ticked first" },
        { component: "PayrollLedgerTable", state: "locked", visual: "'LOCKED' badge in header + all rows show lock icon + no edit buttons" }
      ],
      interactions: [
        { trigger: "Click [Lock Attendance]", animation: "Button → spinner (2s) → success → step 1 turns green → step 2 activates", behavior: "Freezes attendance data for this payroll run — cannot be undone" },
        { trigger: "Expand Ledger Row", animation: "Expand area slides down with smooth max-height transition (300ms)", behavior: "Shows full payslip breakdown: earnings table + deductions table" },
        { trigger: "Click [Maker Sign-Off]", animation: "Button → spinner → HR e-sign animation → step 4 green → notification sent", behavior: "Locks ledger, sends to CEO approval queue" }
      ],
      formFields: [],
      responsive: [
        { bp: "≥1280px", layout: "Stepper + content + 300px summary sidebar all visible" },
        { bp: "<1280px", layout: "Summary sidebar collapses to sticky bottom bar with totals" }
      ],
      buildNotes: [
        "Payroll stepper: use state machine (XState or simple useState with guards) to prevent skipping steps",
        "Lock Attendance step: show explicit countdown warning: 'This cannot be undone. 47 employees will be locked.'",
        "Payslip expand: use CSS max-height transition (0→auto workaround: use grid-template-rows: 0fr → 1fr)",
        "Maker sign-off: capture browser-rendered signature using `react-signature-canvas`",
        "Security: block HR from viewing their own row in the ledger — grey it out with a lock icon",
        "Payroll PDF: generate server-side and return as Blob — password = first4chars_name + DOB_ddmmyyyy"
      ]
    },

    "Leave": {
      wireframe: {
        description: "Leave management split: policy config + balances table + applications inbox.",
        gridTemplate: `"subtabs subtabs subtabs" 48px
                       "content content content" 1fr / 1fr 1fr 1fr`,
        zones: [
          { id: "subtabs", label: "Leave Sub-Tabs", type: "tabs", area: "subtabs", note: "Policy Config | Employee Balances | Applications Inbox | Year-End Reset" },
          { id: "content", label: "Sub-Tab Content", type: "mixed", area: "content", note: "Changes per tab: config cards / balance grid / approval list / reset panel" }
        ]
      },
      components: [
        { name: "HrLeavePage", file: "src/pages/hr/Leave.jsx", type: "Page", hooks: ["useState(activeTab)"], children: ["LeaveSubTabs", "LeavePolicyConfig", "LeaveBalancesGrid", "LeaveApplicationsInbox", "YearEndResetPanel"] },
        { name: "LeavePolicyConfig", file: "src/components/hr/LeavePolicyConfig.jsx", type: "Grid", hooks: ["useQuery('/api/leave/policies')", "useMutation(updatePolicy)"], children: ["PolicyCard"] },
        { name: "PolicyCard", file: "src/components/hr/PolicyCard.jsx", type: "Card", hooks: ["useState(editMode)"], props: ["policy:LeavePolicy", "onSave"] },
        { name: "LeaveBalancesGrid", file: "src/components/hr/LeaveBalances.jsx", type: "Table", hooks: ["useQuery('/api/leave/balances')", "useState(year)"], children: ["BalanceCellGrid"] },
        { name: "LeaveApplicationsInbox", file: "src/components/hr/LeaveInbox.jsx", type: "List", hooks: ["useQuery('/api/leave/requests?status=tl_approved')", "useMutation(hrApprove)"], children: ["LeaveApplicationCard"] }
      ],
      tokens: {
        colors: ["--leave-cl: hsl(210,70%,55%)", "--leave-sl: hsl(35,90%,60%)", "--leave-el: hsl(150,70%,50%)", "--leave-ml: hsl(320,70%,55%)", "--balance-low: hsl(35,90%,60%)", "--balance-zero: hsl(0,70%,55%)"],
        typography: ["Leave type badge: 11px / 700 / uppercase", "Balance number: 16px / 800 / tabular-nums", "Policy value: 14px / 700", "Application employee name: 13px / 600", "Date range: 12px / 500"],
        spacing: ["Policy card: 160px min-width, flex-wrap grid", "Balance table col width: 80px", "Application card padding: 14px 16px"]
      },
      states: [
        { component: "PolicyCard", state: "editing", visual: "Fields become editable inputs with focus rings — [Save] [Cancel] buttons appear" },
        { component: "LeaveBalancesGrid", state: "low", visual: "Cell shows amber text + ⚠️ icon when balance < 2 days" }
      ],
      interactions: [
        { trigger: "Click policy value to edit", animation: "Input field fades in (150ms) replacing text", behavior: "Inline edit mode — tab through fields" },
        { trigger: "Approve leave application", animation: "Card slides out upward (200ms) + counter decrements", behavior: "Balance deducted, employee gets notification" }
      ],
      formFields: [],
      responsive: [
        { bp: "≥1280px", layout: "Sub-tabs + full content area" },
        { bp: "<768px", layout: "Sub-tabs become dropdown, balance grid scrollable" }
      ],
      buildNotes: [
        "Policy sandbox test: show 'Preview impact' before publishing — run simulation API call first",
        "Balance grid: use a custom CSS grid for date × employee — CSS Grid is ideal here",
        "Year-end reset: show preview modal with 'X employees will have Y days lapsed' before executing"
      ]
    },

    "Onboarding": {
      wireframe: {
        description: "Active onboarding Kanban with per-employee checklist detail.",
        gridTemplate: `"board board" 1fr / 1fr 380px`,
        zones: [
          { id: "board", label: "Active Onboardings Board", type: "card", area: "board", note: "Grid of new joiner cards — each with progress bar and next pending task" },
          { id: "detail", label: "Full Checklist Drawer", type: "sidebar", area: "detail", note: "Slide-out drawer: all checklist tasks with status + e-sign status per task" }
        ]
      },
      components: [
        { name: "OnboardingPage", file: "src/pages/hr/Onboarding.jsx", type: "Page", hooks: ["useQuery('/api/onboarding/instances')", "useState(selectedId)"], children: ["OnboardingBoard", "OnboardingDetailDrawer"] },
        { name: "OnboardingCard", file: "src/components/hr/OnboardingCard.jsx", type: "Card", hooks: [], props: ["instance:OnboardingInstance", "onClick"] },
        { name: "OnboardingChecklist", file: "src/components/hr/OnboardingChecklist.jsx", type: "List", hooks: ["useQuery('/api/onboarding/instances/:id')", "useMutation(completeTask)"], children: ["ChecklistItem", "EsignStatusBadge"] },
        { name: "EsignRequestButton", file: "src/components/shared/EsignRequest.jsx", type: "Button", hooks: ["useMutation(sendEsign)"], props: ["employeeId", "documentName", "documentUrl"] }
      ],
      tokens: {
        colors: ["--onboard-progress-fill: hsl(265,70%,60%)", "--task-done: hsl(150,70%,50%)", "--task-pending: hsl(240,20%,35%)", "--task-overdue: hsl(0,70%,55%)", "--esign-pending: hsl(35,90%,60%)", "--esign-signed: hsl(150,70%,50%)"],
        typography: ["Employee name on card: 13px / 700", "Progress %: 12px / 700", "Task name: 13px / 500", "Overdue badge: 10px / 700 / uppercase", "Days remaining: 11px / 600"],
        spacing: ["Onboarding card: min 200px, grid 3-col", "Progress bar height: 6px", "Checklist item height: 48px", "Card padding: 16px"]
      },
      states: [
        { component: "OnboardingCard", state: "overdue", visual: "Red border + 'OVERDUE' badge + overdue task count chip" },
        { component: "ChecklistItem", state: "completed", visual: "Checkbox checked (animated) + text strikethrough + grey text" },
        { component: "ChecklistItem", state: "e-sign-wait", visual: "'Awaiting e-signature' amber chip + send-reminder button" }
      ],
      interactions: [
        { trigger: "Complete task", animation: "Checkbox animates from unchecked to checked (300ms spring), text greys out", behavior: "Progress bar updates, server saves completion timestamp" },
        { trigger: "Send e-sign reminder", animation: "Button shows spinner → sent confirmation toast", behavior: "Email sent to employee with re-sign link" }
      ],
      formFields: [],
      responsive: [
        { bp: "≥1280px", layout: "3-col onboarding card grid + 380px drawer side-by-side" },
        { bp: "<1280px", layout: "Drawer becomes full modal overlay" }
      ],
      buildNotes: [
        "Checklist progress: calculate `completed / total * 100` clientside and animate with CSS transition",
        "E-sign integration: Adobe Sign or DocuSign API — store returned signed_url in esignature_requests table",
        "Overdue detection: compare task.due_date to today clientside using date-fns `isPast()`"
      ]
    },

    "Appraisals": {
      wireframe: {
        description: "Appraisal cycle management with scorecard collector and increment builder.",
        gridTemplate: `"cycle  cycle" 80px
                       "scores incr " 1fr / 1fr 1fr`,
        zones: [
          { id: "cycle", label: "Active Cycle Header + Progress", type: "card", area: "cycle", note: "Cycle name, dates, TL submission progress bar, deadline countdown" },
          { id: "scores", label: "TL Scorecard Status Table", type: "table", area: "scores", note: "Employee | TL | Status | Submitted Date | [View Scorecard] | [Remind]" },
          { id: "incr", label: "Increment Proposal Builder", type: "form", area: "incr", note: "Table: Employee | Current CTC | Proposed | % Change | Band | [Submit to CEO]" }
        ]
      },
      components: [
        { name: "AppraisalsPage", file: "src/pages/hr/Appraisals.jsx", type: "Page", hooks: ["useQuery('/api/appraisals/cycles')", "useState(selectedCycle)"], children: ["CycleHeader", "ScorecardTable", "IncrementBuilder"] },
        { name: "CycleHeader", file: "src/components/hr/appraisal/CycleHeader.jsx", type: "Card", hooks: [], props: ["cycle:AppraisalCycle", "submissionProgress:number"] },
        { name: "IncrementBuilderTable", file: "src/components/hr/appraisal/IncrBuilder.jsx", type: "Table", hooks: ["useFieldArray(proposals)", "useMutation(submitProposals)"], children: ["IncrementRow", "IncrementTotalsRow"] },
        { name: "IncrementRow", file: "src/components/hr/appraisal/IncrRow.jsx", type: "TableRow", hooks: [], props: ["employee", "currentCTC", "onChange"] }
      ],
      tokens: {
        colors: ["--band-a: hsl(150,70%,50%)", "--band-b: hsl(265,70%,60%)", "--band-c: hsl(35,90%,60%)", "--band-d: hsl(0,70%,55%)", "--increment-positive: hsl(150,70%,55%)", "--cycle-deadline-warning: hsl(35,90%,60%)"],
        typography: ["CTC values: 14px / 700 / tabular-nums / monospace", "Increment %: 13px / 800 / color by amount", "Band badge: 11px / 800 / uppercase", "Deadline countdown: 12px / 700"],
        spacing: ["Increment row height: 52px", "Band badge: 28px × 28px", "Builder padding: 24px"]
      },
      states: [
        { component: "CycleHeader", state: "deadline-soon", visual: "Countdown turns amber <7 days, red <2 days + pulsing animation" },
        { component: "IncrementRow", state: "editing", visual: "CTC input fields activate with focus rings — live %change calculation" }
      ],
      interactions: [
        { trigger: "Edit proposed CTC", animation: "Input activates in-place", behavior: "% change auto-calculates and updates live as user types" },
        { trigger: "Click [Submit to CEO]", animation: "Confirm modal + spinner → success with payroll connection message", behavior: "Proposals sent to CEO Finance → Budget Approvals queue" }
      ],
      formFields: [
        { name: "proposed_ctc", label: "Proposed Annual CTC", type: "number", validation: "required|min:current_ctc", placeholder: "Annual CTC in ₹" },
        { name: "band", label: "Performance Band", type: "select", validation: "required", options: ["A - Exceptional", "B - Meets Expectations", "C - Below Average", "D - PIP"] },
        { name: "effective_date", label: "Effective From", type: "date", validation: "required|future", placeholder: "" }
      ],
      responsive: [
        { bp: "≥1280px", layout: "Side-by-side: scorecard table + increment builder" },
        { bp: "<1280px", layout: "Stacked: cycle header → scorecard → increment builder" }
      ],
      buildNotes: [
        "Increment % calculation: `((proposed - current) / current) * 100` — live with `useWatch` from RHF",
        "Bulk send reminder: implement with Promise.all() — send reminders to all pending TLs simultaneously",
        "Budget impact preview: show total additional cost before submitting to CEO"
      ]
    },

    "Exits": {
      wireframe: {
        description: "Exit pipeline: resignation list + FnF calculator + asset return.",
        gridTemplate: `"resign  fnf    " 1fr
                       "assets  noc    " 1fr / 1fr 1fr`,
        zones: [
          { id: "resign", label: "Resignation Tracker", type: "table", area: "resign", note: "Employee | LWD | Notice days remaining | Status | [Approve] [FnF] [NOC]" },
          { id: "fnf", label: "FnF Calculator Panel", type: "form", area: "fnf", note: "Auto-computed: earned salary + encashment + reimbursements − loans − deductions = Net FnF" },
          { id: "assets", label: "Asset Return Checklist", type: "list", area: "assets", note: "Asset list issued to employee — [Mark Returned] with condition selector" },
          { id: "noc", label: "NOC Generation Panel", type: "preview", area: "noc", note: "NOC document preview + HR digital signature + [Send to Employee]" }
        ]
      },
      components: [
        { name: "ExitsPage", file: "src/pages/hr/Exits.jsx", type: "Page", hooks: ["useQuery('/api/hr/exits')", "useState(selectedResignId)"], children: ["ResignationTable", "FnFPanel", "AssetReturnChecklist", "NocGenerator"] },
        { name: "FnFPanel", file: "src/components/hr/FnFCalculator.jsx", type: "Form", hooks: ["useQuery('/api/hr/fnf/:id/compute')", "useMutation(approveFnF)"], children: ["FnFBreakupTable", "FnFTotalRow"] },
        { name: "NocGenerator", file: "src/components/hr/NocGenerator.jsx", type: "Preview", hooks: ["useMutation(generateNoc)", "useMutation(sendNoc)"], children: ["NocDocumentPreview", "DigitalSignature", "SendNocBtn"] }
      ],
      tokens: {
        colors: ["--fnf-positive: hsl(150,70%,50%)", "--fnf-deduction: hsl(0,70%,55%)", "--fnf-net: hsl(265,70%,65%)", "--asset-returned: hsl(150,70%,50%)", "--asset-pending: hsl(35,90%,60%)", "--asset-damaged: hsl(0,70%,55%)", "--noc-preview-bg: hsl(0,0%,98%)"],
        typography: ["FnF component label: 12px / 600", "FnF amount: 14px / 700 / tabular-nums", "Net FnF total: 20px / 800 / color: --fnf-net", "Asset name: 13px / 500", "NOC text: 13px / 400 (white bg)"],
        spacing: ["FnF row height: 44px", "Total row height: 56px (bigger)", "Asset item padding: 12px 16px", "NOC preview padding: 40px"]
      },
      states: [
        { component: "FnFPanel", state: "computing", visual: "Loading skeleton for each row — computed values shimmer in" },
        { component: "NocGenerator", state: "sent", visual: "Document shows 'Sent ✓' badge + delivery timestamp" },
        { component: "NocGenerator", state: "signed", visual: "Digital signature renders in the NOC document preview area" }
      ],
      interactions: [
        { trigger: "Click [Compute FnF]", animation: "Rows populate with count-up animation (numbers count to final value)", behavior: "Server computes all components — displays as pre-filled table" },
        { trigger: "Mark asset returned", animation: "Checkbox animation + row fades slightly", behavior: "Condition modal appears: Good / Damaged / Missing" },
        { trigger: "Generate NOC", animation: "Document preview renders (fadeIn 400ms)", behavior: "Pre-filled NOC template visible — HR signs digitally" }
      ],
      formFields: [],
      responsive: [
        { bp: "≥1280px", layout: "4-quadrant layout — all panels visible" },
        { bp: "<1280px", layout: "Stacked: resignation list → FnF → assets → NOC" }
      ],
      buildNotes: [
        "FnF numbers: all currency values use `Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' })`",
        "NOC document: render as HTML → use `window.print()` or `html2pdf.js` for PDF download",
        "Employee deactivation on LWD: implement as a scheduled job on the server — NOT triggered from frontend",
        "Asset condition on return: radio buttons in popover — immediately save selection"
      ]
    },

    "Learning & L&D": {
      wireframe: {
        description: "Training track builder + employee progress tracker.",
        gridTemplate: `"tracks progress" 1fr / 1fr 1fr`,
        zones: [
          { id: "tracks", label: "Training Track Builder", type: "list", area: "tracks", note: "Track cards with module list — [Create Track] [Edit] [Assign]" },
          { id: "progress", label: "Employee Progress Tracker", type: "table", area: "progress", note: "Employee | Track | Modules Done/Total | Quiz Score | Pass Status | [Remind]" }
        ]
      },
      components: [
        { name: "LndPage", file: "src/pages/hr/LnD.jsx", type: "Page", hooks: ["useQuery('/api/lnd/tracks')", "useQuery('/api/lnd/progress')"], children: ["TrackList", "ProgressTable"] },
        { name: "TrackCard", file: "src/components/hr/lnd/TrackCard.jsx", type: "Card", hooks: [], props: ["track:TrainingTrack", "onEdit", "onAssign"] },
        { name: "TrackBuilderModal", file: "src/components/hr/lnd/TrackBuilder.jsx", type: "Modal", hooks: ["useFieldArray(modules)", "useMutation(saveTrack)"], children: ["ModuleItem", "AddModuleForm"] },
        { name: "ProgressTable", file: "src/components/hr/lnd/ProgressTable.jsx", type: "Table", hooks: ["useQuery('/api/lnd/progress')", "useState(filters)"], children: ["ProgressRow", "QuizScoreBadge", "ProbationGateBadge"] }
      ],
      tokens: {
        colors: ["--pass-color: hsl(150,70%,50%)", "--fail-color: hsl(0,70%,55%)", "--progress-bar-fill: hsl(265,70%,60%)", "--mandatory-badge: hsl(0,80%,55%)", "--probation-gate-locked: hsl(0,70%,55%)", "--probation-gate-open: hsl(150,70%,50%)"],
        typography: ["Track name: 14px / 700", "Module count: 12px / 500 / text3", "Quiz score: 13px / 800 / tabular-nums", "Pass status: 11px / 700 / uppercase", "Probation gate: 10px / 700"],
        spacing: ["Track card min-width: 260px", "Progress row: 48px", "Quiz score badge: 40px × 24px"]
      },
      states: [
        { component: "ProbationGateBadge", state: "locked", visual: "Red lock icon + 'Incomplete — probation blocked'" },
        { component: "ProbationGateBadge", state: "unlocked", visual: "Green unlock icon + 'L&D complete — probation enabled'" }
      ],
      interactions: [
        { trigger: "Click [Create Track]", animation: "Modal slides up (300ms)", behavior: "Track builder modal — add modules via drag list" },
        { trigger: "Assign track to joiner", animation: "Assignment confirmation toast", behavior: "Training appears in employee dashboard" }
      ],
      formFields: [
        { name: "track_name", label: "Track Name", type: "text", validation: "required", placeholder: "Induction Training — IT Dept" },
        { name: "module_title", label: "Module Title", type: "text", validation: "required", placeholder: "Module 1: Company Policies" },
        { name: "content_url", label: "Content URL", type: "url", validation: "required|url", placeholder: "https://training.company.com/module1" },
        { name: "has_quiz", label: "Include Quiz", type: "toggle", validation: "", placeholder: "" }
      ],
      responsive: [
        { bp: "≥1280px", layout: "Side-by-side: track list + progress table" },
        { bp: "<1280px", layout: "Stacked with tabs: Tracks | Progress" }
      ],
      buildNotes: [
        "Probation gate badge: fetch from `/api/lnd/probation-gate/:employeeId` — show lock/unlock state",
        "Quiz: embed as iframe from LMS URL or build inline with custom multi-choice Q&A component",
        "Track assignment: bulk assign to all new joiners of a department using server-side logic"
      ]
    },

    "Employees": {
      wireframe: {
        description: "Employee registry + inline profile editor + probation panel.",
        gridTemplate: `"toolbar toolbar" 56px
                       "table   profile" 1fr / 1fr 400px`,
        zones: [
          { id: "toolbar", label: "Search + Filter + Actions", type: "toolbar", area: "toolbar", note: "Search + Dept/Status filter + [Add Employee] + [Export]" },
          { id: "table", label: "Employee Registry Table", type: "table", area: "table", note: "Multi-col table with avatar, name, dept, status, join date, probation status" },
          { id: "profile", label: "Full Profile + Documents", type: "sidebar", area: "profile", note: "5-tab panel: Personal | Job | Bank (masked) | Documents | Probation" }
        ]
      },
      components: [
        { name: "HrEmployeesPage", file: "src/pages/hr/Employees.jsx", type: "Page", hooks: ["useQuery('/api/employees')", "useState(selectedId)"], children: ["EmployeeRegistryTable", "EmployeeFullProfile"] },
        { name: "DocumentsVault", file: "src/components/hr/DocumentsVault.jsx", type: "Grid", hooks: ["useQuery('/api/employees/:id/documents')", "useMutation(verifyDoc)"], children: ["DocumentCard"] },
        { name: "DocumentCard", file: "src/components/hr/DocumentCard.jsx", type: "Card", hooks: [], props: ["doc:EmployeeDoc", "onVerify", "onReject"] },
        { name: "ProbationPanel", file: "src/components/hr/ProbationPanel.jsx", type: "Form", hooks: ["useQuery('/api/hr/probation/:id')", "useQuery('/api/lnd/probation-gate/:id')", "useMutation(actionProbation)"], children: ["LndGateIndicator", "ProbationActionButtons"] }
      ],
      tokens: {
        colors: ["--verified-badge: hsl(150,70%,50%)", "--pending-verify: hsl(35,90%,60%)", "--rejected-doc: hsl(0,70%,55%)", "--bank-masked: hsl(240,20%,35%)", "--probation-confirm-btn: hsl(150,60%,30%)"],
        typography: ["Document type label: 12px / 700 / uppercase", "Verify status: 11px / 700", "Bank account (masked): 14px / 600 / monospace / letter-spacing:0.2em", "Probation end date: 13px / 700"],
        spacing: ["Document card: 160px × 120px", "Document grid: 3-col", "Profile tab height: 44px", "Probation panel padding: 24px"]
      },
      states: [
        { component: "DocumentCard", state: "pending", visual: "Dashed border + 'Pending Verification' amber chip + [Verify] [Reject] buttons" },
        { component: "ProbationPanel", state: "lnd-blocked", visual: "'Confirm Probation' button disabled + red lock + 'Complete L&D first' tooltip" }
      ],
      interactions: [
        { trigger: "Click [Verify Document]", animation: "Button → spinner → green checkmark on card (300ms)", behavior: "Document status updates, employee gets notification" },
        { trigger: "Click [Confirm Probation]", animation: "Confirmation modal slides up", behavior: "Requires L&D gate open — then sets employee status to fully active" }
      ],
      formFields: [],
      responsive: [
        { bp: "≥1280px", layout: "Table + 400px profile side panel" },
        { bp: "<1280px", layout: "Profile becomes modal" }
      ],
      buildNotes: [
        "Bank details: NEVER display raw account number — always mask as ****1234 in UI",
        "Document upload: virus scan on server before storing — show 'Scanning...' state in UI",
        "Probation confirm: double-check with a custom 'are you sure?' input field (type 'CONFIRM')"
      ]
    },

    "Reports": {
      wireframe: {
        description: "HR-specific report explorer: attrition, headcount, leave, compliance.",
        gridTemplate: `"rtype rtype" 48px
                       "filter filter" 52px
                       "chart  chart " 280px
                       "table  table " 1fr / 1fr 1fr`,
        zones: [
          { id: "rtype", label: "Report Type Tabs", type: "tabs", area: "rtype", note: "Headcount | Attrition | Leave Utilization | Payroll Summary | Compliance" },
          { id: "filter", label: "Filter Controls", type: "toolbar", area: "filter", note: "Date range + Dept + Export (PDF/CSV)" },
          { id: "chart", label: "Chart Area", type: "chart", area: "chart", note: "Bar/Line/Donut depending on report type" },
          { id: "table", label: "Data Table", type: "table", area: "table", note: "Paginated data matching chart" }
        ]
      },
      components: [
        { name: "HrReportsPage", file: "src/pages/hr/Reports.jsx", type: "Page", hooks: ["useState(reportType)", "useState(filters)", "useQuery('/api/hr/reports/')"], children: ["ReportTypeTabs", "FilterBar", "ChartVisualizer", "DataTable", "ExportButton"] }
      ],
      tokens: {
        colors: ["--attrition-bar: hsl(0,70%,55%)", "--headcount-bar: hsl(150,70%,50%)", "--leave-donut: hsl(265,70%,60%)"],
        typography: ["Attrition rate: 24px / 800 / color: --attrition-bar", "Report subtitle: 12px / 400 / text3"],
        spacing: ["Chart height: 280px", "Filter bar: 52px"]
      },
      states: [
        { component: "ChartVisualizer", state: "no-data", visual: "Empty state illustration + 'No data for the selected period'" }
      ],
      interactions: [
        { trigger: "Export compliance PDF", animation: "Spinner → progress bar → download", behavior: "Server-side PDF generation — signed PDF with HR stamp" }
      ],
      formFields: [],
      responsive: [{ bp: "≥1280px", layout: "Full-width chart + table" }, { bp: "<768px", layout: "Chart 200px, table minimal columns" }],
      buildNotes: [
        "Attrition word cloud: use `react-wordcloud` for exit reasons visualization",
        "Compliance PDF: request server-side generation — include official letterhead template"
      ]
    },

    "Settings": {
      wireframe: {
        description: "HR settings: leave policy quick edit + holiday calendar + read-only salary view.",
        gridTemplate: `"nav  content" 1fr / 200px 1fr`,
        zones: [
          { id: "nav", label: "Settings Nav", type: "sidebar", area: "nav", note: "Leave Policy | Salary Structures (view-only) | Holiday Calendar" },
          { id: "content", label: "Settings Content", type: "mixed", area: "content", note: "Policy cards / read-only structure viewer / editable calendar" }
        ]
      },
      components: [
        { name: "HrSettingsPage", file: "src/pages/hr/Settings.jsx", type: "Page", hooks: ["useState(cat)"], children: ["LeavePolicyCards", "SalaryStructureViewer", "HolidayCalendarEditor"] }
      ],
      tokens: { colors: ["--policy-card-bg: hsl(240,20%,12%)"], typography: ["Policy value: 14px / 700"], spacing: ["Card: 160px min-width"] },
      states: [{ component: "SalaryStructureViewer", state: "locked", visual: "'Edit in CEO Finance →' link overlay + lock icon — entire panel is pointer-events: none" }],
      interactions: [{ trigger: "Click [Edit Salary Structure]", animation: "Redirect animation", behavior: "Opens CEO Finance tab in new session with notice" }],
      formFields: [],
      responsive: [{ bp: "≥1280px", layout: "Fixed 200px nav + content" }],
      buildNotes: ["HR salary structure view: role-guard on API AND UI — hide edit buttons for HR role entirely"]
    },

    "Messaging & Meet": {
      wireframe: {
        description: "HR chat — department room + interview video launcher + DMs.",
        gridTemplate: `"rooms  chat" 1fr / 280px 1fr`,
        zones: [
          { id: "rooms", label: "Rooms + Interview Video", type: "sidebar", area: "rooms", note: "DMs | HR Dept Room | [Create Interview Room] quick button" },
          { id: "chat", label: "Chat Window", type: "chat", area: "chat", note: "Standard chat window — same component as global messaging" }
        ]
      },
      components: [
        { name: "HrMessagingPage", file: "src/pages/hr/Messaging.jsx", type: "Page", hooks: ["useQuery('/api/hr/chat/rooms')"], children: ["RoomListPanel", "ChatWindow", "CreateInterviewRoomBtn"] },
        { name: "CreateInterviewRoomBtn", file: "src/components/hr/CreateInterviewRoom.jsx", type: "Button", hooks: ["useMutation(createInterviewRoom)"], props: ["candidateId", "interviewerId"] }
      ],
      tokens: { colors: ["--interview-room-badge: hsl(265,70%,60%)"], typography: ["Room type badge: 10px / 700 / uppercase"], spacing: ["Room item: 52px height"] },
      states: [{ component: "InterviewRoom", state: "active", visual: "'LIVE' pulsing red badge on room name" }],
      interactions: [{ trigger: "Create Interview Room", animation: "Toast shows guest link (copy button)", behavior: "Video room created, guest token generated for candidate" }],
      formFields: [],
      responsive: [{ bp: "<768px", layout: "Rooms are separate screen" }],
      buildNotes: ["Interview room guest link: one-time token, auto-expires 15 min after interview end time"]
    }
  }, // end hr


  /* ═══════════════════════════════════════════
     TEAM LEAD — 10 Modules
  ═══════════════════════════════════════════ */
  tl: {

    "Dashboard": {
      wireframe: {
        description: "TL command center: team presence + sprint status + pending approvals.",
        gridTemplate: `"presence presence sprint  sprint " 160px
                       "approvals absent  workload workload" 1fr / 1fr 1fr 1fr 1fr`,
        zones: [
          { id: "presence", label: "Team Presence Grid", type: "card", area: "presence", note: "Avatar grid — online/WFH/leave/absent status dots per member" },
          { id: "sprint", label: "Active Sprint Widget", type: "chart", area: "sprint", note: "Progress ring + task counters (todo/in-progress/done) + velocity trend" },
          { id: "approvals", label: "Pending Approvals Count", type: "card", area: "approvals", note: "Leave count + timesheet count + correction count with [Review] CTA badges" },
          { id: "absent", label: "Today's Absent Alert", type: "alert", area: "absent", note: "Members absent without leave — [Notify HR] CTA" },
          { id: "workload", label: "Team Workload Bars", type: "chart", area: "workload", note: "Horizontal bar chart — each member's task load %" }
        ]
      },
      components: [
        { name: "TlDashboard", file: "src/pages/tl/Dashboard.jsx", type: "Page", hooks: ["useQuery('/api/tl/dashboard/team-presence')", "useQuery('/api/tl/dashboard/sprint-status')", "useQuery('/api/tl/dashboard/pending-approvals')"], children: ["TeamPresenceGrid", "SprintStatusWidget", "PendingApprovalsBadges", "AbsentAlert", "WorkloadChart"] },
        { name: "TeamPresenceGrid", file: "src/components/tl/TeamPresenceGrid.jsx", type: "Grid", hooks: [], children: ["MemberPresenceAvatar"] },
        { name: "MemberPresenceAvatar", file: "src/components/tl/PresenceAvatar.jsx", type: "Widget", hooks: [], props: ["member:TeamMember", "status:'online'|'wfh'|'on_leave'|'absent'|'offline'"] },
        { name: "SprintStatusWidget", file: "src/components/tl/SprintWidget.jsx", type: "Card", hooks: [], props: ["sprint:Sprint", "taskCounts:TaskCounts", "velocityTrend:number[]"] }
      ],
      tokens: {
        colors: ["--online-dot: hsl(150,70%,50%)", "--wfh-dot: hsl(210,80%,60%)", "--leave-dot: hsl(35,90%,60%)", "--absent-dot: hsl(0,70%,55%)", "--offline-dot: hsl(240,15%,40%)", "--workload-ok: hsl(150,70%,50%)", "--workload-warn: hsl(35,90%,60%)", "--workload-over: hsl(0,70%,55%)"],
        typography: ["Member name on avatar: 10px / 600 (below avatar)", "Sprint name: 14px / 700", "Story points: 24px / 800 / tabular-nums", "Task count: 16px / 700", "Workload %: 12px / 700"],
        spacing: ["Avatar size: 48px", "Avatar grid gap: 12px", "Sprint widget padding: 20px", "Workload bar height: 8px", "Absent alert padding: 12px 16px"]
      },
      states: [
        { component: "MemberPresenceAvatar", state: "absent-no-leave", visual: "Avatar has red border + ⚠️ icon badge overlay" },
        { component: "SprintStatusWidget", state: "blocked-tasks", visual: "BLOCKED count card turns red + pulsing" }
      ],
      interactions: [
        { trigger: "Hover member avatar", animation: "Tooltip fades in (150ms) above avatar", behavior: "Shows: Name, current task, status since" },
        { trigger: "Click [Notify HR]", animation: "Modal confirm dialog", behavior: "Sends absence notification to HR — logs as unexplained absence" }
      ],
      formFields: [],
      responsive: [
        { bp: "≥1280px", layout: "4-col top row + bottom row all visible" },
        { bp: "<768px", layout: "Presence grid 4-col avatar wrap, sprint widget collapses to summary text" }
      ],
      buildNotes: [
        "Team presence: use WebSocket for real-time status updates — subscribe to `team-presence:${teamId}` channel",
        "Sprint velocity trend: sparkline chart using Recharts `<LineChart>` with small dimensions",
        "Workload bar: pure CSS — width driven by `--workload-pct` custom property"
      ]
    },

    "Projects": {
      wireframe: {
        description: "TL's project board with Kanban sprint management and blocker flagging.",
        gridTemplate: `"toolbar toolbar toolbar toolbar" 56px
                       "todo    doing   review  done  " 1fr / 1fr 1fr 1fr 1fr`,
        zones: [
          { id: "toolbar", label: "Project/Sprint Selector + [Create Sprint] + Blockers count", type: "toolbar", area: "toolbar", note: "Project dropdown + Sprint selector + blocked task counter badge" },
          { id: "todo", label: "To Do Column", type: "kanban", area: "todo", note: "Draggable task cards — story points chip + assignee avatar + priority badge" },
          { id: "doing", label: "In Progress", type: "kanban", area: "doing", note: "Kanban column" },
          { id: "review", label: "Code Review", type: "kanban", area: "review", note: "Kanban column — PR link badge if attached" },
          { id: "done", label: "Done", type: "kanban", area: "done", note: "Kanban column — completed today highlighted" }
        ]
      },
      components: [
        { name: "TlProjectsPage", file: "src/pages/tl/Projects.jsx", type: "Page", hooks: ["useQuery('/api/tl/projects')", "useState(projectId)", "useState(sprintId)", "useQuery('/api/tl/sprints/:id/board')"], children: ["ProjectSprintToolbar", "KanbanBoard", "CreateSprintModal", "BlockerFlagModal"] },
        { name: "KanbanBoard", file: "src/components/tl/KanbanBoard.jsx", type: "Kanban", hooks: ["useSortable(tasks)", "useMutation(moveTask)"], children: ["KanbanColumn", "TaskCard"] },
        { name: "TaskCard", file: "src/components/shared/TaskCard.jsx", type: "Card", hooks: [], props: ["task:Task", "onOpen", "onFlagBlocker", "readOnly?:boolean"] },
        { name: "CreateSprintModal", file: "src/components/tl/CreateSprint.jsx", type: "Modal", hooks: ["useForm()", "useQuery('/api/okrs?quarter=current')", "useMutation(createSprint)"], children: ["BacklogPicker", "OkrLinkSelector"] },
        { name: "BlockerFlagModal", file: "src/components/tl/BlockerModal.jsx", type: "Modal", hooks: ["useForm()", "useMutation(raiseBlocker)"], props: ["taskId", "taskTitle"] }
      ],
      tokens: {
        colors: ["--priority-critical: hsl(0,80%,55%)", "--priority-high: hsl(35,90%,60%)", "--priority-medium: hsl(265,70%,60%)", "--priority-low: hsl(240,15%,50%)", "--blocked-border: hsl(0,80%,55%)", "--col-bg: hsl(240,20%,10%)", "--card-bg: hsl(240,22%,12%)", "--pr-badge: hsl(265,70%,60%)"],
        typography: ["Task title: 13px / 600", "Story points: 11px / 800", "Assignee name: 10px / 500", "Priority badge: 9px / 800 / uppercase", "Column task count: 12px / 700", "Blocker reason: 12px / 400"],
        spacing: ["Column width: calc(25% - 12px)", "Task card padding: 12px 14px", "Card gap: 8px", "Column header: 44px", "Drag handle: 20px × 20px"]
      },
      states: [
        { component: "TaskCard", state: "blocked", visual: "Red dashed border + 🚫 overlay icon + 'Blocked' badge — card is slightly transparent" },
        { component: "TaskCard", state: "dragging", visual: "Card lifts (scale 1.03, elevated shadow, rotation 2deg)" },
        { component: "KanbanColumn", state: "drag-over", visual: "Column bg brightens to --col-bg-hover with dashed border" }
      ],
      interactions: [
        { trigger: "Drag task card", animation: "Lift animation + others shift to make room (150ms ease)", behavior: "Drop = API call to update status + column order" },
        { trigger: "Click [Flag Blocker]", animation: "Modal slides up (250ms)", behavior: "Blocker appears in CEO escalation panel in <1s" },
        { trigger: "Click [Create Sprint]", animation: "Modal fades in (200ms)", behavior: "Sprint form with backlog drag-assign + OKR key result link" }
      ],
      formFields: [
        { name: "sprint_name", label: "Sprint Name", type: "text", validation: "required", placeholder: "Sprint 12 — Client Portal" },
        { name: "sprint_goal", label: "Sprint Goal", type: "textarea", validation: "required|max:300", placeholder: "Complete authentication flow and dashboard" },
        { name: "start_date", label: "Start Date", type: "date", validation: "required", placeholder: "" },
        { name: "end_date", label: "End Date", type: "date", validation: "required|after:start_date", placeholder: "" },
        { name: "sp_target", label: "Story Points", type: "number", validation: "required|min:1", placeholder: "40" }
      ],
      responsive: [
        { bp: "≥1280px", layout: "4 Kanban columns visible side by side" },
        { bp: "768–1279px", layout: "3 columns visible, 4th (Done) behind horizontal scroll" },
        { bp: "<768px", layout: "Single column view with status dropdown selector" }
      ],
      buildNotes: [
        "Kanban DnD: @dnd-kit/core with `useDndMonitor` for cross-column drops",
        "Task card: use `React.memo` — Kanban can have 100+ cards, prevent unnecessary re-renders",
        "Optimistic updates: update column immediately on drop, rollback if API fails (show error toast)",
        "Blocker flag: ALSO call WebSocket emit to push real-time alert to CEO dashboard",
        "Sprint burndown: render as Recharts AreaChart with ideal-line vs actual-line"
      ]
    },

    "Tasks": {
      wireframe: {
        description: "Task list with grouped views + PR review gate panel.",
        gridTemplate: `"toolbar  toolbar " 56px
                       "tasklist prgate  " 1fr / 1fr 360px`,
        zones: [
          { id: "toolbar", label: "Group By + Filter + [Create Task]", type: "toolbar", area: "toolbar", note: "Group dropdown (Sprint/Assignee/Priority) + status filter + [+ Create Task]" },
          { id: "tasklist", label: "Grouped Task List", type: "list", area: "tasklist", note: "Collapsible groups — each task row with status, assignee, SP, priority, due" },
          { id: "prgate", label: "PR Review Gate Panel", type: "list", area: "prgate", note: "Open PRs sorted by hours-since-open — red if >24h SLA" }
        ]
      },
      components: [
        { name: "TlTasksPage", file: "src/pages/tl/Tasks.jsx", type: "Page", hooks: ["useQuery('/api/tl/tasks')", "useState(groupBy)", "useState(filters)"], children: ["TaskToolbar", "GroupedTaskList", "PrReviewGate"] },
        { name: "GroupedTaskList", file: "src/components/tl/GroupedTasks.jsx", type: "List", hooks: ["useState(collapsedGroups)"], children: ["TaskGroup", "TaskListItem"] },
        { name: "TaskListItem", file: "src/components/tl/TaskListItem.jsx", type: "ListRow", hooks: [], props: ["task:Task", "onOpen", "onReassign", "onReject"] },
        { name: "PrReviewGate", file: "src/components/tl/PrGate.jsx", type: "Panel", hooks: ["useQuery('/api/tl/tasks/pr-review-pending')", "useMutation(submitReview)"], children: ["PrReviewItem"] },
        { name: "CreateTaskModal", file: "src/components/tl/CreateTask.jsx", type: "Modal", hooks: ["useForm()", "useMutation(createTask)"], children: ["AssigneeSelector", "SubtaskList", "AcceptanceCriteriaInput"] }
      ],
      tokens: {
        colors: ["--pr-overdue: hsl(0,70%,55%)", "--pr-ok: hsl(150,70%,50%)", "--pr-warning: hsl(35,90%,60%)", "--group-header-bg: hsl(240,20%,11%)", "--task-row-hover: hsl(240,20%,14%)"],
        typography: ["Task title: 13px / 600", "SP badge: 11px / 700", "Assignee: 11px / 500 / text3", "PR hours badge: 12px / 700 / color varies by SLA", "Group name: 12px / 700 / uppercase"],
        spacing: ["Task row height: 48px", "PR panel width: 360px", "Group header: 36px", "PR item padding: 12px 14px"]
      },
      states: [
        { component: "PrReviewItem", state: "overdue-24h", visual: "Red background tint + '🚨 24h SLA BREACH' badge + pulsing border" },
        { component: "TaskListItem", state: "rejected", visual: "Orange left border + 'Rejected' badge + rejection reason tooltip" }
      ],
      interactions: [
        { trigger: "Click [Approve PR]", animation: "Item slides out (200ms) → moves to Done Kanban column", behavior: "Task status updated, employee notified" },
        { trigger: "Click [Request Changes]", animation: "Rejection reason input appears inline (slideDown 200ms)", behavior: "Employee gets push notification with rejection reason" },
        { trigger: "Group collapse", animation: "Group rows slide up and fold (max-height 0, 250ms)", behavior: "Group state stored in localStorage" }
      ],
      formFields: [
        { name: "task_title", label: "Task Title", type: "text", validation: "required|max:200", placeholder: "Implement JWT refresh token logic" },
        { name: "description", label: "Description", type: "richtext", validation: "", placeholder: "Detailed task description..." },
        { name: "assignee_id", label: "Assign To", type: "select", validation: "required", placeholder: "Select team member" },
        { name: "story_points", label: "Story Points", type: "select", validation: "required", options: ["1", "2", "3", "5", "8", "13"] },
        { name: "priority", label: "Priority", type: "select", validation: "required", options: ["Critical", "High", "Medium", "Low"] },
        { name: "acceptance_criteria", label: "Acceptance Criteria", type: "textarea", validation: "", placeholder: "Definition of Done — what must be true for this task to be marked complete" }
      ],
      responsive: [
        { bp: "≥1280px", layout: "Task list + 360px PR gate side-by-side" },
        { bp: "<1280px", layout: "PR gate becomes collapsible panel at top of page" }
      ],
      buildNotes: [
        "Group-by switching: use `useMemo` to group task array — avoid re-fetching on group change",
        "PR link validation: regex check that the URL looks like a GitHub/GitLab PR URL",
        "24h SLA: calculate `Date.now() - task.pr_submitted_at_ms` clientside every 60s using `setInterval`",
        "Acceptance criteria: use a bulleted list input — each line is one criterion"
      ]
    },

    "Team": {
      wireframe: {
        description: "Team overview: member cards + workload + availability calendar + skill matrix.",
        gridTemplate: `"subtabs subtabs subtabs" 48px
                       "content content content" 1fr / 1fr 1fr 1fr`,
        zones: [
          { id: "subtabs", label: "Team Sub-Tabs", type: "tabs", area: "subtabs", note: "Members | Workload | Availability | Skill Matrix" },
          { id: "content", label: "Tab Content", type: "mixed", area: "content", note: "Changes per tab" }
        ]
      },
      components: [
        { name: "TlTeamPage", file: "src/pages/tl/Team.jsx", type: "Page", hooks: ["useState(activeTab)"], children: ["TeamMemberCards", "WorkloadChart", "TeamCalendar", "SkillMatrixTable"] },
        { name: "TeamMemberCard", file: "src/components/tl/TeamMemberCard.jsx", type: "Card", hooks: [], props: ["member:TeamMember", "utilization:number", "currentTask?:string", "skills:string[]"] },
        { name: "WorkloadChart", file: "src/components/tl/WorkloadChart.jsx", type: "Chart", hooks: ["useQuery('/api/tl/team/:id/workload')"], children: ["HorizontalBarChart"] },
        { name: "TeamCalendar", file: "src/components/tl/TeamCalendar.jsx", type: "Calendar", hooks: ["useQuery('/api/tl/team/:id/availability')"], children: ["MonthGrid", "LeaveOverlapWarning"] },
        { name: "SkillMatrixTable", file: "src/components/tl/SkillMatrix.jsx", type: "Table", hooks: ["useQuery('/api/tl/team/:id/skills')", "useMutation(updateSkill)"], children: ["SkillCell"] }
      ],
      tokens: {
        colors: ["--skill-5: hsl(150,70%,50%)", "--skill-4: hsl(265,70%,60%)", "--skill-3: hsl(35,90%,60%)", "--skill-2: hsl(0,60%,55%)", "--skill-1: hsl(240,15%,40%)", "--leave-overlap-warning: hsl(0,70%,25%)", "--availability-leave: hsl(35,60%,25%)"],
        typography: ["Skill proficiency: 12px / 800", "Member card name: 14px / 700", "Utilization %: 13px / 700", "Skill name header: 11px / 600 / uppercase / rotated -45deg"],
        spacing: ["Member card: min 200px", "Skill cell: 48px × 48px", "Skill name column: 160px", "Calendar cell: 40px × 40px"]
      },
      states: [
        { component: "SkillCell", state: "editing", visual: "Stars appear for rating 1-5 — click to rate" },
        { component: "TeamCalendar", state: "overlap", visual: "Affected dates get red tint + tooltip: '3 members on leave — capacity reduced to 40%'" }
      ],
      interactions: [
        { trigger: "Click skill cell", animation: "Stars animate in (stagger 50ms each)", behavior: "Rating saved on click — confidence level 1-5" },
        { trigger: "Hover calendar day", animation: "Tooltip fades in above cell", behavior: "Shows all members on leave that day + remaining team capacity %" }
      ],
      formFields: [],
      responsive: [{ bp: "≥1280px", layout: "Sub-tabs + full content" }, { bp: "<768px", layout: "Sub-tabs as dropdown, member cards 1-col" }],
      buildNotes: [
        "Skill matrix: rotating header labels — use CSS `transform: rotate(-45deg)` on `<th>` text",
        "Workload bar: color threshold with CSS — `color-mix(in oklch, hsl(150 70% 50%) calc(var(--pct) * 1%), hsl(0 70% 55%) calc((100 - var(--pct)) * 1%))`",
        "Calendar: build without a library — simple CSS grid 7×5 is sufficient"
      ]
    },

    "Approvals": {
      wireframe: {
        description: "TL approval inbox with Leave, Timesheet, WFH, and Correction tabs.",
        gridTemplate: `"tabs    tabs   " 52px
                       "list    detail " 1fr / 1fr 380px`,
        zones: [
          { id: "tabs", label: "Approval Type Tabs", type: "tabs", area: "tabs", note: "Leave | Timesheet | WFH | Attendance Corrections — with count badges" },
          { id: "list", label: "Approval Request List", type: "list", area: "list", note: "Approval items with urgency + SLA timer badge + [Approve] [Reject] actions" },
          { id: "detail", label: "Request Detail Panel", type: "sidebar", area: "detail", note: "Full details including overlap warning for leaves, git-audit for timesheets" }
        ]
      },
      components: [
        { name: "TlApprovalsPage", file: "src/pages/tl/Approvals.jsx", type: "Page", hooks: ["useState(activeTab)", "useState(selectedId)", "useQuery('/api/tl/approvals/')"], children: ["ApprovalTypeTabs", "ApprovalList", "ApprovalDetailPanel"] },
        { name: "SlaCountdownBadge", file: "src/components/shared/SlaCountdown.jsx", type: "Badge", hooks: ["useEffect(countdownTimer)"], props: ["deadlineAt:string", "warnAt:number (hours)"] },
        { name: "TimesheetReviewer", file: "src/components/tl/TimesheetReviewer.jsx", type: "Grid", hooks: ["useQuery('/api/tl/timesheets/:id/detail')"], children: ["DailyHoursGrid", "GitAuditPanel"] },
        { name: "GitAuditPanel", file: "src/components/tl/GitAuditPanel.jsx", type: "Table", hooks: [], props: ["entries:TimesheetEntry[]", "commitData:CommitData[]"] }
      ],
      tokens: {
        colors: ["--sla-ok: hsl(150,70%,50%)", "--sla-warn: hsl(35,90%,60%)", "--sla-breach: hsl(0,70%,55%)", "--git-match: hsl(150,70%,50%)", "--git-mismatch: hsl(0,70%,55%)", "--overlap-warning: hsl(35,60%,22%)"],
        typography: ["SLA countdown: 12px / 800 / monospace", "Leave days: 14px / 700", "Timesheet total hours: 16px / 800", "Git commit hash: 10px / 500 / monospace", "Mismatch badge: 10px / 800 / uppercase"],
        spacing: ["Approval item: 64px height", "SLA badge: compact chip", "Detail panel: 380px", "Timesheet day cell: 52px × 44px"]
      },
      states: [
        { component: "SlaCountdownBadge", state: "breach-imminent", visual: "Red pulsing badge + number turns red + 'ACTION REQUIRED'" },
        { component: "GitAuditPanel", state: "mismatch", visual: "Row highlighted in red — 'Hours claimed: 8, Commits found: 0' mismatch note" }
      ],
      interactions: [
        { trigger: "Click [Approve Leave]", animation: "Item slides up (200ms) + counter decrements", behavior: "Balance deducted, employee notified, auto-forwards >5 days to HR" },
        { trigger: "Reject timesheet", animation: "Rejection reason input expands below item", behavior: "Employee gets push notification with rejection reason" }
      ],
      formFields: [
        { name: "rejection_reason", label: "Rejection Reason", type: "textarea", validation: "required|min:10", placeholder: "Explain what needs to be corrected..." }
      ],
      responsive: [
        { bp: "≥1280px", layout: "List + 380px detail panel" },
        { bp: "<1280px", layout: "Detail becomes modal" }
      ],
      buildNotes: [
        "SLA countdown: use `setInterval(1000)` to tick the countdown badge every second",
        "48h auto-escalation: server-side cron — NOT frontend responsibility, but show 'Escalated' state in UI",
        "Git audit: `GET /api/tl/timesheets/git-audit` — render as side-by-side comparison table"
      ]
    },

    "Timesheets": {
      wireframe: {
        description: "Weekly timesheet review — team summary + detailed day-by-day review.",
        gridTemplate: `"summary  summary " 240px
                       "detail   gitaudit" 1fr / 1fr 360px`,
        zones: [
          { id: "summary", label: "Team Timesheets Table", type: "table", area: "summary", note: "Employee | Week | Total Hours | Status chip | [Review] button" },
          { id: "detail", label: "Day-by-Day Grid", type: "grid", area: "detail", note: "Mon-Sun columns × task rows — hours input per cell, total footer" },
          { id: "gitaudit", label: "Git Commit Audit Panel", type: "table", area: "gitaudit", note: "Side-by-side: claimed hours vs GitHub commit timestamps" }
        ]
      },
      components: [
        { name: "TlTimesheetsPage", file: "src/pages/tl/Timesheets.jsx", type: "Page", hooks: ["useQuery('/api/tl/timesheets')", "useState(selectedTimesheetId)"], children: ["TimesheetSummaryTable", "DailyHoursGrid", "GitAuditPanel"] },
        { name: "DailyHoursGrid", file: "src/components/tl/DailyHoursGrid.jsx", type: "Grid", hooks: [], children: ["DayColumn", "TaskRow", "HoursCell", "DayTotalRow"] },
        { name: "HoursCell", file: "src/components/tl/HoursCell.jsx", type: "Cell", hooks: [], props: ["hours:number", "taskId", "isEditable?:boolean"] }
      ],
      tokens: {
        colors: ["--status-submitted: hsl(265,70%,55%)", "--status-approved: hsl(150,70%,50%)", "--status-rejected: hsl(0,70%,55%)", "--day-total-ok: hsl(150,70%,50%)", "--day-total-low: hsl(35,90%,60%)", "--commit-match: hsl(150,70%,20%)", "--commit-mismatch: hsl(0,70%,20%)"],
        typography: ["Day name: 12px / 700 / uppercase", "Hours value: 14px / 700 / tabular-nums", "Task name in grid: 12px / 500", "Day total: 14px / 800", "Git hash: 10px / 500 / monospace"],
        spacing: ["Day column: 80px width", "Task name col: 160px", "Hours cell: 80px × 44px", "Footer total row: 52px"]
      },
      states: [
        { component: "DailyHoursGrid", state: "day-under-8h", visual: "Day column header turns amber + ⚠️ icon — indicates insufficient hours" },
        { component: "GitAuditPanel", state: "no-commits", visual: "'No commits found for this day' row with question mark icon — TL investigation note" }
      ],
      interactions: [
        { trigger: "Click [Approve]", animation: "Row status chip flips (200ms) → 'Approved'", behavior: "Timesheet locked, included in payroll billable hours" },
        { trigger: "Expand timesheet row", animation: "Grid slides down (max-height 0→auto)", behavior: "Day grid + git audit panel appear side by side" }
      ],
      formFields: [],
      responsive: [
        { bp: "≥1280px", layout: "Summary table + day grid + git audit all visible" },
        { bp: "<1280px", layout: "Summary only — drill-down opens as modal" }
      ],
      buildNotes: [
        "Day grid: CSS grid-template-columns with sticky first column (task names)",
        "Git audit: GitHub/GitLab Webhooks populate commit data server-side — frontend just displays",
        "Color code hours: <6h = amber, 0h = red, ≥8h = green per day column"
      ]
    },

    "Attendance": {
      wireframe: {
        description: "Team attendance register (read-only for TL) + late arrival flags.",
        gridTemplate: `"controls controls" 52px
                       "grid     flags   " 1fr / 1fr 320px`,
        zones: [
          { id: "controls", label: "Month Picker + Exception Toggle", type: "toolbar", area: "controls", note: "Month selector + [Show Exceptions] toggle + CSV download" },
          { id: "grid", label: "Team Attendance Register Grid", type: "grid", area: "grid", note: "Sticky employee names column + date cells (same as HR grid but team-scoped)" },
          { id: "flags", label: "Late Arrival Flags List", type: "list", area: "flags", note: "Employee | Date | Minutes Late | Cumulative this month" }
        ]
      },
      components: [
        { name: "TlAttendancePage", file: "src/pages/tl/Attendance.jsx", type: "Page", hooks: ["useQuery('/api/tl/attendance')", "useState(month)"], children: ["AttendanceRegisterGrid", "LateArrivalsList"] }
      ],
      tokens: {
        colors: ["--late-mild: hsl(35,90%,60%)", "--late-severe: hsl(0,70%,55%)", "--cell-WFH: hsl(210,40%,20%)"],
        typography: ["Late minutes: 12px / 700", "Cumulative late: 11px / 600", "Same as HR attendance grid cells"],
        spacing: ["Same as HR attendance grid"]
      },
      states: [{ component: "AttendanceCell", state: "late", visual: "Amber cell background + minutes-late tooltip" }],
      interactions: [{ trigger: "Click missed punch cell", animation: "Notify correction prompt", behavior: "Sends notification to employee to submit correction" }],
      formFields: [],
      responsive: [{ bp: "≥1280px", layout: "Grid + 320px flags panel" }, { bp: "<1280px", layout: "Flags below grid" }],
      buildNotes: ["Reuse HR AttendanceRegisterGrid component — pass `readOnly=true` and `teamId` prop"]
    },

    "Reports": {
      wireframe: {
        description: "TL reports: sprint velocity + team productivity + task completion.",
        gridTemplate: `"rtabs   rtabs  " 48px
                       "chart   chart  " 260px
                       "table   table  " 1fr / 1fr 1fr`,
        zones: [
          { id: "rtabs", label: "Report Type Tabs", type: "tabs", area: "rtabs", note: "Sprint Velocity | Team Productivity | Task Completion | Leave Calendar" },
          { id: "chart", label: "Chart Area", type: "chart", area: "chart", note: "Line/Bar/Donut per report type" },
          { id: "table", label: "Data Table", type: "table", area: "table", note: "Supporting data table" }
        ]
      },
      components: [{ name: "TlReportsPage", file: "src/pages/tl/Reports.jsx", type: "Page", hooks: ["useState(reportType)", "useQuery('/api/tl/reports/')"], children: ["ReportTabs", "VelocityChart", "ProductivityTable"] }],
      tokens: { colors: ["--velocity-line: hsl(265,70%,60%)", "--planned-line: hsla(265,70%,60%,0.3)"], typography: ["Velocity avg: 16px / 800"], spacing: ["Chart: 260px height"] },
      states: [{ component: "VelocityChart", state: "below-avg", visual: "Points below average line get red dot + tooltip warning" }],
      interactions: [{ trigger: "Hover velocity point", animation: "Tooltip with sprint name + actual vs planned SPs", behavior: "Click navigates to that sprint's Kanban board" }],
      formFields: [],
      responsive: [{ bp: "≥1280px", layout: "Full width" }, { bp: "<768px", layout: "Chart 200px, table simplified" }],
      buildNotes: ["Velocity chart: Recharts ComposedChart with Line (actual) + ReferenceLine (average)"]
    },

    "Escalations": {
      wireframe: {
        description: "Escalation hub: raise blockers + track submitted escalations + PR SLA monitor.",
        gridTemplate: `"raise  active " 1fr
                       "sla    sla    " 200px / 1fr 1fr`,
        zones: [
          { id: "raise", label: "Raise Blocker Form", type: "form", area: "raise", note: "Task link selector + description + severity selector + [Submit to CEO]" },
          { id: "active", label: "Active Escalations List", type: "list", area: "active", note: "Submitted blockers with status badge + CEO viewed indicator + [Resolve]" },
          { id: "sla", label: "PR Review SLA Monitor", type: "list", area: "sla", note: "Open PRs with hours counter — red if >24h" }
        ]
      },
      components: [
        { name: "EscalationsPage", file: "src/pages/tl/Escalations.jsx", type: "Page", hooks: ["useQuery('/api/tl/blockers')", "useQuery('/api/tl/tasks/pr-review-pending')"], children: ["BlockerRaiseForm", "ActiveBlockerList", "PrSlaMonitor"] },
        { name: "BlockerRaiseForm", file: "src/components/tl/BlockerRaiseForm.jsx", type: "Form", hooks: ["useForm()", "useMutation(raiseBlocker)"], children: ["TaskSelector", "SeveritySelector"] }
      ],
      tokens: {
        colors: ["--severity-critical: hsl(0,80%,55%)", "--severity-high: hsl(35,90%,60%)", "--severity-medium: hsl(200,80%,55%)", "--ceo-viewed: hsl(150,70%,50%)", "--ceo-unviewed: hsl(240,20%,40%)"],
        typography: ["Severity badge: 10px / 800 / uppercase", "Blocker description: 13px / 400", "Hours SLA: 14px / 800 / color by SLA status", "CEO-viewed indicator: 10px / 600"],
        spacing: ["Form padding: 24px", "Blocker item: 64px height", "SLA list item: 52px"]
      },
      states: [
        { component: "BlockerItem", state: "acknowledged", visual: "'CEO Acknowledged ✓' green badge appears" },
        { component: "BlockerItem", state: "resolved", visual: "Green background tint + 'Resolved' chip + greys out" }
      ],
      interactions: [
        { trigger: "Submit blocker", animation: "Success flash → item appears in active list (slideDown 300ms)", behavior: "WebSocket emits to CEO dashboard in real-time" },
        { trigger: "Mark resolved", animation: "Item animates out (fadeOut + slideUp 250ms)", behavior: "Resolution note saved, CEO notified" }
      ],
      formFields: [
        { name: "task_id", label: "Blocked Task", type: "combobox", validation: "required", placeholder: "Search for a task..." },
        { name: "description", label: "Blocker Detail", type: "textarea", validation: "required|min:20", placeholder: "What is blocked and why? What has been tried?" },
        { name: "severity", label: "Severity", type: "radio", validation: "required", options: ["Critical — blocks release", "High — blocks multiple tasks", "Medium — workaround exists"] }
      ],
      responsive: [
        { bp: "≥1280px", layout: "Side-by-side raise form + active list, SLA monitor below" },
        { bp: "<768px", layout: "Stacked vertical" }
      ],
      buildNotes: [
        "Severity radio: use visually styled radio buttons — not plain HTML radio",
        "Real-time CEO alert: call both REST API and WebSocket emit simultaneously on submit",
        "Task combobox: use Headless UI Combobox with search — search from active sprint tasks"
      ]
    },

    "Messaging & Meet": {
      wireframe: {
        description: "TL chat with standup launcher and screen-share debug button.",
        gridTemplate: `"rooms  chat" 1fr / 280px 1fr`,
        zones: [
          { id: "rooms", label: "Rooms + [Standup] Quick Launch", type: "sidebar", area: "rooms", note: "Team room + DMs + [🎥 Start Standup] CTA pinned at top" },
          { id: "chat", label: "Chat Window", type: "chat", area: "chat", note: "Standard chat with screen-share button in toolbar" }
        ]
      },
      components: [
        { name: "TlMessagingPage", file: "src/pages/tl/Messaging.jsx", type: "Page", hooks: [], children: ["RoomListPanel", "ChatWindow", "StandupLaunchBtn"] },
        { name: "StandupLaunchBtn", file: "src/components/tl/StandupLaunchBtn.jsx", type: "Button", hooks: ["useMutation(createStandup)"], props: ["sprintId", "sprintName"] }
      ],
      tokens: { colors: ["--standup-btn-bg: hsl(265,70%,30%)", "--standup-btn-hover: hsl(265,70%,40%)"], typography: ["Standup btn: 13px / 700"], spacing: ["Standup btn: 44px height, full width"] },
      states: [{ component: "StandupLaunchBtn", state: "active-call", visual: "'LIVE' red pulsing badge + [Join] instead of [Start]" }],
      interactions: [{ trigger: "Click [Start Standup]", animation: "Loading spinner → Video overlay opens (300ms)", behavior: "WebRTC room created, all team members get join notification" }],
      formFields: [],
      responsive: [{ bp: "<768px", layout: "Chat full screen, rooms in drawer" }],
      buildNotes: ["Standup auto-link to sprint: store sprint_id on video session for meeting notes attachment"]
    }

  }, // end tl


  /* ═══════════════════════════════════════════
     EMPLOYEE ESS — 12 Modules
  ═══════════════════════════════════════════ */
  emp: {

    "Dashboard": {
      wireframe: {
        description: "Employee home screen — personalized actions, tasks, and notifications.",
        gridTemplate: `"welcome  welcome  welcome  welcome" 100px
                       "tasks    tasks    actions  notifs " 1fr / 1fr 1fr 240px 240px`,
        zones: [
          { id: "welcome", label: "Welcome Banner + Quick Actions", type: "card", area: "welcome", note: "Good morning, [Name]! Quick action buttons: [Clock In] [Apply Leave] [Log Hours]" },
          { id: "tasks", label: "Today's Tasks", type: "list", area: "tasks", note: "Active sprint task cards — priority badge, status chip, [Update] CTA" },
          { id: "actions", label: "Pending Action Checklist", type: "list", area: "actions", note: "Timesheet due | Document pending | Leave balance low — each with deep link" },
          { id: "notifs", label: "Notification Feed", type: "list", area: "notifs", note: "Recent notifications — type icon + message + time + [Mark Read]" }
        ]
      },
      components: [
        { name: "EmpDashboard", file: "src/pages/emp/Dashboard.jsx", type: "Page", hooks: ["useQuery('/api/emp/dashboard/summary')", "useQuery('/api/emp/dashboard/tasks/today')", "useQuery('/api/emp/dashboard/pending-actions')"], children: ["WelcomeBanner", "TodayTasksList", "PendingActionsChecklist", "NotificationFeed"] },
        { name: "WelcomeBanner", file: "src/components/emp/WelcomeBanner.jsx", type: "Card", hooks: ["useState(currentTime)"], children: ["QuickActionButtons", "ClockInBtn"] },
        { name: "ClockInBtn", file: "src/components/emp/ClockInBtn.jsx", type: "Button", hooks: ["useGeolocation()", "useMutation(clockIn)", "useState(clockedIn)"], props: ["attendanceLogId?:string"] },
        { name: "TodayTaskCard", file: "src/components/emp/TodayTaskCard.jsx", type: "Card", hooks: [], props: ["task:Task", "onUpdateStatus", "onFlagBlocker"] }
      ],
      tokens: {
        colors: ["--welcome-gradient: linear-gradient(135deg,hsl(265,60%,15%),hsl(240,40%,12%))", "--clock-in-btn: hsl(150,60%,30%)", "--clock-out-btn: hsl(0,60%,30%)", "--action-pending: hsl(35,90%,25%)", "--notif-unread: hsl(265,50%,18%)"],
        typography: ["Welcome greeting: 20px / 700", "Current time: 13px / 500", "Task title: 13px / 600", "Action item: 13px / 500", "Notification message: 12px / 400 / line-height 1.5"],
        spacing: ["Welcome banner padding: 24px 32px", "Quick action button: 44px height", "Task card padding: 14px 16px", "Task card gap: 8px", "Notification item: 52px height"]
      },
      states: [
        { component: "ClockInBtn", state: "clocked-in", visual: "Button turns red [Clock Out] + shows time since clock-in + GPS confirmed chip" },
        { component: "ClockInBtn", state: "gps-denied", visual: "Warning: 'GPS permission denied — WFH attendance may not be accepted'" },
        { component: "WelcomeBanner", state: "late", visual: "Subtle amber border + 'You're N minutes late' notification bar below welcome" }
      ],
      interactions: [
        { trigger: "Click [Clock In]", animation: "Button animates to Clock Out state (300ms color transition + text swap)", behavior: "GPS captured, attendance_log created, TL presence grid updates" },
        { trigger: "Click task [Update]", animation: "Status picker dropdown appears (scale 0→1, 150ms)", behavior: "Select new status → API update → dashboard refreshes" }
      ],
      formFields: [],
      responsive: [
        { bp: "≥1280px", layout: "Welcome full-width + 4-col lower section" },
        { bp: "768–1279px", layout: "Tasks full-width + 2-col actions/notifs" },
        { bp: "<768px", layout: "Stacked: welcome → tasks → actions → notifs (mobile-first)" }
      ],
      buildNotes: [
        "Geolocation: `navigator.geolocation.getCurrentPosition()` with timeout:10000 + enableHighAccuracy:true",
        "Clock In button: one tap only — disable after tap until API responds (prevent double-tap duplicates)",
        "Welcome greeting: change dynamically — 'Good morning' before 12, 'Good afternoon' 12-17, 'Good evening' 17+",
        "Today's tasks: limit to 5 max — 'View all' link to Tasks page"
      ]
    },

    "Attendance": {
      wireframe: {
        description: "Employee attendance self-service — clock in/out, WFH request, correction.",
        gridTemplate: `"clockbtn clockbtn status  status " 140px
                       "log      log      wfh     correct" 1fr / 1fr 1fr 1fr 1fr`,
        zones: [
          { id: "clockbtn", label: "Giant Clock In/Out Button", type: "card", area: "clockbtn", note: "Large button with GPS status + current time display" },
          { id: "status", label: "Today's Status Card", type: "card", area: "status", note: "In-time | Out-time | Hours worked | Work mode badge" },
          { id: "log", label: "My Monthly Attendance Log", type: "table", area: "log", note: "Calendar view: each date row with status + punch times" },
          { id: "wfh", label: "WFH Request Form", type: "form", area: "wfh", note: "Date picker + reason + GPS auto-capture + [Submit]" },
          { id: "correct", label: "Missed Punch Correction", type: "form", area: "correct", note: "Date + missed type + requested time + reason + photo + [Submit]" }
        ]
      },
      components: [
        { name: "EmpAttendancePage", file: "src/pages/emp/Attendance.jsx", type: "Page", hooks: ["useQuery('/api/emp/attendance')", "useState(month)"], children: ["ClockInOutPanel", "TodayStatusCard", "AttendanceLogTable", "WfhRequestForm", "CorrectionForm"] },
        { name: "ClockInOutPanel", file: "src/components/emp/ClockPanel.jsx", type: "Card", hooks: ["useGeolocation()", "useMutation(clockIn)", "useMutation(clockOut)", "useState(clockState)"], props: [] },
        { name: "WfhRequestForm", file: "src/components/emp/WfhForm.jsx", type: "Form", hooks: ["useForm()", "useGeolocation()", "useMutation(submitWfh)"], props: [] },
        { name: "CorrectionForm", file: "src/components/emp/CorrectionForm.jsx", type: "Form", hooks: ["useForm()", "useMutation(submitCorrection)", "useState(photoPreview)"], props: [] }
      ],
      tokens: {
        colors: ["--clock-in-active: hsl(150,60%,28%)", "--clock-out-active: hsl(0,60%,28%)", "--gps-ok: hsl(150,70%,50%)", "--gps-warn: hsl(35,90%,60%)", "--gps-error: hsl(0,70%,55%)", "--wfh-badge: hsl(210,70%,50%)"],
        typography: ["Clock button label: 18px / 800", "Current time on button: 28px / 300 / monospace (live tick)", "Clock-in time: 16px / 700", "Work hours counter: 20px / 700 / tabular-nums"],
        spacing: ["Clock button: 200px × 200px circle (desktop) / 140px (mobile)", "Status card: 120px height", "Log table row: 48px"]
      },
      states: [
        { component: "ClockInOutPanel", state: "clocked-in", visual: "Circular button pulses with green ring animation — live timer ticking up" },
        { component: "ClockInOutPanel", state: "gps-searching", visual: "GPS spinner inside button — 'Getting location...' text" },
        { component: "ClockInOutPanel", state: "already-clocked", visual: "Message: 'You already clocked in at HH:MM' — button disabled" }
      ],
      interactions: [
        { trigger: "Tap Clock-In button", animation: "Button ripple effect → GPS spinner → success state (1.5s total)", behavior: "GPS captured, API called, button switches to Clock Out mode" },
        { trigger: "Upload correction photo", animation: "Camera preview appears (camera icon CTA)", behavior: "Mobile: opens camera app via `capture` attribute on file input" }
      ],
      formFields: [
        { name: "wfh_date", label: "WFH Date", type: "date", validation: "required|not_past", placeholder: "" },
        { name: "wfh_reason", label: "Reason", type: "text", validation: "required|min:5", placeholder: "Working from home — stable internet confirmed" },
        { name: "correction_date", label: "Date", type: "date", validation: "required", placeholder: "" },
        { name: "missed_type", label: "Missed", type: "radio", validation: "required", options: ["Clock-In", "Clock-Out"] },
        { name: "requested_time", label: "Actual Time", type: "time", validation: "required", placeholder: "09:05" },
        { name: "reason", label: "Reason", type: "textarea", validation: "required|min:10", placeholder: "Biometric device malfunction..." },
        { name: "photo_evidence", label: "Supporting Photo", type: "file", validation: "optional|image|max:5mb", placeholder: "" }
      ],
      responsive: [
        { bp: "≥1280px", layout: "4-col lower section: log | WFH | correction" },
        { bp: "<768px", layout: "Clock button large + centered, sections stacked below" }
      ],
      buildNotes: [
        "Clock-In button: make it a `<button>` with `role='timer'` and `aria-live='polite'` for accessibility",
        "GPS capture: use `navigator.geolocation` — if denied, show WFH mode selector and note that it will be flagged",
        "Live clock inside button: `setInterval(1000)` updating `new Date().toLocaleTimeString()`",
        "Mobile correction photo: `<input type='file' accept='image/*' capture='environment'>` for camera"
      ]
    },

    "Leave": {
      wireframe: {
        description: "Employee leave self-service — balance cards + apply form + history.",
        gridTemplate: `"balances balances balances" 140px
                       "apply    history  history  " 1fr / 420px 1fr 1fr`,
        zones: [
          { id: "balances", label: "Leave Balance Cards", type: "card", area: "balances", note: "CL | SL | EL | CompOff — each with used/total donut + [Apply] CTA" },
          { id: "apply", label: "Apply Leave Form", type: "form", area: "apply", note: "Leave type dropdown + date range picker + overlap warning + [Submit]" },
          { id: "history", label: "Leave History Table", type: "table", area: "history", note: "Applied date | Type | From-To | Days | Status chip | Approver | [Cancel]" }
        ]
      },
      components: [
        { name: "EmpLeavePage", file: "src/pages/emp/Leave.jsx", type: "Page", hooks: ["useQuery('/api/emp/leave/balance')", "useQuery('/api/emp/leave/history')", "useState(showApplyForm)"], children: ["LeaveBalanceCards", "ApplyLeaveForm", "LeaveHistoryTable"] },
        { name: "LeaveBalanceCard", file: "src/components/emp/LeaveBalanceCard.jsx", type: "Card", hooks: [], props: ["type:string", "used:number", "total:number", "color:string", "onApply:()=>void"] },
        { name: "LeaveDonut", file: "src/components/shared/LeaveDonut.jsx", type: "SVG", hooks: [], props: ["used:number", "total:number", "color:string", "size:number"] },
        { name: "ApplyLeaveForm", file: "src/components/emp/ApplyLeaveForm.jsx", type: "Form", hooks: ["useForm()", "useQuery('/api/emp/leave/team-calendar')", "useMutation(applyLeave)", "useState(dayCount)"], children: ["LeaveTypeSelect", "DateRangePicker", "OverlapWarning"] },
        { name: "OverlapWarning", file: "src/components/emp/LeaveOverlap.jsx", type: "Alert", hooks: [], props: ["overlappingMembers:string[]", "dates:string[]"] }
      ],
      tokens: {
        colors: ["--cl-color: hsl(210,80%,55%)", "--sl-color: hsl(35,90%,60%)", "--el-color: hsl(150,70%,50%)", "--ml-color: hsl(320,70%,60%)", "--compoff-color: hsl(265,70%,60%)", "--leave-status-pending: hsl(265,60%,55%)", "--leave-status-approved: hsl(150,70%,50%)", "--leave-status-rejected: hsl(0,70%,55%)"],
        typography: ["Balance number: 28px / 800 / tabular-nums", "Balance label: 11px / 600 / uppercase", "Day count auto-calc: 16px / 700 / color by leave type", "Overlap warning: 12px / 600 / amber", "History status: 11px / 700"],
        spacing: ["Balance card: 140px × 140px", "Apply form padding: 24px", "History row: 52px", "Donut size: 80px", "Date range picker: calendar dropdown"]
      },
      states: [
        { component: "LeaveBalanceCard", state: "zero-balance", visual: "Donut is full red ring + '0 days left' red text + [Apply] disabled" },
        { component: "ApplyLeaveForm", state: "calculating", visual: "Day count shows loading spinner while counting (excludes holidays)" },
        { component: "OverlapWarning", state: "visible", visual: "Amber card slides down below date picker: 'X teammates also on leave: [names]'" }
      ],
      interactions: [
        { trigger: "Select leave type card", animation: "Form field scrolls into view smoothly", behavior: "Leave type pre-filled in form" },
        { trigger: "Pick date range", animation: "Day count animates from 0 to computed value", behavior: "Excludes weekends and holidays — real-time calculation" },
        { trigger: "Click [Cancel leave]", animation: "Confirm modal: 'Cancel this approved leave?'", behavior: "Only allowed if leave not yet started" }
      ],
      formFields: [
        { name: "leave_type", label: "Leave Type", type: "select", validation: "required", options: ["Casual Leave", "Sick Leave", "Earned Leave", "Comp Off", "Maternity/Paternity"] },
        { name: "from_date", label: "From Date", type: "date", validation: "required|not_past", placeholder: "" },
        { name: "to_date", label: "To Date", type: "date", validation: "required|after:from", placeholder: "" },
        { name: "reason", label: "Reason", type: "textarea", validation: "optional|max:500", placeholder: "Brief reason (optional for planned leaves)" }
      ],
      responsive: [
        { bp: "≥1280px", layout: "Balance cards row + apply form left + history right" },
        { bp: "<768px", layout: "Balance cards 2×2 grid, apply form full-width, history table simplified" }
      ],
      buildNotes: [
        "Leave donut: SVG `<circle>` with `stroke-dasharray` and `stroke-dashoffset` computed from used/total",
        "Day count: call `/api/emp/leave/calculate-days?from=&to=&type=` — server handles holidays/weekends",
        "Overlap warning: fetch `/api/emp/leave/team-calendar` and compute overlap clientside with date-fns `areIntervalsOverlapping`",
        "Mobile: date range picker should use native `<input type='date'>` on mobile for better UX"
      ]
    },

    "Tasks": {
      wireframe: {
        description: "Employee task list — my assigned tasks with update + submit workflow.",
        gridTemplate: `"toolbar toolbar" 52px
                       "tasklist detail" 1fr / 1fr 380px`,
        zones: [
          { id: "toolbar", label: "Sprint Filter + Status Filter", type: "toolbar", area: "toolbar", note: "Sprint dropdown + status filter chips (All/Todo/In-Progress/Done)" },
          { id: "tasklist", label: "My Tasks List", type: "list", area: "tasklist", note: "Task cards with priority, sprint, SP, status — grouped by sprint" },
          { id: "detail", label: "Task Detail Panel", type: "sidebar", area: "detail", note: "Full task detail: description, acceptance criteria, subtasks, [Update Status] [Submit PR]" }
        ]
      },
      components: [
        { name: "EmpTasksPage", file: "src/pages/emp/Tasks.jsx", type: "Page", hooks: ["useQuery('/api/emp/tasks')", "useState(selectedTaskId)", "useState(filters)"], children: ["SprintFilterBar", "MyTaskList", "TaskDetailPanel"] },
        { name: "MyTaskCard", file: "src/components/emp/MyTaskCard.jsx", type: "Card", hooks: [], props: ["task:Task", "isSelected", "onClick"] },
        { name: "TaskDetailPanel", file: "src/components/emp/TaskDetail.jsx", type: "Panel", hooks: ["useQuery('/api/emp/tasks/:id')", "useMutation(updateStatus)", "useMutation(submitTask)"], children: ["SubtaskChecklist", "AcceptanceCriteriaList", "PrSubmitForm", "BlockerFlagBtn"] },
        { name: "PrSubmitForm", file: "src/components/emp/PrSubmitForm.jsx", type: "Form", hooks: ["useForm()", "useMutation(submitTask)"], props: ["taskId"] }
      ],
      tokens: {
        colors: ["--my-task-selected: hsl(265,40%,18%)", "--subtask-done: hsl(150,70%,50%)", "--acceptance-done: hsl(150,70%,50%)", "--pr-submit-btn: hsl(265,70%,35%)"],
        typography: ["Task title in panel: 18px / 700", "Description: 13px / 400 / line-height 1.7", "Subtask: 12px / 500", "Acceptance criterion: 12px / 400", "Sprint label: 11px / 600 / uppercase"],
        spacing: ["Task list item: 64px height", "Detail panel: 380px", "Subtask item: 36px height", "PR form padding: 20px"]
      },
      states: [
        { component: "TaskDetailPanel", state: "submitted", visual: "[Submit PR] becomes 'Submitted for Review' grey chip — PR link shown as clickable" },
        { component: "TaskDetailPanel", state: "rejected", visual: "Red banner: 'Returned by TL — Reason: [reason]' + [Resubmit] button" },
        { component: "SubtaskChecklist", state: "all-done", visual: "All checkboxes checked → 'All subtasks complete ✓' green summary line" }
      ],
      interactions: [
        { trigger: "Click task in list", animation: "Detail panel slides in from right (280ms)", behavior: "Selected task highlighted with purple left border" },
        { trigger: "Check subtask", animation: "Checkbox spring animation (300ms) + strike-through", behavior: "Subtask completion saved, parent task progress updates" },
        { trigger: "Click [Submit PR]", animation: "PR URL input form expands (slideDown 200ms)", behavior: "Enter GitHub PR URL → submit → task routes to TL review" }
      ],
      formFields: [
        { name: "pr_url", label: "GitHub PR Link", type: "url", validation: "required|url|contains:github.com or gitlab.com", placeholder: "https://github.com/org/repo/pull/123" },
        { name: "completion_notes", label: "Completion Notes", type: "textarea", validation: "optional", placeholder: "Brief notes on implementation choices..." }
      ],
      responsive: [
        { bp: "≥1280px", layout: "Task list + 380px detail panel" },
        { bp: "<768px", layout: "Task list only — tap to open detail as modal" }
      ],
      buildNotes: [
        "Task status update: use Optimistic UI — status chip changes immediately, rollback on error",
        "PR URL validation: use regex to check for github.com/*/pull/* or gitlab.com/*/merge_requests/*",
        "Acceptance criteria: render as checklist items that employee can tick off (visible to TL on review)",
        "Blocker flag: same `BlockerFlagModal` component reused from TL's tasks page"
      ]
    },

    "Timesheet": {
      wireframe: {
        description: "Weekly timesheet log grid — employee fills in hours per task per day.",
        gridTemplate: `"weeksel weeksel weeksel weeksel weeksel weeksel weeksel" 52px
                       "taskname mon     tue     wed     thu     fri     total " 1fr
                       "addtask  mon     tue     wed     thu     fri     total " 44px
                       "footer   footer  footer  footer  footer  footer  footer" 60px / 180px 1fr 1fr 1fr 1fr 1fr 80px`,
        zones: [
          { id: "weeksel", label: "Week Selector Navigation", type: "toolbar", area: "weeksel", note: "← Prev Week | [Current: May 26–Jun 1] | Next Week →" },
          { id: "taskname", label: "Task Name Column (sticky left)", type: "table", area: "taskname", note: "Task rows with task name + sprint label" },
          { id: "days", label: "Daily Hours Input Cells", type: "form", area: "days", note: "Number inputs per day per task — min 0, max 24, step 0.5" },
          { id: "addtask", label: "+ Add Task Row Button", type: "button", area: "addtask", note: "Opens task picker to add a new timesheet row" },
          { id: "footer", label: "Day Totals + Submit Button", type: "footer", area: "footer", note: "Total hours per day + Total hours week + [Submit Timesheet] CTA" }
        ]
      },
      components: [
        { name: "EmpTimesheetPage", file: "src/pages/emp/Timesheet.jsx", type: "Page", hooks: ["useQuery('/api/emp/timesheets?week=current')", "useForm(timesheetEntries)", "useMutation(saveTimesheet)", "useMutation(submitTimesheet)", "useState(weekStart)"], children: ["WeekNavigator", "TimesheetGrid", "AddTaskRow", "TimesheetFooter"] },
        { name: "TimesheetGrid", file: "src/components/emp/TimesheetGrid.jsx", type: "Grid", hooks: [], children: ["TaskRow", "HoursInput"] },
        { name: "HoursInput", file: "src/components/emp/HoursInput.jsx", type: "Input", hooks: [], props: ["date", "taskId", "value", "onChange", "isReadOnly:boolean"] },
        { name: "TimesheetFooter", file: "src/components/emp/TimesheetFooter.jsx", type: "Row", hooks: [], props: ["dayTotals:Record<string,number>", "weekTotal:number", "canSubmit:boolean", "onSubmit"] }
      ],
      tokens: {
        colors: ["--day-header-weekend: hsl(240,20%,13%)", "--hours-input-focus: hsl(265,80%,60%)", "--day-total-ok: hsl(150,70%,50%)", "--day-total-low: hsl(35,90%,60%)", "--day-total-zero: hsl(0,70%,55%)", "--submit-active: hsl(265,70%,35%)", "--submit-disabled: hsl(240,20%,25%)"],
        typography: ["Day header: 12px / 700 / uppercase", "Hours input: 16px / 700 / tabular-nums / center", "Task name: 13px / 500", "Day total: 14px / 800", "Week total: 16px / 800", "Submit button: 14px / 700"],
        spacing: ["Task name col: 180px sticky", "Day col: flex 1 (min 70px)", "Total col: 80px", "Hours input: 52px height", "Footer: 60px height", "Grid row: 48px"]
      },
      states: [
        { component: "TimesheetFooter", state: "ready-to-submit", visual: "Submit button turns purple, glowing ring animation" },
        { component: "TimesheetFooter", state: "day-incomplete", visual: "Submit button disabled + tooltip: 'Day [X] has <8h logged'" },
        { component: "TimesheetGrid", state: "submitted-locked", visual: "All inputs become read-only (grey bg) + 'Submitted' banner at top" },
        { component: "TimesheetGrid", state: "rejected", visual: "Red banner: 'Rejected — [reason]' + inputs unlocked for correction" }
      ],
      interactions: [
        { trigger: "Type hours in cell", animation: "Cell subtly highlights on input focus", behavior: "Day total auto-recalculates live in footer" },
        { trigger: "Click [Submit]", animation: "Confirm modal: 'Submit timesheet for this week?'", behavior: "Locks grid, routes to TL review queue" },
        { trigger: "Tab through cells", animation: "Focus ring moves to next cell (Mon→Tue→...)", behavior: "Full keyboard navigation through grid cells" }
      ],
      formFields: [
        { name: "hours", label: "Hours", type: "number", validation: "required|min:0|max:24|step:0.5", placeholder: "0" }
      ],
      responsive: [
        { bp: "≥1280px", layout: "Full grid visible — all 5 working days + task name col" },
        { bp: "768–1279px", layout: "Grid horizontally scrollable — shows 3 days at once" },
        { bp: "<768px", layout: "Day-by-day accordion — tap day to expand its task entries" }
      ],
      buildNotes: [
        "Timesheet grid: React Hook Form `useFieldArray` — each row is a `{taskId, entries: {date: hours}}` item",
        "Auto-save draft: debounce 2s after last input → `PATCH /api/emp/timesheets/{id}` to save draft",
        "Submit validation: all weekdays must have ≥8h total before [Submit] enables",
        "Keyboard UX: Tab moves right across days, Enter/Shift+Enter moves down/up to next task row",
        "Numbers input: use `inputmode='decimal'` for better mobile number keyboard",
        "Auto-populate task list: only show tasks from active sprint assigned to this employee"
      ]
    },

    "Payroll": {
      wireframe: {
        description: "Employee payroll self-service — payslips, CTC breakdown, TDS declaration.",
        gridTemplate: `"subtabs subtabs subtabs" 48px
                       "content content content" 1fr / 1fr 1fr 1fr`,
        zones: [
          { id: "subtabs", label: "Payroll Sub-Tabs", type: "tabs", area: "subtabs", note: "Payslips | CTC Breakdown | TDS Declaration | Loan Application | Tax Calculator" },
          { id: "content", label: "Sub-Tab Content", type: "mixed", area: "content", note: "Payslip list / split view / declaration form / loan form / interactive calculator" }
        ]
      },
      components: [
        { name: "EmpPayrollPage", file: "src/pages/emp/Payroll.jsx", type: "Page", hooks: ["useState(activeTab)"], children: ["PayrollSubTabs", "PayslipCabinet", "CtcBreakdownView", "TdsDeclarationForm", "LoanApplicationForm", "TaxCalculator"] },
        { name: "PayslipCabinet", file: "src/components/emp/PayslipCabinet.jsx", type: "List", hooks: ["useQuery('/api/emp/payslips')"], children: ["PayslipCard"] },
        { name: "PayslipCard", file: "src/components/emp/PayslipCard.jsx", type: "Card", hooks: [], props: ["payslip:Payslip", "onDownload"] },
        { name: "CtcBreakdownView", file: "src/components/emp/CtcBreakdown.jsx", type: "Section", hooks: ["useQuery('/api/emp/payslips/latest')"], children: ["EarningsTable", "DeductionsTable", "NetTakeHome"] },
        { name: "TdsDeclarationForm", file: "src/components/emp/TdsDeclaration.jsx", type: "Form", hooks: ["useForm()", "useMutation(submitDeclaration)"], children: ["Section80C", "SectionHRA", "Section80D", "TdsImpactCalculator"] },
        { name: "TaxCalculator", file: "src/components/emp/TaxCalculator.jsx", type: "Tool", hooks: ["useState(inputs)", "useState(results)"], children: ["CalculatorInputs", "TaxBreakdownTable"] }
      ],
      tokens: {
        colors: ["--earnings-color: hsl(150,70%,50%)", "--deductions-color: hsl(0,70%,55%)", "--net-color: hsl(265,70%,65%)", "--tds-impact: hsl(35,90%,60%)", "--declaration-section-bg: hsl(240,20%,12%)", "--payslip-paid-badge: hsl(150,70%,50%)"],
        typography: ["Net take-home: 24px / 800 / color: --net-color", "Earnings label: 12px / 600", "Earnings amount: 14px / 700 / tabular-nums", "Payslip month: 14px / 600", "Payslip gross: 13px / 700", "TDS impact: 13px / 700 / color varies"],
        spacing: ["Payslip card: 240px min-width", "CTC table row: 44px", "Declaration section padding: 20px", "Tax calc input: 48px height", "Net take-home display: 72px height"]
      },
      states: [
        { component: "PayslipCard", state: "available", visual: "Month badge + [Download PDF] button visible" },
        { component: "TdsDeclarationForm", state: "submitted", visual: "All fields locked + 'Submitted on [date] — under HR review' banner" },
        { component: "TaxCalculator", state: "calculated", visual: "Results table slides down (slideDown 300ms)" }
      ],
      interactions: [
        { trigger: "Click [Download Payslip]", animation: "Button spinner → PDF downloads", behavior: "Password-protected PDF: first4letters_name + DOB_ddmmyyyy" },
        { trigger: "Upload investment proof", animation: "File upload progress bar", behavior: "Proof attached to declaration — HR will verify" },
        { trigger: "Change TDS input", animation: "Impact value animates to new amount (500ms counter)", behavior: "Live recalculation of estimated TDS savings" }
      ],
      formFields: [
        { name: "section_80c_amount", label: "80C (PPF/ELSS/LIC)", type: "number", validation: "max:150000", placeholder: "₹150,000 max" },
        { name: "hra_rent_paid", label: "Monthly Rent Paid", type: "number", validation: "optional", placeholder: "₹25,000" },
        { name: "hra_city_type", label: "City Type", type: "radio", validation: "required_if:hra_rent_paid", options: ["Metro City", "Non-Metro City"] },
        { name: "section_80d_premium", label: "Health Insurance", type: "number", validation: "max:25000", placeholder: "₹25,000 max" }
      ],
      responsive: [
        { bp: "≥1280px", layout: "Sub-tabs + full content (CTC split view: earnings | deductions)" },
        { bp: "<768px", layout: "Sub-tabs as horizontal scroll, CTC tables stacked" }
      ],
      buildNotes: [
        "Payslip PDF download: `GET /api/emp/payslips/:id/download` returns Blob → create object URL → trigger `<a>` click",
        "TDS calculator: debounce 500ms on input change before recalculating",
        "Investment proof upload: show file size + type validation before upload — 'PDF or JPEG, max 5MB'",
        "Section 80C: auto-sum sub-components (PPF + ELSS + LIC) and validate against 1.5L cap in real-time"
      ]
    },

    "Expenses": {
      wireframe: {
        description: "Employee expense submission — upload receipt and track claim status.",
        gridTemplate: `"form   history" 1fr / 420px 1fr`,
        zones: [
          { id: "form", label: "Submit Expense Claim", type: "form", area: "form", note: "Category + amount + date + description + receipt upload + [Submit]" },
          { id: "history", label: "My Claims History Table", type: "table", area: "history", note: "Date | Category | Amount | Receipt preview | TL status | HR status | Payroll status" }
        ]
      },
      components: [
        { name: "EmpExpensesPage", file: "src/pages/emp/Expenses.jsx", type: "Page", hooks: ["useQuery('/api/emp/expenses')"], children: ["ExpenseSubmitForm", "ExpenseHistoryTable"] },
        { name: "ExpenseSubmitForm", file: "src/components/emp/ExpenseForm.jsx", type: "Form", hooks: ["useForm()", "useMutation(submitExpense)", "useState(receipt)"], children: ["CategorySelect", "AmountInput", "ReceiptUploader"] },
        { name: "ReceiptUploader", file: "src/components/shared/ReceiptUpload.jsx", type: "Upload", hooks: ["useState(preview)", "useState(uploadProgress)"], props: ["onFile", "accept:'image/*,application/pdf'"] },
        { name: "ReimbursementTracker", file: "src/components/emp/ReimbursementTracker.jsx", type: "Steps", hooks: [], props: ["claim:ExpenseClaim"] }
      ],
      tokens: {
        colors: ["--category-travel: hsl(210,70%,50%)", "--category-meal: hsl(35,90%,60%)", "--category-accommodation: hsl(265,70%,60%)", "--category-client: hsl(150,70%,50%)", "--receipt-preview-bg: hsl(240,20%,12%)", "--status-reimbursed: hsl(150,70%,50%)"],
        typography: ["Category badge: 11px / 700 / uppercase", "Amount: 16px / 800 / tabular-nums / color by category", "Status step: 11px / 600", "Claim date: 11px / 400"],
        spacing: ["Form width: 420px", "Receipt preview: 120px × 80px", "History row: 52px", "Tracker steps: evenly spaced, 3 steps"]
      },
      states: [
        { component: "ReceiptUploader", state: "uploading", visual: "Progress bar 0→100% with filename shown" },
        { component: "ReceiptUploader", state: "uploaded", visual: "Thumbnail preview + ✓ badge + 'Change' link" },
        { component: "ExpenseForm", state: "submitted", visual: "Form resets + success toast: 'Claim submitted for ₹X'" }
      ],
      interactions: [
        { trigger: "Drag receipt onto uploader", animation: "Drop zone border dashes animate + bg brightens", behavior: "File picked — preview renders, upload begins" },
        { trigger: "Click [Cancel claim]", animation: "Confirm toast: 'Cancel this claim? This cannot be undone.'", behavior: "Only if status is still 'pending TL'" }
      ],
      formFields: [
        { name: "category", label: "Expense Category", type: "select", validation: "required", options: ["Travel (Cab/Flight/Train)", "Meals & Entertainment", "Accommodation", "Client Entertainment", "Office Supplies", "Other"] },
        { name: "amount", label: "Amount (₹)", type: "number", validation: "required|min:1", placeholder: "1500" },
        { name: "expense_date", label: "Expense Date", type: "date", validation: "required|not_future", placeholder: "" },
        { name: "description", label: "Description", type: "text", validation: "required|max:200", placeholder: "Client lunch at XYZ restaurant" },
        { name: "receipt", label: "Receipt / Invoice", type: "file", validation: "required|pdf_or_image|max:5mb", placeholder: "" }
      ],
      responsive: [
        { bp: "≥1280px", layout: "420px form + fluid history table" },
        { bp: "<768px", layout: "Form takes full width — tab between form and history" }
      ],
      buildNotes: [
        "Receipt upload: preview image with `URL.createObjectURL()` before uploading",
        "Amount formatting: format as Indian number system (1,50,000) using `Intl.NumberFormat('en-IN')`",
        "Reimbursement tracker: show 3 steps: TL Approved → HR Processed → Added to Payslip/Paid"
      ]
    },

    "Profile": {
      wireframe: {
        description: "Employee profile editor — personal details, photo, bank account (with verification).",
        gridTemplate: `"photo  details" 200px
                       "bank   docs   " 1fr / 1fr 1fr`,
        zones: [
          { id: "photo", label: "Profile Photo + Name", type: "card", area: "photo", note: "Avatar upload + name (read-only) + employee ID + department badge" },
          { id: "details", label: "Personal Details Form", type: "form", area: "details", note: "DOB, gender, address, emergency contact — editable fields" },
          { id: "bank", label: "Bank Account Section", type: "form", area: "bank", note: "Masked account display + [Update Bank] with security warning modal" },
          { id: "docs", label: "Document Upload Section", type: "grid", area: "docs", note: "PAN/Aadhaar/Degree cards with upload status and HR verification indicator" }
        ]
      },
      components: [
        { name: "EmpProfilePage", file: "src/pages/emp/Profile.jsx", type: "Page", hooks: ["useQuery('/api/emp/profile')", "useState(editMode)"], children: ["ProfilePhotoSection", "PersonalDetailsForm", "BankAccountSection", "DocumentsSection"] },
        { name: "BankAccountSection", file: "src/components/emp/BankSection.jsx", type: "Form", hooks: ["useState(showUpdateForm)", "useMutation(updateBank)"], children: ["MaskedAccountDisplay", "BankUpdateForm", "BankUpdateWarningModal"] },
        { name: "DocumentCard", file: "src/components/emp/DocCard.jsx", type: "Card", hooks: [], props: ["docType:string", "status:'verified'|'pending'|'missing'", "uploadedAt?", "onUpload"] }
      ],
      tokens: {
        colors: ["--masked-account: hsl(240,15%,45%)", "--bank-update-warning: hsl(0,70%,25%)", "--doc-verified: hsl(150,70%,50%)", "--doc-pending: hsl(35,90%,60%)", "--doc-missing: hsl(240,20%,30%)", "--profile-avatar-ring: hsl(265,70%,60%)"],
        typography: ["Employee name: 20px / 700", "Employee ID: 12px / 600 / monospace", "Bank masked: 18px / 600 / monospace / letter-spacing:0.3em", "Verification status: 11px / 700", "Doc type: 12px / 700 / uppercase"],
        spacing: ["Avatar: 100px × 100px", "Profile photo ring: 4px solid border", "Document card: 160px × 120px", "Document grid: 3-col", "Bank masked display: 200px width"]
      },
      states: [
        { component: "BankAccountSection", state: "update-pending", visual: "'Awaiting HR verification' amber badge — account not yet active for payroll" },
        { component: "DocumentCard", state: "verified", visual: "Green checkmark badge + 'Verified by HR' + verified date" },
        { component: "BankAccountSection", state: "editing", visual: "Form expands below masked display (slideDown 250ms) + security warning banner" }
      ],
      interactions: [
        { trigger: "Click [Update Bank Account]", animation: "Warning modal slides up (slideUp 300ms)", behavior: "'Your salary disbursal will be paused until HR verifies the new account.'" },
        { trigger: "Upload profile photo", animation: "Avatar preview updates instantly", behavior: "Auto-cropped circle preview, confirm before saving" },
        { trigger: "Click [Upload Document]", animation: "File picker + progress bar", behavior: "Document uploaded → status changes to 'Pending HR Verification'" }
      ],
      formFields: [
        { name: "dob", label: "Date of Birth", type: "date", validation: "required|18_years_ago|not_future", placeholder: "" },
        { name: "gender", label: "Gender", type: "radio", validation: "required", options: ["Male", "Female", "Non-binary", "Prefer not to say"] },
        { name: "address", label: "Current Address", type: "textarea", validation: "required|max:500", placeholder: "Flat/House No, Street, City, Pincode" },
        { name: "emergency_contact_name", label: "Emergency Contact Name", type: "text", validation: "required", placeholder: "Parent / Spouse name" },
        { name: "emergency_phone", label: "Emergency Phone", type: "tel", validation: "required|indian_mobile", placeholder: "+91 98765 43210" },
        { name: "account_number", label: "Account Number", type: "text", validation: "required|min:9|max:18|numeric", placeholder: "Enter account number" },
        { name: "ifsc", label: "IFSC Code", type: "text", validation: "required|ifsc_regex", placeholder: "SBIN0001234" },
        { name: "bank_name", label: "Bank Name", type: "text", validation: "required", placeholder: "State Bank of India" }
      ],
      responsive: [
        { bp: "≥1280px", layout: "2×2 grid layout" },
        { bp: "<768px", layout: "Stacked sections with accordion expand/collapse" }
      ],
      buildNotes: [
        "Bank account: ALWAYS mask display as `●●●● ●●●● ●●●● 1234` — only show last 4 digits",
        "IFSC validation: regex `^[A-Z]{4}0[A-Z0-9]{6}$` — validate clientside for instant feedback",
        "Profile photo: use `<input type='file' accept='image/*'>` → Canvas API to crop to 1:1 → upload as base64 or FormData",
        "Bank update security: require employee to re-authenticate (OTP to registered mobile) before change goes through"
      ]
    },

    "Resignation": {
      wireframe: {
        description: "Resignation submission + notice period tracker + exit checklist.",
        gridTemplate: `"form    status " 1fr
                       "checklist checklist" 280px / 1fr 1fr`,
        zones: [
          { id: "form", label: "Submit Resignation Form", type: "form", area: "form", note: "Resignation date + requested LWD + reason (optional) + double-confirm modal" },
          { id: "status", label: "Notice Period Tracker", type: "card", area: "status", note: "Progress bar: days served / total notice days + LWD countdown + [Request Early Relief]" },
          { id: "checklist", label: "Exit Checklist", type: "list", area: "checklist", note: "Handover tasks + laptop return + access card + KT document upload — [Mark Complete]" }
        ]
      },
      components: [
        { name: "EmpResignationPage", file: "src/pages/emp/Resignation.jsx", type: "Page", hooks: ["useQuery('/api/emp/resignation/status')", "useState(hasResigned)"], children: ["ResignationForm", "NoticePeriodTracker", "ExitChecklist"] },
        { name: "ResignationForm", file: "src/components/emp/ResignationForm.jsx", type: "Form", hooks: ["useForm()", "useMutation(submitResignation)", "useState(doubleConfirm)"], children: ["DoubleConfirmModal"] },
        { name: "NoticePeriodTracker", file: "src/components/emp/NoticeTracker.jsx", type: "Card", hooks: [], props: ["daysServed:number", "totalDays:number", "lwd:string"] },
        { name: "ExitChecklist", file: "src/components/emp/ExitChecklist.jsx", type: "List", hooks: ["useQuery('/api/emp/resignation/exit-checklist')", "useMutation(completeTask)"], children: ["ExitTask"] }
      ],
      tokens: {
        colors: ["--notice-bar-fill: hsl(265,70%,60%)", "--lwd-countdown: hsl(0,70%,60%)", "--checklist-done: hsl(150,70%,50%)", "--resign-btn: hsl(0,60%,30%)", "--resign-btn-hover: hsl(0,60%,40%)"],
        typography: ["Notice progress: 20px / 800 / tabular-nums", "LWD countdown: 24px / 800 / color: --lwd-countdown", "Days served: 14px / 600", "Checklist task: 13px / 500", "Confirm input: 14px / 600 / monospace"],
        spacing: ["Notice bar height: 12px", "Checklist item: 52px height", "Form padding: 28px", "Countdown display: 80px height"]
      },
      states: [
        { component: "ResignationForm", state: "not-resigned", visual: "Form visible with submit button — prominent caution: 'This is irreversible'" },
        { component: "ResignationForm", state: "resigned", visual: "Form replaced by 'Resignation submitted on [date]' status card — form hidden" },
        { component: "NoticePeriodTracker", state: "last-week", visual: "LWD countdown < 7 days turns red + 'Last week!' amber badge" }
      ],
      interactions: [
        { trigger: "Click [Submit Resignation]", animation: "Confirmation modal with 'Type RESIGN to confirm' input", behavior: "Resignation submitted → HR dashboard updates → exit checklist activates" },
        { trigger: "Mark exit task complete", animation: "Checkbox animation + strikethrough (same as onboarding)", behavior: "Task completion saved, FnF trigger monitored by HR" }
      ],
      formFields: [
        { name: "resignation_date", label: "Resignation Date", type: "date", validation: "required|today_or_past", placeholder: "" },
        { name: "requested_lwd", label: "Requested Last Working Day", type: "date", validation: "required|after:resignation_date|min_notice_period", placeholder: "" },
        { name: "reason", label: "Reason (Optional)", type: "textarea", validation: "optional|max:500", placeholder: "Sharing reason is optional but appreciated for HR records" },
        { name: "confirm_text", label: "Type RESIGN to confirm", type: "text", validation: "equals:RESIGN", placeholder: "RESIGN" }
      ],
      responsive: [
        { bp: "≥1280px", layout: "Form + tracker side-by-side + checklist below" },
        { bp: "<768px", layout: "Stacked: status → form (if not resigned) → checklist" }
      ],
      buildNotes: [
        "Resignation form: hide entirely after submission — show status card instead",
        "Double-confirm: validate input text === 'RESIGN' (case-sensitive) before enabling submit",
        "Notice period bar: pure CSS width animation when progress changes",
        "Exit checklist: reuse the Onboarding ChecklistItem component — same visual pattern"
      ]
    },

    "Help": {
      wireframe: {
        description: "Employee support hub — ticket submission, grievance chat, FAQ.",
        gridTemplate: `"ticket   chat  " 1fr
                       "faq      faq   " 300px / 1fr 1fr`,
        zones: [
          { id: "ticket", label: "Submit IT Ticket Form", type: "form", area: "ticket", note: "Issue type + description + priority + screenshot upload + [Submit]" },
          { id: "chat", label: "HR Grievance Private Chat", type: "chat", area: "chat", note: "Private chat room with assigned HR officer — SLA visible" },
          { id: "faq", label: "FAQ Knowledge Base", type: "grid", area: "faq", note: "Searchable Q&A cards: Leave / Payroll / Attendance / IT categories" }
        ]
      },
      components: [
        { name: "EmpHelpPage", file: "src/pages/emp/Help.jsx", type: "Page", hooks: ["useQuery('/api/emp/support/tickets')"], children: ["TicketSubmitForm", "GrievanceChatRoom", "FaqKnowledgeBase"] },
        { name: "TicketSubmitForm", file: "src/components/emp/TicketForm.jsx", type: "Form", hooks: ["useForm()", "useMutation(submitTicket)"], children: ["IssueTypeSelect", "ScreenshotUploader"] },
        { name: "FaqKnowledgeBase", file: "src/components/emp/FaqBase.jsx", type: "Grid", hooks: ["useState(search)", "useState(category)"], children: ["FaqCard", "FaqSearchBar"] }
      ],
      tokens: {
        colors: ["--priority-high: hsl(0,70%,55%)", "--priority-medium: hsl(35,90%,60%)", "--priority-low: hsl(240,20%,40%)", "--grievance-private-badge: hsl(265,70%,60%)", "--faq-card-bg: hsl(240,20%,11%)"],
        typography: ["Ticket ID: 12px / 700 / monospace", "SLA countdown in chat: 12px / 700", "FAQ question: 13px / 600", "FAQ answer: 12px / 400 / line-height 1.6"],
        spacing: ["Ticket form padding: 24px", "Grievance chat: same as regular chat", "FAQ card: 240px min-width", "FAQ grid: 3-col"]
      },
      states: [
        { component: "GrievanceChatRoom", state: "sla-warning", visual: "SLA timer badge in chat header turns amber — 'Resolve by [date]'" },
        { component: "FaqCard", state: "helpful", visual: "Was this helpful? → Yes → card gets subtle green border + thanks message" }
      ],
      interactions: [
        { trigger: "Search FAQ", animation: "Cards filter with fadeOut/fadeIn transition (200ms)", behavior: "Case-insensitive search across Q+A text" },
        { trigger: "Submit ticket", animation: "Button spinner → success state → ticket ID shown", behavior: "Ticket appears in My Tickets list below" }
      ],
      formFields: [
        { name: "issue_type", label: "Issue Type", type: "select", validation: "required", options: ["Laptop/Hardware", "Software/Access", "Internet/Network", "Other IT", "HR Query"] },
        { name: "description", label: "Describe the Issue", type: "textarea", validation: "required|min:20|max:1000", placeholder: "Describe the issue in detail — what you see, what you expected..." },
        { name: "priority", label: "Priority", type: "radio", validation: "required", options: ["Low — general query", "Medium — work affected", "High — cannot work at all"] },
        { name: "screenshot", label: "Screenshot (Optional)", type: "file", validation: "optional|image|max:5mb", placeholder: "" }
      ],
      responsive: [
        { bp: "≥1280px", layout: "Ticket + grievance side-by-side + FAQ below" },
        { bp: "<768px", layout: "Tabs: Submit Ticket | Grievance Chat | FAQ" }
      ],
      buildNotes: [
        "Grievance chat: mark as 'private' in room type — TL cannot see this room",
        "FAQ search: use `Fuse.js` for fuzzy search across FAQ items",
        "Ticket screenshots: same ReceiptUploader component with `accept='image/*'`",
        "SLA display in grievance chat: fetch SLA deadline from ticket data and show countdown"
      ]
    },

    "Asset Requests": {
      wireframe: {
        description: "Asset request form + my issued assets + return NOC.",
        gridTemplate: `"form    issued" 1fr
                       "noc     noc   " 200px / 1fr 1fr`,
        zones: [
          { id: "form", label: "Request New Asset Form", type: "form", area: "form", note: "Asset type + reason + urgency + [Submit for TL Approval]" },
          { id: "issued", label: "My Issued Assets List", type: "list", area: "issued", note: "Asset tag | Type | Serial | Issue date | Condition | Return status" },
          { id: "noc", label: "Asset Handover NOC", type: "card", area: "noc", note: "NOC document list with [Sign NOC] buttons for each issued asset" }
        ]
      },
      components: [
        { name: "EmpAssetRequestPage", file: "src/pages/emp/Assets.jsx", type: "Page", hooks: ["useQuery('/api/emp/assets/requests')", "useQuery('/api/emp/assets/issued')"], children: ["AssetRequestForm", "IssuedAssetsList", "AssetNocSection"] },
        { name: "AssetRequestForm", file: "src/components/emp/AssetRequestForm.jsx", type: "Form", hooks: ["useForm()", "useMutation(requestAsset)"], children: ["AssetTypeSelect", "UrgencyRadio"] },
        { name: "AssetNocSection", file: "src/components/emp/AssetNoc.jsx", type: "List", hooks: ["useMutation(signNoc)"], children: ["NocSignItem"] }
      ],
      tokens: {
        colors: ["--asset-pending: hsl(35,90%,60%)", "--asset-approved: hsl(150,70%,50%)", "--asset-rejected: hsl(0,70%,55%)", "--noc-signed: hsl(150,70%,50%)", "--noc-pending: hsl(265,70%,60%)"],
        typography: ["Asset tag: 12px / 700 / monospace", "Serial number: 11px / 500 / monospace", "Urgency badge: 10px / 700", "NOC status: 11px / 700"],
        spacing: ["Asset item: 52px height", "Request form padding: 24px", "NOC item: 52px height"]
      },
      states: [
        { component: "NocSignItem", state: "signed", visual: "Green checkmark + 'Signed on [date]' — row dimmed" },
        { component: "NocSignItem", state: "pending", visual: "[Sign NOC] purple button + 'Required for exit clearance' note" }
      ],
      interactions: [
        { trigger: "Click [Sign NOC]", animation: "Digital signature canvas appears (scaleIn 300ms)", behavior: "Employee signs → NOC stored in exit checklist" },
        { trigger: "Submit asset request", animation: "Button → success toast → appears in My Requests list", behavior: "Routes to TL approval queue" }
      ],
      formFields: [
        { name: "asset_type", label: "Asset Needed", type: "select", validation: "required", options: ["Laptop", "External Monitor", "Mouse/Keyboard", "Headset", "Mobile Phone", "Charging Adapter", "Other"] },
        { name: "reason", label: "Reason", type: "textarea", validation: "required|min:10", placeholder: "My laptop battery is dead and cannot hold charge..." },
        { name: "urgency", label: "Urgency", type: "radio", validation: "required", options: ["Low — anytime this week", "Medium — within 2 days", "High — urgent, blocking work"] }
      ],
      responsive: [
        { bp: "≥1280px", layout: "Request form + issued assets side-by-side + NOC below" },
        { bp: "<768px", layout: "Tabs: Request | My Assets | Sign NOC" }
      ],
      buildNotes: [
        "Asset NOC sign: reuse `react-signature-canvas` component from Exits/Resignation modules",
        "Issued assets: show return status for each — if resignation submitted, highlight unreturned assets in red"
      ]
    },

    "Messaging & Meet": {
      wireframe: {
        description: "Employee chat — team room, HR grievance room, and video huddle.",
        gridTemplate: `"rooms  chat" 1fr / 260px 1fr`,
        zones: [
          { id: "rooms", label: "Rooms: Team + HR Grievance", type: "sidebar", area: "rooms", note: "[Team Chat Room] + [HR Grievance (Private)] + [+ New Huddle] FAB" },
          { id: "chat", label: "Chat Window", type: "chat", area: "chat", note: "Standard chat — messages, input, emoji, file share" }
        ]
      },
      components: [
        { name: "EmpMessagingPage", file: "src/pages/emp/Messaging.jsx", type: "Page", hooks: ["useQuery('/api/emp/chat/rooms')", "useState(activeRoom)"], children: ["EmpRoomList", "ChatWindow", "HuddleBtn"] }
      ],
      tokens: { colors: ["--grievance-room-icon: hsl(265,70%,60%)", "--team-room-icon: hsl(150,70%,50%)"], typography: ["Same as global chat"], spacing: ["Room list: 260px"] },
      states: [{ component: "GrievanceRoom", state: "has-sla", visual: "SLA deadline badge visible next to room name" }],
      interactions: [{ trigger: "Start video huddle", animation: "Loading → video overlay opens", behavior: "Peer connection with selected team member" }],
      formFields: [],
      responsive: [{ bp: "<768px", layout: "Rooms and chat are separate screens with back navigation" }],
      buildNotes: [
        "Grievance room: filter from rooms list where `room.type === 'grievance'` — special icon",
        "Employee DMs: only allowed with own team members — enforce by filtering contacts list by team_id",
        "Huddle: for employees, only allow starting with team members — not cross-team"
      ]
    }

  } // end emp

}; // end frontendSpecDatabase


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
    ]
  };

  const compDescMap = {
    // Shared / Core
    "CeoDashboard": "Main CEO executive command center. Aggregates live corporate KPIs, pending co-approval check counters, and team presence logs in real-time.",
    "KpiStrip": "Horizontal flex row holding four metric cards for company-wide analytics (headcount, payroll burn, active projects, open escalations).",
    "KpiCard": "Glowing card displaying metric name, bold counter with tabular-nums, customized vector icon, and direct redirected reports URL link.",
    "PendingApprovalsPanel": "Detailed master list of approvals requiring CEO signature, featuring bulk selector checkboxes and action panel overlays.",
    "ApprovalListItem": "Individual card mapping approval request metadata, requestor role badge, timestamp, and instant co-approval inline triggers.",
    "EscalationPanel": "WebSocket-subscribed alert stack showcasing real-time critical sprint bottlenecks and SLA violations.",
    "EscalationBanner": "High-urgency alert strip featuring pulsing neon dot, severity chip, and click-to-delegate target links.",
    "AttendanceHeatmap": "CSS Grid matrix mapping date x department. Cells show department presence ratios using harmonious glow opacities.",
    
    // Setup
    "CompanySetupPage": "Configuration workspace utilizing left vertical tab selectors and right interactive forms.",
    "SetupTabNav": "Renders active indicator selector for Profile, Department trees, Designation matrices, Shift timings, and Holidays.",
    "CompanyProfileForm": "CEO setup form collecting company GST, CIN, logo preview, and registers audit logs on submit.",
    "DepartmentTree": "Collapsible tree branch layout mapping 3 nested hierarchical levels, enabling direct CRUD reassignments.",
    "DeptTreeNode": "Individual department card showcasing manager, nested count badge, and inline editor buttons.",
    "ShiftConfigCard": "Renders shift name, core timeline hours, late punch grace variables, and a checklist of active workdays.",
    "HolidayCalendar": "Yearly schedule panel showing holidays color-coded by type, with CSV bulk importer button.",
    
    // HR Leave
    "HrLeavePage": "HR Leave master view toggling between balance spreadsheets, leaves inbox drawers, and year-reset configurations.",
    "LeaveSubTabs": "Sub-navigation tab group matching the HR Leave sub-views.",
    "LeavePolicyConfig": "A responsive grid displaying policy configurations (CL, SL, EL/PL, Maternity, Paternity, Comp-Off) cards.",
    "PolicyCard": "Interactive policy card mapping carryover day limits, probation lock spans, and custom HSL outline triggers.",
    "LeaveBalancesGrid": "Interactive spreadsheet grid displaying all active staff leave balances (CL, SL, EL) with manual adjustment triggers.",
    "LeaveApplicationsInbox": "Co-approval list detailing leave requests signed off by TLs, showcasing department availability calendar overlaps.",
    "LeaveApplicationCard": "Renders employee leave request, overlapping timelines, balance warnings, and co-approval actions.",
    
    // Onboarding
    "OnboardingPage": "Kanban workspace displaying active onboardings and full checklist drawers side-by-side.",
    "OnboardingCard": "New joiner card showcasing onboarding step progress bars, joining date, and next pending task details.",
    "OnboardingChecklist": "Checklist detailing mandatory tasks, e-sign indicators, and trigger reminder buttons.",
    "EsignRequestButton": "Opens DocuSign/Adobe Sign overlay frames for contract signatures.",
    
    // Appraisals
    "AppraisalsPage": "Performance cycles dashboard hosting scorecards and increment calculators.",
    "CycleHeader": "Appraisal cycle manager showing submission deadlines, countdown counters, and progress bar stats.",
    "IncrementBuilderTable": "CTC proposal spreadsheet designed to calculate live basic wage increments and salary impact previews.",
    "IncrementRow": "Row containing employee rating band, current CTC, editable increment proposal input, and live calculations.",
    
    // Exits
    "ResignationTracker": "Notice list detailing resignation submissions, Last Working Day estimates, and clearances.",
    "FnFCalculator": "Ledger form computing basic wage, EL encashments, gratuity, and unpaid loan deductions.",
    "AssetReturnChecklist": "Checked matrix ensuring laptop, access badge, and backup keys are cleared.",
    "NOCGeneration": "E-sign portal generating standard digital NOC certificates on Last Working Day.",
    
    // Employee Attendance
    "EmpAttendancePage": "Employee Self-Service (ESS) attendance hub housing GPS punch triggers and logs.",
    "ClockInBtn": "A prominent mobile-first punch button showing live time and geolocation consent status.",
    "EmpAttendanceCalendar": "A calendar dashboard mapping dates against clock-in/out stamps.",
    
    // Employee Leave
    "EmpLeavePage": "ESS leave balance cards and request forms.",
    "LeaveBalanceStrip": "Horizontal swatch row showing available CL, SL, and EL/PL balances.",
    
    // Timesheet
    "EmpTimesheetPage": "Weekly hour-logging sheets.",
    "WeeklySheetGrid": "A Mon-Sun calendar matrix with task selector dropdowns and log duration fields.",
    
    // Projects
    "ProjectBoard": "Project sprints, task queues, and timelines.",
    
    // Departments
    "DeptDashboard": "Department KPIs and WebRTC debug channels.",
    
    // Assets
    "AssetRequestPage": "Hardware and software request forms.",
    
    // Messaging
    "ChatWindow": "Messaging pane for department threads and video huddles.",

    // Finance & Salary Build (Salary Structure Builder components)
    "FinancePage": "CEO/Admin Finance dashboard managing company budgets, salary structures, statutory compliance, and cost forecasts.",
    "FinanceSubTabs": "Sub-navigation selectors toggling between Salary Builder, Budget Allocations, Statutory Trackers, and Cost Forecasts.",
    "SalaryStructureBuilder": "Interactive builder interface used to define HRA allowance, basic salary percentages, and mandatory deduction rules.",
    "ComponentRow": "Tabular row representing a salary component (Basic, HRA, DA) with inputs to edit math variables.",
    "AddComponentBtn": "Action trigger to append a custom allowance/deduction row to the active salary template.",
    "TotalCalculator": "Dynamic calculator widget computing EPF (12%), ESIC, PT, and net takeaways live based on gross inputs.",
    "BudgetRequestsList": "List displaying team budget requests raised by TLs, showcasing departmental allocations.",
    "BudgetRequestCard": "Renders requestor TL, department, requested resource grade, budget estimate, and final co-approval triggers.",
    "PayrollSummaryView": "Summary panel mapping gross expenditures, TDS withholding pools, and net disbursements for the month.",
    "StatutoryTracker": "Statutory tracker checking filing statuses and payment deadlines for PF, ESI, and quarterly TDS returns.",
    "BiCostForecast": "Financial cost forecaster rendering future salary costs and historical cost trend lines.",
    "LineChart": "Responsive SVG line chart plotting actual gross expenditures against projected cost pipelines.",
    "ForecastPanel": "Analytical panel showing attrition cost forecasts, grade-level averages, and hiring budget plans.",
    "AttritionHeatmap": "Dynamic heatmap displaying attrition trends by department to forecast replacement costs."
  };

  for (let role in frontendSpecDatabase) {
    for (let module in frontendSpecDatabase[role]) {
      const spec = frontendSpecDatabase[role][module];
      if (spec.components) {
        spec.components.forEach(comp => {
          if (compDescMap[comp.name]) {
            comp.description = compDescMap[comp.name];
          } else {
            comp.description = `Renders the ${comp.name} interface for managing ${module} operations.`;
          }
        });
      }
      if (specsMap[module]) {
        spec.functionalSpecs = specsMap[module];
      }
    }
  }
})();
