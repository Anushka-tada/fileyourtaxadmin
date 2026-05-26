// import React, { useEffect, useState } from "react";
// import Sidebar from "../../components/Sidebar";
// import Navbar from "../../components/Navbar";
// import Footer from "../../components/Footer";
// import { getFaqListServ, deleteFaqServ, addFaqServ } from "../../services/support.service";
// import Skeleton from "react-loading-skeleton";
// import "react-loading-skeleton/dist/skeleton.css";
// import { toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import moment from "moment";
// import { useNavigate } from "react-router-dom";

// function Faq() {
//   const navigate = useNavigate();
//   const [list, setList] = useState([]);

//   const [showSkelton, setShowSkelton] = useState(false);
//   const handleFaqFunc = async () => {
//     if (list.length == 0) {
//       setShowSkelton(true);
//     }
//     try {
//       let response = await getFaqListServ({});
//       setList(response?.data?.data);
//     } catch (error) {}
//     setShowSkelton(false);
//   };
//   const staticsArr = [
//     {
//       title: "Total Faq",
//       count: list?.length,
//       bgColor: "bg-primary",
//     },
//   ];
//   useEffect(() => {
//     handleFaqFunc();
//   }, []);

//   const [isDeleteBtnLoader, setIsDeleteBtnLoader] = useState(false);
//   const handleDeleteFaqFunc = async (id) => {
//     setIsDeleteBtnLoader(id);
//     const confirmed = window.confirm("Are you sure you want to delete this faq?");
//     if (confirmed) {
//       try {
//         let response = await deleteFaqServ(id);
//         if (response?.data?.statusCode == "200") {
//           toast?.success(response?.data?.message);
//           handleFaqFunc();
//         }
//       } catch (error) {
//         toast.error(error?.response?.data?.message ? error?.response?.data?.message : "Internal Server Error");
//       }
//     }
//     setIsDeleteBtnLoader(null);
//   };
//   const [formData, setFormData] = useState({
//     question: "",
//     answer: "",
//   });
//   const [isLoading, setIsLoading] = useState(false);
//   const handleSubmitFunc = async () => {
//     setIsLoading(true);
//     try {
//       let response = await addFaqServ(formData);
//       if (response?.data?.statusCode == 200) {
//         setFormData({
//           question: "",
//           answer: "",
//         });
//         toast.success(response?.data?.message);
//         handleFaqFunc();
//       }
//     } catch (error) {
//       toast.error(error?.response?.data?.message ? error?.response?.data?.message : "Internal Server Error");
//     }
//     setIsLoading(false);
//   };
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
//             <div className="col-6">
//               {showSkelton ? (
//                 <div className="mb-2 border p-2 bg-light rounded">
//                   <Skeleton height={30} />
//                   <div className="py-1"></div>
//                   <Skeleton height={60} />
//                 </div>
//               ) : (
//                 list?.map((v, i) => {
//                   return (
//                     <div className="mb-2 border p-2 bg-light rounded">
//                       <div className="d-flex justify-content-end" style={{ fontSize: "12px" }}>
//                         {isDeleteBtnLoader == v?._id ? (
//                           <img
//                             src="https://cdn-icons-png.flaticon.com/128/9068/9068699.png"
//                             style={{ height: "15px", opacity: "0.6" }}
//                           />
//                         ) : (
//                           <img
//                             onClick={() => handleDeleteFaqFunc(v?._id)}
//                             src="https://cdn-icons-png.flaticon.com/128/9068/9068699.png"
//                             style={{ height: "15px" }}
//                           />
//                         )}
//                       </div>
//                       <div className="d-flex justify-content-between align-items-center">
//                         <h5>{v?.question}</h5>
//                         {/* <i className="fa fa-chevron-down"></i> */}
//                       </div>
//                       <p className="mb-0 p-2 rounded" style={{ background: "white" }}>
//                         {v?.answer}
//                       </p>
//                     </div>
//                   );
//                 })
//               )}
//             </div>
//             <div className="col-6">
//               <div className="shadow p-4">
//                 <h5 className="mb-3">Add Faqs</h5>
//                 <label>Question</label>
//                 <input
//                   className="form-control mb-4"
//                   placeholder="Write a question"
//                   value={formData?.question}
//                   onChange={(e) => setFormData({ ...formData, question: e.target.value })}
//                 />
//                 <label>Answer</label>
//                 <textarea
//                   rows={5}
//                   className="form-control mb-4"
//                   placeholder="Write answer"
//                   value={formData?.answer}
//                   onChange={(e) => setFormData({ ...formData, answer: e.target.value })}
//                 />
//                 {formData?.question && formData?.answer ? (
//                   isLoading ? (
//                     <button className="btn btn-success w-100" style={{ opacity: "0.5" }}>
//                       Saving ...
//                     </button>
//                   ) : (
//                     <button className="btn btn-success w-100" onClick={handleSubmitFunc}>
//                       Submit
//                     </button>
//                   )
//                 ) : (
//                   <button className="btn btn-success w-100" style={{ opacity: "0.5" }}>
//                     Submit
//                   </button>
//                 )}
//               </div>
//             </div>
//           </div>
//         </section>
//       </div>
//       <Footer />
//     </div>
//   );
// }

// export default Faq;
import React, { useEffect, useState, useCallback } from "react";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { getFaqListServ, deleteFaqServ, addFaqServ } from "../../services/support.service";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import moment from "moment";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";

// Quill toolbar options
const quillModules = {
  toolbar: [
    [{ header: [1, 2, 3, false] }],
    ["bold", "italic", "underline", "strike"],
    [{ list: "ordered" }, { list: "bullet" }],
    [{ indent: "-1" }, { indent: "+1" }],
    ["link"],
    ["clean"],
  ],
};

const quillFormats = [
  "header",
  "bold", "italic", "underline", "strike",
  "list", "bullet",
  "indent",
  "link",
];

function Faq() {
  
  const [isDeleteBtnLoader, setIsDeleteBtnLoader] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [payload, setPayload] = useState({
    searchKey: "",
    sortByField: "",
  });
  const [filteredList, setFilteredList] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [formData, setFormData] = useState({ question: "", answer: "" });
  const [list, setList] = useState([]);
  const [showSkelton, setShowSkelton] = useState(false);

  const handleFaqFunc = useCallback(async () => {
  setShowSkelton(true);

  try {
    const response = await getFaqListServ({});

    setList(response?.data?.data || []);
    setFilteredList(response?.data?.data || []);
  } catch (error) {
    console.log(error);
  }

  setShowSkelton(false);
}, []);


useEffect(() => {
  handleFaqFunc();
}, [handleFaqFunc]);


  // Client-side filter + sort
  useEffect(() => {
    let data = [...(list || [])];
    if (payload.searchKey) {
      const key = payload.searchKey.toLowerCase();
      data = data.filter(
        (v) =>
          v?.question?.toLowerCase().includes(key) ||
          v?.answer?.toLowerCase().includes(key)
      );
    }
    if (payload.sortByField === "name") {
      data.sort((a, b) => a.question.localeCompare(b.question));
    } else if (payload.sortByField === "createdAt") {
      data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }
    setFilteredList(data);
  }, [payload, list]);

  const handleDeleteFaqFunc = async (id) => {
    if (!window.confirm("Are you sure you want to delete this FAQ?")) return;
    setIsDeleteBtnLoader(id);
    try {
      const response = await deleteFaqServ(id);
      if (response?.data?.statusCode === 200) {
        toast.success(response?.data?.message);
        handleFaqFunc();
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Internal Server Error");
    }
    setIsDeleteBtnLoader(null);
  };

  const handleSubmitFunc = async () => {
    setIsLoading(true);
    try {
      const response = await addFaqServ(formData);
      if (response?.data?.statusCode === 200) {
        toast.success(response?.data?.message);
        setFormData({ question: "", answer: "" });
        setShowAddModal(false);
        handleFaqFunc();
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Internal Server Error");
    }
    setIsLoading(false);
  };

  // Strip HTML tags for plain-text preview in table
  const stripHtml = (html) => {
    const div = document.createElement("div");
    div.innerHTML = html;
    return div.textContent || div.innerText || "";
  };

  // Answer is valid if it has actual text content (not just empty Quill tags)
  const isAnswerValid = stripHtml(formData.answer).trim().length > 0;

  const staticsArr = [
    {
      title: "Total FAQs",
      count: list?.length,
      icon: "ti-help",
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
      <Sidebar selectedMenu="Support" selectedSubMenu="Faq" />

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
                <span className="fyt-toolbar-title">FAQ List</span>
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
                <button
                  className="fyt-btn-add"
                  onClick={() => setShowAddModal(true)}
                >
                  <i className="ti ti-plus" aria-hidden="true" /> Add FAQ
                </button>
              </div>

              <div className="fyt-table-wrap">
                <table className="fyt-table">
                  <thead>
                    <tr>
                      <th style={{ width: "5%" }}>#</th>
                      <th style={{ width: "30%" }}>Question</th>
                      <th style={{ width: "45%" }}>Answer</th>
                      <th style={{ width: "12%" }}>Date</th>
                      <th style={{ width: "8%" }}>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {showSkelton
                      ? [1, 2, 3, 4, 5].map((_, i) => (
                          <tr key={i}>
                            {[30, 160, 220, 90, 80].map((w, j) => (
                              <td key={j}>
                                <Skeleton width={w} height={22} borderRadius={4} />
                              </td>
                            ))}
                          </tr>
                        ))
                      : filteredList?.map((v, i) => (
                          <tr key={i}>
                            <td>{i + 1}</td>
                            <td>{v?.question}</td>
                            <td
                              style={{
                                maxWidth: 300,
                                whiteSpace: "nowrap",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                              }}
                              title={stripHtml(v?.answer)}
                            >
                              {/* Show plain-text preview in table; HTML is stored in DB */}
                              {stripHtml(v?.answer)}
                            </td>
                            <td>
                              {v?.createdAt
                                ? moment(v.createdAt).format("DD MMM YYYY")
                                : "—"}
                            </td>
                            <td>
                              <button
                                className="fyt-btn-delete"
                                onClick={() => handleDeleteFaqFunc(v?._id)}
                                disabled={isDeleteBtnLoader === v?._id}
                              >
                                <i className="ti ti-trash" aria-hidden="true" />
                                {isDeleteBtnLoader === v?._id ? " ..." : " Delete"}
                              </button>
                            </td>
                          </tr>
                        ))}

                    {!showSkelton && filteredList?.length === 0 && (
                      <tr>
                        <td
                          colSpan={5}
                          style={{
                            textAlign: "center",
                            padding: "32px 0",
                            color: "#aaa",
                          }}
                        >
                          No FAQs found.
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

      {/* Add FAQ Modal */}
      {showAddModal && (
        <div className="fyt-modal-overlay">
          <div className="fyt-modal" style={{ maxWidth: 680, width: "95%" }}>
            <div className="fyt-modal-head">
              <h5>Add FAQ</h5>
              <button
                className="fyt-modal-close"
                onClick={() => {
                  setShowAddModal(false);
                  setFormData({ question: "", answer: "" });
                }}
              >
                <i className="ti ti-x" aria-hidden="true" />
              </button>
            </div>
            <div className="fyt-modal-body">
              <label className="fyt-label">Question</label>
              <input
                className="fyt-input"
                type="text"
                placeholder="Enter question"
                value={formData.question}
                onChange={(e) =>
                  setFormData({ ...formData, question: e.target.value })
                }
              />

              <label className="fyt-label" style={{ marginTop: 16 }}>
                Answer
              </label>
              {/* ── Rich Text Editor ── */}
              <div style={{ marginBottom: 16 }}>
                <ReactQuill
                  theme="snow"
                  value={formData.answer}
                  onChange={(value) =>
                    setFormData({ ...formData, answer: value })
                  }
                  modules={quillModules}
                  formats={quillFormats}
                  placeholder="Enter answer (supports bold, lists, headings, links...)"
                  style={{
                    background: "#fff",
                    borderRadius: 6,
                    minHeight: 180,
                  }}
                />
              </div>

              <button
                className={`fyt-btn-submit${
                  !(formData.question && isAnswerValid) ? " disabled" : ""
                }`}
                onClick={
                  !isLoading && formData.question && isAnswerValid
                    ? handleSubmitFunc
                    : undefined
                }
              >
                {isLoading ? "Saving..." : "Submit"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Faq;