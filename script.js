/* =========================================================
   Shipping Management System – website script
   Part A: static report content (rendered from data)
   Part B: interactive demo (localStorage)
   ========================================================= */

const $ = (s) => document.querySelector(s);
const money = (n) => "$" + Math.round(n).toLocaleString("en-US");
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ------------------------- DATA ------------------------- */
const team = [
  ["Mohamed Walid Hassan", "Section 9"],
  ["Youssef Ahmed Elsayed", "Section 11"],
  ["Menna Allah Gharib Mohamed", "Section 11"],
  ["Heba Ibrahim Ali Farag", "Section 11"],
  ["Nancy Naeem Fahim Girgis", "Section 11"],
  ["Menna Essam Hassan Idris", "Section 11"],
  ["Mariam Tayel Saad", "Section 10"],
];

const scope = [
  ["bi-box-seam", "Shipment Registration"],
  ["bi-person-vcard", "Customer Management"],
  ["bi-geo-alt", "Shipment Tracking"],
  ["bi-person-check", "Delivery Assignment"],
  ["bi-arrow-repeat", "Shipment Status Updates"],
  ["bi-file-earmark-bar-graph", "Reports Generation"],
  ["bi-qr-code-scan", "Customer Tracking by unique number"],
];

const constraints = [
  ["Technological", ["The system operates on existing company hardware and software.", "Developed using current company-approved technologies."]],
  ["Budget", ["Developed within the allocated budget, which is sufficient for all planned features."]],
  ["Time", ["Development is scheduled and delivered according to the approved timeline."]],
  ["Regulatory", ["Complies with data protection and privacy regulations.", "Customer and shipment data are secured according to legal standards."]],
  ["Resource", ["Uses the assigned team of developers and analysts.", "Testing and deployment environments are provided and functional."]],
  ["Stakeholder Expectations", ["Management receives timely updates and reports.", "Customers track shipments accurately and receive status updates immediately."]],
  ["Scope", ["Only shipment registration, tracking, delivery assignment and reporting.", "Other logistics features are not included in this version."]],
  ["External Dependencies", ["Company internet connection is used for real-time tracking.", "Email and SMS services deliver notifications to customers."]],
];

const lifecycle = ["System Analysis", "Planning", "System Design", "Implementation", "Testing", "Deployment", "Maintenance"];

const tools = [
  ["Methodology", "Agile – iterative and incremental development"],
  ["Standards", "Quality, Security and Data Management standards"],
  ["Procedures", "Development procedures (coding, testing, documentation) and Deployment procedures"],
  ["Languages", "Java &amp; Dart"],
  ["Version Control", "GitHub and Git"],
  ["Notations", "UML, ERD, DFD"],
  ["Tools", "Visual Studio Code, MySQL, Draw.io / Lucidchart"],
  ["Techniques", "Unit &amp; system testing, debugging, documentation"],
];

const resources = [
  ["Project Manager", "Project Management", "Manage schedule, coordinate team, monitor progress", "Throughout"],
  ["System Analyst", "Requirements Analysis", "Identify stakeholders, gather requirements, prepare SRS", "10 days"],
  ["Software Architect", "System Design", "Design system architecture and technical structure", "5 days"],
  ["Database Designer", "Database Design", "Design database schema and relationships", "5 days"],
  ["UI/UX Designer", "Interface Design", "Design user interfaces and improve user experience", "6 days"],
  ["Flutter Developer", "Mobile App Development", "Mobile application for customers and couriers", "20 days"],
  ["Backend Developer", "Server &amp; API Development", "APIs, chatbot integration and system logic", "20 days"],
  ["Database Developer", "Database Implementation", "Implement tables and connect them with features", "10 days"],
  ["QA Tester", "Testing &amp; Debugging", "Test functionality and fix bugs", "8 days"],
  ["Deployment Engineer", "System Deployment", "Install the system and prepare it for use", "3 days"],
];

const budget = [
  ["Employee Salaries (Developers &amp; Team)", 30000, "Recurring"],
  ["System Hosting &amp; Servers", 10000, "Recurring"],
  ["Office Rent", 8000, "Recurring"],
  ["Office Equipment (Desks, Chairs, PCs)", 56000, "One-Time"],
  ["Software Licenses &amp; Tools", 11000, "Recurring"],
  ["Internet &amp; Utilities", 10000, "Recurring"],
  ["Marketing &amp; Promotion", 18000, "One-Time"],
  ["Miscellaneous Expenses", 10000, "One-Time"],
];

const risks = [
  ["Data loss", "Medium", "High", "Perform daily database backups"],
  ["System hacking", "Low", "High", "System protection and encryption"],
  ["Wrong address", "High", "Medium", "Add address validation"],
  ["Network failure", "Medium", "Medium", "Use alternative network"],
  ["Payment failure", "Low", "Medium", "Add multiple payment gateways"],
  ["Human error", "Medium", "Medium", "Add input validation"],
  ["System overload", "Medium", "Medium", "Improve system performance"],
];

const activities = [
  [1, "Establishing the project idea and project team", 3, [], "2026-04-01", "2026-04-03"],
  [2, "Identifying project objectives and stakeholders", 4, [1], "2026-04-04", "2026-04-07"],
  [3, "Preparing the project plan and defining system scope", 3, [2], "2026-04-08", "2026-04-10"],
  [4, "Studying the current shipping system", 5, [3], "2026-04-11", "2026-04-15"],
  [5, "Identifying system problems and gathering requirements", 6, [4], "2026-04-16", "2026-04-21"],
  [6, "Preparing the System Requirements Specification (SRS)", 4, [5], "2026-04-22", "2026-04-25"],
  [7, "Designing the system architecture", 5, [6], "2026-04-26", "2026-04-30"],
  [8, "Designing the database structure", 5, [7], "2026-05-01", "2026-05-05"],
  [9, "Designing user interfaces and system diagrams", 6, [7, 8], "2026-05-06", "2026-05-11"],
  [10, "Developing the system (coding)", 25, [8, 9], "2026-05-12", "2026-06-05"],
  [11, "Implementing database and system features", 10, [10], "2026-06-06", "2026-06-15"],
  [12, "System testing and debugging", 8, [11], "2026-06-16", "2026-06-23"],
  [13, "System deployment and installation", 3, [12], "2026-06-24", "2026-06-26"],
];

const frs = [
  "Employees register new shipments with all required details.",
  "Store and manage customer information.",
  "Provide a unique tracking number for each shipment.",
  "Customers track their shipments in real time.",
  "Delivery personnel update shipment status (Picked up, In transit, Delivered).",
  "Send notifications to customers (SMS/Email) about shipment updates.",
  "Employees view and manage all shipments.",
  "Generate reports for shipments, deliveries and performance.",
  "Admin users manage employees and delivery personnel.",
];
const nfrs = [
  "Fast response time.", "Support real-time shipment tracking.", "Ensure data security and protect customer information.",
  "Allow access only to authorized users.", "Simple and user-friendly interface.", "Easy to learn and use without training.",
  "Operate reliably without frequent failures.", "Handle errors gracefully without crashing.", "Available at all times without interruption.",
  "Scalable to an increasing number of shipments and users.", "Work efficiently on the company's existing hardware and infrastructure.",
  "Support integration with SMS and email services.",
];

const useCases = [
  ["1.0", "Login", "Customer, Driver, Employee, Admin", "User has an account with valid credentials.", "User is logged in and sees the home screen of their role.",
    "Open login screen → enter username and password → system verifies credentials → open the role's home screen.", "Login Error: invalid credentials show an error and the user can retry. Disabled account is denied."],
  ["2.0", "Manage Employees", "Admin", "Admin is logged in.", "Employee account is saved with its role.",
    "Open Staff Management → choose add / update / disable → enter data and role → system validates and saves → confirmation.", "Duplicate username: ask for another one. Database error: nothing saved."],
  ["3.0", "Manage Delivery Personnel", "Admin", "Admin is logged in.", "Driver account is saved with its role.",
    "Open Staff Management → choose add / update / disable → enter driver data → validate and save → confirmation.", "Disabling a driver with active shipments asks to reassign them first."],
  ["4.0", "Manage Customer Records", "Employee (and Admin)", "Employee is logged in.", "Customer data saved in the Customer Database.",
    "Open Customer Management → add / update / search → enter data → validate and save → confirmation.", "Duplicate customer opens existing profile. Not found offers to add."],
  ["5.0", "Manage Shipments", "Employee", "Employee is logged in.", "Shipment registered, updated or assigned; customer notified.",
    "Register New Shipment (select customer, enter details, validate address, confirm payment, generate tracking number, save). View &amp; Update Shipment. Assign Delivery (check order, payment, shipment and driver availability → assign and notify).", "Invalid data or address: highlight and ask for correction. System error during assignment: shipment stays Pending."],
  ["6.0", "Create Shipment Request", "Customer", "Customer is logged in.", "Request saved with unique tracking number; customer notified.",
    "Enter shipment and address → validate → pay and receive confirmation → generate tracking number → save as Registered → send tracking number by SMS/email.", "Payment fails: saved as Pending Payment, retry allowed. Notification service down: retried later."],
  ["7.0", "Track Shipment", "Customer", "Customer has a tracking number.", "Current status and history displayed; no data changed.",
    "Enter tracking number → validate → read status from Shipment Database → display status and history.", "Invalid tracking error: enter again. System unavailable: try later."],
  ["8.0", "Update Delivery Status", "Driver", "Driver logged in and shipment assigned to them.", "New status saved and customer notified.",
    "Open assigned shipment → choose Picked up / In transit / Delivered → check status order → save with date/time → notify customer.", "Receiver not available: reason recorded and shipment kept for another attempt. Wrong status order is rejected."],
  ["9.0", "View Assigned Deliveries", "Driver", "Driver is logged in.", "Assigned shipments displayed; no data changed.",
    "Open My Deliveries → system reads assigned shipments → shows tracking number, addresses, receiver phone, status.", "No deliveries: show message."],
  ["10.0", "Shipments Report", "Employee (and Admin)", "User is logged in.", "Report displayed; can be printed or exported.",
    "Select report → choose period and filters → read Shipment and Customer databases → generate and display with print/export.", "No data: suggest another period. Invalid date range: ask for correction."],
  ["11.0", "Deliveries Report", "Employee (and Admin)", "User is logged in.", "Report displayed; can be printed or exported.",
    "Select report → choose period and filters → read Shipment Database → deliveries with drivers and statuses.", "No data / invalid date range handled as above."],
  ["12.0", "Performance Report", "Employee (and Admin)", "User is logged in.", "Report displayed; can be printed or exported.",
    "Select report → choose period and filters → read Shipment Database → delivery performance of the period.", "No data / invalid date range handled as above."],
];

/* ------------------------- DIAGRAMS (Mermaid) ------------------------- */
const diagrams = {
  networkDiagram: `flowchart LR
  A1["1 Idea & team<br/>TE=3"] --> A2["2 Objectives<br/>TE=7"] --> A3["3 Plan & scope<br/>TE=10"] --> A4["4 Study system<br/>TE=15"] --> A5["5 Requirements<br/>TE=21"] --> A6["6 SRS<br/>TE=25"] --> A7["7 Architecture<br/>TE=30"] --> A8["8 Database design<br/>TE=35"] --> A9["9 UI & diagrams<br/>TE=41"] --> A10["10 Coding<br/>TE=66"] --> A11["11 Implement DB<br/>TE=76"] --> A12["12 Testing<br/>TE=84"] --> A13["13 Deployment<br/>TE=87"]
  A7 --> A9
  classDef c fill:#fde8e8,stroke:#dc3545,stroke-width:2px;
  class A1,A2,A3,A4,A5,A6,A7,A8,A9,A10,A11,A12,A13 c`,

  contextDiagram: `flowchart LR
  C["Customer"] -->|"Shipment request / Payment"| S(("Shipping<br/>Management<br/>System"))
  S -->|"Tracking info / Payment confirmation"| C
  E["Employee"] -->|"Manage order / Update data"| S
  S -->|"Reports / Shipment details"| E
  A["Admin"] -->|"Manage employees"| S
  S -->|"Performance data / Reports"| A
  D["Driver"] -->|"Delivery status"| S
  S -->|"Delivery details / Assignment"| D
  S -->|"Notifications"| N["SMS / Email Service"]`,

  dfd0: `flowchart LR
  Emp["Employee"] -->|"Shipment data"| P1("1.0 Manage shipments & customer")
  Cus["Customer"] -->|"Tracking request"| P2("2.0 Track shipments")
  DP["Delivery Personnel"] -->|"Status update"| P3("3.0 Manage delivery")
  Adm["Admin"] -->|"Request report"| P4("4.0 Generate reports")
  P1 <--> D1[("D1 Shipment database")]
  P2 -->|"Read status"| D1
  P3 <--> D1
  D1 --> P4
  D1 --> P5("5.0 Send notifications")
  P5 --> SMS["SMS / Email Service"]
  P2 -->|"Status result"| Cus
  P3 -->|"Assignment"| DP
  P4 -->|"Reports"| Emp`,

  dfd1: `flowchart LR
  Cus["Customer"] -->|"Tracking number"| P21("2.1 Validate tracking number")
  P21 -->|"Error message"| Cus
  P21 -->|"Validated number"| P22("2.2 Retrieve shipment data")
  P22 -->|"Read request"| D1[("D1 Shipment database")]
  D1 -->|"Shipment data"| P22
  P22 -->|"Shipment status"| P23("2.3 Display status & notify")
  P23 -->|"Status result"| Cus
  P23 -->|"Notification data"| SMS["SMS / Email service"]`,

  erd: `erDiagram
  CUSTOMER ||--o{ ORDERS : places
  EMPLOYEE ||--o{ ORDERS : handles
  EMPLOYEE ||--o{ CUSTOMER : manages
  EMPLOYEE ||--o{ DRIVER : supervises
  DRIVER ||--o{ ORDERS : delivers
  ADMIN ||--o{ EMPLOYEE : manages
  CUSTOMER {
    string CustomerId PK
    string FirstName
    string LastName
    string Phone
    string Address
  }
  ORDERS {
    string OrderID PK
    date OrderDate
    double Price
    string status
  }
  EMPLOYEE {
    string ID PK
    string Name
    string Phone
    double Salary
  }
  DRIVER {
    string DriverID PK
    string FirstName
    string LastName
    string Phone
    double Salary
  }
  ADMIN {
    string Name
    string Email
    string Phone
  }`,

  classDiagram: `classDiagram
  class User {
    <<abstract>>
    -int userId
    -String username
    -String passwordHash
    -String fullName
    -String email
    -String phone
    -UserRole role
    -boolean isActive
    +verifyCredentials(username, password) boolean
    +login(username, password) boolean
    +logout() void
  }
  class Admin { -int adminLevel +manageStaff() void +generateReports() void }
  class Customer { -String address +createShipmentRequest(details) Order +makePayment(order) Payment +trackShipment(trackingNumber) ShipmentStatus }
  class Employee { -String employeeId -String department +registerShipment(details) Shipment +confirmOrder(order) void +assignDriver(shipment, driver) Delivery }
  class Driver { -String licenseNumber -boolean isAvailable +viewAssignedDeliveries() List +updateDeliveryStatus(delivery, status) void }
  class Payment { -int paymentId -double amount -PaymentStatus status +isCompleted() boolean +process() boolean }
  class Order { -int orderId -Date orderDate -OrderStatus status -double totalAmount +exists() boolean +confirm() void +hold() void +reject() void }
  class Shipment { -int shipmentId -String trackingNumber -String pickupAddress -String deliveryAddress -ShipmentStatus status +validateData() boolean +generateTrackingNumber() String +isAvailable() boolean }
  class Delivery { -int deliveryId -Date assignedDate -ShipmentStatus currentStatus +isValidStatusOrder(newStatus) boolean +updateStatus(newStatus) void }
  class StatusUpdate { -int updateId -ShipmentStatus status -Date updatedAt +record() void }
  class Notification { -int notificationId -NotificationType type -String message -boolean isRead +send() void +markAsRead() void }
  User <|-- Admin
  User <|-- Customer
  User <|-- Employee
  User <|-- Driver
  Customer "1" --> "0..*" Order : places
  Employee "1" --> "0..*" Order : processes
  Order "1" --> "1" Shipment : for
  Order "1" --> "0..1" Payment : paid by
  Shipment "1" --> "0..1" Delivery : delivered by
  Driver "1" --> "0..*" Delivery : performs
  Delivery "1" *-- "1..*" StatusUpdate : history
  Notification "0..*" --> "0..1" Shipment : about
  Notification "0..*" --> "1" User : receives`,

  stateDiagram: `stateDiagram-v2
  [*] --> PendingPayment : payment incomplete or failed
  [*] --> Registered : payment completed
  PendingPayment --> Registered : payment completed
  Registered --> Rejected : shipment rejected
  Registered --> OnHold : payment incomplete or driver unavailable
  Registered --> Assigned : driver assigned
  OnHold --> Assigned : payment completed and driver assigned
  Assigned --> PickedUp : picked up
  PickedUp --> InTransit : in transit
  InTransit --> Delivered : delivered
  InTransit --> Rescheduled : customer unavailable
  Rescheduled --> Assigned : redelivery scheduled
  Delivered --> [*]
  Rejected --> [*]`,

  activityDiagram: `flowchart TD
  S([Start]) --> A["Create Shipment Request"] --> Q1{"Order exists?"}
  Q1 -- No --> R["Reject Order"] --> E([End])
  Q1 -- Yes --> Q2{"Payment completed?"}
  Q2 -- No --> H["Hold Order"]
  Q2 -- Yes --> Q3{"Shipment available?"}
  Q3 -- No --> H
  Q3 -- Yes --> CD["Check Driver Availability"] --> Q4{"Driver available?"}
  Q4 -- No --> H
  Q4 -- Yes --> C["Create / Confirm Order"] --> AS["Assign Shipment"] --> AD["Assign Driver"] --> N["Send Notification"] --> E
  H --> N2["Send Notification"] --> E`,

  useCaseDiagram: `flowchart LR
  Customer(["Customer"])
  Employee(["Employee"])
  Driver(["Driver"])
  Admin(["Admin"])
  SMS(["SMS / Email Service"])
  subgraph SYS["Delivery Management System"]
    UC1["Login"]
    UC2["Create Shipment Request"]
    UC3["Track Shipment"]
    UC4["Manage Shipments<br/>(Register / View & Update / Assign Delivery)"]
    UC5["Manage Customer Records"]
    UC6["Update Delivery Status"]
    UC7["View Assigned Deliveries"]
    UC8["Generate Reports<br/>(Shipments / Deliveries / Performance)"]
    UC9["Manage Staff<br/>(Employees / Delivery Personnel)"]
    UC10["Send Notification"]
  end
  Customer --- UC1 & UC2 & UC3
  Employee --- UC1 & UC4 & UC5 & UC8
  Driver --- UC1 & UC6 & UC7
  Admin --- UC1 & UC9 & UC8
  UC2 -.->|include| UC10
  UC6 -.->|include| UC10
  UC10 --- SMS`,
};

/* ------------------------- RENDER STATIC CONTENT ------------------------- */
function badgeLevel(l) {
  const c = l === "High" ? "danger" : l === "Medium" ? "warning text-dark" : "success";
  return `<span class="badge text-bg-${c}">${l}</span>`;
}

function renderStatic() {
  $("#scopeCards").innerHTML = scope.map(([i, t]) => `<div class="col-6"><div class="scope-item"><i class="bi ${i} me-2"></i>${t}</div></div>`).join("");

  $("#constraintsAcc").innerHTML = constraints.map(([t, items], i) => `
    <div class="accordion-item">
      <h2 class="accordion-header"><button class="accordion-button ${i ? "collapsed" : ""}" data-bs-toggle="collapse" data-bs-target="#c${i}">${t}</button></h2>
      <div id="c${i}" class="accordion-collapse collapse ${i ? "" : "show"}" data-bs-parent="#constraintsAcc"><div class="accordion-body"><ul class="mb-0">${items.map((x) => `<li>${x}</li>`).join("")}</ul></div></div>
    </div>`).join("");

  $("#lifecycle").innerHTML = lifecycle.map((s, i) => `<span class="step">${i + 1}. ${s}</span>${i < lifecycle.length - 1 ? '<span class="arrow">➜</span>' : ""}`).join("");
  $("#toolsTable").innerHTML = tools.map(([a, b]) => `<tr><th style="width:130px">${a}</th><td>${b}</td></tr>`).join("");
  $("#resourceTable").innerHTML = resources.map((r) => `<tr><td><strong>${r[0]}</strong></td><td>${r[1]}</td><td class="small">${r[2]}</td><td>${r[3]}</td></tr>`).join("");

  $("#budgetTable").innerHTML = budget.map((b) => `<tr><td>${b[0]}</td><td class="text-end">${money(b[1])}</td><td><span class="badge text-bg-${b[2] === "Recurring" ? "primary" : "secondary"}">${b[2]}</span></td></tr>`).join("");
  $("#budgetTotal").textContent = money(budget.reduce((s, b) => s + b[1], 0));

  $("#riskTable").innerHTML = risks.map((r) => `<tr><td class="text-start fw-semibold">${r[0]}</td><td>${badgeLevel(r[1])}</td><td>${badgeLevel(r[2])}</td><td class="text-start">${r[3]}</td></tr>`).join("");

  // PERT: forward pass (TE), TL equals TE because every activity is critical
  let te = {};
  activities.forEach(([n, , d, preds]) => {
    te[n] = (preds.length ? Math.max(...preds.map((p) => te[p])) : 0) + d;
  });
  $("#activityTable").innerHTML = activities.map(([n, name, d, preds]) => `
    <tr><td>${n}</td><td class="text-start">${name}</td><td>${d}</td><td>${preds.length ? preds.join(", ") : "—"}</td>
    <td>${te[n]}</td><td>${te[n]}</td><td>0</td><td class="text-success fw-bold">✔</td></tr>`).join("");
  $("#criticalPath").innerHTML = activities.map(([n]) => `<span class="cp">${n}</span>`).join('<span class="text-danger">➜</span>');

  renderGantt();

  $("#frList").innerHTML = frs.map((x) => `<li>${x}</li>`).join("");
  $("#nfrList").innerHTML = nfrs.map((x) => `<li>${x}</li>`).join("");

  $("#ucAcc").innerHTML = useCases.map((u, i) => `
    <div class="accordion-item">
      <h2 class="accordion-header"><button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#uc${i}"><span class="badge text-bg-primary me-2">${u[0]}</span>${u[1]}</button></h2>
      <div id="uc${i}" class="accordion-collapse collapse" data-bs-parent="#ucAcc"><div class="accordion-body">
        <table class="table table-sm mb-0">
          <tr><th style="width:150px">Actors</th><td>${u[2]}</td></tr>
          <tr><th>Preconditions</th><td>${u[3]}</td></tr>
          <tr><th>Postconditions</th><td>${u[4]}</td></tr>
          <tr><th>Normal Flow</th><td>${u[5]}</td></tr>
          <tr><th>Alternative / Exceptions</th><td>${u[6]}</td></tr>
        </table>
      </div></div>
    </div>`).join("");

  $("#teamCards").innerHTML = team.map(([n, s]) => `
    <div class="col-6 col-md-4 col-lg-3"><div class="card shadow-sm team-card h-100">
      <div class="avatar">${n.split(" ").slice(0, 2).map((w) => w[0]).join("")}</div>
      <h6 class="mb-1">${n}</h6><small class="text-muted">${s}</small></div></div>`).join("");

  renderBudgetChart();
  renderFeasibility();
}

function renderGantt() {
  const base = new Date("2026-04-01");
  const day = 86400000;
  const total = 87;
  const off = (d) => Math.round((new Date(d) - base) / day);
  const rows = activities.map(([n, name, d, , s, e]) => {
    const left = (off(s) / total) * 100;
    const width = ((off(e) - off(s) + 1) / total) * 100;
    return `<div class="g-row"><div class="g-label">${n}. ${name.length > 34 ? name.slice(0, 32) + "…" : name}</div>
      <div class="g-track"><div class="g-bar" style="left:${left}%;width:${width}%" title="${s} → ${e}">${d}d</div></div></div>`;
  }).join("");
  const ticks = [["Apr 1", 0], ["Apr 15", 14], ["May 1", 30], ["May 15", 44], ["Jun 1", 61], ["Jun 15", 75], ["Jun 26", 86]];
  const axis = `<div class="g-axis"><div style="position:relative;width:100%">${ticks.map(([t, o]) => `<span style="left:${(o / total) * 100}%">${t}</span>`).join("")}</div></div>`;
  $("#gantt").innerHTML = `<div class="gantt-inner">${axis}${rows}</div>`;
}

function renderBudgetChart() {
  const rec = budget.filter((b) => b[2] === "Recurring").reduce((s, b) => s + b[1], 0);
  const one = budget.filter((b) => b[2] !== "Recurring").reduce((s, b) => s + b[1], 0);
  new Chart($("#budgetChart"), {
    type: "doughnut",
    data: { labels: ["Recurring ($" + rec.toLocaleString() + ")", "One-time ($" + one.toLocaleString() + ")"], datasets: [{ data: [rec, one], backgroundColor: ["#2b6cb0", "#0f9d9a"] }] },
    options: { plugins: { legend: { position: "bottom" } } },
  });
}

function renderFeasibility() {
  const rate = 0.15, benefit = 150000, recurring = 69000, oneTime = 84000;
  const yrs = [0, 1, 2, 3, 4, 5];
  const ben = yrs.map((y) => (y === 0 ? 0 : benefit));
  const cost = yrs.map((y) => (y === 0 ? oneTime : recurring));
  const pvB = ben.map((b, y) => b / Math.pow(1 + rate, y));
  const pvC = cost.map((c, y) => c / Math.pow(1 + rate, y));
  const cum = (a) => a.map((_, i) => a.slice(0, i + 1).reduce((s, x) => s + x, 0));
  const npvB = cum(pvB), npvC = cum(pvC);
  const yearly = pvB.map((b, i) => b - pvC[i]);
  const overall = cum(yearly);
  const row = (label, arr, total) => `<tr><th class="text-start">${label}</th>${arr.map((v) => `<td>${money(v)}</td>`).join("")}<td class="fw-bold">${total !== undefined ? money(total) : ""}</td></tr>`;

  $("#econTable").innerHTML = `
    <thead class="table-dark"><tr><th class="text-start">Year</th>${yrs.map((y) => `<th>${y}</th>`).join("")}<th>Total</th></tr></thead>
    <tbody>
      ${row("Benefits", ben, ben.reduce((a, b) => a + b))}
      ${row("PV-Benefits", pvB, pvB.reduce((a, b) => a + b))}
      ${row("NPV-Benefits (cumulative)", npvB)}
      ${row("Costs", cost, cost.reduce((a, b) => a + b))}
      ${row("PV-Costs", pvC, pvC.reduce((a, b) => a + b))}
      ${row("NPV-Costs (cumulative)", npvC)}
    </tbody>`;

  const npv = npvB[5] - npvC[5];
  const roi = npv / npvC[5];
  let be = null;
  for (let i = 1; i < yrs.length; i++) {
    if (overall[i] >= 0 && overall[i - 1] < 0) { be = i - 1 + -overall[i - 1] / yearly[i]; break; }
  }
  $("#kpiNpv").textContent = money(npv);
  $("#kpiRoi").textContent = roi.toFixed(4);
  $("#kpiBe").textContent = be.toFixed(3) + " years";

  $("#beTable").innerHTML = `
    <thead class="table-dark"><tr><th class="text-start">Year</th>${yrs.map((y) => `<th>${y}</th>`).join("")}</tr></thead>
    <tbody>
      <tr><th class="text-start">Yearly PV cash flow</th>${yearly.map((v) => `<td>${money(v)}</td>`).join("")}</tr>
      <tr><th class="text-start">Overall NPV cash flow</th>${overall.map((v) => `<td class="${v < 0 ? "text-danger" : "text-success"}">${money(v)}</td>`).join("")}</tr>
    </tbody>`;
  $("#beText").innerHTML = `Break-even occurs between year 1 and year 2: 1 + ${Math.abs(Math.round(overall[1])).toLocaleString()} / ${Math.round(yearly[2]).toLocaleString()} = <strong>${be.toFixed(3)} years</strong>.`;

  new Chart($("#beChart"), {
    type: "line",
    data: {
      labels: yrs.map((y) => "Year " + y),
      datasets: [
        { label: "NPV-Benefits", data: npvB, borderColor: "#198754", backgroundColor: "#198754", tension: 0.3 },
        { label: "NPV-Costs", data: npvC, borderColor: "#dc3545", backgroundColor: "#dc3545", tension: 0.3 },
      ],
    },
    options: { plugins: { legend: { position: "bottom" } }, scales: { y: { ticks: { callback: (v) => "$" + v / 1000 + "K" } } } },
  });
}

async function renderDiagrams() {
  mermaid.initialize({ startOnLoad: false, theme: "neutral", securityLevel: "loose", flowchart: { useMaxWidth: true, htmlLabels: true }, er: { useMaxWidth: true }, class: { useMaxWidth: true } });
  for (const [id, code] of Object.entries(diagrams)) {
    const el = document.getElementById(id);
    if (!el) continue;
    try {
      const { svg } = await mermaid.render("svg_" + id, code);
      el.outerHTML = `<div class="mm">${svg}</div>`;
    } catch (e) {
      console.error("Diagram failed:", id, e);
      el.textContent = "Diagram could not be rendered.";
    }
  }
}

/* =========================================================
   PART B – INTERACTIVE DEMO
   ========================================================= */
const KEY = "sms_demo_v2";
const STATUS_CLASS = {
  PendingPayment: "warning text-dark", Registered: "primary", OnHold: "secondary", Rejected: "danger",
  Assigned: "info text-dark", PickedUp: "info text-dark", InTransit: "primary", Rescheduled: "warning text-dark", Delivered: "success",
};
const STATUS_LABEL = { PendingPayment: "Pending Payment", OnHold: "On Hold", PickedUp: "Picked Up", InTransit: "In Transit" };
const label = (s) => STATUS_LABEL[s] || s;
const badge = (s) => `<span class="badge text-bg-${STATUS_CLASS[s]} st">${label(s)}</span>`;
const ACTIVE = ["Assigned", "PickedUp", "InTransit", "Rescheduled"];
const NEXT = { Assigned: ["PickedUp"], PickedUp: ["InTransit"], InTransit: ["Delivered", "Rescheduled"], Rescheduled: ["Assigned"] };

let db;
let repChart = null;

function now() { return new Date().toLocaleString("en-GB", { dateStyle: "short", timeStyle: "short" }); }

function seed() {
  const mk = (tracking, customer, phone, desc, w, from, to, status, paid, driverId, hist) => ({
    tracking, customer, phone, desc, weight: w, pickup: from, delivery: to, status, paid, driverId,
    price: 5 + 2 * w, history: hist.map((h) => ({ status: h, time: now() })),
  });
  return {
    seq: 100004,
    drivers: [
      { id: 1, name: "Omar Hassan", phone: "01011112222", active: true, available: false },
      { id: 2, name: "Sara Mahmoud", phone: "01033334444", active: true, available: true },
      { id: 3, name: "Khaled Ibrahim", phone: "01055556666", active: true, available: true },
    ],
    shipments: [
      mk("SHP-100001", "Ahmed Ali", "01099998888", "Laptop box", 3, "Zagazig, Sharqia", "Cairo, Nasr City", "Delivered", true, 2, ["Registered", "Assigned", "PickedUp", "InTransit", "Delivered"]),
      mk("SHP-100002", "Mona Samir", "01022223333", "Documents", 1, "Benha, Qalyubia", "Alexandria, Smouha", "InTransit", true, 1, ["Registered", "Assigned", "PickedUp", "InTransit"]),
      mk("SHP-100003", "Tarek Fawzy", "01044445555", "Clothes", 2, "Tanta, Gharbia", "Giza, Dokki", "Registered", true, null, ["Registered"]),
      mk("SHP-100004", "Nada Adel", "01066667777", "Books", 4, "Mansoura, Dakahlia", "Cairo, Maadi", "PendingPayment", false, null, ["PendingPayment"]),
    ],
    notifs: [{ to: "Ahmed Ali", msg: "Your shipment SHP-100001 was Delivered.", time: now() }],
  };
}

function load() {
  try { const raw = localStorage.getItem(KEY); if (raw) return JSON.parse(raw); } catch (e) {}
  return seed();
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) {}
  renderDemo();
}

function toast(msg, type = "primary") {
  const id = "t" + Date.now() + Math.floor(Math.random() * 99);
  $("#toasts").insertAdjacentHTML("beforeend", `<div id="${id}" class="toast align-items-center text-bg-${type} border-0" role="alert"><div class="d-flex"><div class="toast-body">${esc(msg)}</div><button class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button></div></div>`);
  const el = document.getElementById(id);
  const t = new bootstrap.Toast(el, { delay: 4500 });
  el.addEventListener("hidden.bs.toast", () => el.remove());
  t.show();
}

function notify(s, msg) {
  db.notifs.unshift({ to: s.customer, msg, time: now() });
  db.notifs = db.notifs.slice(0, 30);
}
function setStatus(s, st) {
  s.status = st;
  s.history.push({ status: st, time: now() });
}
const findShip = (t) => db.shipments.find((x) => x.tracking === t);
const driverName = (id) => { const d = db.drivers.find((x) => x.id === id); return d ? d.name : "—"; };

/* ---- Customer: create shipment ---- */
function onCreateShipment(e) {
  e.preventDefault();
  const form = e.target;
  form.classList.add("was-validated");
  if (!form.checkValidity()) { toast("Please correct the highlighted fields.", "danger"); return; }
  const w = parseFloat($("#fWeight").value);
  const paid = $("#fPay").value === "ok";
  const tracking = "SHP-" + ++db.seq;
  const s = {
    tracking, customer: $("#fName").value.trim(), phone: $("#fPhone").value.trim(), desc: $("#fDesc").value.trim(), weight: w,
    pickup: $("#fPickup").value.trim(), delivery: $("#fDelivery").value.trim(), price: 5 + 2 * w,
    paid, status: paid ? "Registered" : "PendingPayment", driverId: null, history: [],
  };
  s.history.push({ status: s.status, time: now() });
  db.shipments.push(s);
  notify(s, paid ? `Shipment registered. Your tracking number is ${tracking}.` : `Payment failed for ${tracking}. Request saved as Pending Payment – please retry.`);
  save();
  form.reset(); form.classList.remove("was-validated"); $("#fWeight").value = 1;
  $("#shipResult").innerHTML = paid
    ? `<div class="alert alert-success"><i class="bi bi-check-circle me-1"></i>Request saved. Tracking number: <strong>${tracking}</strong> (paid ${money(s.price)}). A notification was sent by SMS/Email.</div>`
    : `<div class="alert alert-warning"><i class="bi bi-exclamation-triangle me-1"></i>Payment failed. Request saved as <strong>Pending Payment</strong> with tracking number <strong>${tracking}</strong>. An employee can confirm the payment later.</div>`;
}

/* ---- Track ---- */
function onTrack(e) {
  e.preventDefault();
  const t = $("#trackInput").value.trim().toUpperCase();
  const out = $("#trackResult");
  if (!/^SHP-\d{6}$/.test(t)) { out.innerHTML = `<div class="alert alert-danger">Invalid tracking number format. Example: SHP-100001</div>`; return; }
  const s = findShip(t);
  if (!s) { out.innerHTML = `<div class="alert alert-danger">Invalid tracking error: no shipment found with this number.</div>`; return; }
  out.innerHTML = `
    <div class="card border"><div class="card-body">
      <div class="d-flex justify-content-between flex-wrap"><h5 class="mb-1">${s.tracking}</h5>${badge(s.status)}</div>
      <p class="small text-muted mb-3">${esc(s.desc)} · ${s.weight} kg · ${esc(s.pickup)} ➜ ${esc(s.delivery)}${s.driverId ? " · Driver: " + esc(driverName(s.driverId)) : ""}</p>
      <ul class="timeline mb-0">${s.history.map((h) => `<li><strong>${label(h.status)}</strong><br><small class="text-muted">${h.time}</small></li>`).join("")}</ul>
    </div></div>`;
}

/* ---- Employee ---- */
function assignDelivery(s) {
  // Decision table: C1 order exists, C2 payment completed, C3 shipment available (+ driver availability)
  if (!s) { toast("R4: Order does not exist → reject.", "danger"); return; }
  if (!s.paid) {
    setStatus(s, "OnHold"); notify(s, `Your shipment ${s.tracking} is on hold: payment is not completed.`);
    toast("R3: Payment not completed → order put On Hold, customer notified.", "warning"); return;
  }
  const driver = db.drivers.find((d) => d.active && d.available);
  if (!driver) {
    setStatus(s, "OnHold"); notify(s, `Your shipment ${s.tracking} is on hold: no driver available yet.`);
    toast("R2: No driver available → order put On Hold, customer notified.", "warning"); return;
  }
  driver.available = false;
  s.driverId = driver.id;
  setStatus(s, "Assigned");
  notify(s, `Shipment ${s.tracking} was assigned to driver ${driver.name}.`);
  toast(`R1: Order confirmed, shipment assigned to ${driver.name}, customer notified.`, "success");
}

function onEmpAction(e) {
  const btn = e.target.closest("button[data-act]");
  if (!btn) return;
  const s = findShip(btn.dataset.id);
  const act = btn.dataset.act;
  if (act === "pay") {
    s.paid = true;
    if (s.status === "PendingPayment" || s.status === "OnHold") setStatus(s, "Registered");
    notify(s, `Payment confirmed for ${s.tracking}.`);
    toast("Payment confirmed.", "success");
  } else if (act === "assign") {
    assignDelivery(s);
  } else if (act === "reject") {
    setStatus(s, "Rejected"); notify(s, `Shipment ${s.tracking} was rejected.`);
    toast("Shipment rejected.", "danger");
  }
  save();
}

function renderEmployee() {
  const q = $("#empSearch").value.trim().toLowerCase();
  const f = $("#empFilter").value;
  const list = db.shipments.filter((s) => (f === "all" || s.status === f) && (!q || (s.tracking + " " + s.customer).toLowerCase().includes(q)));
  $("#empTable").innerHTML = list.slice().reverse().map((s) => {
    const btns = [];
    if (!s.paid && !["Rejected", "Delivered"].includes(s.status)) btns.push(`<button class="btn btn-success btn-sm" data-act="pay" data-id="${s.tracking}">Confirm payment</button>`);
    if (["PendingPayment", "Registered", "OnHold"].includes(s.status)) btns.push(`<button class="btn btn-primary btn-sm" data-act="assign" data-id="${s.tracking}">Assign delivery</button>`);
    if (["PendingPayment", "Registered", "OnHold"].includes(s.status)) btns.push(`<button class="btn btn-outline-danger btn-sm" data-act="reject" data-id="${s.tracking}">Reject</button>`);
    return `<tr><td><code>${s.tracking}</code></td><td>${esc(s.customer)}</td><td class="small">${esc(s.delivery)}</td>
      <td>${s.paid ? '<i class="bi bi-check-circle-fill text-success"></i>' : '<i class="bi bi-x-circle-fill text-danger"></i>'}</td>
      <td>${badge(s.status)}</td><td>${esc(driverName(s.driverId))}</td><td class="d-flex gap-1 flex-wrap">${btns.join("") || "—"}</td></tr>`;
  }).join("") || `<tr><td colspan="7" class="text-center text-muted">No shipments found.</td></tr>`;
}

/* ---- Driver ---- */
function renderDriver() {
  const sel = $("#driverSelect");
  const cur = sel.value;
  sel.innerHTML = db.drivers.filter((d) => d.active).map((d) => `<option value="${d.id}">${esc(d.name)}</option>`).join("");
  if (cur && [...sel.options].some((o) => o.value === cur)) sel.value = cur;
  const id = parseInt(sel.value);
  const mine = db.shipments.filter((s) => s.driverId === id && ACTIVE.includes(s.status));
  if (!mine.length) { $("#driverList").innerHTML = `<div class="alert alert-info">No shipments are assigned to you.</div>`; return; }
  const opts = ["PickedUp", "InTransit", "Delivered", "Rescheduled", "Assigned"];
  $("#driverList").innerHTML = mine.map((s) => `
    <div class="card border mb-2"><div class="card-body py-2">
      <div class="d-flex justify-content-between flex-wrap gap-1"><strong>${s.tracking}</strong>${badge(s.status)}</div>
      <div class="small text-muted">${esc(s.pickup)} ➜ ${esc(s.delivery)} · Receiver: ${esc(s.customer)} (${esc(s.phone)})</div>
      <div class="input-group input-group-sm mt-2" style="max-width:420px">
        <select class="form-select" id="ns_${s.tracking}">${opts.map((o) => `<option value="${o}">${o === "Rescheduled" ? "Receiver not available (Rescheduled)" : o === "Assigned" ? "Redelivery scheduled (Assigned)" : label(o)}</option>`).join("")}</select>
        <button class="btn btn-primary" data-id="${s.tracking}">Update status</button>
      </div></div></div>`).join("");
}

function onDriverUpdate(e) {
  const btn = e.target.closest("button[data-id]");
  if (!btn) return;
  const s = findShip(btn.dataset.id);
  const ns = $("#ns_" + s.tracking).value;
  if (!(NEXT[s.status] || []).includes(ns)) {
    toast(`Wrong status order: cannot go from ${label(s.status)} to ${label(ns)}.`, "danger"); return;
  }
  setStatus(s, ns);
  if (ns === "Delivered") { const d = db.drivers.find((x) => x.id === s.driverId); if (d) d.available = true; }
  notify(s, `Shipment ${s.tracking} status updated: ${label(ns)}.`);
  toast(`Status updated to ${label(ns)}. Customer notified.`, "success");
  save();
}

/* ---- Admin ---- */
function renderAdmin() {
  $("#adminDrivers").innerHTML = db.drivers.map((d) => `
    <tr><td>${d.id}</td><td>${esc(d.name)}</td><td>${esc(d.phone)}</td>
    <td>${d.active ? '<span class="badge text-bg-success">Active</span>' : '<span class="badge text-bg-secondary">Disabled</span>'}</td>
    <td>${d.available ? "Available" : "Busy"}</td>
    <td><button class="btn btn-sm btn-outline-${d.active ? "danger" : "success"}" data-toggle="${d.id}">${d.active ? "Disable" : "Enable"}</button></td></tr>`).join("");

  const statuses = Object.keys(STATUS_CLASS);
  const counts = Object.fromEntries(statuses.map((s) => [s, db.shipments.filter((x) => x.status === s).length]));
  $("#repStatus").innerHTML = statuses.map((s) => `<tr><td>${badge(s)}</td><td class="text-end fw-bold">${counts[s]}</td></tr>`).join("") +
    `<tr class="table-light"><td>Total</td><td class="text-end fw-bold">${db.shipments.length}</td></tr>`;

  const total = db.shipments.length || 1;
  const delivered = counts.Delivered;
  const rate = Math.round((delivered / total) * 100);
  $("#repPerf").innerHTML = `<div class="small mb-1">Delivery rate: <strong>${rate}%</strong> (${delivered} of ${db.shipments.length})</div>
    <div class="progress" style="height:14px"><div class="progress-bar bg-success" style="width:${rate}%"></div></div>
    <div class="small mt-2">On hold / rejected: <strong>${counts.OnHold + counts.Rejected}</strong></div>`;

  $("#repDeliveries").innerHTML = db.drivers.map((d) => `<tr><td>${esc(d.name)}</td><td>${db.shipments.filter((s) => s.driverId === d.id && ACTIVE.includes(s.status)).length}</td><td>${db.shipments.filter((s) => s.driverId === d.id && s.status === "Delivered").length}</td></tr>`).join("");

  if (repChart) repChart.destroy();
  repChart = new Chart($("#repChart"), {
    type: "bar",
    data: { labels: statuses.map(label), datasets: [{ data: statuses.map((s) => counts[s]), backgroundColor: "#2b6cb0" }] },
    options: { plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, ticks: { precision: 0 } } } },
  });
}

function onAdminClick(e) {
  const btn = e.target.closest("button[data-toggle]");
  if (!btn) return;
  const d = db.drivers.find((x) => x.id === parseInt(btn.dataset.toggle));
  if (d.active && db.shipments.some((s) => s.driverId === d.id && ACTIVE.includes(s.status))) {
    toast("This driver has active shipments. Reassign them first.", "warning"); return;
  }
  d.active = !d.active;
  toast(`Driver ${d.name} ${d.active ? "enabled" : "disabled"}.`, "success");
  save();
}

function onAddDriver(e) {
  e.preventDefault();
  const name = $("#dName").value.trim(), phone = $("#dPhone").value.trim();
  if (db.drivers.some((d) => d.name.toLowerCase() === name.toLowerCase())) { toast("Duplicate username: choose another one.", "warning"); return; }
  db.drivers.push({ id: Math.max(0, ...db.drivers.map((d) => d.id)) + 1, name, phone, active: true, available: true });
  e.target.reset();
  toast("Driver added.", "success");
  save();
}

/* ---- Notifications ---- */
function renderNotifs() {
  $("#notifList").innerHTML = db.notifs.map((n) => `<div class="notif"><strong>To: ${esc(n.to)}</strong><br>${esc(n.msg)}<small>${n.time}</small></div>`).join("") || '<div class="text-muted small">No notifications yet.</div>';
}

function renderDemo() {
  renderEmployee(); renderDriver(); renderAdmin(); renderNotifs();
}

function initDemo() {
  db = load();
  $("#empFilter").innerHTML = `<option value="all">All statuses</option>` + Object.keys(STATUS_CLASS).map((s) => `<option value="${s}">${label(s)}</option>`).join("");
  $("#shipForm").addEventListener("submit", onCreateShipment);
  $("#trackForm").addEventListener("submit", onTrack);
  $("#empTable").addEventListener("click", onEmpAction);
  $("#empSearch").addEventListener("input", renderEmployee);
  $("#empFilter").addEventListener("change", renderEmployee);
  $("#driverSelect").addEventListener("change", renderDriver);
  $("#driverList").addEventListener("click", onDriverUpdate);
  $("#adminDrivers").addEventListener("click", onAdminClick);
  $("#driverForm").addEventListener("submit", onAddDriver);
  $("#resetDemo").addEventListener("click", () => {
    if (!confirm("Reset all demo data?")) return;
    db = seed(); save(); $("#shipResult").innerHTML = ""; $("#trackResult").innerHTML = "";
    toast("Demo data reset.", "secondary");
  });
  renderDemo();
}

/* ------------------------- START ------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  renderStatic();
  initDemo();
  renderDiagrams();
});
