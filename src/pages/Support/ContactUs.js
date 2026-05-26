// import React, { useEffect, useState } from "react";
// import Sidebar from "../../components/Sidebar";
// import Navbar from "../../components/Navbar";
// import Footer from "../../components/Footer";
// import { getContactListServ, deleteFaqServ, addFaqServ } from "../../services/support.service";
// import Skeleton from "react-loading-skeleton";
// import "react-loading-skeleton/dist/skeleton.css";
// import { toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import moment from "moment";
// import { useNavigate } from "react-router-dom";

// function ContactUs() {
//   const navigate = useNavigate();
//   const [list, setList] = useState([]);

//   const [showSkelton, setShowSkelton] = useState(false);
//   const handleFaqFunc = async () => {
//     if (list.length == 0) {
//       setShowSkelton(true);
//     }
//     try {
//       let response = await getContactListServ({});
//       setList(response?.data?.data);
//     } catch (error) {}
//     setShowSkelton(false);
//   };
//   const staticsArr = [
//     {
//       title: "Contact Query",
//       count: list?.length,
//       bgColor: "bg-primary",
//     },
//   ];
//   useEffect(() => {
//     handleFaqFunc();
//   }, []);

//   return (
//     <div className="main-wrapper main-wrapper-1">
//       <div className="navbar-bg" />
//       <Navbar />
//       <Sidebar selectedMenu="Support" selectedSubMenu="Faq" />
//       {/* Main Content */}
//       <div className="main-content">
//         <section className="section">
//           <div className="row">
//             {staticsArr?.map((v, i) => {
//               return (
//                 <div className="col-lg-4 col-md-4 col-sm-12">
//                   <div className="card card-statistic-2">
//                     <div className="card-stats"></div>
//                     <div className={"card-icon shadow-primary " + v?.bgColor}>
//                       <i className="fas fa-archive" />
//                     </div>
//                     <div className="card-wrap">
//                       <div className="card-header">
//                         <h4>{v?.title}</h4>
//                       </div>
//                       <div className="card-body">{v?.count}</div>
//                     </div>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>

//           <div className="row">
//             {showSkelton ? (
//               <div className="col-lg-4 col-md-6 col-12">
//                 <div className="mb-2 border p-2 bg-light rounded">
//                   <Skeleton height={30} />
//                   <div className="py-1"></div>
//                   <Skeleton height={60} />
//                 </div>
//               </div>
//             ) : (
//               list?.map((v, i) => {
//                 return (
//                   <div className="col-lg-4 col-md-6 col-12">
//                     <div className="mb-4 border p-2 bg-light rounded">
//                       <div className="d-flex align-items-center">
//                         <i className="fa fa-user mr-2" />
//                         <div>
//                           <p className="mb-0">{v?.firstName + " " + v?.lastName}</p>
//                         </div>
//                       </div>
//                       <div className="d-flex align-items-center">
//                         <i className="fa fa-phone mr-2" />
//                         <div>
//                         <p className="mb-0">{v?.contactNumber}</p>
//                         </div>
//                       </div>
//                         <h6 className="mb-0 mt-3">Subject : <span style={{fontWeight:"400"}}>{v?.subject}</span></h6>
//                         <p className="mb-0">{v?.message}</p>
//                     </div>
//                   </div>
//                 );
//               })
//             )}
//           </div>
//         </section>
//       </div>
//       <Footer />
//     </div>
//   );
// }

// export default ContactUs;


import React, { useEffect, useState , useCallback } from "react";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { getContactListServ } from "../../services/support.service";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import moment from "moment";

// import { useNavigate } from "react-router-dom";

function ContactUs() {
  // const navigate = useNavigate();
  const [list, setList] = useState([]);
  const [filteredList, setFilteredList] = useState([]);
  const [showSkelton, setShowSkelton] = useState(false);
  const [payload, setPayload] = useState({
    searchKey: "",
    pageNo: 1,
    pageCount: 10,
    sortByField: "",
  });

 const handleContactFunc = useCallback(async () => {
  setShowSkelton(true);

  try {
    const response = await getContactListServ({});
    setList(response?.data?.data || []);
    setFilteredList(response?.data?.data || []);
  } catch (error) {
    console.log(error);
  }

  setShowSkelton(false);
}, []);

 useEffect(() => {
  handleContactFunc();
}, [handleContactFunc]);

  // Client-side filter/sort when payload changes
  useEffect(() => {
    let data = [...list];

    if (payload.searchKey) {
      const key = payload.searchKey.toLowerCase();
      data = data.filter(
        (v) =>
          (v?.firstName + " " + v?.lastName).toLowerCase().includes(key) ||
          v?.subject?.toLowerCase().includes(key) ||
          v?.message?.toLowerCase().includes(key) ||
          v?.contactNumber?.includes(key)
      );
    }

    if (payload.sortByField === "name") {
      data.sort((a, b) =>
        (a.firstName + a.lastName).localeCompare(b.firstName + b.lastName)
      );
    } else if (payload.sortByField === "createdAt") {
      data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    setFilteredList(data);
  }, [payload, list]);

  const staticsArr = [
    {
      title: "Total Queries",
      count: list?.length,
      icon: "ti-message",
      type: "total",
    },
    {
      title: "This Month",
      count: list?.filter(
        (v) =>
          moment(v?.createdAt).month() === moment().month() &&
          moment(v?.createdAt).year() === moment().year()
      ).length,
      icon: "ti-calendar",
      type: "active",
    },
    {
      title: "Today",
      count: list?.filter((v) =>
        moment(v?.createdAt).isSame(moment(), "day")
      ).length,
      icon: "ti-clock",
      type: "inactive",
    },
  ];

  return (
    <div className="main-wrapper main-wrapper-1">
      <div className="navbar-bg" />
      <Navbar />
      <Sidebar selectedMenu="Support" selectedSubMenu="Contact Us" />

      <div className="main-content">
        <section className="section">
          <div className="fyt-page">

            {/* Stats */}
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

            {/* Main table card */}
            <div className="fyt-card">
              <div className="fyt-toolbar">
                <span className="fyt-toolbar-title">Contact Queries</span>
                <input
                  className="fyt-search"
                  placeholder="Search..."
                  onChange={(e) =>
                    setPayload({ ...payload, searchKey: e.target.value })
                  }
                />
                <select
                  className="fyt-select"
                  onChange={(e) =>
                    setPayload({ ...payload, sortByField: e.target.value })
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
                      <th style={{ width: "10%" }}>Profile</th>
                      <th style={{ width: "18%" }}>Name</th>
                      <th style={{ width: "15%" }}>Contact Number</th>
                      <th style={{ width: "20%" }}>Subject</th>
                      <th style={{ width: "25%" }}>Message</th>
                      <th style={{ width: "12%" }}>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {showSkelton
                      ? [1, 2, 3, 4, 5].map((_, i) => (
                          <tr key={i}>
                            {[50, 100, 80, 120, 160, 90].map((w, j) => (
                              <td key={j}>
                                <Skeleton
                                  width={w}
                                  height={j === 0 ? 34 : 22}
                                  borderRadius={j === 0 ? 17 : 4}
                                />
                              </td>
                            ))}
                          </tr>
                        ))
                      : filteredList?.map((v, i) => (
                          <tr key={i}>
                            <td>
                              <div className="fyt-avatar">
                                {v?.firstName?.slice(0, 1).toUpperCase()}
                                {v?.lastName?.slice(0, 1).toUpperCase()}
                              </div>
                            </td>
                            <td>{v?.firstName + " " + v?.lastName}</td>
                            <td>{v?.contactNumber}</td>
                            <td>{v?.subject}</td>
                            <td
                              style={{
                                maxWidth: 220,
                                whiteSpace: "nowrap",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                              }}
                              title={v?.message}
                            >
                              {v?.message}
                            </td>
                            <td>
                              {v?.createdAt
                                ? moment(v.createdAt).format("DD MMM YYYY")
                                : "—"}
                            </td>
                          </tr>
                        ))}

                    {!showSkelton && filteredList?.length === 0 && (
                      <tr>
                        <td
                          colSpan={6}
                          style={{ textAlign: "center", padding: "32px 0", color: "#aaa" }}
                        >
                          No contact queries found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
}

export default ContactUs;