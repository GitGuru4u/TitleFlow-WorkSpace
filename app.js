const STORAGE_KEY = "verititle_qualia_orders_v1";
const SAVED_CHARS_KEY = "verititle_saved_chars_v1";

const MACROS = {
  "/warr": "General Warranty Deed conveying fee simple title, free and clear of all encumbrances except recorded easements and current year taxes not yet due and payable.",
  "/mtge": "Payoff, release, and satisfaction of record of that certain Deed of Trust / Mortgage, together with accrued interest and reconveyance fees.",
  "/lien": "Payment, release, and discharge of record of that certain Tax / Municipal Lien prior to policy issuance.",
  "/ease": "Ten (10) foot utility and drainage easement along the rear lot line as dedicated on the recorded subdivision plat.",
  "/tax": "Standby fees, taxes, and assessments by any taxing authority for the year 2026 and subsequent years, a lien not yet due and payable.",
  "/lot": "Lot 14, Block C, OAKRIDGE ESTATES PHASE III, an addition to the City of Plano, Collin County, Texas, according to the plat recorded in Cabinet P, Page 218, Map Records of Collin County, Texas."
};

const DEFAULT_ORDERS = [
  {
    code: "VT-2026-4102",
    address: "418 Oakridge Boulevard, Plano, TX 75024",
    parcelId: "R-8841-002-014",
    county: "Collin County, TX",
    buyer: "VANGUARD REALTY PARTNERS LLC",
    stage: "Title Search",
    legalDesc: "Lot 14, Block C, OAKRIDGE ESTATES PHASE III, an addition to the City of Plano, Collin County, Texas, according to the plat recorded in Cabinet P, Page 218, Map Records of Collin County, Texas.",
    exceptions: [
      "Rights of parties in possession under unrecorded residential leases, if any.",
      "Ten (10) foot utility and drainage easement along the rear lot line as dedicated on the recorded subdivision plat."
    ],
    docs: [
      {
        tab: "Doc 1: Warranty Deed",
        instNo: "2022-009480",
        type: "General Warranty Deed",
        dated: "04/12/2022",
        recorded: "04/15/2022",
        amount: "540,000.00",
        grantor: "MERCER, JONATHAN & GRACE",
        grantee: "BROOKS, DANIEL & HANNAH",
        status: "Vested",
        notes: "Current vesting deed into record owners.",
        html: `
          <div class="recorder-stamp">COLLIN COUNTY CLERK • OFFICIAL PUBLIC RECORDS<br/>INST #: 2022-009480 | RECORDED: 04/15/2022 11:08 AM</div>
          <h4>General Warranty Deed</h4>
          <p><strong>GRANTOR:</strong> JONATHAN MERCER AND GRACE MERCER</p>
          <p><strong>GRANTEE:</strong> DANIEL BROOKS AND HANNAH BROOKS</p>
          <p><strong>CONSIDERATION:</strong> $540,000.00 | <strong>DATED:</strong> April 12, 2022</p>
          <p><strong>PROPERTY:</strong> Lot 14, Block C, OAKRIDGE ESTATES PHASE III, City of Plano, Collin County, Texas (418 Oakridge Boulevard).</p>
        `
      },
      {
        tab: "Doc 2: Deed of Trust",
        instNo: "2022-009481",
        type: "Deed of Trust",
        dated: "04/12/2022",
        recorded: "04/15/2022",
        amount: "432,000.00",
        grantor: "BROOKS, DANIEL & HANNAH",
        grantee: "LONE STAR NATIONAL BANK",
        status: "Open / Active",
        notes: "First lien purchase money Deed of Trust — payoff required.",
        html: `
          <div class="recorder-stamp">COLLIN COUNTY CLERK • OFFICIAL PUBLIC RECORDS<br/>INST #: 2022-009481 | RECORDED: 04/15/2022 11:09 AM</div>
          <h4>Deed of Trust</h4>
          <p><strong>BORROWER:</strong> DANIEL BROOKS AND HANNAH BROOKS</p>
          <p><strong>LENDER:</strong> LONE STAR NATIONAL BANK</p>
          <p><strong>PRINCIPAL:</strong> $432,000.00 | <strong>DATED:</strong> April 12, 2022</p>
          <p><strong>SECURITY:</strong> Lot 14, Block C, OAKRIDGE ESTATES PHASE III, Collin County, Texas.</p>
        `
      },
      {
        tab: "Doc 3: Tax Lien",
        instNo: "2025-003119",
        type: "Tax / Municipal Lien",
        dated: "09/18/2025",
        recorded: "09/22/2025",
        amount: "3,180.00",
        grantor: "BROOKS, DANIEL & HANNAH",
        grantee: "CITY OF PLANO MUNICIPAL SERVICES",
        status: "Open / Active",
        notes: "Municipal assessment lien — requires release prior to closing.",
        html: `
          <div class="recorder-stamp">COLLIN COUNTY CLERK • OFFICIAL PUBLIC RECORDS<br/>INST #: 2025-003119 | RECORDED: 09/22/2025 03:20 PM</div>
          <h4>Notice of Municipal Assessment Lien</h4>
          <p><strong>CLAIMANT:</strong> CITY OF PLANO MUNICIPAL SERVICES</p>
          <p><strong>OWNER:</strong> DANIEL BROOKS AND HANNAH BROOKS</p>
          <p><strong>AMOUNT DUE:</strong> $3,180.00 | <strong>DATED:</strong> September 18, 2025</p>
          <p>Statutory lien claimed against Lot 14, Block C, Oakridge Estates Phase III.</p>
        `
      }
    ],
    chain: [
      {
        id: 101,
        type: "General Warranty Deed",
        instNo: "2022-009480",
        dated: "04/12/2022",
        recorded: "04/15/2022",
        amount: "540,000.00",
        grantor: "MERCER, JONATHAN & GRACE",
        grantee: "BROOKS, DANIEL & HANNAH",
        status: "Vested",
        notes: "Current vesting deed into record owners."
      }
    ]
  },
  {
    code: "VT-2026-4118",
    address: "920 Legacy Drive, Suite 210, Frisco, TX 75034",
    parcelId: "R-9920-011-004",
    county: "Collin County, TX",
    buyer: "NORTHSTAR COMMERCIAL HOLDINGS",
    stage: "Examination",
    legalDesc: "Lot 4, Block A, LEGACY TOWN CENTER NORTH, City of Frisco, Collin County, Texas, recorded in Volume 2018, Page 412, Plat Records of Collin County, Texas.",
    exceptions: [
      "Standby fees, taxes, and assessments by any taxing authority for the year 2026 and subsequent years, a lien not yet due and payable."
    ],
    docs: [
      {
        tab: "Doc 1: Special Warranty Deed",
        instNo: "2020-044102",
        type: "Special Warranty Deed",
        dated: "07/10/2020",
        recorded: "07/14/2020",
        amount: "1,480,000.00",
        grantor: "FRISCO GATEWAY DEVELOPERS LP",
        grantee: "LEGACY OFFICE VENTURES LLC",
        status: "Vested",
        notes: "Current record owner vesting deed.",
        html: `
          <div class="recorder-stamp">COLLIN COUNTY CLERK • OFFICIAL PUBLIC RECORDS<br/>INST #: 2020-044102 | RECORDED: 07/14/2020 10:02 AM</div>
          <h4>Special Warranty Deed</h4>
          <p><strong>GRANTOR:</strong> FRISCO GATEWAY DEVELOPERS LP</p>
          <p><strong>GRANTEE:</strong> LEGACY OFFICE VENTURES LLC</p>
          <p><strong>CONSIDERATION:</strong> $1,480,000.00 | <strong>DATED:</strong> July 10, 2020</p>
          <p><strong>LEGAL:</strong> Lot 4, Block A, LEGACY TOWN CENTER NORTH, Frisco, Collin County, Texas.</p>
        `
      }
    ],
    chain: [
      {
        id: 201,
        type: "Special Warranty Deed",
        instNo: "2020-044102",
        dated: "07/10/2020",
        recorded: "07/14/2020",
        amount: "1,480,000.00",
        grantor: "FRISCO GATEWAY DEVELOPERS LP",
        grantee: "LEGACY OFFICE VENTURES LLC",
        status: "Vested",
        notes: "Current record owner vesting deed."
      }
    ]
  }
];

let orders = JSON.parse(localStorage.getItem(STORAGE_KEY)) || structuredClone(DEFAULT_ORDERS);
let activeOrderIdx = 0;
let activeDocIdx = 0;
let savedChars = Number(localStorage.getItem(SAVED_CHARS_KEY) || 0);
let keyTimestamps = [];
let removedStack = [];
let confirmedDupInst = "";

function persistAll() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
  localStorage.setItem(SAVED_CHARS_KEY, String(savedChars));
}

function currentOrder() {
  return orders[activeOrderIdx];
}

function toast(message) {
  const el = document.getElementById("floatingToast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove("show"), 2500);
}

function renderNavRail() {
  const container = document.getElementById("orderNavList");
  container.innerHTML = orders
    .map(
      (ord, i) => `
      <button type="button" class="order-nav-btn ${i === activeOrderIdx ? "active" : ""}" data-ord="${i}">
        <div class="order-nav-top">
          <span>${ord.code}</span>
          <span>${ord.stage}</span>
        </div>
        <div class="order-nav-addr">${ord.address}</div>
      </button>
    `
    )
    .join("");

  container.querySelectorAll(".order-nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeOrderIdx = Number(btn.dataset.ord);
      activeDocIdx = 0;
      removedStack = [];
      confirmedDupInst = "";
      renderEverything();
    });
  });
}

function renderTopHeader() {
  const ord = currentOrder();
  document.getElementById("topOrderCode").textContent = ord.code;
  document.getElementById("topPropertyAddr").textContent = ord.address;
  document.getElementById("topParcelId").textContent = ord.parcelId;
  document.getElementById("topCounty").textContent = ord.county;
  document.getElementById("topBuyer").textContent = ord.buyer;
  document.getElementById("liveCharsSaved").textContent = savedChars.toLocaleString();

  document.querySelectorAll(".step-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.stage === ord.stage);
  });
}

function renderDocPane() {
  const ord = currentOrder();
  const tabs = document.getElementById("docSelectorTabs");
  tabs.innerHTML = ord.docs
    .map(
      (d, idx) => `
      <button type="button" class="doc-pill-btn ${idx === activeDocIdx ? "active" : ""}" data-doc="${idx}">
        ${d.tab}
      </button>
    `
    )
    .join("");

  tabs.querySelectorAll(".doc-pill-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeDocIdx = Number(btn.dataset.doc);
      renderDocPane();
    });
  });

  const activeDoc = ord.docs[activeDocIdx] || ord.docs[0];
  document.getElementById("recorderDocumentCard").innerHTML = activeDoc.html;
}

function checkDuplicateInstrument() {
  const inp = document.getElementById("inpInstNo");
  const box = document.getElementById("dupWarningBox");
  const txt = document.getElementById("dupWarningText");
  const val = inp.value.trim().toUpperCase();

  if (confirmedDupInst && confirmedDupInst !== val) {
    confirmedDupInst = "";
  }

  const existing = val
    ? currentOrder().chain.find((row) => row.instNo.toUpperCase() === val)
    : null;

  if (existing && confirmedDupInst !== val) {
    inp.classList.add("input-dup");
    txt.textContent = `Duplicate Inst. # "${val}" already exists (${existing.type} — ${existing.grantor}).`;
    box.classList.remove("hidden");
    return true;
  }

  inp.classList.remove("input-dup");
  box.classList.add("hidden");
  return false;
}

function updateUndoStrip() {
  const bar = document.getElementById("undoToastBar");
  if (!removedStack.length) {
    bar.classList.add("hidden");
    return;
  }
  const latest = removedStack[removedStack.length - 1];
  document.getElementById("undoMessage").textContent = `Removed ${latest.row.type} (#${latest.row.instNo}).`;
  bar.classList.remove("hidden");
}

function renderChain() {
  const ord = currentOrder();
  const tbody = document.getElementById("chainRowsBody");
  document.getElementById("chainTotalCount").textContent = ord.chain.length;

  tbody.innerHTML = ord.chain
    .map((row, idx) => {
      const cls =
        row.status === "Vested"
          ? "state-vested"
          : row.status === "Released"
          ? "state-released"
          : "state-open";
      return `
        <tr>
          <td><strong>${row.recorded}</strong><br/><span style="color:#64748b;font-size:11.5px">Dated ${row.dated}</span></td>
          <td><strong>${row.type}</strong>${row.notes ? `<br/><span style="color:#475569;font-size:11.5px">${row.notes}</span>` : ""}</td>
          <td style="font-family:var(--font-code)">${row.instNo}</td>
          <td><strong>From:</strong> ${row.grantor}<br/><strong>To:</strong> ${row.grantee}</td>
          <td style="font-family:var(--font-code)">${row.amount ? "$" + row.amount : "—"}</td>
          <td><button type="button" class="badge-state ${cls}" data-cycle="${idx}">${row.status}</button></td>
          <td><button type="button" class="btn-remove" data-del="${idx}" title="Delete row">✕</button></td>
        </tr>
      `;
    })
    .join("");

  tbody.querySelectorAll("[data-cycle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.cycle);
      const states = ["Open / Active", "Vested", "Released"];
      const curr = ord.chain[idx].status;
      ord.chain[idx].status = states[(states.indexOf(curr) + 1) % states.length];
      persistAll();
      renderChain();
      renderCommitmentSheet();
    });
  });

  tbody.querySelectorAll("[data-del]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.del);
      const [removed] = ord.chain.splice(idx, 1);
      removedStack.push({ row: removed, index: idx });
      persistAll();
      renderChain();
      renderCommitmentSheet();
      checkDuplicateInstrument();
      updateUndoStrip();
    });
  });
}

function renderLegalView() {
  const ord = currentOrder();
  document.getElementById("txtLegalDesc").value = ord.legalDesc;
  const list = document.getElementById("exceptionItemsList");
  list.innerHTML = ord.exceptions
    .map(
      (ex, i) => `
      <li>
        <span><strong>${i + 1}.</strong> ${ex}</span>
        <button type="button" class="btn-remove" data-rm-exc="${i}">✕</button>
      </li>
    `
    )
    .join("");

  list.querySelectorAll("[data-rm-exc]").forEach((btn) => {
    btn.addEventListener("click", () => {
      ord.exceptions.splice(Number(btn.dataset.rmExc), 1);
      persistAll();
      renderLegalView();
      renderCommitmentSheet();
    });
  });
}

function renderCommitmentSheet() {
  const ord = currentOrder();
  const vested = [...ord.chain].reverse().find((r) => r.status === "Vested");
  const ownerName = vested ? vested.grantee : "PENDING VESTING INSTRUMENT";
  const openLiens = ord.chain.filter((r) => r.status === "Open / Active");

  const reqList = openLiens.length
    ? openLiens
        .map(
          (r) => `
        <li>
          Payoff, release, and satisfaction of record of that certain <strong>${r.type}</strong>
          executed by <strong>${r.grantor}</strong> to <strong>${r.grantee}</strong>,
          dated ${r.dated}, recorded ${r.recorded} under Instrument No. <strong>${r.instNo}</strong>
          ${r.amount ? `in the stated amount of <strong>$${r.amount}</strong>` : ""}.
        </li>
      `
        )
        .join("")
    : "<li>No open mortgages or liens remaining in the current chain of title.</li>";

  const excList = ord.exceptions.map((e) => `<li>${e}</li>`).join("");

  document.getElementById("commitmentSheet").innerHTML = `
    <h1>ALTA COMMITMENT FOR TITLE INSURANCE</h1>
    <p><strong>Commitment No.:</strong> ${ord.code}-CMT &nbsp;|&nbsp; <strong>County:</strong> ${ord.county} &nbsp;|&nbsp; <strong>Parcel ID:</strong> ${ord.parcelId}</p>
    <p><strong>Property Address:</strong> ${ord.address}</p>

    <h3>Schedule A — Vesting &amp; Proposed Insured</h3>
    <ol>
      <li><strong>Proposed Insured:</strong> ${ord.buyer}</li>
      <li><strong>Estate or Interest in the Land:</strong> Fee Simple</li>
      <li><strong>Title is Vested in:</strong> ${ownerName} ${vested ? `(by ${vested.type} recorded ${vested.recorded}, Inst. #${vested.instNo})` : ""}</li>
      <li><strong>Legal Description:</strong> ${ord.legalDesc || "<em>Pending legal description.</em>"}</li>
    </ol>

    <h3>Schedule B, Part I — Requirements</h3>
    <ol>
      <li>Pay the agreed amounts for the interest in the land and/or mortgage to be insured.</li>
      <li>Execute and record proper instruments creating the estate or interest to be insured.</li>
      ${reqList}
    </ol>

    <h3>Schedule B, Part II — Exceptions from Coverage</h3>
    <ol>
      ${excList}
    </ol>
  `;
}

// Macro Expansion (/warr + Space)
document.querySelectorAll(".macro-field").forEach((field) => {
  field.addEventListener("keyup", (e) => {
    if (e.key !== " ") return;
    for (const [trigger, text] of Object.entries(MACROS)) {
      const regex = new RegExp(`(^|\\s)${trigger}\\s$`);
      if (regex.test(field.value)) {
        field.value = field.value.replace(regex, `$1${text} `);
        const diff = text.length - trigger.length;
        savedChars += diff;
        document.getElementById("liveCharsSaved").textContent = savedChars.toLocaleString();
        persistAll();
        toast(`Expanded ${trigger} (+${diff} chars saved)`);
        field.dispatchEvent(new Event("input"));
        break;
      }
    }
  });
});

// Auto-format Dates & Currency
["inpDated", "inpRecorded"].forEach((id) => {
  const el = document.getElementById(id);
  el.addEventListener("input", () => {
    let digits = el.value.replace(/\D/g, "").slice(0, 8);
    if (digits.length >= 5) digits = `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
    else if (digits.length >= 3) digits = `${digits.slice(0, 2)}/${digits.slice(2)}`;
    el.value = digits;
  });
});

document.getElementById("inpAmount").addEventListener("blur", (e) => {
  const clean = e.target.value.replace(/[^0-9.]/g, "");
  if (!clean) return;
  const val = parseFloat(clean);
  if (!isNaN(val)) {
    e.target.value = val.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
});

["inpInstNo", "inpGrantor", "inpGrantee"].forEach((id) => {
  document.getElementById(id).addEventListener("blur", (e) => {
    e.target.value = e.target.value.toUpperCase();
    if (id === "inpInstNo") checkDuplicateInstrument();
  });
});

document.getElementById("inpInstNo").addEventListener("input", checkDuplicateInstrument);
document.getElementById("btnConfirmDup").addEventListener("click", () => {
  confirmedDupInst = document.getElementById("inpInstNo").value.trim().toUpperCase();
  checkDuplicateInstrument();
});

// Undo Delete
document.getElementById("btnUndoRemove").addEventListener("click", () => {
  if (!removedStack.length) return;
  const last = removedStack.pop();
  const ord = currentOrder();
  ord.chain.splice(Math.min(last.index, ord.chain.length), 0, last.row);
  persistAll();
  renderChain();
  renderCommitmentSheet();
  checkDuplicateInstrument();
  updateUndoStrip();
  toast(`Restored ${last.row.type} (#${last.row.instNo})`);
});

// Form Submit & Shortcuts
const abstractForm = document.getElementById("abstractForm");
abstractForm.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
    e.preventDefault();
    abstractForm.requestSubmit();
  }
});

abstractForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (checkDuplicateInstrument()) {
    document.getElementById("inpInstNo").focus();
    return;
  }
  const ord = currentOrder();
  const row = {
    id: Date.now(),
    type: document.getElementById("inpType").value,
    instNo: document.getElementById("inpInstNo").value.trim().toUpperCase(),
    status: document.getElementById("inpStatus").value,
    dated: document.getElementById("inpDated").value.trim(),
    recorded: document.getElementById("inpRecorded").value.trim(),
    amount: document.getElementById("inpAmount").value.trim(),
    grantor: document.getElementById("inpGrantor").value.trim().toUpperCase(),
    grantee: document.getElementById("inpGrantee").value.trim().toUpperCase(),
    notes: document.getElementById("inpNotes").value.trim()
  };

  ord.chain.push(row);
  confirmedDupInst = "";
  persistAll();
  abstractForm.reset();
  checkDuplicateInstrument();
  renderChain();
  renderCommitmentSheet();
  document.getElementById("inpType").focus();
  toast(`Committed ${row.type} (#${row.instNo})`);
});

// OCR Auto-Fill
document.getElementById("btnOcrAssist").addEventListener("click", () => {
  const doc = currentOrder().docs[activeDocIdx];
  if (!doc) return;
  document.getElementById("inpType").value = doc.type;
  document.getElementById("inpInstNo").value = doc.instNo;
  document.