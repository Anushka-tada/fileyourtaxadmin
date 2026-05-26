// import React from "react";
// import { useGlobalState } from "../GlobalProvider";
// import { useNavigate } from "react-router-dom";
// function Navbar() {
//   const { setGlobalState } = useGlobalState();
//   const navigate = useNavigate();
//   const handleLogout = () => {
//     const isConfirmed = window.confirm("Are you sure you want to logout?");
//     if (!isConfirmed) return; // Agar user "Cancel" kare toh function yahi ruk jayega
//     localStorage.removeItem("token");
//     localStorage.removeItem("acediva_user");
//     setGlobalState({
//       token: null,
//       user: null,
//     });
//     navigate("/");
//   };

//   return (
//     <nav className="navbar navbar-expand-lg main-navbar">
//       <form className="form-inline mr-auto">
//         <ul className="navbar-nav mr-3">
//           <li>
//             <a href="#" data-toggle="sidebar" className="nav-link nav-link-lg">
//               <i className="fas fa-bars" />
//             </a>
//           </li>
//           <li>
//             <a href="#" data-toggle="search" className="nav-link nav-link-lg d-sm-none">
//               <i className="fas fa-search" />
//             </a>
//           </li>
//         </ul>
//       </form>
//       <ul className="navbar-nav navbar-right">
//         <li className="dropdown dropdown-list-toggle">
//           <a href="#" data-toggle="dropdown" className="nav-link nav-link-lg message-toggle beep">
//             <i className="far fa-envelope" />
//           </a>
//           <div className="dropdown-menu dropdown-list dropdown-menu-right">
//             <div className="dropdown-header">
//               Messages
//               <div className="float-right">
//                 <a href="#">Mark All As Read</a>
//               </div>
//             </div>
//             <div className="dropdown-list-content dropdown-list-message">
//               <a href="#" className="dropdown-item dropdown-item-unread">
//                 <div className="dropdown-item-avatar">
//                   <img alt="image" src="assets/img/avatar/avatar-1.png" className="rounded-circle" />
//                   <div className="is-online" />
//                 </div>
//                 <div className="dropdown-item-desc">
//                   <b>Kusnaedi</b>
//                   <p>Hello, Bro!</p>
//                   <div className="time">10 Hours Ago</div>
//                 </div>
//               </a>
//               <a href="#" className="dropdown-item dropdown-item-unread">
//                 <div className="dropdown-item-avatar">
//                   <img alt="image" src="assets/img/avatar/avatar-2.png" className="rounded-circle" />
//                 </div>
//                 <div className="dropdown-item-desc">
//                   <b>Dedik Sugiharto</b>
//                   <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit</p>
//                   <div className="time">12 Hours Ago</div>
//                 </div>
//               </a>
//               <a href="#" className="dropdown-item dropdown-item-unread">
//                 <div className="dropdown-item-avatar">
//                   <img alt="image" src="assets/img/avatar/avatar-3.png" className="rounded-circle" />
//                   <div className="is-online" />
//                 </div>
//                 <div className="dropdown-item-desc">
//                   <b>Agung Ardiansyah</b>
//                   <p>Sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
//                   <div className="time">12 Hours Ago</div>
//                 </div>
//               </a>
//               <a href="#" className="dropdown-item">
//                 <div className="dropdown-item-avatar">
//                   <img alt="image" src="assets/img/avatar/avatar-4.png" className="rounded-circle" />
//                 </div>
//                 <div className="dropdown-item-desc">
//                   <b>Ardian Rahardiansyah</b>
//                   <p>Duis aute irure dolor in reprehenderit in voluptate velit ess</p>
//                   <div className="time">16 Hours Ago</div>
//                 </div>
//               </a>
//               <a href="#" className="dropdown-item">
//                 <div className="dropdown-item-avatar">
//                   <img alt="image" src="assets/img/avatar/avatar-5.png" className="rounded-circle" />
//                 </div>
//                 <div className="dropdown-item-desc">
//                   <b>Alfa Zulkarnain</b>
//                   <p>Exercitation ullamco laboris nisi ut aliquip ex ea commodo</p>
//                   <div className="time">Yesterday</div>
//                 </div>
//               </a>
//             </div>
//             <div className="dropdown-footer text-center">
//               <a href="#">
//                 View All <i className="fas fa-chevron-right" />
//               </a>
//             </div>
//           </div>
//         </li>
//         <li className="dropdown dropdown-list-toggle">
//           <a href="#" data-toggle="dropdown" className="nav-link notification-toggle nav-link-lg beep">
//             <i className="far fa-bell" />
//           </a>
//           <div className="dropdown-menu dropdown-list dropdown-menu-right">
//             <div className="dropdown-header">
//               Notifications
//               <div className="float-right">
//                 <a href="#">Mark All As Read</a>
//               </div>
//             </div>
//             <div className="dropdown-list-content dropdown-list-icons">
//               <a href="#" className="dropdown-item dropdown-item-unread">
//                 <div className="dropdown-item-icon bg-primary text-white">
//                   <i className="fas fa-code" />
//                 </div>
//                 <div className="dropdown-item-desc">
//                   Template update is available now!
//                   <div className="time text-primary">2 Min Ago</div>
//                 </div>
//               </a>
//               <a href="#" className="dropdown-item">
//                 <div className="dropdown-item-icon bg-info text-white">
//                   <i className="far fa-user" />
//                 </div>
//                 <div className="dropdown-item-desc">
//                   <b>You</b> and <b>Dedik Sugiharto</b> are now friends
//                   <div className="time">10 Hours Ago</div>
//                 </div>
//               </a>
//               <a href="#" className="dropdown-item">
//                 <div className="dropdown-item-icon bg-success text-white">
//                   <i className="fas fa-check" />
//                 </div>
//                 <div className="dropdown-item-desc">
//                   <b>Kusnaedi</b> has moved task <b>Fix bug header</b> to <b>Done</b>
//                   <div className="time">12 Hours Ago</div>
//                 </div>
//               </a>
//               <a href="#" className="dropdown-item">
//                 <div className="dropdown-item-icon bg-danger text-white">
//                   <i className="fas fa-exclamation-triangle" />
//                 </div>
//                 <div className="dropdown-item-desc">
//                   Low disk space. Let's clean it!
//                   <div className="time">17 Hours Ago</div>
//                 </div>
//               </a>
//               <a href="#" className="dropdown-item">
//                 <div className="dropdown-item-icon bg-info text-white">
//                   <i className="fas fa-bell" />
//                 </div>
//                 <div className="dropdown-item-desc">
//                   Welcome to Stisla template!
//                   <div className="time">Yesterday</div>
//                 </div>
//               </a>
//             </div>
//             <div className="dropdown-footer text-center">
//               <a href="#">
//                 View All <i className="fas fa-chevron-right" />
//               </a>
//             </div>
//           </div>
//         </li>
//         <li className="dropdown">
//           <a href="#" data-toggle="dropdown" className="nav-link dropdown-toggle nav-link-lg nav-link-user">
//             <img alt="image" src="assets/img/avatar/avatar-1.png" className="rounded-circle mr-1" />
//             <div className="d-sm-none d-lg-inline-block">Hi, Shubham Singh</div>
//           </a>
//           <div className="dropdown-menu dropdown-menu-right">
//             <div className="dropdown-title">Logged in 5 min ago</div>
//             <a href="features-profile.html" className="dropdown-item has-icon">
//               <i className="far fa-user" /> Profile
//             </a>
//             <a href="features-activities.html" className="dropdown-item has-icon">
//               <i className="fas fa-bolt" /> Activities
//             </a>
//             <a href="features-settings.html" className="dropdown-item has-icon">
//               <i className="fas fa-cog" /> Settings
//             </a>
//             <div className="dropdown-divider" />
//             <a
//               onClick={() => handleLogout()}
//               style={{ cursor: "pointer" }}
//               className="dropdown-item has-icon text-danger"
//             >
//               <i className="fas fa-sign-out-alt" /> Logout
//             </a>
//           </div>
//         </li>
//       </ul>
//     </nav>
//   );
// }

// export default Navbar;



import React, { useState, useRef, useEffect } from "react";
import { useGlobalState } from "../GlobalProvider";
import { useNavigate } from "react-router-dom";

function Navbar({ onSidebarToggle }) {
  const { globalState, setGlobalState } = useGlobalState();
  const navigate = useNavigate();
  const [openDropdown, setOpenDropdown] = useState(null);
  const dropdownRef = useRef(null);

  const user = globalState?.user;
  const initials = user?.name
    ? user.name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()
    : "AD";

  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const toggleDropdown = (name) =>
    setOpenDropdown((prev) => (prev === name ? null : name));

  const handleLogout = () => {
    if (!window.confirm("Are you sure you want to logout?")) return;
    localStorage.removeItem("token");
    localStorage.removeItem("acediva_user");
    setGlobalState({ token: null, user: null });
    navigate("/");
  };

  return (
    <>
      <style>{`
        .fyt-navbar {
          height: 60px;
          background: #fff;
          border-bottom: 0.5px solid #ccfbf1;
          display: flex;
          align-items: center;
          padding: 0 20px;
          position: sticky;
          top: 0;
          z-index: 800;
        }
        .fyt-nb-left { flex: 1; display: flex; align-items: center; gap: 8px; }
        .fyt-nb-right { display: flex; align-items: center; gap: 4px; position: relative; }
        .fyt-nb-btn {
          width: 36px; height: 36px; border-radius: 8px;
          border: none; background: transparent; cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          color: #0f766e; font-size: 18px;
          transition: background 0.15s;
          position: relative;
        }
        .fyt-nb-btn:hover { background: #f0fdfa; }
        .fyt-nb-badge {
          position: absolute; top: 7px; right: 7px;
          width: 7px; height: 7px;
          background: #14b8a6; border-radius: 50%;
          border: 1.5px solid #fff;
        }
        .fyt-nb-divider { width: 0.5px; height: 24px; background: #ccfbf1; margin: 0 6px; }
        .fyt-nb-user {
          display: flex; align-items: center; gap: 9px;
          padding: 6px 10px; border-radius: 8px; cursor: pointer;
          transition: background 0.15s;
        }
        .fyt-nb-user:hover { background: #f0fdfa; }
        .fyt-nb-avatar {
          width: 32px; height: 32px; border-radius: 50%;
          background: #14b8a6;
          display: flex; align-items: center; justify-content: center;
          font-size: 12px; font-weight: 500; color: #f0fdfa; flex-shrink: 0;
        }
        .fyt-nb-uname { font-size: 13px; color: #134e4a; margin: 0; }
        .fyt-nb-urole { font-size: 11px; color: #5eead4; margin: 0; }

        /* Dropdown */
        .fyt-dropdown {
          position: absolute;
          top: calc(100% + 8px);
          right: 0;
          background: #fff;
          border: 0.5px solid #ccfbf1;
          border-radius: 10px;
          box-shadow: 0 4px 20px rgba(20,184,166,0.1);
          z-index: 999;
          min-width: 260px;
          overflow: hidden;
        }
        .fyt-dd-head {
          display: flex; align-items: center; justify-content: space-between;
          padding: 10px 14px;
          border-bottom: 0.5px solid #f0fdfa;
          font-size: 12px; font-weight: 500; color: #134e4a;
        }
        .fyt-dd-head a { font-size: 11px; color: #14b8a6; text-decoration: none; }
        .fyt-dd-item {
          display: flex; align-items: center; gap: 10px;
          padding: 9px 14px;
          border-bottom: 0.5px solid #f0fdfa;
          cursor: pointer; transition: background 0.12s;
          text-decoration: none;
        }
        .fyt-dd-item:hover { background: #f0fdfa; }
        .fyt-dd-item.unread { background: #f0fdfa; }
        .fyt-dd-item:last-of-type { border-bottom: none; }
        .fyt-dd-icon {
          width: 30px; height: 30px; border-radius: 50%;
          background: #ccfbf1; color: #0f766e;
          display: flex; align-items: center; justify-content: center;
          font-size: 14px; flex-shrink: 0;
        }
        .fyt-dd-icon.info { background: #e0f2fe; color: #075985; }
        .fyt-dd-icon.success { background: #dcfce7; color: #166534; }
        .fyt-dd-icon.danger { background: #fee2e2; color: #991b1b; }
        .fyt-dd-title { font-size: 12.5px; font-weight: 500; color: #134e4a; margin: 0; }
        .fyt-dd-sub { font-size: 11.5px; color: #64748b; margin: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 190px; }
        .fyt-dd-time { font-size: 10.5px; color: #94a3b8; margin: 0; }
        .fyt-dd-footer {
          text-align: center; padding: 9px;
          border-top: 0.5px solid #f0fdfa;
          font-size: 12px; color: #14b8a6; cursor: pointer;
        }
        .fyt-profile-head { padding: 10px 14px; border-bottom: 0.5px solid #f0fdfa; }
        .fyt-profile-head p { margin: 0; font-size: 11px; color: #94a3b8; }
        .fyt-profile-item {
          display: flex; align-items: center; gap: 9px;
          padding: 10px 14px; font-size: 13px; color: #134e4a;
          cursor: pointer; transition: background 0.12s;
          border-bottom: 0.5px solid #f0fdfa; text-decoration: none;
        }
        .fyt-profile-item:hover { background: #f0fdfa; }
        .fyt-profile-item i { font-size: 15px; color: #0f766e; }
        .fyt-profile-item.logout { color: #dc2626; border-bottom: none; }
        .fyt-profile-item.logout i { color: #dc2626; }
        .fyt-dd-divider { height: 0.5px; background: #f0fdfa; }
      `}</style>

      <nav className="fyt-navbar" ref={dropdownRef}>
        <div className="fyt-nb-left">
          <button className="fyt-nb-btn" onClick={onSidebarToggle} aria-label="Toggle sidebar">
            <i className="ti ti-menu-2" aria-hidden="true" />
          </button>
        </div>

        <div className="fyt-nb-right">
          {/* Messages */}
          {/* <button className="fyt-nb-btn" onClick={() => toggleDropdown("messages")} aria-label="Messages">
            <i className="ti ti-mail" aria-hidden="true" />
            <span className="fyt-nb-badge" />
          </button> */}
          {/* {openDropdown === "messages" && (
            <div className="fyt-dropdown" style={{ right: 80 }}>
              <div className="fyt-dd-head">
                Messages
               <button
  type="button"
  style={{
    fontSize: "11px",
    color: "#14b8a6",
    background: "none",
    border: "none",
    cursor: "pointer"
  }}
>
  Mark all read
</button>
              </div>
              {[
                { name: "Kusnaedi", msg: "Hello, Bro!", time: "10 hours ago", unread: true },
                { name: "Dedik Sugiharto", msg: "Lorem ipsum dolor sit amet...", time: "12 hours ago", unread: true },
                { name: "Agung Ardiansyah", msg: "Sunt in culpa qui officia...", time: "12 hours ago", unread: false },
              ].map((m) => (
                <div key={m.name} className={`fyt-dd-item${m.unread ? " unread" : ""}`}>
                  <div className="fyt-dd-icon"><i className="ti ti-user" aria-hidden="true" /></div>
                  <div style={{ overflow: "hidden" }}>
                    <p className="fyt-dd-title">{m.name}</p>
                    <p className="fyt-dd-sub">{m.msg}</p>
                    <p className="fyt-dd-time">{m.time}</p>
                  </div>
                </div>
              ))}
              <div className="fyt-dd-footer">View all messages <i className="ti ti-arrow-right" style={{ fontSize: 11 }} /></div>
            </div>
          )} */}

          {/* Notifications */}
          <button className="fyt-nb-btn" onClick={() => toggleDropdown("notifs")} aria-label="Notifications">
            <i className="ti ti-bell" aria-hidden="true" />
            <span className="fyt-nb-badge" />
          </button>
          {/* {openDropdown === "notifs" && (
            <div className="fyt-dropdown" style={{ right: 44 }}>
              <div className="fyt-dd-head">
                Notifications
            <button
  type="button"
  style={{
    fontSize: "11px",
    color: "#14b8a6",
    background: "none",
    border: "none",
    cursor: "pointer"
  }}
>
  Mark all read
</button>
              </div>
              {[
                { icon: "ti-code", type: "", text: "Template update available", time: "2 min ago", unread: true },
                { icon: "ti-user", type: "info", text: "You and Dedik are now friends", time: "10 hours ago" },
                { icon: "ti-check", type: "success", text: "Kusnaedi moved Fix bug to Done", time: "12 hours ago" },
                { icon: "ti-alert-triangle", type: "danger", text: "Low disk space. Clean it!", time: "17 hours ago" },
              ].map((n, i) => (
                <div key={i} className={`fyt-dd-item${n.unread ? " unread" : ""}`}>
                  <div className={`fyt-dd-icon${n.type ? " " + n.type : ""}`}>
                    <i className={`ti ${n.icon}`} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="fyt-dd-sub" style={{ color: "#134e4a" }}>{n.text}</p>
                    <p className="fyt-dd-time" style={n.unread ? { color: "#14b8a6" } : {}}>{n.time}</p>
                  </div>
                </div>
              ))}
              <div className="fyt-dd-footer">View all <i className="ti ti-arrow-right" style={{ fontSize: 11 }} /></div>
            </div>
          )} */}

          <div className="fyt-nb-divider" />

          {/* User */}
          <div className="fyt-nb-user" onClick={() => toggleDropdown("profile")}>
            <div className="fyt-nb-avatar">{initials}</div>
            <div>
              <p className="fyt-nb-uname">Hi, {user?.name || "Admin"}</p>
              <p className="fyt-nb-urole">Super Admin</p>
            </div>
            <i className="ti ti-chevron-down" style={{ fontSize: 13, color: "#94a3b8" }} aria-hidden="true" />
          </div>
          {openDropdown === "profile" && (
            <div className="fyt-dropdown">
              {/* <div className="fyt-profile-head"><p>Logged in 5 min ago</p></div>
              <a href="/profile" className="fyt-profile-item"><i className="ti ti-user" aria-hidden="true" /> Profile</a>
              <a href="/activities" className="fyt-profile-item"><i className="ti ti-bolt" aria-hidden="true" /> Activities</a>
              <a href="/settings" className="fyt-profile-item"><i className="ti ti-settings" aria-hidden="true" /> Settings</a> */}
              <div className="fyt-dd-divider" />
              <div className="fyt-profile-item logout" onClick={handleLogout}>
                <i className="ti ti-logout" aria-hidden="true" /> Logout
              </div>
            </div>
          )}
        </div>
      </nav>
    </>
  );
}

export default Navbar;