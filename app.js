const MACROS = {
  "/warr": "General Warranty Deed conveying fee simple title, free and clear of all encumbrances except standard easements and current taxes not yet due and payable.",
  "/mtge": "Payoff, release, and satisfaction of record of that certain Deed of Trust / Mortgage, together with any accrued interest, late charges, and reconveyance fees.",
  "/lien": "Payment, release, and discharge of record of that certain Municipal / Tax Lien filed against the subject property prior to policy issuance.",
  "/ease": "Ten (10) foot public utility and drainage easement along the rear lot line as shown on the recorded subdivision plat.",
  "/tax": "Standby fees, taxes, and assessments by any taxing authority for the year 2026 and subsequent years, a lien not yet due and payable.",
  "/lot": "Lot 14, Block B, EVERGREEN ESTATES SECTION TWO, a subdivision in Travis County, Texas, according to the map or plat thereof recorded in Volume 88, Page 142, Plat Records of Travis County, Texas."
};

const INITIAL_ORDERS = [
  {
    id: "ORD-2026-8841",
    address: "742 Evergreen Terrace, Austin, TX 78701",
    apn: "02-1409-0812-0000",
    county: "Travis County, TX",
    buyer: "APEX MERIDIAN HOLDINGS LLC",
    stage: "Search",
    legalDesc: "Lot 14, Block B, EVERGREEN ESTATES SECTION TWO, a subdivision in Travis County, Texas, according to the map or plat thereof recorded in Volume 88, Page 142, Plat Records of Travis County, Texas.",
    exceptions: [
      "Rights of parties in possession under unrecorded leases, if any.",
      "Ten (10) foot public utility and drainage easement along the rear lot line as shown on the recorded subdivision plat."
    ],
    documents: [
      {
        label: "Doc 1: Warranty Deed",
        instNo: "2021-004912",
        type: "Warranty Deed",
        dated: "05/14/2021",
        recorded: "05/18/2021",
        amount: "485,000.00",
        grantor: "HENDERSON, ARTHUR & CLAIRE",
        grantee: "SMITH, ROBERT & JANE",
        status: "Vested",
        notes: "Vesting deed into current record owners.",
        html: `
          <div class="stamp-box">TRAVIS COUNTY CLERK • RECORDED<br/>INST #: 2021-004912 | DATE: 05/18/2021 10:14 AM</div>
          <h4>General Warranty Deed</h4>
          <p><strong>STATE OF TEXAS, COUNTY OF TRAVIS</strong></p>
          <p>KNOW ALL MEN BY THESE PRESENTS: That <strong>ARTHUR HENDERSON AND CLAIRE HENDERSON</strong> ("Grantor"), for and in consideration of the sum of <strong>$485,000.00</strong>, have GRANTED, SOLD, AND CONVEYED unto <strong>ROBERT SMITH AND JANE SMITH</strong> ("Grantee"), whose mailing address is 742 Evergreen Terrace, Austin, TX 78701, the following described real property:</p>
          <p><em>Lot 14, Block B, EVERGREEN ESTATES SECTION TWO, according to the plat recorded in Volume 88, Page 142, Plat Records of Travis County, Texas.</em></p>
          <p>EXECUTED this <strong>14th day of May, 2021</strong>.</p>
        `
      },
      {
        label: "Doc 2: Deed of Trust",
        instNo: "2021-004913",
        type: "Deed of Trust",
        dated: "05/14/2021",
        recorded: "05/18/2021",
        amount: "388,000.00",
        grantor: "SMITH, ROBERT & JANE",
        grantee: "FIRST NATIONAL BANK OF TEXAS",
        status: "Open / Active",
        notes: "Purchase money first lien Deed of Trust — requires payoff at closing.",
        html: `
          <div class="stamp-box">TRAVIS COUNTY CLERK • RECORDED<br/>INST #: 2021-004913 | DATE: 05/18/2021 10:15 AM</div>
          <h4>Deed of Trust (Purchase Money)</h4>
          <p><strong>DATED:</strong> May 14, 2021</p>
          <p><strong>BORROWER (GRANTOR):</strong> ROBERT SMITH AND JANE SMITH</p>
          <p><strong>LENDER (BENEFICIARY):</strong> FIRST NATIONAL BANK OF TEXAS</p>
          <p><strong>PRINCIPAL AMOUNT:</strong> $388,000.00, maturing June 1, 2051.</p>
          <p><strong>PROPERTY:</strong> Lot 14, Block B, EVERGREEN ESTATES SECTION TWO (742 Evergreen Terrace, Austin, TX 78701).</p>
        `
      },
      {
        label: "Doc 3: Tax Lien",
        instNo: "2024-011042",
        type: "Municipal Tax Lien",
        dated: "11/02/2024",
        recorded: "11/06/2024",
        amount: "4,215.50",
        grantor: "SMITH, ROBERT & JANE",
        grantee: "CITY OF AUSTIN CODE ENFORCEMENT",
        status: "Open / Active",
        notes: "Unpaid municipal assessment lien — must be cleared prior to policy issuance.",
        html: `
          <div class="stamp-box">TRAVIS COUNTY CLERK • RECORDED<br/>INST #: 2024-011042 | DATE: 11/06/2024 02:41 PM</div>
          <h4>Notice of Municipal Assessment & Tax Lien</h4>
          <p><strong>CLAIMANT:</strong> CITY OF AUSTIN CODE ENFORCEMENT</p>
          <p><strong>PROPERTY OWNER:</strong> ROBERT SMITH AND JANE SMITH</p>
          <p><strong>ASSESSMENT DATE:</strong> November 2, 2024 | <strong>AMOUNT DUE:</strong> $4,215.50 plus statutory interest.</p>
          <p>Notice is hereby given that the City of Austin claims a statutory lien against Lot 14, Block B, Evergreen Estates Section Two.</p>
        `
      }
    ],
    chain: [
      {
        id: 1,
        type: "Warranty Deed",
        instNo: "2021-004912",
        dated: "05/14/2021",
        recorded: "05/18/2021",
        amount: "485,000.00",
        grantor: "HENDERSON, ARTHUR & CLAIRE",
        grantee: "SMITH, ROBERT & JANE",
        status: "Vested",
        notes: "Vesting deed into current record owners."
      }
    ]
  },
  {
    id: "ORD-2026-8849",
    address: "1908 Congress Ave, Suite 400, Austin, TX 78704",
    apn: "01-0815-0304-0000",
    county: "Travis County, TX",
    buyer: "LONE STAR VENTURES LP",
    stage: "Exam",
    legalDesc: "Lot 3, Block 12, ORIGINAL CITY OF AUSTIN, Travis County, Texas, according to the official map on file in the General Land Office of the State of Texas.",
    exceptions: [
      "Standby fees, taxes, and assessments by any taxing authority for the year 2026 and subsequent years, a lien not yet due and payable."
    ],
    documents: [
      {
        label: "Doc 1: Special Warranty Deed",
        instNo: "2019-118204",
        type: "Special Warranty Deed",
        dated: "08/20/2019",
        recorded: "08/22/2019",
        amount: "1,250,000.00",
        grantor: "CAPITAL CORE PROPERTIES INC",
        grantee: "SOUTH CONGRESS INVESTORS LLC",
        status: "Vested",
        notes: "Current vesting instrument.",
        html: `
          <div class="stamp-box">TRAVIS COUNTY CLERK • RECORDED<br/>INST #: 2019-118204 | DATE: 08/22/2019 09:05 AM</div>
          <h4>Special Warranty Deed</h4>
          <p><strong>GRANTOR:</strong> CAPITAL CORE PROPERTIES INC</p>
          <p><strong>GRANTEE:</strong> SOUTH CONGRESS INVESTORS LLC</p>
          <p><strong>CONSIDERATION:</strong> $1,250,000.00 | <strong>DATED:</strong> August 20, 2019</p>
          <p><strong>LEGAL:</strong> Lot 3, Block 12, ORIGINAL CITY OF AUSTIN, Travis County, Texas.</p>
        `
      }
    ],
    chain: [
      {
        id: 1,
        type: "Special Warranty Deed",
        instNo: "2019-118204",
        dated: "08/20/2019",
        recorded: "08/22/2019",
        amount: "1,250,000.00",
        grantor: "CAPITAL CORE PROPERTIES INC",
        grantee: "SOUTH CONGRESS INVESTORS LLC",
        status: "Vested",
        notes: "Current vesting instrument."
      }
    ]
  }
];

// State
let orders = JSON.parse(localStorage.getItem("titleflow_orders_v1")) || structuredClone(INITIAL_ORDERS);
let activeOrderIdx = 0;
let activeDocIdx = 0;
let charsSaved = Number(localStorage.getItem("titleflow_saved_chars") || 0);
let keystrokeTimestamps = [];

function saveState() {
  localStorage.setItem("titleflow_orders_v1", JSON.stringify(orders));
  localStorage.setItem("titleflow_saved_chars", String(charsSaved));
}

function getActiveOrder() {
  return orders[activeOrderIdx];
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove("show"), 2600);
}

// Render Sidebar Orders
function renderOrderList() {
  const list = document.getElementById("orderList");
  list.innerHTML = orders
    .map(
      (o, idx) => `
      <button class="order-item ${idx === activeOrderIdx ? "active" : ""}" data-idx="${idx}">
        <div class="order-item-top">
          <span>${o.id}</span>
          <span>${o.stage}</span>
        </div>
        <div class="order-item-addr">${o.address}</div>
      </button>
    `
    )
    .join("");

  list.querySelectorAll(".order-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeOrderIdx = Number(btn.dataset.idx);
      activeDocIdx = 0;
      renderAll();
    });
  });
}

// Render Header & Pipeline
function renderHeader() {
  const order = getActiveOrder();
  document.getElementById("hdrOrderNum").textContent = order.id;
  document.getElementById("hdrAddress").textContent = order.address;
  document.getElementById("hdrApn").textContent = order.apn;
  document.getElementById("hdrCounty").textContent = order.county;
  document.getElementById("hdrBuyer").textContent = order.buyer;
  document.getElementById("statSaved").textContent = charsSaved.toLocaleString();

  document.querySelectorAll(".stage-pill").forEach((pill) => {
    pill.classList.toggle("active", pill.dataset.stage === order.stage);
  });
}

// Render Document Viewer
function renderDocumentViewer() {
  const order = getActiveOrder();
  const switcher = document.getElementById("docSwitcher");
  switcher.innerHTML = order.documents
    .map(
      (d, idx) => `
      <button class="doc-tab ${idx === activeDocIdx ? "active" : ""}" data-doc="${idx}">
        ${d.label}
      </button>
    `
    )
    .join("");

  switcher.querySelectorAll(".doc-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeDocIdx = Number(btn.dataset.doc);
      renderDocumentViewer();
    });
  });

  const activeDoc = order.documents[activeDocIdx] || order.documents[0];
  document.getElementById("scannedSheet").innerHTML = activeDoc.html;
}

// Render Chain of Title Table
function renderChainTable() {
  const order = getActiveOrder();
  const tbody = document.getElementById("chainTableBody");
  document.getElementById("chainCount").textContent = order.chain.length;

  tbody.innerHTML = order.chain
    .map((item) => {
      const statusClass =
        item.status === "Vested"
          ? "status-vested"
          : item.status === "Released"
          ? "status-released"
          : "status-open";
      return `
        <tr>
          <td><strong>${item.recorded}</strong><br/><span style="color:#64748b;font-size:11px">Dated ${item.dated}</span></td>
          <td><strong>${item.type}</strong>${item.notes ? `<br/><span style="color:#475569;font-size:11px">${item.notes}</span>` : ""}</td>
          <td style="font-family:var(--font-mono)">${item.instNo}</td>
          <td><strong>From:</strong> ${item.grantor}<br/><strong>To:</strong>${item.grantee}</td>
          <td style="font-family:var(--font-mono)">${item.amount ? "$" + item.amount : "—"}</td>
          <td><button class="status-pill ${statusClass}" data-toggle-id="${item.id}" title="Click to cycle status">${item.status}</button></td>
          <td><button class="btn-del" data-del-id="${item.id}" title="Remove">✕</button></td>
        </tr>
      `;
    })
    .join("");

  tbody.querySelectorAll("[data-toggle-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.toggleId);
      const row = order.chain.find((c) => c.id === id);
      const cycle = ["Open / Active", "Vested", "Released"];
      row.status = cycle[(cycle.indexOf(row.status) + 1) % cycle.length];
      saveState();
      renderChainTable();
      renderCommitment();
    });
  });

  tbody.querySelectorAll("[data-del-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.delId);
      order.chain = order.chain.filter((c) => c.id !== id);
      saveState();
      renderChainTable();
      renderCommitment();
    });
  });
}

// Render Legal & Schedule B
function renderLegalAndExceptions() {
  const order = getActiveOrder();
  const legalBox = document.getElementById("legalDescInput");
  legalBox.value = order.legalDesc;

  const list = document.getElementById("exceptionsList");
  list.innerHTML = order.exceptions
    .map(
      (ex, i) => `
      <li>
        <span><strong>${i + 1}.</strong>${ex}</span>
        <button class="btn-del" data-ex-idx="${i}">✕</button>
      </li>
    `
    )
    .join("");

  list.querySelectorAll("[data-ex-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      order.exceptions.splice(Number(btn.dataset.exIdx), 1);
      saveState();
      renderLegalAndExceptions();
      renderCommitment();
    });
  });
}

// Render Live ALTA Commitment
function renderCommitment() {
  const order = getActiveOrder();
  const vestedDoc = [...order.chain].reverse().find((c) => c.status === "Vested");
  const currentOwner = vestedDoc ? vestedDoc.grantee : "RECORD OWNER NOT YET VESTED";
  const openItems = order.chain.filter((c) => c.status === "Open / Active");

  const reqHtml = openItems.length
    ? openItems
        .map(
          (item) => `
        <li>
          Payoff, release, and satisfaction of record of that certain <strong>${item.type}</strong>
          executed by <strong>${item.grantor}</strong> in favor of <strong>${item.grantee}</strong>,
          dated ${item.dated}, recorded${item.recorded} under Instrument No. <strong>${item.instNo}</strong>${item.amount ? `in the stated amount of <strong>$${item.amount}</strong>` : ""}.
        </li>
      `
        )
        .join("")
    : "<li>No open monetary liens or mortgages abstracted in the current chain.</li>";

  const excHtml = order.exceptions.map((e) => `<li>${e}</li>`).join("");

  document.getElementById("commitmentDocument").innerHTML = `
    <h1>ALTA COMMITMENT FOR TITLE INSURANCE</h1>
    <p><strong>Commitment No.:</strong> ${order.id}-CMT &nbsp;|&nbsp; <strong>County:</strong> ${order.county} &nbsp;\vert{}&nbsp; <strong>APN:</strong>${order.apn}</p>
    <p><strong>Property Address:</strong> ${order.address}</p>

    <h3>Schedule A — Vesting & Proposed Insured</h3>
    <ol>
      <li><strong>Proposed Insured:</strong> ${order.buyer}</li>
      <li><strong>Estate or Interest in the Land:</strong> Fee Simple</li>
      <li><strong>Title is Vested in:</strong> ${currentOwner}${vestedDoc ? `(by ${vestedDoc.type} recorded ${vestedDoc.recorded}, Inst. #${vestedDoc.instNo})` : ""}</li>
      <li><strong>Legal Description:</strong> ${order.legalDesc || "<em>Pending legal description entry.</em>"}</li>
    </ol>

    <h3>Schedule B, Part I — Requirements (Auto-Generated from Open Chain Items)</h3>
    <ol>
      <li>Pay the agreed amounts for the interest in the land and/or the mortgage to be insured.</li>
      <li>Execute and record proper instruments creating the estate or interest to be insured.</li>
      ${reqHtml}
    </ol>

    <h3>Schedule B, Part II — Exceptions from Coverage</h3>
    <ol>
      ${excHtml}
    </ol>
  `;
}

// Text Macro Expander (/warr + Space)
function attachMacroExpander(el) {
  el.addEventListener("keyup", (e) => {
    if (e.key !== " ") return;
    const val = el.value;
    for (const [trigger, expansion] of Object.entries(MACROS)) {
      const pattern = new RegExp(`(^|\\s)${trigger}\\s$`);
      if (pattern.test(val)) {
        el.value = val.replace(pattern, `$1${expansion} `);
        const saved = expansion.length - trigger.length;
        charsSaved += saved;
        document.getElementById("statSaved").textContent = charsSaved.toLocaleString();
        saveState();
        showToast(`Expanded ${trigger} (+${saved} chars saved)`);
        el.dispatchEvent(new Event("input"));
        break;
      }
    }
  });
}

// Auto-Formatting Helpers
function formatDateInput(input) {
  input.addEventListener("input", () => {
    let v = input.value.replace(/\D/g, "").slice(0, 8);
    if (v.length >= 5) v = `${v.slice(0, 2)}/${v.slice(2, 4)}/${v.slice(4)}`;
    else if (v.length >= 3) v = `${v.slice(0, 2)}/${v.slice(2)}`;
    input.value = v;
  });
}

function formatCurrencyInput(input) {
  input.addEventListener("blur", () => {
    const raw = input.value.replace(/[^0-9.]/g, "");
    if (!raw) return;
    const num = parseFloat(raw);
    if (!isNaN(num)) {
      input.value = num.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }
  });
}

// Live WPM Tracker
document.addEventListener("keydown", (e) => {
  if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
    const now = Date.now();
    keystrokeTimestamps.push(now);
    keystrokeTimestamps = keystrokeTimestamps.filter((t) => now - t <= 15000);
    const words = keystrokeTimestamps.length / 5;
    const wpm = Math.round(words * 4);
    document.getElementById("statWpm").textContent = wpm;
  }

  // Global Shortcuts
  if (e.altKey && ["1", "2", "3"].includes(e.key)) {
    e.preventDefault();
    const order = getActiveOrder();
    const idx = Number(e.key) - 1;
    if (order.documents[idx]) {
      activeDocIdx = idx;
      renderDocumentViewer();
    }
  }
  if (e.altKey && e.key.toLowerCase() === "q") switchTab("abstracting");
  if (e.altKey && e.key.toLowerCase() === "w") switchTab("legal");
  if (e.altKey && e.key.toLowerCase() === "e") switchTab("commitment");
  if (e.altKey && e.key.toLowerCase() === "o") {
    e.preventDefault();
    document.getElementById("btnAutoFillDoc").click();
  }
});

function switchTab(tabName) {
  document.querySelectorAll(".tab-btn").forEach((b) => b.classList.toggle("active", b.dataset.tab === tabName));
  document.getElementById("tab-abstracting").classList.toggle("active", tabName === "abstracting");
  document.getElementById("tab-legal").classList.toggle("active", tabName === "legal");
  document.getElementById("tab-commitment").classList.toggle("active", tabName === "commitment");
}

// Form Submission
document.getElementById("instrumentForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const order = getActiveOrder();
  const newItem = {
    id: Date.now(),
    type: document.getElementById("fType").value,
    instNo: document.getElementById("fInstNo").value.trim(),
    status: document.getElementById("fStatus").value,
    dated: document.getElementById("fDated").value.trim(),
    recorded: document.getElementById("fRecorded").value.trim(),
    amount: document.getElementById("fAmount").value.trim(),
    grantor: document.getElementById("fGrantor").value.trim().toUpperCase(),
    grantee: document.getElementById("fGrantee").value.trim().toUpperCase(),
    notes: document.getElementById("fNotes").value.trim()
  };

  order.chain.push(newItem);
  saveState();
  e.target.reset();
  document.getElementById("fType").focus();
  renderChainTable();
  renderCommitment();
  showToast(`Committed ${newItem.type} (${newItem.instNo}) to Chain of Title`);
});

// Ctrl+Enter inside Instrument Form
document.getElementById("instrumentForm").addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
    e.preventDefault();
    document.getElementById("instrumentForm").requestSubmit();
  }
});

// OCR Auto-Fill Button
document.getElementById("btnAutoFillDoc").addEventListener("click", () => {
  const doc = getActiveOrder().documents[activeDocIdx];
  if (!doc) return;
  document.getElementById("fType").value = doc.type;
  document.getElementById("fInstNo").value = doc.instNo;
  document.getElementById("fStatus").value = doc.status;
  document.getElementById("fDated").value = doc.dated;
  document.getElementById("fRecorded").value = doc.recorded;
  document.getElementById("fAmount").value = doc.amount;
  document.getElementById("fGrantor").value = doc.grantor;
  document.getElementById("fGrantee").value = doc.grantee;
  document.getElementById("fNotes").value = doc.notes;
  charsSaved += 95;
  saveState();
  document.getElementById("statSaved").textContent = charsSaved.toLocaleString();
  showToast(`OCR extracted fields from ${doc.label}`);
});

// Pipeline Stage Clicks
document.querySelectorAll(".stage-pill").forEach((pill) => {
  pill.addEventListener("click", () => {
    getActiveOrder().stage = pill.dataset.stage;
    saveState();
    renderOrderList();
    renderHeader();
    showToast(`Order moved to ${pill.dataset.stage}`);
  });
});

// Tab Buttons
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => switchTab(btn.dataset.tab));
});

// Legal Description Sync
document.getElementById("legalDescInput").addEventListener("input", (e) => {
  getActiveOrder().legalDesc = e.target.value;
  saveState();
  renderCommitment();
});

// Add Schedule B Exception
function addException() {
  const input = document.getElementById("exceptionInput");
  const text = input.value.trim();
  if (!text) return;
  getActiveOrder().exceptions.push(text);
  input.value = "";
  saveState();
  renderLegalAndExceptions();
  renderCommitment();
  showToast("Added Schedule B-II exception");
}

document.getElementById("btnAddException").addEventListener("click", addException);
document.getElementById("exceptionInput").addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
    e.preventDefault();
    addException();
  }
});

// Uppercase on blur for Grantor/Grantee
["fGrantor", "fGrantee"].forEach((id) => {
  document.getElementById(id).addEventListener("blur", (e) => {
    e.target.value = e.target.value.toUpperCase();
  });
});

// Modal & Print & Reset
document.getElementById("btnShortcuts").addEventListener("click", () => {
  document.getElementById("shortcutsModal").classList.remove("hidden");
});
document.getElementById("btnCloseModal").addEventListener("click", () => {
  document.getElementById("shortcutsModal").classList.add("hidden");
});
document.getElementById("btnPrintCommitment").addEventListener("click", () => window.print());
document.getElementById("btnResetDemo").addEventListener("click", () => {
  orders = structuredClone(INITIAL_ORDERS);
  charsSaved = 0;
  saveState();
  renderAll();
  showToast("Demo orders reset");
});

// Initialize
formatDateInput(document.getElementById("fDated"));
formatDateInput(document.getElementById("fRecorded"));
formatCurrencyInput(document.getElementById("fAmount"));
document.querySelectorAll(".macro-enabled").forEach(attachMacroExpander);

function renderAll() {
  renderOrderList();
  renderHeader();
  renderDocumentViewer();
  renderChainTable();
  renderLegalAndExceptions();
  renderCommitment();
}

renderAll();
