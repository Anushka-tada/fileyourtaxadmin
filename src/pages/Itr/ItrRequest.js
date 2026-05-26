import React, { useEffect, useState, useCallback } from "react";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import moment from "moment";
import {
  getItrRequestsServ,
  getSingleItrRequestServ,
  updateItrStatusServ,
  deleteItrRequestServ,
} from "../../services/itr.service";

// ─── Status config ────────────────────────────────────────────────────────────
const STATUS_OPTIONS = ["Pending", "In Review", "Completed", "Rejected"];

// maps to your .fyt-badge CSS classes
const STATUS_CLASS = {
  Pending:     "pending",
  "In Review": "info",
  Completed:   "active",
  Rejected:    "danger",
};

// ─── Helpers ──────────────────────────────────────────────────────────────────
const getFullName = (v) => {
  const b = v?.basicDetails || v?.formData;
  if (!b) return "—";
  return [b.firstName, b.middleName, b.lastName].filter(Boolean).join(" ") || "—";
};
const getPAN    = (v) =>
  v?.financialDetails?.panNumber  || v?.formData?.panNumber  || v?.formData?.formData?.panNumber  || "—";
const getPhone  = (v) =>
  v?.basicDetails?.phoneNumber    || v?.formData?.phoneNumber || "—";
const getEmail  = (v) =>
  v?.basicDetails?.email          || v?.formData?.email       || "—";
const getFinYear = (v) =>
  v?.financialDetails?.financialYear || v?.formData?.financialYear || v?.formData?.formData?.financialYear || "—";

const copyToClipboard = (text) =>
  navigator.clipboard?.writeText(text).then(() => toast.info("PAN copied!"));

const exportCSV = (data) => {
  const headers = ["Sr No","Name","PAN","Mobile","Email","Financial Year","Status","Created At"];
  const rows = data.map((v, i) => [
    i + 1, getFullName(v), getPAN(v), getPhone(v),
    getEmail(v), getFinYear(v), v?.status || "—",
    moment(v?.createdAt).format("DD MMM YYYY"),
  ]);
  const csv  = [headers, ...rows].map((r) => r.join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement("a");
  a.href = url; a.download = "itr_requests.csv"; a.click();
  URL.revokeObjectURL(url);
};

// ─── StatusBadge ──────────────────────────────────────────────────────────────
function StatusBadge({ status }) {
  return (
    <span className={`fyt-badge ${STATUS_CLASS[status] || "inactive"}`}>
      {status || "—"}
    </span>
  );
}

// ─── UpdateStatusModal ────────────────────────────────────────────────────────
function UpdateStatusModal({ item, onClose, onUpdated }) {
  const [status, setStatus]   = useState(item?.status || "Pending");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const res = await updateItrStatusServ(item._id, { section: "status", data: status });
      if (res?.data?.statusCode === 200 || res?.data?.statusCode === "200") {
        toast.success("Status updated successfully!");
        onUpdated(); onClose();
      } else toast.error("Failed to update status.");
    } catch (e) {
      toast.error(e?.response?.data?.message || "Internal Server Error");
    }
    setLoading(false);
  };

  return (
    <div className="fyt-modal-overlay">
      <div className="fyt-modal" style={{ maxWidth: 420 }}>
        <div className="fyt-modal-head">
          <h5>Update Status</h5>
          <button className="fyt-modal-close" onClick={onClose}>
            <i className="ti ti-x" />
          </button>
        </div>
        <div className="fyt-modal-body">
          <p style={{ marginBottom: 12, color: "#475569", fontSize: 13 }}>
            Applicant: <strong style={{ color: "#134e4a" }}>{getFullName(item)}</strong>
          </p>
          <label className="fyt-label">Select New Status</label>
          <select
            className="fyt-input"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          <button
            className={`fyt-btn-submit${loading ? " disabled" : ""}`}
            onClick={!loading ? handleSubmit : undefined}
          >
            {loading ? "Updating…" : "Update Status"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── DeleteConfirmModal ───────────────────────────────────────────────────────
function DeleteConfirmModal({ item, onClose, onDeleted }) {
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    setLoading(true);
    try {
      const res = await deleteItrRequestServ(item._id);
      if (res?.data?.statusCode === 200 || res?.data?.statusCode === "200") {
        toast.success("ITR request deleted successfully!");
        onDeleted(); onClose();
      } else toast.error("Failed to delete.");
    } catch (e) {
      toast.error(e?.response?.data?.message || "Internal Server Error");
    }
    setLoading(false);
  };

  return (
    <div className="fyt-modal-overlay">
      <div className="fyt-modal" style={{ maxWidth: 420 }}>
        <div className="fyt-modal-head">
          <h5>Confirm Delete</h5>
          <button className="fyt-modal-close" onClick={onClose}>
            <i className="ti ti-x" />
          </button>
        </div>
        <div className="fyt-modal-body">
          <p style={{ color: "#475569", fontSize: 13, marginBottom: 20 }}>
            Are you sure you want to delete the ITR request for{" "}
            <strong style={{ color: "#134e4a" }}>{getFullName(item)}</strong>{" "}
            (PAN: <span style={{ fontFamily: "monospace" }}>{getPAN(item)}</span>)?
            This action <strong>cannot be undone</strong>.
          </p>
          <div style={{ display: "flex", gap: 10 }}>
            <button
              onClick={onClose}
              style={{
                flex: 1, height: 40, borderRadius: 8, border: "0.5px solid #ccfbf1",
                background: "#f0fdfa", color: "#0f766e", fontWeight: 500,
                fontSize: 13, cursor: "pointer",
              }}
            >
              Cancel
            </button>
            <button
              className={`fyt-btn-submit${loading ? " disabled" : ""}`}
              style={{ flex: 1, background: "#dc2626" }}
              onClick={!loading ? handleDelete : undefined}
            >
              {loading ? "Deleting…" : "Delete"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Detail helpers (View modal) ──────────────────────────────────────────────
function SectionTitle({ children }) {
  return (
    <div style={{
      fontWeight: 600, fontSize: 11, textTransform: "uppercase",
      letterSpacing: 1.2, color: "#0f766e",
      borderBottom: "0.5px solid #ccfbf1", paddingBottom: 6,
      marginBottom: 12, marginTop: 20,
    }}>
      {children}
    </div>
  );
}

function DetailRow({ label, value }) {
  return (
    <div style={{ display: "flex", gap: 8, marginBottom: 7, fontSize: 13 }}>
      <span style={{ minWidth: 175, color: "#64748b", fontWeight: 500, flexShrink: 0 }}>{label}</span>
      <span style={{ color: "#134e4a", wordBreak: "break-word" }}>{value || "—"}</span>
    </div>
  );
}

// ─── ViewDetailsModal ─────────────────────────────────────────────────────────
function ViewDetailsModal({ itemId, onClose }) {
  const [data, setData]       = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const res = await getSingleItrRequestServ(itemId);
        setData(res?.data?.data || res?.data);
      } catch {
        toast.error("Failed to load ITR details."); onClose();
      }
      setLoading(false);
    })();
  }, [itemId, onClose]);

  const fd      = data?.financialDetails    || {};
  const bd      = data?.basicDetails        || data?.formData || {};
  const bd2     = data?.basicDetails2       || data?.formData || {};
  const hp      = data?.housePropertyIncome || {};
  const banks   = data?.bankDetails         || [];
  const bankRows = [
    ...banks.flatMap((b) => b?.bankForms || []),
    ...(data?.formData?.bankForms || []),
  ];
  const deduction80C    = data?.deduction?.Section80C || {};
  const deductionOther  = data?.deduction?.Other      || {};
  const prepaid         = data?.prepaidTaxes          || {};
  const extra           = data?.extraDetails          || {};

  return (
    <div className="fyt-modal-overlay">
      <div
        className="fyt-modal"
        style={{ maxWidth: 780, maxHeight: "90vh", overflowY: "auto" }}
      >
        {/* Sticky header */}
        <div
          className="fyt-modal-head"
          style={{ position: "sticky", top: 0, zIndex: 10, background: "#fff" }}
        >
          <h5>ITR Request Details</h5>
          <button className="fyt-modal-close" onClick={onClose}>
            <i className="ti ti-x" />
          </button>
        </div>

        <div style={{ padding: "4px 20px 24px" }}>
          {loading ? (
            [...Array(8)].map((_, i) => (
              <Skeleton key={i} height={18} style={{ marginBottom: 10 }} />
            ))
          ) : !data ? (
            <p style={{ color: "#94a3b8", textAlign: "center", padding: 32 }}>
              No data found.
            </p>
          ) : (
            <>
              {/* A */}
              <SectionTitle>A. Financial Details</SectionTitle>
              <DetailRow label="Financial Year" value={fd.financialYear || data?.formData?.financialYear || data?.formData?.formData?.financialYear} />
              <DetailRow label="PAN Number"     value={fd.panNumber     || data?.formData?.panNumber     || data?.formData?.formData?.panNumber} />
              <DetailRow label="Date of Birth"  value={fd.dateOfBirth   || data?.formData?.dateOfBirth   || data?.formData?.formData?.dateOfBirth} />

              {/* B */}
              <SectionTitle>B. Basic Details</SectionTitle>
              <DetailRow label="First Name"       value={bd.firstName} />
              <DetailRow label="Middle Name"      value={bd.middleName} />
              <DetailRow label="Last Name"        value={bd.lastName} />
              <DetailRow label="Father's Name"    value={bd.fatherName} />
              <DetailRow label="Mobile Number"    value={bd.phoneNumber} />
              <DetailRow label="Email"            value={bd.email} />
              <DetailRow label="Gender"           value={bd.gender} />
              <DetailRow label="WhatsApp Updates" value={bd.whatsappUpdates ? "Yes" : "No"} />

              {/* C */}
              <SectionTitle>C. Address Details</SectionTitle>
              <DetailRow label="Pincode"       value={bd2.pincode} />
              <DetailRow label="Address Line 1" value={bd2.address1} />
              <DetailRow label="Address Line 2" value={bd2.address2} />

              {/* D */}
              {data?.isHouseProperty && (
                <>
                  <SectionTitle>D. House Property Income</SectionTitle>
                  <DetailRow label="Property Type"      value={hp.housePropertyType} />
                  <DetailRow label="Property Address"   value={hp.address} />
                  <DetailRow label="Estimated Rent"     value={hp.estimatedRent} />
                  <DetailRow label="Loan Taken"         value={hp.loanTaken} />
                  <DetailRow label="Interest on Loan"   value={hp.interestOnLoan} />
                  <DetailRow label="Property Tax Paid"  value={hp.propertyTaxPaid} />
                  <DetailRow label="Property Tax Amt"   value={hp.propertyTaxAmount} />
                </>
              )}

              {/* E */}
              <SectionTitle>E. Bank Details</SectionTitle>
              {bankRows.length === 0 ? (
                <p style={{ color: "#94a3b8", fontSize: 13 }}>No bank details provided.</p>
              ) : bankRows.map((bank, i) => (
                <div key={i} style={{
                  background: "#f0fdfa", borderRadius: 8, padding: "10px 14px",
                  marginBottom: 10, border: "0.5px solid #ccfbf1",
                }}>
                  <DetailRow label="Bank Name"      value={bank.bankName} />
                  <DetailRow label="IFSC Code"      value={bank.ifsc} />
                  <DetailRow label="Account Number" value={bank.accountNumber} />
                  <DetailRow label="Account Type"   value={bank.accountType} />
                </div>
              ))}

              {/* F */}
              <SectionTitle>F. Deduction Details</SectionTitle>
              <div style={{ fontWeight: 600, fontSize: 12, marginBottom: 6, color: "#0f766e" }}>Section 80C</div>
              {Object.entries(deduction80C).map(([k, v]) =>
                v ? <DetailRow key={k} label={k} value={v} /> : null
              )}
              {deductionOther?.otherInputs?.length > 0 && (
                <>
                  <div style={{ fontWeight: 600, fontSize: 12, margin: "10px 0 6px", color: "#0f766e" }}>
                    Other Deductions
                  </div>
                  {deductionOther.otherInputs.map((d, i) => (
                    <div key={i} style={{
                      background: "#f0fdfa", borderRadius: 8, padding: "8px 14px",
                      marginBottom: 8, border: "0.5px solid #ccfbf1",
                    }}>
                      <DetailRow label="Type"     value={d.type} />
                      <DetailRow label="Amount"   value={d.amount} />
                      <DetailRow label="Salary/DA" value={d.salaryDA} />
                    </div>
                  ))}
                </>
              )}

              {/* G */}
              <SectionTitle>G. Prepaid Taxes</SectionTitle>
              {["advanceTax","updatedReturnTax","tdsOtherThanSalary","tdsRentalIncome","taxCollectedAtSource"].map((key) => {
                const arr = prepaid[key] || data?.formData?.[key] || [];
                return arr.length > 0 ? (
                  <div key={key}>
                    <div style={{ fontWeight: 600, fontSize: 12, marginBottom: 6, color: "#0f766e" }}>
                      {key.replace(/([A-Z])/g, " $1").trim()}
                    </div>
                    {arr.map((itm, i) => (
                      <div key={i} style={{
                        background: "#f0fdfa", borderRadius: 8, padding: "8px 14px",
                        marginBottom: 8, border: "0.5px solid #ccfbf1",
                      }}>
                        {Object.entries(itm).map(([k, v]) => <DetailRow key={k} label={k} value={v} />)}
                      </div>
                    ))}
                  </div>
                ) : null;
              })}
              {!["advanceTax","updatedReturnTax","tdsOtherThanSalary","tdsRentalIncome","taxCollectedAtSource"]
                .some((k) => (prepaid[k]?.length || data?.formData?.[k]?.length)) && (
                <p style={{ color: "#94a3b8", fontSize: 13 }}>No prepaid tax data provided.</p>
              )}

              {/* H */}
              <SectionTitle>H. Extra / Filing Details</SectionTitle>
              <DetailRow label="Return Filing Type"   value={extra.returnFilingType} />
              <DetailRow label="Return Filed Status"  value={extra.returnFiledStatus || data?.formData?.returnFiledStatus} />
              <DetailRow label="ITR Filed Form"       value={extra.itrFiledForm} />
              <DetailRow label="Filing Date"          value={extra.filingDate} />
              <DetailRow label="Acknowledgment No."   value={extra.acknowledgmentNo} />
              <DetailRow label="Total Income"         value={extra.totalIncome} />
              <DetailRow label="Total Tax Payable"    value={extra.totalTaxPayable} />
              <DetailRow label="Refund Claimed"       value={extra.refundClaimed} />
              <DetailRow label="Refund Issued"        value={extra.refundIssued} />
              {extra.additionalIncome && Object.entries(extra.additionalIncome).map(([k, v]) =>
                v ? <DetailRow key={k} label={k.replace(/([A-Z])/g, " $1")} value={v} /> : null
              )}

              {/* I */}
              <SectionTitle>I. Income Sources</SectionTitle>
              <DetailRow label="Salary"        value={data?.isSalary        ? "Yes" : "No"} />
              <DetailRow label="House Property" value={data?.isHouseProperty ? "Yes" : "No"} />
              <DetailRow label="Profession"    value={data?.isProfession    ? "Yes" : "No"} />
              <DetailRow label="Capital Gain"  value={data?.isCapitalGain   ? "Yes" : "No"} />
              <DetailRow label="Other Source"  value={data?.isOtherSource   ? "Yes" : "No"} />
              <DetailRow label="Foreign Source" value={data?.isForeignSource ? "Yes" : "No"} />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
function ItrList() {
  const [list, setList]           = useState([]);
  const [filtered, setFiltered]   = useState([]);
  const [statics, setStatics]     = useState(null);
  const [showSkeleton, setShowSkeleton] = useState(false);

  const [searchKey, setSearchKey]       = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [sortOrder, setSortOrder]       = useState("newest");

  const [pageNo, setPageNo] = useState(1);
  const PAGE_SIZE = 10;

  const [viewId, setViewId]         = useState(null);
  const [updateItem, setUpdateItem] = useState(null);
  const [deleteItem, setDeleteItem] = useState(null);

  // Fetch
 const fetchList = useCallback(async () => {
  if (list.length === 0) setShowSkeleton(true);

  try {
    const res = await getItrRequestsServ();
    setList(res?.data?.data || []);
    setStatics(res?.data?.documentCount || null);
  } catch {
    toast.error("Failed to load ITR requests.");
  }

  setShowSkeleton(false);
}, [list.length]);

useEffect(() => {
  fetchList();
}, [fetchList]);

  // Filter + sort
  useEffect(() => {
    let result = [...list];
    const key  = searchKey.toLowerCase();
    if (key) result = result.filter((v) =>
      getFullName(v).toLowerCase().includes(key) || getPAN(v).toLowerCase().includes(key)
    );
    if (statusFilter) result = result.filter((v) => v?.status === statusFilter);
    result.sort((a, b) =>
      sortOrder === "newest"
        ? new Date(b.createdAt) - new Date(a.createdAt)
        : new Date(a.createdAt) - new Date(b.createdAt)
    );
    setFiltered(result);
    setPageNo(1);
  }, [list, searchKey, statusFilter, sortOrder]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated  = filtered.slice((pageNo - 1) * PAGE_SIZE, pageNo * PAGE_SIZE);

  const statsArr = [
    { title: "Total Requests", count: statics?.totalCount,      icon: "ti-file-invoice",  type: "total"    },
    { title: "Pending",        count: statics?.pendingCount,    icon: "ti-clock-pause",   type: "inactive" },
    { title: "Completed",      count: statics?.completedCount,  icon: "ti-circle-check",  type: "active"   },
    { title: "In Progress",    count: statics?.inProgressCount, icon: "ti-refresh",       type: "info"     },
  ];

  const TABLE_HEADERS = ["Sr","Applicant Name","PAN Number","Mobile","Email","Financial Year","Status","Created At","Actions"];

  return (
    <div className="main-wrapper main-wrapper-1">
      <div className="navbar-bg" />
      <Navbar />
      <Sidebar selectedMenu="ITR" selectedSubMenu="ITR Request" />

      <div className="main-content">
        <section className="section">
          <div className="fyt-page">

            {/* ── Page header ── */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 18 }}>
              <div>
                <h4 style={{ margin: 0, fontWeight: 600, color: "#134e4a", fontSize: 18 }}>ITR Requests</h4>
                <p style={{ margin: "4px 0 0", color: "#64748b", fontSize: 13 }}>
                  Manage all Income Tax Return requests
                </p>
              </div>
              <button
                onClick={() => exportCSV(filtered)}
                className="fyt-btn-add"
                style={{ borderRadius: 8 }}
              >
                <i className="ti ti-download" /> Export CSV
              </button>
            </div>

            {/* ── Stats ── */}
            <div className="fyt-stats-grid">
              {statsArr.map((s, i) => (
                <div className="fyt-stat-card" key={i}>
                  <div className={`fyt-stat-icon ${s.type}`}>
                    <i className={`ti ${s.icon}`} aria-hidden="true" />
                  </div>
                  <div>
                    <div className="fyt-stat-label">{s.title}</div>
                    <div className="fyt-stat-value">
                      {showSkeleton ? <Skeleton width={40} /> : (s.count ?? 0)}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* ── Main card ── */}
            <div className="fyt-card">

              {/* Toolbar */}
              <div className="fyt-toolbar">
                <span className="fyt-toolbar-title">All ITR Requests</span>
                <input
                  className="fyt-search"
                  placeholder="Search name or PAN…"
                  value={searchKey}
                  onChange={(e) => setSearchKey(e.target.value)}
                />
                <select
                  className="fyt-select"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="">All Statuses</option>
                  {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
                <select
                  className="fyt-select"
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                >
                  <option value="newest">Newest First</option>
                  <option value="oldest">Oldest First</option>
                </select>
                <span style={{ fontSize: 12, color: "#64748b", marginLeft: 4 }}>
                  {filtered.length} records
                </span>
              </div>

              {/* Table */}
              <div className="fyt-table-wrap">
                <table className="fyt-table">
                  <thead>
                    <tr>
                      {TABLE_HEADERS.map((h) => (
                        <th key={h}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {showSkeleton
                      ? [...Array(6)].map((_, i) => (
                          <tr key={i}>
                            {[...Array(9)].map((_, j) => (
                              <td key={j}><Skeleton height={16} /></td>
                            ))}
                          </tr>
                        ))
                      : paginated.length === 0
                      ? (
                          <tr>
                            <td colSpan={9} style={{ padding: 40, color: "#94a3b8" }}>
                              No ITR requests found.
                            </td>
                          </tr>
                        )
                      : paginated.map((v, i) => (
                          <tr key={v._id}>
                            <td>{(pageNo - 1) * PAGE_SIZE + i + 1}</td>
                            <td style={{ fontWeight: 500, color: "#134e4a" }}>{getFullName(v)}</td>
                            <td>
                              <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                                <span style={{ fontFamily: "monospace", fontSize: 12 }}>{getPAN(v)}</span>
                                {getPAN(v) !== "—" && (
                                  <button
                                    onClick={() => copyToClipboard(getPAN(v))}
                                    title="Copy PAN"
                                    style={{
                                      background: "none", border: "none", cursor: "pointer",
                                      color: "#14b8a6", fontSize: 13, padding: 0,
                                    }}
                                  >
                                    <i className="ti ti-copy" />
                                  </button>
                                )}
                              </span>
                            </td>
                            <td>{getPhone(v)}</td>
                            <td style={{ maxWidth: 160, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                              {getEmail(v)}
                            </td>
                            <td>{getFinYear(v)}</td>
                            <td><StatusBadge status={v?.status} /></td>
                            <td style={{ whiteSpace: "nowrap", color: "#64748b" }}>
                              {v?.createdAt ? moment(v.createdAt).format("DD MMM YYYY") : "—"}
                            </td>
                            <td style={{ whiteSpace: "nowrap" }}>
                              <button
                                className="fyt-btn-edit"
                                style={{ marginRight: 4 }}
                                onClick={() => setViewId(v._id)}
                              >
                                <i className="ti ti-eye" /> View
                              </button>
                              <button
                                className="fyt-btn-edit"
                                style={{ marginRight: 4, borderColor: "#99f6e4", color: "#0f766e" }}
                                onClick={() => setUpdateItem(v)}
                              >
                                <i className="ti ti-refresh" /> Status
                              </button>
                              <button
                                className="fyt-btn-delete"
                                onClick={() => setDeleteItem(v)}
                              >
                                <i className="ti ti-trash" /> Delete
                              </button>
                            </td>
                          </tr>
                        ))
                    }
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              {!showSkeleton && filtered.length > PAGE_SIZE && (
                <div className="fyt-pagination">
                  <span style={{ fontSize: 12, color: "#64748b", marginRight: "auto" }}>
                    {(pageNo - 1) * PAGE_SIZE + 1}–{Math.min(pageNo * PAGE_SIZE, filtered.length)} of {filtered.length}
                  </span>
                  <button
                    className={`fyt-page-btn${pageNo === 1 ? " disabled" : ""}`}
                    onClick={() => setPageNo((p) => Math.max(1, p - 1))}
                    disabled={pageNo === 1}
                    style={{ width: "auto", padding: "0 12px" }}
                  >
                    ← Prev
                  </button>
                  {[...Array(totalPages)].map((_, idx) => (
                    <button
                      key={idx}
                      className={`fyt-page-btn${pageNo === idx + 1 ? " current" : ""}`}
                      onClick={() => setPageNo(idx + 1)}
                    >
                      {idx + 1}
                    </button>
                  ))}
                  <button
                    className={`fyt-page-btn${pageNo === totalPages ? " disabled" : ""}`}
                    onClick={() => setPageNo((p) => Math.min(totalPages, p + 1))}
                    disabled={pageNo === totalPages}
                    style={{ width: "auto", padding: "0 12px" }}
                  >
                    Next →
                  </button>
                </div>
              )}

            </div>
          </div>
        </section>
      </div>
      <Footer />

      {/* Modals */}
      {viewId      && <ViewDetailsModal   itemId={viewId}   onClose={() => setViewId(null)} />}
      {updateItem  && <UpdateStatusModal  item={updateItem} onClose={() => setUpdateItem(null)} onUpdated={fetchList} />}
      {deleteItem  && <DeleteConfirmModal item={deleteItem} onClose={() => setDeleteItem(null)} onDeleted={fetchList} />}
    </div>
  );
}

export default ItrList;