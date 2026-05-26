// import React, { useEffect, useState } from "react";
// import Sidebar from "../../components/Sidebar";
// import Navbar from "../../components/Navbar";
// import Footer from "../../components/Footer";
// import { dashboardDetailsServ } from "../../services/user.service";
// import { updateSupportDetailsServ } from "../../services/support.service";
// import Skeleton from "react-loading-skeleton";
// import "react-loading-skeleton/dist/skeleton.css";
// import { toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import moment from "moment";

// function MainDashboard() {
//   const [details, setDetails] = useState(null);
//   const [formData, setFormData]=useState({
//     convenienceFee:details?.support?.convenienceFee,
//     _id:details?.support?._id
//   })
//   const handleDashboardFunc = async () => {
//     try {
//       let response = await dashboardDetailsServ();
//       setDetails(response?.data?.data);
//       setFormData({
//         convenienceFee: response?.data?.data?.support?.convenienceFee,
//         _id:response?.data?.data?.support?._id
//       })
      
//     } catch (error) {}
//   };
//   useEffect(() => {
//     handleDashboardFunc();
//   }, []);
//   const staticsArr = [
//     {
//       image:"https://cdn-icons-png.flaticon.com/128/6897/6897134.png",
//       mainLable:"ITR Requests",
//       mainLableCount:12,
//       activeLable:"Complete Data",
//       activeCount:12,
//       inActiveLabel:"Incomplete Data",
//       inActiveCount:2,
//     },
//   ];
//   const [btnLoader, setBtnLoader] = useState(false);
  
//   const handleSupportUpdateDetails = async () => {
//       setBtnLoader(true);
//       try {
//         const response = await updateSupportDetailsServ(formData);
//         if (response?.data?.statusCode === 200) {
//           toast.success(response.data.message);
//           handleDashboardFunc()
//         }
//       } catch (error) {
//         toast.error(error?.response?.data?.message || "Internal Server Error");
//       }
//       setBtnLoader(false);
//     };
//   return (
//     <div className="main-wrapper main-wrapper-1">
//       <div className="navbar-bg" />
//       <Navbar />
//       <Sidebar selectedMenu="Dashboard" selectedSubMenu="Main Dashboard" />
//       {/* Main Content */}
//       <div className="main-content">
//         <section className="section">
//           <div className="row">
//             {staticsArr?.map((v, i) => {
//               return (
//                 <div className="col-lg-4 col-md-4 col-sm-12 mb-4">
//                   <div className="shadow  p-3 rounded" style={{ background: "white" }}>
//                     <div className="d-flex align-items-center">
//                       <img src={v?.image} style={{ height: "40px" , opacity:"0.5"}} />
//                       <div className="ml-4">
//                         <h6 className="mb-0" style={{ fontWeight: "500" }}>
//                           <span style={{ fontSize: "25px", fontWeight: "400" }}>{v?.mainLableCount}</span> {v?.mainLable}
//                         </h6>
//                       </div>
//                     </div>
//                     <div className="row mt-3">
//                       <div className="col-6">
//                         <h6 className="mb-0 text-success">
//                           {v?.activeLable} : <span style={{ fontWeight: "400", fontSize: "18px" }}>{v?.activeCount}</span>
//                         </h6>
//                       </div>
//                       <div className="col-6">
//                         <h6 className="mb-0 text-warning">
//                           {v?.inActiveLabel} : <span style={{ fontWeight: "400", fontSize: "18px" }}>{v?.inActiveCount}</span>
//                         </h6>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//           {/* <div className="row">
//             <div className="col-7">
//               <div className=" rounded shadow-sm p-4">
//                 <h5>Last 15 day bookings</h5>
//                 <div className="d-flex justify-content-between">
//                   {details?.last15DaysBookings?.map((v, i) => {
//                     return (
//                       <div
//                         className="border d-flex align-items-end shadow-sm"
//                         style={{
//                           height: "300px",
//                           width: "6%",
//                           borderRadius: "12px",
//                           display: "flex",
//                           justifyContent: "center",
//                         }}
//                         key={i}
//                       >
//                         <div
//                           style={{
//                             height: v?.noOfBookings * 30 + "px",
//                             width: "100%",
//                             background: "#139F01",
//                             borderRadius: "12px",
//                             display: "flex",
//                             alignItems: "center",
//                             justifyContent: "center",
//                             position: "relative",
//                           }}
//                         >
//                           <span
//                             style={{
//                               fontSize: "12px",
//                               writingMode: "vertical-rl",
//                               textAlign: "center",
//                               transform: "rotate(180deg)",
//                               whiteSpace: "nowrap",
//                               position: "absolute",
//                               left: "50%",
//                               // top: "50%",
//                               bottom:"120px",
//                               transform: "translate(-50%, -50%) rotate(180deg)", 
//                             }}
//                           >
//                             {v?.date}, Bookings : {v?.noOfBookings}
//                           </span>
//                         </div>
//                       </div>
//                     );
//                   })}
//                 </div>
//               </div>
//             </div>
//             <div className="col-5 ">
//               <div className="p-3 shadow-sm">
//                 <h6>Convenience Fee</h6>
//                 <div className="d-flex align-items-center  ">
//                   <input className="form-control" value={formData?.convenienceFee} onChange={(e)=>setFormData({...formData, convenienceFee:e.target.value})}/>
//                   <span style={{ position: "relative", left: "-20px" }}>%</span>
//                   {btnLoader ? <button className="btn btn-primary ml-2" style={{opacity:"0.5"}}>Updating ...</button>:
//                   <button className="btn btn-primary ml-2" onClick={handleSupportUpdateDetails}>Update</button>}
                  
//                 </div>
//               </div>
//             </div>
//           </div> */}
//         </section>
//       </div>
//       <Footer />
//     </div>
//   );
// }

// export default MainDashboard;








import React, { useEffect, useState , useCallback } from "react";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { dashboardDetailsServ, getUserListServ } from "../../services/user.service";
import { updateSupportDetailsServ } from "../../services/support.service";
import { getItrRequestsServ } from "../../services/itr.service";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import moment from "moment";

function MainDashboard() {
  const [details, setDetails]           = useState(null);
  const [itrStats, setItrStats]         = useState(null);
  const [userStats, setUserStats]       = useState(null);   // ← from getUserListServ
  const [showSkelton, setShowSkelton]   = useState(false);
  const [formData, setFormData]         = useState({ convenienceFee: "", _id: "" });
  const [btnLoader, setBtnLoader]       = useState(false);
  const [showFeeModal, setShowFeeModal] = useState(false);

  // ── Fetch dashboard details (convenience fee, vendor count etc.) ─────────────
 const handleDashboardFunc = useCallback(async () => {
  if (!details) setShowSkelton(true);

  // try {
  //   const response = await dashboardDetailsServ();
  //   const data = response?.data?.data;

  //   setDetails(data);

  //   setFormData({
  //     convenienceFee: data?.support?.convenienceFee ?? "",
  //     _id: data?.support?._id ?? "",
  //   });
  // } catch (error) {
  //   toast.error("Failed to load dashboard.");
  // }

  setShowSkelton(false);
}, [details]);

  // ── Fetch user list → compute user stats ────────────────────────────────────
 const handleUserStatsFunc = useCallback(async () => {
  try {
    const response = await getUserListServ();
    const users = response?.data?.data || [];

    const total = users.length;
    const verified = users.filter((u) => u?.isEmailVerified).length;
    const unverified = total - verified;
    const completed = users.filter(
      (u) => u?.profileStatus === "completed"
    ).length;
    const incompleted = total - completed;

    const joinedToday = users.filter((u) =>
      moment(u?.createdAt).isSame(moment(), "day")
    ).length;

    setUserStats({
      total,
      verified,
      unverified,
      completed,
      incompleted,
      joinedToday,
    });
  } catch (error) {
    toast.error("Failed to load users.");
  }
}, []);

  // ── Fetch ITR requests & compute stats ───────────────────────────────────────
 const handleItrStatsFunc = useCallback(async () => {
  try {
    const response = await getItrRequestsServ();

    const data = response?.data?.data || [];
    const docCount = response?.data?.documentCount || {};

    const pending = data.filter((v) => v?.status === "Pending").length;
    const inReview = data.filter((v) => v?.status === "In Review").length;
    const completed = data.filter((v) => v?.status === "Completed").length;
    const rejected = data.filter((v) => v?.status === "Rejected").length;

    const complete = data.filter(
      (v) => v?.basicDetails?.firstName || v?.formData?.firstName
    ).length;

    const incomplete = data.length - complete;

    setItrStats({
      total: docCount.totalCount ?? data.length,
      pending: docCount.pendingCount ?? pending,
      completed: docCount.completedCount ?? completed,
      inProgress: docCount.inProgressCount ?? inReview,
      rejected,
      complete,
      incomplete,
      last15: buildLast15(data),
    });
  } catch (error) {
    toast.error("Failed to load ITR stats.");
  }
}, []);

  // Build last-15-days bar data from ITR list
  const buildLast15 = (data) => {
    const map = {};
    const today = moment();
    for (let i = 14; i >= 0; i--) {
      const d = today.clone().subtract(i, "days").format("YYYY-MM-DD");
      map[d] = 0;
    }
    data.forEach((v) => {
      const d = moment(v?.createdAt).format("YYYY-MM-DD");
      if (map[d] !== undefined) map[d]++;
    });
    return Object.entries(map).map(([date, count]) => ({ date, count }));
  };

 useEffect(() => {
  handleDashboardFunc();
  handleUserStatsFunc();
  handleItrStatsFunc();
}, [
  handleDashboardFunc,
  handleUserStatsFunc,
  handleItrStatsFunc,
]);

  // ── Convenience fee update ───────────────────────────────────────────────────
  const handleSupportUpdateDetails = async () => {
    setBtnLoader(true);
    try {
      const response = await updateSupportDetailsServ(formData);
      if (response?.data?.statusCode === 200) {
        toast.success(response.data.message);
        setShowFeeModal(false);
        handleDashboardFunc();
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Internal Server Error");
    }
    setBtnLoader(false);
  };

  // ── Top stat cards ────────────────────────────────────────────────────────────
  const topStats = [
    {
      title: "Total Users",
      count: userStats?.total ?? "—",          // ← from getUserListServ
      icon:  "ti-users",
      type:  "total",
    },
   
    {
      title: "Total ITR Requests",
      count: itrStats?.total ?? "—",
      icon:  "ti-file-invoice",
      type:  "inactive",
    },
    
  ];

  // ── Breakdown cards ───────────────────────────────────────────────────────────
  const itrBreakdownCards = [
    {
      title:     "ITR Requests",
      mainCount: itrStats?.total ?? "—",
      icon:      "ti-file-invoice",
      rows: [
        { label: "Complete Data",   count: itrStats?.complete   ?? "—", color: "#16a34a", bg: "#dcfce7" },
        { label: "Incomplete Data", count: itrStats?.incomplete ?? "—", color: "#d97706", bg: "#fef9c3" },
      ],
    },
    {
      title:     "ITR Status",
      mainCount: itrStats?.total ?? "—",
      icon:      "ti-chart-pie",
      rows: [
        { label: "Pending",     count: itrStats?.pending    ?? "—", color: "#d97706", bg: "#fef9c3" },
        { label: "In Progress", count: itrStats?.inProgress ?? "—", color: "#075985", bg: "#e0f2fe" },
        { label: "Completed",   count: itrStats?.completed  ?? "—", color: "#16a34a", bg: "#dcfce7" },
        { label: "Rejected",    count: itrStats?.rejected   ?? "—", color: "#dc2626", bg: "#fee2e2" },
      ],
    },
    {
      // ← user data now from getUserListServ
      title:     "Users",
      mainCount: userStats?.total ?? "—",
      icon:      "ti-users",
      rows: [
        { label: "Email Verified",    count: userStats?.verified   ?? "—", color: "#16a34a", bg: "#dcfce7" },
        { label: "Unverified",        count: userStats?.unverified ?? "—", color: "#dc2626", bg: "#fee2e2" },
        { label: "Profile Completed", count: userStats?.completed  ?? "—", color: "#0f766e", bg: "#f0fdfa" },
        { label: "Joined Today",      count: userStats?.joinedToday ?? "—", color: "#075985", bg: "#e0f2fe" },
      ],
    },
  ];

  // ── Bar chart ─────────────────────────────────────────────────────────────────
  const barData  = itrStats?.last15 ?? [];
  const maxCount = Math.max(...barData.map((v) => v.count), 1);

  return (
    <div className="main-wrapper main-wrapper-1">
      <div className="navbar-bg" />
      <Navbar />
      <Sidebar selectedMenu="Dashboard" selectedSubMenu="Main Dashboard" />

      <div className="main-content">
        <section className="section">
          <div className="fyt-page">

            {/* ── Page header ── */}
            <div style={{ marginBottom: 20 }}>
              <h4 style={{ margin: 0, fontWeight: 600, color: "#134e4a", fontSize: 18 }}>
                Dashboard
              </h4>
              <p style={{ margin: "4px 0 0", color: "#64748b", fontSize: 13 }}>
                Overview of all platform activity
              </p>
            </div>

            {/* ── Top Stats ── */}
            <div className="fyt-stats-grid">
              {topStats.map((s, i) =>
                showSkelton ? (
                  <div className="fyt-stat-card" key={i}>
                    <Skeleton circle width={44} height={44} />
                    <div style={{ flex: 1 }}>
                      <Skeleton width={80} height={14} />
                      <Skeleton width={50} height={22} style={{ marginTop: 4 }} />
                    </div>
                  </div>
                ) : (
                  <div className="fyt-stat-card" key={i}>
                    <div className={`fyt-stat-icon ${s.type}`}>
                      <i className={`ti ${s.icon}`} aria-hidden="true" />
                    </div>
                    <div>
                      <div className="fyt-stat-label">{s.title}</div>
                      <div className="fyt-stat-value">{s.count}</div>
                    </div>
                  </div>
                )
              )}
            </div>

            {/* ── ITR + User Breakdown Cards ── */}
            <div className="dash-breakdown-grid">
              {itrBreakdownCards.map((card, i) =>
                (showSkelton || (!itrStats && !userStats)) ? (
                  <div className="fyt-card dash-breakdown-card" key={i}>
                    <Skeleton width={120} height={18} />
                    <Skeleton width={60} height={32} style={{ margin: "10px 0" }} />
                    <Skeleton width="100%" height={14} style={{ marginBottom: 6 }} />
                    <Skeleton width="100%" height={14} />
                  </div>
                ) : (
                  <div className="fyt-card dash-breakdown-card" key={i}>
                    <div className="dash-bc-header">
                      <span className="dash-bc-icon">
                        <i className={`ti ${card.icon}`} aria-hidden="true" />
                      </span>
                      <span className="dash-bc-title">{card.title}</span>
                    </div>
                    <div className="dash-bc-main">{card.mainCount}</div>
                    <div className="dash-bc-rows">
                      {card.rows.map((row, j) => (
                        <div className="dash-bc-row" key={j}>
                          <span className="dash-bc-badge" style={{ color: row.color, background: row.bg }}>
                            {row.label}
                          </span>
                          <span className="dash-bc-rowcount" style={{ color: row.color }}>
                            {row.count}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              )}
            </div>

            {/* ── Bottom Row: Chart + Fee ── */}
            <div className="dash-bottom-grid">

              {/* Last 15 Days ITR Chart */}
              <div className="fyt-card dash-chart-card">
                <div className="fyt-toolbar" style={{ borderBottom: "0.5px solid #f0fdfa", paddingBottom: 12, marginBottom: 16 }}>
                  <span className="fyt-toolbar-title">Last 15 Days — ITR Submissions</span>
                </div>

                {!itrStats ? (
                  <div style={{ display: "flex", gap: 8, alignItems: "flex-end", height: 200 }}>
                    {[...Array(15)].map((_, i) => (
                      <Skeleton key={i} width={28} height={Math.random() * 140 + 30} />
                    ))}
                  </div>
                ) : barData.every((v) => v.count === 0) ? (
                  <div className="dash-empty">
                    <i className="ti ti-chart-bar-off" style={{ fontSize: 36, color: "#d1d5db" }} />
                    <p style={{ color: "#9ca3af", marginTop: 10 }}>No ITR submissions in last 15 days</p>
                  </div>
                ) : (
                  <div className="dash-chart">
                    {barData.map((v, i) => {
                      const pct = Math.round((v.count / maxCount) * 100);
                      return (
                        <div
                          className="dash-bar-wrap"
                          key={i}
                          title={`${moment(v.date).format("DD MMM")}: ${v.count} submissions`}
                        >
                          <span className="dash-bar-count">{v.count || ""}</span>
                          <div className="dash-bar-track">
                            <div
                              className="dash-bar-fill"
                              style={{ height: `${Math.max(pct, 4)}%` }}
                            />
                          </div>
                          <span className="dash-bar-label">
                            {moment(v.date).format("DD")}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Convenience Fee + User Mini Stats */}
              <div className="fyt-card dash-fee-card">
                {/* <div className="fyt-toolbar" style={{ borderBottom: "0.5px solid #f0fdfa", paddingBottom: 12, marginBottom: 16 }}>
                  <span className="fyt-toolbar-title">Convenience Fee</span>
                  <button className="fyt-btn-add" onClick={() => setShowFeeModal(true)}>
                    <i className="ti ti-edit" aria-hidden="true" /> Edit
                  </button>
                </div> */}

                {/* {showSkelton ? (
                  <>
                    <Skeleton width={100} height={14} />
                    <Skeleton width={80} height={48} style={{ marginTop: 8 }} />
                  </>
                ) : (
                  <div className="dash-fee-display">
                    <div className="dash-fee-icon">
                      <i className="ti ti-percentage" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="fyt-stat-label">Current Rate</div>
                      <div className="dash-fee-value">
                        {details?.support?.convenienceFee ?? "—"}
                        <span className="dash-fee-unit">%</span>
                      </div>
                    </div>
                  </div>
                )} */}

                {/* <div className="dash-fee-note">
                  <i className="ti ti-info-circle" aria-hidden="true" />
                  This fee is added to every ITR transaction.
                </div> */}

                {/* ── User mini summary (from getUserListServ) ── */}
                {userStats && (
                  <div className="dash-fee-mini-stats">
                    <div style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1, color: "#0f766e", marginBottom: 6 }}>
                      User Summary
                    </div>
                    <div className="dash-fee-mini-row">
                      <span>Total Users</span>
                      <span style={{ fontWeight: 700, color: "#134e4a" }}>{userStats.total}</span>
                    </div>
                    <div className="dash-fee-mini-row">
                      <span>Email Verified</span>
                      <span className="fyt-badge active">{userStats.verified}</span>
                    </div>
                    <div className="dash-fee-mini-row">
                      <span>Unverified</span>
                      <span className="fyt-badge danger">{userStats.unverified}</span>
                    </div>
                    <div className="dash-fee-mini-row">
                      <span>Joined Today</span>
                      <span className="fyt-badge info">{userStats.joinedToday}</span>
                    </div>
                  </div>
                )}

                {/* ITR mini summary */}
                {itrStats && (
                  <div className="dash-fee-mini-stats">
                    <div style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1, color: "#0f766e", marginBottom: 6 }}>
                      ITR Summary
                    </div>
                    <div className="dash-fee-mini-row">
                      <span>Pending</span>
                      <span className="fyt-badge pending">{itrStats.pending}</span>
                    </div>
                    <div className="dash-fee-mini-row">
                      <span>Completed</span>
                      <span className="fyt-badge active">{itrStats.completed}</span>
                    </div>
                    <div className="dash-fee-mini-row">
                      <span>Rejected</span>
                      <span className="fyt-badge danger">{itrStats.rejected}</span>
                    </div>
                  </div>
                )}
              </div>

            </div>
          </div>
        </section>
      </div>
      <Footer />

      {/* Edit Convenience Fee Modal */}
      {showFeeModal && (
        <div className="fyt-modal-overlay">
          <div className="fyt-modal" style={{ maxWidth: 420 }}>
            <div className="fyt-modal-head">
              <h5>Edit Convenience Fee</h5>
              <button className="fyt-modal-close" onClick={() => setShowFeeModal(false)}>
                <i className="ti ti-x" aria-hidden="true" />
              </button>
            </div>
            <div className="fyt-modal-body">
              <label className="fyt-label">Fee Percentage (%)</label>
              <div style={{ position: "relative" }}>
                <input
                  className="fyt-input"
                  type="number"
                  min="0"
                  max="100"
                  placeholder="e.g. 5"
                  value={formData.convenienceFee}
                  onChange={(e) => setFormData({ ...formData, convenienceFee: e.target.value })}
                  style={{ paddingRight: 36 }}
                />
                <span style={{
                  position: "absolute", right: 12, top: "50%",
                  transform: "translateY(-50%)", color: "#888", fontWeight: 600,
                }}>
                  %
                </span>
              </div>
              <button
                className={`fyt-btn-submit${btnLoader ? " disabled" : ""}`}
                onClick={!btnLoader ? handleSupportUpdateDetails : undefined}
                style={{ marginTop: 8 }}
              >
                {btnLoader ? "Updating..." : "Save Changes"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Dashboard-specific styles */}
      <style>{`
        .dash-breakdown-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
          margin-bottom: 20px;
        }
        @media (max-width: 900px) { .dash-breakdown-grid { grid-template-columns: 1fr 1fr; } }
        @media (max-width: 600px) { .dash-breakdown-grid { grid-template-columns: 1fr; } }

        .dash-breakdown-card { padding: 20px 22px !important; }
        .dash-bc-header { display: flex; align-items: center; gap: 10px; margin-bottom: 10px; }
        .dash-bc-icon {
          width: 36px; height: 36px; border-radius: 10px;
          background: #f0fdfa; color: #0f766e;
          display: flex; align-items: center; justify-content: center; font-size: 18px;
        }
        .dash-bc-title { font-size: 14px; font-weight: 600; color: #134e4a; }
        .dash-bc-main { font-size: 36px; font-weight: 700; color: #111827; line-height: 1; margin-bottom: 14px; }
        .dash-bc-rows { display: flex; flex-direction: column; gap: 8px; }
        .dash-bc-row { display: flex; align-items: center; justify-content: space-between; }
        .dash-bc-badge { font-size: 12px; font-weight: 500; padding: 3px 10px; border-radius: 20px; }
        .dash-bc-rowcount { font-size: 16px; font-weight: 700; }

        .dash-bottom-grid {
          display: grid;
          grid-template-columns: 1fr 300px;
          gap: 16px;
        }
        @media (max-width: 900px) { .dash-bottom-grid { grid-template-columns: 1fr; } }

        .dash-chart-card { padding: 20px 22px !important; }
        .dash-chart {
          display: flex; align-items: flex-end; gap: 6px;
          height: 200px; padding-bottom: 24px; overflow-x: auto;
        }
        .dash-bar-wrap {
          display: flex; flex-direction: column; align-items: center;
          flex: 1; min-width: 26px; height: 100%; cursor: default;
        }
        .dash-bar-count { font-size: 10px; color: #9ca3af; margin-bottom: 3px; font-weight: 500; min-height: 14px; }
        .dash-bar-track {
          flex: 1; width: 100%; display: flex; align-items: flex-end;
          border-radius: 6px; overflow: hidden; background: #f0fdfa;
        }
        .dash-bar-fill {
          width: 100%;
          background: linear-gradient(180deg, #14b8a6, #0d9488);
          border-radius: 6px; transition: height 0.4s ease; min-height: 4px;
        }
        .dash-bar-label { font-size: 10px; color: #64748b; margin-top: 4px; font-weight: 500; }
        .dash-empty {
          display: flex; flex-direction: column; align-items: center;
          justify-content: center; height: 200px; text-align: center;
        }

        .dash-fee-card { padding: 20px 22px !important; }
        .dash-fee-display { display: flex; align-items: center; gap: 16px; margin-bottom: 16px; }
        .dash-fee-icon {
          width: 56px; height: 56px; border-radius: 14px;
          background: #f0fdfa; color: #0f766e;
          display: flex; align-items: center; justify-content: center;
          font-size: 26px; flex-shrink: 0;
        }
        .dash-fee-value { font-size: 42px; font-weight: 800; color: #134e4a; line-height: 1; }
        .dash-fee-unit { font-size: 22px; font-weight: 500; color: #94a3b8; margin-left: 2px; }
        .dash-fee-note {
          display: flex; align-items: center; gap: 8px;
          font-size: 12px; color: #94a3b8;
          background: #f0fdfa; padding: 10px 14px;
          border-radius: 8px; border: 0.5px solid #ccfbf1; margin-top: 4px;
        }
        .dash-fee-note i { font-size: 15px; color: #14b8a6; }

        .dash-fee-mini-stats {
          margin-top: 14px;
          border-top: 0.5px solid #ccfbf1;
          padding-top: 12px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .dash-fee-mini-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 13px;
          color: #475569;
        }
      `}</style>
    </div>
  );
}

export default MainDashboard;