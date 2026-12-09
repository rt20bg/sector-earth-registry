// Sovereign Imperial Administration of Sector Earth — Public Terminal
// Loads the Central Cadastral Registry and Edicts Ledger, and powers their lookups.

(function () {
  "use strict";

  function statusClass(status) {
    const s = status.toUpperCase();
    if (s.includes("VIOLATION")) return "status-violation";
    if (s.includes("RESTRICTED")) return "status-restricted";
    if (s.includes("UNALLOCATED")) return "status-pending";
    if (s.includes("OPEN FOR")) return "status-open";
    if (s.includes("REGULATED")) return "status-regulated";
    if (s.includes("LICENSED")) return "status-licensed";
    if (s.includes("ISSUED")) return "status-issued";
    if (s.includes("ACTIVE")) return "status-active";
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

  function createLedger(opts) {
    const listEl = document.getElementById(opts.listId);
    const statusEl = document.getElementById(opts.statusId);
    const form = document.getElementById(opts.formId);
    const input = document.getElementById(opts.inputId);
    const clearBtn = document.getElementById(opts.clearId);
    let records = [];

    function render(rows) {
      if (!rows.length) {
        listEl.innerHTML = "";
        statusEl.textContent = `NO MATCHING RECORD FOUND IN THE ${opts.noun}.`;
        return;
      }
      statusEl.textContent = `${rows.length} record${rows.length === 1 ? "" : "s"} retrieved from the ${opts.noun}.`;
      listEl.innerHTML = rows.map(recordCard).join("");
    }

    function search(query) {
      const q = query.trim().toLowerCase();
      if (!q) {
        render(records);
        return;
      }
      const filtered = records.filter((r) => {
        return (
          r.id.toLowerCase().includes(q) ||
          r.subject.toLowerCase().includes(q) ||
          r.classification.toLowerCase().includes(q) ||
          r.status.toLowerCase().includes(q)
        );
      });
      render(filtered);
    }

    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        search(input.value);
      });
    }
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        input.value = "";
        render(records);
      });
    }

    return {
      load(rows) {
        records = rows || [];
        render(records);
      },
      fail() {
        statusEl.textContent = `ARCHIVAL LINK DISRUPTED. The ${opts.noun} could not be retrieved. Try again shortly.`;
        listEl.innerHTML = "";
      },
    };
  }

  async function init() {
    const cadastral = createLedger({
      listId: "cadastral-list",
      statusId: "cadastral-status",
      formId: "cadastral-search-form",
      inputId: "cadastral-search-input",
      clearId: "cadastral-clear",
      noun: "Central Cadastral Registry",
    });
    const edicts = createLedger({
      listId: "edicts-list",
      statusId: "edicts-status",
      formId: "edicts-search-form",
      inputId: "edicts-search-input",
      clearId: "edicts-clear",
      noun: "Central Archival Ledger",
    });

    try {
      const res = await fetch("records.json", { cache: "no-store" });
      if (!res.ok) throw new Error("Ledger unreachable");
      const data = await res.json();
      cadastral.load(data.cadastral);
      edicts.load(data.edicts);
    } catch (err) {
      cadastral.fail();
      edicts.fail();
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
