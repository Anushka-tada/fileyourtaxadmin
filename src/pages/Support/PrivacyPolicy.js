// import React, { useEffect, useState, useRef } from "react";
// import Sidebar from "../../components/Sidebar";
// import Navbar from "../../components/Navbar";
// import Footer from "../../components/Footer";
// import JoditEditor from "jodit-react";
// import { getSupportDetailsServ, updateSupportDetailsServ } from "../../services/support.service";
// import { toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// function PrivacyPolicy() {
//   const editor = useRef(null);
//   const [content, setContent] = useState("");
//   const [_id, setId] = useState("");
//   const [btnLoader, setBtnLoader] = useState(false);
//   const contentRef = useRef(""); // ✅ Store content without causing re-renders

//   // Jodit Editor Config
//   const config = {
//     placeholder: "Start typing...",
//     height: "400px",
//   };

//   // Fetch Terms & Conditions
//   const getSupportDetailsFunc = async () => {
//     try {
//       const response = await getSupportDetailsServ();
//       if (response?.data?.data) {
//         setContent(response.data.data.privacyPolicy || "");
//         contentRef.current = response.data.data.privacyPolicy || "";
//         setId(response.data.data._id);
//       }
//     } catch (error) {
//       console.error("Error fetching terms and conditions:", error);
//       toast.error("Failed to fetch terms and conditions.");
//     }
//   };

//   useEffect(() => {
//     getSupportDetailsFunc();
//   }, []);

//   // Handle Update Request
//   const handleSupportUpdateDetails = async () => {
//     if (!contentRef.current.trim()) {
//       toast.warn("Content cannot be empty!");
//       return;
//     }

//     setBtnLoader(true);
//     try {
//       const response = await updateSupportDetailsServ({ _id, privacyPolicy: contentRef.current });
//       if (response?.data?.statusCode === 200) {
//         toast.success(response.data.message);
//         getSupportDetailsFunc();
//       }
//     } catch (error) {
//       toast.error(error?.response?.data?.message || "Internal Server Error");
//     }
//     setBtnLoader(false);
//   };

//   return (
//     <div className="main-wrapper main-wrapper-1">
//       <div className="navbar-bg" />
//       <Navbar />
//       <Sidebar selectedMenu="Support" selectedSubMenu="Privacy Policy" />

//       {/* Main Content */}
//       <div className="main-content">
//         <section className="section">
//           <div className="d-flex">
//             <h4 className="p-2 text-light shadow rounded mb-4 mt-3" style={{ background: "#CA0360" }}>
//             Privacy Policy
//             </h4>
//           </div>

//           <JoditEditor
//             ref={editor}
//             config={config}
//             value={content}
//             onChange={(newContent) => {
//               contentRef.current = newContent; // ✅ Update ref without re-rendering
//             }}
//           />

//           {/* Update Button */}
//           <button
//             className="btn btn-primary w-100 mt-3"
//             onClick={handleSupportUpdateDetails}
//             disabled={btnLoader}
//           >
//             {btnLoader ? "Updating ..." : "Update"}
//           </button>
//         </section>
//       </div>
//       <Footer />
//     </div>
//   );
// }

// export default PrivacyPolicy;


import React, { useEffect, useState, useRef, useCallback } from "react";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import JoditEditor from "jodit-react";
import { getSupportDetailsServ, updateSupportDetailsServ } from "../../services/support.service";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import moment from "moment";

function PrivacyPolicy() {
  const editor = useRef(null);
  const [content, setContent] = useState("");
  const [_id, setId] = useState("");
  const [btnLoader, setBtnLoader] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [wordCount, setWordCount] = useState(0);
  const [showEditor, setShowEditor] = useState(false);
  const contentRef = useRef("");

  const config = {
    placeholder: "Start typing your Privacy Policy...",
    height: "420px",
  };

  const stripHtml = (html) => html?.replace(/<[^>]*>/g, "") || "";

const getSupportDetailsFunc = useCallback(async () => {
  try {
    const response = await getSupportDetailsServ();

    if (response?.data?.data) {
      const policy = response.data.data.privacyPolicy || "";

      setContent(policy);
      contentRef.current = policy;
      setId(response.data.data._id);

      setLastUpdated(
        response.data.data.updatedAt ||
        response.data.data.createdAt ||
        null
      );

      setWordCount(
        stripHtml(policy)
          .trim()
          .split(/\s+/)
          .filter(Boolean).length
      );
    }
  } catch (error) {
    toast.error("Failed to fetch Privacy Policy.");
  }
}, []);

 useEffect(() => {
  getSupportDetailsFunc();
}, [getSupportDetailsFunc]);

  const handleUpdate = async () => {
    if (!contentRef.current.trim()) {
      toast.warn("Content cannot be empty!");
      return;
    }
    setBtnLoader(true);
    try {
      const response = await updateSupportDetailsServ({
        _id,
        privacyPolicy: contentRef.current,
      });
      if (response?.data?.statusCode === 200) {
        toast.success(response.data.message);
        setShowEditor(false);
        getSupportDetailsFunc();
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Internal Server Error");
    }
    setBtnLoader(false);
  };

  const staticsArr = [
    {
      title: "Word Count",
      count: wordCount,
      icon: "ti-file-text",
      type: "total",
    },
    {
      title: "Last Updated",
      count: lastUpdated ? moment(lastUpdated).format("DD MMM YYYY") : "—",
      icon: "ti-calendar",
      type: "active",
      isText: true,
    },
    {
      title: "Status",
      count: content ? "Published" : "Empty",
      icon: "ti-circle-check",
      type: content ? "active" : "inactive",
      isText: true,
    },
  ];

  return (
    <div className="main-wrapper main-wrapper-1">
      <div className="navbar-bg" />
      <Navbar />
      <Sidebar selectedMenu="Support" selectedSubMenu="Privacy Policy" />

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

            {/* Main card */}
            <div className="fyt-card">
              <div className="fyt-toolbar">
                <span className="fyt-toolbar-title">Privacy Policy</span>
                <button
                  className="fyt-btn-add"
                  onClick={() => setShowEditor(true)}
                >
                  <i className="ti ti-edit" aria-hidden="true" /> Edit Policy
                </button>
              </div>

              {/* Preview area */}
              <div className="fyt-policy-preview">
                {content ? (
                  <div
                    className="fyt-policy-content"
                    dangerouslySetInnerHTML={{ __html: content }}
                  />
                ) : (
                  <div className="fyt-policy-empty">
                    <i className="ti ti-file-off" style={{ fontSize: 40, color: "#ccc" }} />
                    <p style={{ color: "#aaa", marginTop: 12 }}>
                      No Privacy Policy content yet. Click <strong>Edit Policy</strong> to add one.
                    </p>
                  </div>
                )}
              </div>
            </div>

          </div>
        </section>
      </div>
      <Footer />

      {/* Edit Modal */}
      {showEditor && (
        <div className="fyt-modal-overlay">
          <div className="fyt-modal" style={{ maxWidth: 820, width: "96%" }}>
            <div className="fyt-modal-head">
              <h5>Edit Privacy Policy</h5>
              <button
                className="fyt-modal-close"
                onClick={() => {
                  setShowEditor(false);
                  contentRef.current = content; // reset unsaved changes
                }}
              >
                <i className="ti ti-x" aria-hidden="true" />
              </button>
            </div>
            <div className="fyt-modal-body">
              <JoditEditor
                ref={editor}
                config={config}
                value={content}
                onChange={(newContent) => {
                  contentRef.current = newContent;
                }}
              />
              <button
                className={`fyt-btn-submit${btnLoader ? " disabled" : ""}`}
                style={{ marginTop: 16 }}
                onClick={!btnLoader ? handleUpdate : undefined}
              >
                {btnLoader ? "Updating..." : "Save Changes"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Scoped styles to match FAQ page pattern */}
      <style>{`
        .fyt-policy-preview {
          padding: 24px 28px;
          min-height: 200px;
        }
        .fyt-policy-content {
          font-size: 14px;
          line-height: 1.8;
          color: #333;
        }
        .fyt-policy-content h1,
        .fyt-policy-content h2,
        .fyt-policy-content h3 {
          margin-top: 20px;
          margin-bottom: 8px;
          color: #111;
        }
        .fyt-policy-content p {
          margin-bottom: 12px;
        }
        .fyt-policy-content ul,
        .fyt-policy-content ol {
          padding-left: 20px;
          margin-bottom: 12px;
        }
        .fyt-policy-empty {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 60px 0;
          text-align: center;
        }
      `}</style>
    </div>
  );
}

export default PrivacyPolicy;