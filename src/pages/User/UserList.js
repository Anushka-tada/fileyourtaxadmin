import React, { useEffect, useState, useCallback } from "react";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import moment from "moment";
import { getUserListServ, deleteUserServ } from "../../services/user.service";

// ─── Helpers ──────────────────────────────────────────────────────────────────
const getFullName = (u) =>
  [u?.firstName, u?.lastName].filter(Boolean).join(" ") || "—";

const getEmailVerifiedBadge = (isVerified) => (
  <span className={`fyt-badge ${isVerified ? "active" : "inactive"}`}>
    {isVerified ? "Verified" : "Unverified"}
  </span>
);

const exportCSV = (data) => {
  const headers = ["Sr No", "Name", "Phone", "Email", "Email Verified", "Profile Status", "Signed Up"];
  const rows = data.map((u, i) => [
    i + 1,
    getFullName(u),
    u?.phoneNumber ? `+${u.countryCode} ${u.phoneNumber}` : "—",
    u?.email || "—",
    u?.isEmailVerified ? "Yes" : "No",
    u?.profileStatus || "—",
    moment(u?.createdAt).format("DD MMM YYYY"),
  ]);
  const csv  = [headers, ...rows].map((r) => r.join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement("a");
  a.href = url; a.download = "users.csv"; a.click();
  URL.revokeObjectURL(url);
};

// ─── DeleteConfirmModal ───────────────────────────────────────────────────────
function DeleteConfirmModal({ user, onClose, onDeleted }) {
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    setLoading(true);
    try {
      const res = await deleteUserServ(user._id);
      if (res?.data?.statusCode === 200 || res?.data?.statusCode === "200") {
        toast.success("User deleted successfully!");
        onDeleted();
        onClose();
      } else {
        toast.error("Failed to delete user.");
      }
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
            Are you sure you want to delete the account for{" "}
            <strong style={{ color: "#134e4a" }}>{getFullName(user)}</strong>{" "}
            (<span style={{ fontFamily: "monospace" }}>{user?.email}</span>)?
            This action <strong>cannot be undone</strong>.
          </p>
          <div style={{ display: "flex", gap: 10 }}>
            <button
              onClick={onClose}
              style={{
                flex: 1, height: 40, borderRadius: 8,
                border: "0.5px solid #ccfbf1",
                background: "#f0fdfa", color: "#0f766e",
                fontWeight: 500, fontSize: 13, cursor: "pointer",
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

// ─── Avatar initials ──────────────────────────────────────────────────────────
function Avatar({ user }) {
  const initials =
    ((user?.firstName?.[0] || "") + (user?.lastName?.[0] || "")).toUpperCase() || "?";
  return (
    <div style={{
      width: 32, height: 32, borderRadius: "50%",
      background: "linear-gradient(135deg, #14b8a6, #0f766e)",
      color: "#fff", fontWeight: 700, fontSize: 12,
      display: "inline-flex", alignItems: "center", justifyContent: "center",
      flexShrink: 0, letterSpacing: 0.5,
    }}>
      {initials}
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
function UserList() {
  const [list, setList]               = useState([]);
  const [filtered, setFiltered]       = useState([]);
  const [showSkeleton, setShowSkeleton] = useState(false);

  const [searchKey, setSearchKey]     = useState("");
  const [sortOrder, setSortOrder]     = useState("newest");
  const [verifiedFilter, setVerifiedFilter] = useState("");

  const [pageNo, setPageNo]           = useState(1);
  const PAGE_SIZE = 10;

  const [deleteUser, setDeleteUser]   = useState(null);

  // ── Fetch ──
 const fetchList = useCallback(async () => {
  if (list?.length === 0) setShowSkeleton(true);

  try {
    const res = await getUserListServ();
    setList(res?.data?.data || []);
  } catch {
    toast.error("Failed to load users.");
  }

  setShowSkeleton(false);
}, [list?.length]);

  useEffect(() => { fetchList(); }, [fetchList]);

  // ── Filter + Sort ──
  useEffect(() => {
    let result = [...list];
    const key  = searchKey.toLowerCase();
    if (key) result = result.filter((u) =>
      getFullName(u).toLowerCase().includes(key) ||
      (u?.email || "").toLowerCase().includes(key) ||
      (u?.phoneNumber || "").includes(key)
    );
    if (verifiedFilter !== "") {
      const isVerified = verifiedFilter === "true";
      result = result.filter((u) => u?.isEmailVerified === isVerified);
    }
    result.sort((a, b) =>
      sortOrder === "newest"
        ? new Date(b.createdAt) - new Date(a.createdAt)
        : new Date(a.createdAt) - new Date(b.createdAt)
    );
    setFiltered(result);
    setPageNo(1);
  }, [list, searchKey, sortOrder, verifiedFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated  = filtered.slice((pageNo - 1) * PAGE_SIZE, pageNo * PAGE_SIZE);

  // ── Stats ──
  const totalUsers     = list?.length;
  const verifiedUsers  = list?.filter((u) => u?.isEmailVerified).length;
  const completedUsers = list?.filter((u) => u?.profileStatus === "completed").length;
  const todayUsers     = list?.filter((u) =>
    moment(u?.createdAt).isSame(moment(), "day")
  ).length;

  const statsArr = [
    { title: "Total Users",       count: totalUsers,     icon: "ti-users",         type: "total"    },
    { title: "Email Verified",    count: verifiedUsers,  icon: "ti-circle-check",  type: "active"   },
    { title: "Profile Completed", count: completedUsers, icon: "ti-user-check",    type: "info"     },
    { title: "Joined Today",      count: todayUsers,     icon: "ti-user-plus",     type: "inactive" },
  ];

  const TABLE_HEADERS = ["#", "User", "Phone", "Email", "Email Status", "Signed Up", "Actions"];

  return (
    <div className="main-wrapper main-wrapper-1">
      <div className="navbar-bg" />
      <Navbar />
      <Sidebar selectedMenu="Users" selectedSubMenu="User List" />

      <div className="main-content">
        <section className="section">
          <div className="fyt-page">

            {/* ── Page Header ── */}
            <div style={{
              display: "flex", justifyContent: "space-between",
              alignItems: "flex-start", marginBottom: 18,
            }}>
              <div>
                <h4 style={{ margin: 0, fontWeight: 600, color: "#134e4a", fontSize: 18 }}>
                  User Management
                </h4>
                <p style={{ margin: "4px 0 0", color: "#64748b", fontSize: 13 }}>
                  View and manage all registered users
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
                      {showSkeleton ? <Skeleton width={40} /> : s.count}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* ── Main Card ── */}
            <div className="fyt-card">

              {/* Toolbar */}
              <div className="fyt-toolbar">
                <span className="fyt-toolbar-title">All Users</span>
                <input
                  className="fyt-search"
                  placeholder="Search name, email or phone…"
                  value={searchKey}
                  onChange={(e) => setSearchKey(e.target.value)}
                />
                <select
                  className="fyt-select"
                  value={verifiedFilter}
                  onChange={(e) => setVerifiedFilter(e.target.value)}
                >
                  <option value="">All Email Status</option>
                  <option value="true">Verified</option>
                  <option value="false">Unverified</option>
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
                            {[...Array(7)].map((_, j) => (
                              <td key={j}><Skeleton height={16} /></td>
                            ))}
                          </tr>
                        ))
                      : paginated.length === 0
                      ? (
                          <tr>
                            <td colSpan={7} style={{ padding: 40, color: "#94a3b8" }}>
                              No users found.
                            </td>
                          </tr>
                        )
                      : paginated.map((u, i) => (
                          <tr key={u._id}>
                            {/* # */}
                            <td style={{ color: "#94a3b8", fontSize: 12 }}>
                              {(pageNo - 1) * PAGE_SIZE + i + 1}
                            </td>

                            {/* User */}
                            <td>
                              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                                <Avatar user={u} />
                                <div>
                                  <div style={{ fontWeight: 600, color: "#134e4a", fontSize: 13 }}>
                                    {getFullName(u)}
                                  </div>
                                  <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 1 }}>
                                    {u?.profileStatus === "completed"
                                      ? "Profile Complete"
                                      : "Profile Incomplete"}
                                  </div>
                                </div>
                              </div>
                            </td>

                            {/* Phone */}
                            <td style={{ fontFamily: "monospace", fontSize: 12, color: "#334155" }}>
                              {u?.phoneNumber
                                ? `+${u.countryCode || "91"} ${u.phoneNumber}`
                                : "—"}
                            </td>

                            {/* Email */}
                            <td style={{
                              maxWidth: 180, overflow: "hidden",
                              textOverflow: "ellipsis", whiteSpace: "nowrap",
                              fontSize: 13, color: "#475569",
                            }}>
                              {u?.email || "—"}
                            </td>

                            {/* Email Verified */}
                            <td>
                              {getEmailVerifiedBadge(u?.isEmailVerified)}
                            </td>

                            {/* Signed Up */}
                            <td style={{ whiteSpace: "nowrap", color: "#64748b", fontSize: 12 }}>
                              {u?.createdAt
                                ? moment(u.createdAt).format("DD MMM YYYY")
                                : "—"}
                            </td>

                            {/* Actions */}
                            <td style={{ whiteSpace: "nowrap" }}>
                              <button
                                className="fyt-btn-delete"
                                onClick={() => setDeleteUser(u)}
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

      {/* Delete Modal */}
      {deleteUser && (
        <DeleteConfirmModal
          user={deleteUser}
          onClose={() => setDeleteUser(null)}
          onDeleted={fetchList}
        />
      )}
    </div>
  );
}

export default UserList;