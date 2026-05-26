import React, { useEffect, useState ,  useCallback } from "react";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import moment from "moment";
import {
  getAllInquiryServ,
  deleteInquiryServ,
} from "../../services/inquiry.service";


/* ─── View Modal ────────────────────────────────────────────── */
function ViewModal({ inquiry, onClose }) {
  if (!inquiry) return null;

  const rows = [
    ["Name",           inquiry.name],
    ["Phone",          inquiry.phone],
    ["Email",          inquiry.email || "—"],
    ["Service Type",   inquiry.serviceType],
    ["Filing Status",  inquiry.filingStatus || "—"],
    ["Income Range",   inquiry.incomeRange  || "—"],
    ["Received On",    inquiry.createdAt ? moment(inquiry.createdAt).format("DD MMM YYYY, hh:mm A") : "—"],
  ];

  return (
    <div style={ms.overlay} onClick={onClose}>
      <div style={ms.box} onClick={(e) => e.stopPropagation()}>
        <div style={ms.header}>
          <span style={ms.headerTitle}>Enquiry Details</span>
          <button style={ms.closeBtn} onClick={onClose}>✕</button>
        </div>

        {/* Avatar + name hero */}
        <div style={ms.hero}>
          <div style={ms.avatar}>
            {inquiry.name?.slice(0, 2).toUpperCase()}
          </div>
          <div>
            <div style={ms.heroName}>{inquiry.name}</div>
            <div style={ms.heroPh}>{inquiry.phone}</div>
          </div>
        </div>

        <div style={ms.grid}>
          {rows.map(([label, val]) => (
            <div key={label} style={ms.row}>
              <span style={ms.label}>{label}</span>
              <span style={ms.val}>{val}</span>
            </div>
          ))}
        </div>

        <button style={ms.doneBtn} onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

/* ─── Delete Confirm Modal ──────────────────────────────────── */
function DeleteModal({ inquiry, onConfirm, onClose, loading }) {
  if (!inquiry) return null;
  return (
    <div style={ms.overlay} onClick={onClose}>
      <div style={{ ...ms.box, maxWidth: 420 }} onClick={(e) => e.stopPropagation()}>
        <div style={ms.header}>
          <span style={ms.headerTitle}>Delete Enquiry</span>
          <button style={ms.closeBtn} onClick={onClose}>✕</button>
        </div>
        <div style={{ padding: "28px 24px", textAlign: "center" }}>
          <div style={{ fontSize: 44, marginBottom: 12 }}>🗑️</div>
          <p style={{ fontSize: 15, color: "#374151", marginBottom: 6 }}>
            Are you sure you want to delete the enquiry from
          </p>
          <p style={{ fontWeight: 700, fontSize: 16, color: "#111827", marginBottom: 20 }}>
            {inquiry.name}?
          </p>
          <p style={{ fontSize: 13, color: "#9ca3af", marginBottom: 24 }}>
            This action cannot be undone.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
            <button style={ms.cancelBtn} onClick={onClose}>Cancel</button>
            <button
              style={{ ...ms.deleteConfirmBtn, opacity: loading ? 0.7 : 1 }}
              onClick={onConfirm}
              disabled={loading}
            >
              {loading ? "Deleting..." : "Yes, Delete"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Main Page ─────────────────────────────────────────────── */
function ManageInquiry() {
  const [list,         setList]         = useState([]);
  const [filteredList, setFilteredList] = useState([]);
  const [showSkeleton, setShowSkeleton] = useState(false);
  const [viewItem,     setViewItem]     = useState(null);
  const [deleteItem,   setDeleteItem]   = useState(null);
  const [deleteLoading,setDeleteLoading]= useState(false);
  const [toast,        setToast]        = useState(null); // { msg, type }

  const [payload, setPayload] = useState({
    searchKey:   "",
    sortByField: "",
  });

  /* ── helpers ── */
  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  /* ── fetch ── */
const fetchList = useCallback(async () => {
  if (list?.length === 0) setShowSkeleton(true);

  try {
    const res = await getAllInquiryServ();
    const data = res?.data?.data || [];
    setList(data);
    setFilteredList(data);
  } catch {
    showToast("Failed to fetch enquiries.", "error");
  }

  setShowSkeleton(false);
}, [list?.length]);

useEffect(() => {
  fetchList();
}, [fetchList]);



  /* ── client-side filter / sort ── */
  useEffect(() => {
    let data = [...list];
    const key = payload.searchKey.toLowerCase();

    if (key) {
      data = data.filter(
        (v) =>
          v?.name?.toLowerCase().includes(key) ||
          v?.phone?.includes(key) ||
          v?.email?.toLowerCase().includes(key) ||
          v?.serviceType?.toLowerCase().includes(key)
      );
    }
    if (payload.sortByField === "name") {
      data.sort((a, b) => a.name?.localeCompare(b.name));
    } else if (payload.sortByField === "createdAt") {
      data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    setFilteredList(data);
  }, [payload, list]);

  /* ── delete ── */
  const handleDelete = async () => {
    setDeleteLoading(true);
    try {
      await deleteInquiryServ(deleteItem._id);
      setList((prev) => prev.filter((v) => v._id !== deleteItem._id));
      showToast("Enquiry deleted successfully.");
    } catch {
      showToast("Failed to delete enquiry.", "error");
    }
    setDeleteLoading(false);
    setDeleteItem(null);
  };

  /* ── stats ── */
  const staticsArr = [
    {
      title: "Total Enquiries",
      count: list?.length,
      icon:  "ti-message",
      type:  "total",
    },
    {
      title: "This Month",
      count: list.filter((v) =>
        moment(v?.createdAt).month() === moment().month() &&
        moment(v?.createdAt).year()  === moment().year()
      ).length,
      icon: "ti-calendar",
      type: "active",
    },
    {
      title: "Today",
      count: list.filter((v) =>
        moment(v?.createdAt).isSame(moment(), "day")
      ).length,
      icon: "ti-clock",
      type: "inactive",
    },
  ];

  /* ─────────────────────────────── RENDER ── */
  return (
    <div className="main-wrapper main-wrapper-1">
      <div className="navbar-bg" />
      <Navbar />
      <Sidebar selectedMenu="Support" selectedSubMenu="Manage Inquiry" />

      {/* Toast */}
      {toast && (
        <div style={{
          ...ts.toast,
          background: toast.type === "error" ? "#fee2e2" : "#f0fdf4",
          color:      toast.type === "error" ? "#b91c1c" : "#15803d",
          border:     `1px solid ${toast.type === "error" ? "#fecaca" : "#bbf7d0"}`,
        }}>
          {toast.type === "error" ? "❌" : "✅"} {toast.msg}
        </div>
      )}

      <div className="main-content">
        <section className="section">
          <div className="fyt-page">

            {/* ── Stats ── */}
            <div className="fyt-stats-grid">
              {staticsArr.map((s, i) => (
                <div className="fyt-stat-card" key={i}>
                  <div className={`fyt-stat-icon ${s.type}`}>
                    <i className={`ti ${s.icon}`} aria-hidden="true" />
                  </div>
                  <div>
                    <div className="fyt-stat-label">{s.title}</div>
                    <div className="fyt-stat-value">{s.count ?? "—"}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* ── Table Card ── */}
            <div className="fyt-card">
              <div className="fyt-toolbar">
                <span className="fyt-toolbar-title">Enquiry Management</span>

                <input
                  className="fyt-search"
                  placeholder="Search name, phone, service..."
                  onChange={(e) =>
                    setPayload((p) => ({ ...p, searchKey: e.target.value }))
                  }
                />

                <select
                  className="fyt-select"
                  onChange={(e) =>
                    setPayload((p) => ({ ...p, sortByField: e.target.value }))
                  }
                >
                  <option value="">Sort by</option>
                  <option value="name">A to Z</option>
                  <option value="createdAt">Newest first</option>
                </select>
              </div>

              <div className="fyt-table-wrap">
                <table className="fyt-table">
                  <thead>
                    <tr>
                      <th style={{ width: "5%" }}>#</th>
                      <th style={{ width: "8%" }}>Avatar</th>
                      <th style={{ width: "14%" }}>Name</th>
                      <th style={{ width: "12%" }}>Phone</th>
                      <th style={{ width: "14%" }}>Service Type</th>
                      <th style={{ width: "12%" }}>Filing Status</th>
                      <th style={{ width: "12%" }}>Income Range</th>
                      <th style={{ width: "11%" }}>Date</th>
                      <th style={{ width: "10%" }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {showSkeleton
                      ? [1,2,3,4,5].map((_, i) => (
                          <tr key={i}>
                            {[30,40,100,90,110,90,80,80,80,70].map((w, j) => (
                              <td key={j}>
                                <Skeleton width={w} height={j===1?34:18} borderRadius={j===1?17:4} />
                              </td>
                            ))}
                          </tr>
                        ))
                      : filteredList.map((v, i) => {
                          return (
                            <tr key={v._id}>
                              <td style={{ color: "#9ca3af", fontSize: 13 }}>{i + 1}</td>

                              {/* Avatar */}
                              <td>
                                <div className="fyt-avatar">
                                  {v?.name?.slice(0, 2).toUpperCase()}
                                </div>
                              </td>

                              <td style={{ fontWeight: 500 }}>{v.name}</td>
                              <td>{v.phone}</td>

                              {/* Service badge */}
                              <td>
                                <span style={ts.serviceBadge}>{v.serviceType}</span>
                              </td>

                              <td style={{ color: "#6b7280", fontSize: 13 }}>
                                {v.filingStatus || "—"}
                              </td>

                              <td style={{ color: "#6b7280", fontSize: 13 }}>
                                {v.incomeRange || "—"}
                              </td>

                              <td style={{ fontSize: 13, color: "#6b7280" }}>
                                {v.createdAt
                                  ? moment(v.createdAt).format("DD MMM YYYY")
                                  : "—"}
                              </td>

                              {/* Actions */}
                              <td>
                                <div style={ts.actionRow}>
                                  <button
                                    title="View Details"
                                    style={ts.viewBtn}
                                    onClick={() => setViewItem(v)}
                                  >
                                    <i className="ti ti-eye" />
                                  </button>
                                  <button
                                    title="Delete"
                                    style={ts.delBtn}
                                    onClick={() => setDeleteItem(v)}
                                  >
                                    <i className="ti ti-trash" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        })}

                    {!showSkeleton && filteredList?.length === 0 && (
                      <tr>
                        <td colSpan={9} style={ts.empty}>
                          No enquiries found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Row count */}
              {!showSkeleton && filteredList?.length > 0 && (
                <div style={ts.rowCount}>
                  Showing <strong>{filteredList?.length}</strong> of <strong>{list?.length}</strong> enquiries
                </div>
              )}
            </div>
          </div>
        </section>
      </div>

      <Footer />

      {/* Modals */}
      <ViewModal   inquiry={viewItem}   onClose={() => setViewItem(null)} />
      <DeleteModal
        inquiry={deleteItem}
        onClose={() => setDeleteItem(null)}
        onConfirm={handleDelete}
        loading={deleteLoading}
      />
    </div>
  );
}

export default ManageInquiry;

/* ─── Inline styles ─────────────────────────────────────────── */
const PRIMARY = "rgb(20, 64, 71)";

const ts = {
  toast: {
    position: "fixed", top: 20, right: 20, zIndex: 99999,
    padding: "12px 20px", borderRadius: 10, fontSize: 14,
    fontWeight: 500, boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  },
  serviceBadge: {
    display: "inline-block", background: "rgb(238,247,249)",
    color: PRIMARY, borderRadius: 20, padding: "2px 10px",
    fontSize: 12, fontWeight: 600, whiteSpace: "nowrap",
  },
  actionRow: { display: "flex", gap: 8, alignItems: "center" },
  viewBtn: {
    background: "rgb(238,247,249)", color: PRIMARY,
    border: "none", borderRadius: 8, width: 32, height: 32,
    display: "flex", alignItems: "center", justifyContent: "center",
    cursor: "pointer", fontSize: 16,
  },
  delBtn: {
    background: "#fee2e2", color: "#b91c1c",
    border: "none", borderRadius: 8, width: 32, height: 32,
    display: "flex", alignItems: "center", justifyContent: "center",
    cursor: "pointer", fontSize: 16,
  },
  empty: { textAlign: "center", padding: "40px 0", color: "#aaa", fontSize: 14 },
  rowCount: { padding: "12px 20px", fontSize: 13, color: "#6b7280", borderTop: "1px solid #f3f4f6" },
};

/* ─── Modal styles ──────────────────────────────────────────── */
const ms = {
  overlay: {
    position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)",
    display: "flex", alignItems: "center", justifyContent: "center",
    zIndex: 9999, padding: 16,
  },
  box: {
    background: "#fff", borderRadius: 16, width: "100%", maxWidth: 560,
    boxShadow: "0 20px 60px rgba(0,0,0,0.2)", overflow: "hidden",
  },
  header: {
    display: "flex", justifyContent: "space-between", alignItems: "center",
    padding: "18px 24px", borderBottom: "1px solid #f3f4f6",
    background: PRIMARY,
  },
  headerTitle: { fontWeight: 700, fontSize: 16, color: "#fff" },
  closeBtn: {
    background: "rgba(255,255,255,0.15)", border: "none", color: "#fff",
    borderRadius: 8, width: 30, height: 30, cursor: "pointer", fontSize: 16,
    display: "flex", alignItems: "center", justifyContent: "center",
  },
  hero: {
    display: "flex", alignItems: "center", gap: 16,
    padding: "20px 24px", background: "rgb(238,247,249)",
    borderBottom: "1px solid #e5f0f2",
  },
  avatar: {
    width: 52, height: 52, borderRadius: "50%",
    background: PRIMARY, color: "#fff",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontWeight: 700, fontSize: 18, flexShrink: 0,
  },
  heroName: { fontWeight: 700, fontSize: 16, color: "#111827" },
  heroPh:   { fontSize: 13, color: "#6b7280", marginTop: 2 },
  grid: { padding: "16px 24px", display: "flex", flexDirection: "column", gap: 0 },
  row: {
    display: "flex", justifyContent: "space-between",
    padding: "10px 0", borderBottom: "1px solid #f9fafb",
    fontSize: 14,
  },
  label: { color: "#9ca3af", fontWeight: 500 },
  val:   { color: "#111827", fontWeight: 600, textAlign: "right", maxWidth: "60%" },
  doneBtn: {
    display: "block", margin: "16px 24px 20px", width: "calc(100% - 48px)",
    padding: "11px", background: PRIMARY, color: "#fff",
    border: "none", borderRadius: 10, fontWeight: 700, fontSize: 15,
    cursor: "pointer",
  },
  cancelBtn: {
    padding: "10px 28px", borderRadius: 10, border: "1px solid #e5e7eb",
    background: "#fff", cursor: "pointer", fontSize: 14, fontWeight: 600,
  },
  deleteConfirmBtn: {
    padding: "10px 28px", borderRadius: 10, border: "none",
    background: "#dc2626", color: "#fff", cursor: "pointer",
    fontSize: 14, fontWeight: 700,
  },
};