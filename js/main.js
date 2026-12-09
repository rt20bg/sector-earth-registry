// Sovereign Imperial Administration of Sector Earth — Public Terminal
// Loads the Central Archival Ledger and powers the serial-number lookup.

(function () {
  "use strict";

  const listEl = document.getElementById("record-list");
  const statusEl = document.getElementById("registry-status");
  const searchInput = document.getElementById("registry-search-input");
  const searchForm = document.getElementById("registry-search-form");
  const clearBtn = document.getElementById("registry-clear");

  let allRecords = [];

  function statusClass(status) {
    const s = status.toUpperCase();
    if (s.includes("VIOLATION")) return "status-violation";
    if (s.includes("ACTIVE")) return "status-active";
    if (s.includes("ISSUED")) return "status-issued";
    if (s.includes("LICENSED")) return "status-licensed";
    return "";
  }

  function recordCard(r) {
    const cls = statusClass(r.status);
    const invoice = r.invoice
      ? `<div class="invoice-box">Invoice #${r.invoice.number} — ${r.invoice.amount.toFixed(2)} ${r.invoice.currency} / ${r.invoice.frequency} — ${r.invoice.status}</div>`
      : "";
    return `
      <article class="record-card ${cls}">
        <div class="record-head">
          <span class="record-id">${r.id}</span>
          <span class="record-status">${r.status}</span>
        </div>
        <div class="record-subject">${r.subject}</div>
        <div class="record-classification">${r.classification}</div>
        <p class="record-summary">${r.summary}</p>
        <div class="record-meta">Issued: ${r.dateIssued}${r.notes ? " · " + r.notes : ""}</div>
        ${invoice}
      </article>
    `;
  }

  function render(records) {
    if (!records.length) {
      listEl.innerHTML = "";
      statusEl.textContent = "NO MATCHING RECORD FOUND IN THE CENTRAL ARCHIVAL LEDGER.";
      return;
    }
    statusEl.textContent = `${records.length} record${records.length === 1 ? "" : "s"} retrieved from the Central Archival Ledger.`;
    listEl.innerHTML = records.map(recordCard).join("");
  }

  function search(query) {
    const q = query.trim().toLowerCase();
    if (!q) {
      render(allRecords);
      return;
    }
    const filtered = allRecords.filter((r) => {
      return (
        r.id.toLowerCase().includes(q) ||
        r.subject.toLowerCase().includes(q) ||
        r.classification.toLowerCase().includes(q) ||
        r.status.toLowerCase().includes(q)
      );
    });
    render(filtered);
  }

  async function init() {
    try {
      statusEl.textContent = "Contacting the Central Archival Ledger…";
      const res = await fetch("records.json", { cache: "no-store" });
      if (!res.ok) throw new Error("Ledger unreachable");
      const data = await res.json();
      allRecords = data.records || [];
      render(allRecords);
    } catch (err) {
      statusEl.textContent = "ARCHIVAL LINK DISRUPTED. The ledger could not be retrieved. Try again shortly.";
      listEl.innerHTML = "";
    }
  }

  if (searchForm) {
    searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      search(searchInput.value);
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      searchInput.value = "";
      render(allRecords);
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
