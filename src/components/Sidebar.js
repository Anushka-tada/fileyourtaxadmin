// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// function Sidebar({ selectedMenu, selectedSubMenu }) {
//   const navItemArr = [
//     {
//       menu: "Dashboard",
//       icon: "fas fa-fire",
//       subMenu: [
//         {
//           name: "Main Dashboard",
//           url: "/",
//         },
//       ],
//     },
//     {
//       menu: "ITR",
//       icon: "fas fa-table",
//       subMenu: [
//         {
//           name: "ITR Request",
//           url: "/itr-request",
//         },        
//       ],
//     },
//     {
//       menu: "Support",
//       icon: "fas fa-phone",
//       subMenu: [
//         {
//           name: "Faq",
//           url: "/faq",
//         },
//         {
//           name: "Terms & Condition",
//           url: "/terms-and-condition",
//         },
//         {
//           name: "Privacy Policy",
//           url: "/privacy-policy",
//         },
//         {
//           name: "Contact Query",
//           url: "/contact-us",
//         },
//       ],
//     },
//   ];
// const[clickedItem, setClickedItem]=useState(selectedMenu)
//   return (
//     <div className="main-sidebar sidebar-style-2 " style={{ overflow: "scroll"}}>
//       <aside id="sidebar-wrapper">
//         <div className="sidebar-brand">
//           <a>File Your Tax</a>
//         </div>
//         <div className="sidebar-brand sidebar-brand-sm">
//           <a>FYT</a>
//         </div>
//         <ul className="sidebar-menu">
//           {navItemArr?.map((v, i) => {
//             return (
//               <>
//                 <li className="menu-header ">{v?.menu}</li>
//                 <li onClick={()=>setClickedItem(clickedItem == v?.menu ? selectedMenu : v?.menu)} className={"dropdown  " + (selectedMenu == v?.menu && " active")}>
//                   <a className="nav-link has-dropdown " style={{ cursor: "pointer" }}>
//                     <i className={v?.icon} />
//                     <span>{v?.menu}</span>
//                   </a>
//                   {clickedItem == v?.menu && <ul >
//                     {v?.subMenu?.map((v, i) => {
//                       return (
//                         <li>
//                           <Link
//                             to={v?.url}
//                             className={
//                               "nav-link " +
//                               (selectedSubMenu == v?.name
//                                 ? " text-primary font-weight-600"
//                                 : " text-muted font-weight-400")
//                             }
//                             style={{ cursor: "pointer" }}
//                           >
//                             {v?.name}
//                           </Link>
//                         </li>
//                       );
//                     })}
//                   </ul>}
                  
//                 </li>
//               </>
//             );
//           })}
//         </ul>
        
//       </aside>
//     </div>
//   );
// }

// export default Sidebar;

import React, { useState } from "react";
import { Link } from "react-router-dom";

const navItemArr = [
  {
    menu: "Dashboard",
    icon: "ti ti-layout-dashboard",
    subMenu: [{ name: "Main Dashboard", url: "/" }],
  },
  {
    menu: "ITR",
    icon: "ti ti-table",
    subMenu: [{ name: "ITR Request", url: "/itr-request" }],
  },
  {
    menu: "Users",
    icon: "ti ti-users",
    subMenu: [{ name: "User List", url: "/user-list" }],
  },
  {
    menu: "Inquiries",
    icon: "ti ti-question-mark",
    subMenu: [{ name: "Inquiry List", url: "/inquiry-list" }],
  },
  {
    menu: "Support",
    icon: "ti ti-headset",
    subMenu: [
      { name: "Faq", url: "/faq" },
      { name: "Terms & Condition", url: "/terms-and-condition" },
      { name: "Privacy Policy", url: "/privacy-policy" },
      { name: "Contact Query", url: "/contact-us" },
    ],
  },
];

function Sidebar({ selectedMenu, selectedSubMenu, user = { name: "Admin User", role: "Super Admin", initials: "AD" } }) {
  const [openMenus, setOpenMenus] = useState(
    new Set(selectedMenu ? [selectedMenu] : [])
  );

  const toggleMenu = (menuName) => {
    setOpenMenus((prev) => {
      const next = new Set(prev);
      next.has(menuName) ? next.delete(menuName) : next.add(menuName);
      return next;
    });
  };

  return (
    <>
      <style>{`
        @import url('https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@latest/tabler-icons.min.css');

        .fyt-sidebar {
          position: fixed; top: 0; left: 0;
          height: 100%; width: 270px;
          background: #134e4a;
          display: flex; flex-direction: column;
          z-index: 880; overflow: hidden;
        }
        .fyt-brand {
          height: 64px; flex-shrink: 0;
          display: flex; align-items: center; justify-content: center;
          border-bottom: 1px solid rgba(20,184,166,0.25);
        }
        .fyt-brand a {
          font-size: 14px; font-weight: 500;
          letter-spacing: 2.5px; text-transform: uppercase;
          color: #5eead4; text-decoration: none;
        }
        .fyt-sidebar-inner {
          flex: 1; overflow-y: auto; overflow-x: hidden;
          padding: 10px 0 20px;
        }
        .fyt-sidebar-inner::-webkit-scrollbar { width: 3px; }
        .fyt-sidebar-inner::-webkit-scrollbar-thumb {
          background: rgba(20,184,166,0.3); border-radius: 4px;
        }
        .fyt-menu { list-style: none; margin: 0; padding: 0; }
        .fyt-divider {
          height: 0.5px; background: rgba(20,184,166,0.15);
          margin: 8px 18px;
        }
        .fyt-menu-header {
          padding: 16px 18px 5px;
          font-size: 10px; font-weight: 500;
          letter-spacing: 1.8px; text-transform: uppercase;
          color: rgba(94,234,212,0.4);
        }
        .fyt-menu-item { margin: 2px 10px; border-radius: 8px; overflow: hidden; }
        .fyt-menu-link {
          display: flex; align-items: center;
          height: 42px; padding: 0 12px;
          color: rgba(204,251,241,0.65);
          cursor: pointer; border-radius: 8px;
          transition: background 0.18s, color 0.18s;
          user-select: none;
        }
        .fyt-menu-link:hover { background: rgba(20,184,166,0.15); color: #ccfbf1; }
        .fyt-menu-item.active > .fyt-menu-link { background: #14b8a6; color: #f0fdfa; }
        .fyt-menu-link i.menu-icon { width: 24px; font-size: 16px; text-align: center; flex-shrink: 0; }
        .fyt-menu-link .menu-label { flex: 1; font-size: 13px; font-weight: 400; margin-left: 10px; }
        .fyt-chevron { font-size: 10px; opacity: 0.5; transition: transform 0.22s ease; }
        .fyt-chevron.open { transform: rotate(90deg); }
        .fyt-submenu {
          list-style: none; padding: 3px 0; margin: 0;
          background: rgba(0,0,0,0.15);
          border-radius: 0 0 8px 8px;
          max-height: 0; opacity: 0; overflow: hidden;
          transition: max-height 0.25s ease, opacity 0.2s;
        }
        .fyt-submenu.open { max-height: 300px; opacity: 1; }
        .fyt-submenu li a {
          display: flex; align-items: center;
          height: 34px; padding: 0 12px 0 46px;
          font-size: 12.5px; font-weight: 400;
          color: rgba(153,232,212,0.6);
          text-decoration: none; border-radius: 4px;
          margin: 1px 6px;
          transition: color 0.15s, background 0.15s;
        }
        .fyt-submenu li a:hover { color: #5eead4; background: rgba(20,184,166,0.12); }
        .fyt-submenu li a.active-sub { color: #ccfbf1; font-weight: 500; }
        .fyt-footer {
          padding: 12px 14px; flex-shrink: 0;
          border-top: 1px solid rgba(20,184,166,0.18);
        }
        .fyt-user { display: flex; align-items: center; gap: 10px; }
        .fyt-avatar {
          width: 32px; height: 32px; border-radius: 50%;
          background: #14b8a6;
          display: flex; align-items: center; justify-content: center;
          font-size: 12px; font-weight: 500; color: #f0fdfa; flex-shrink: 0;
          margin: 0;
        }
        .fyt-user-name { font-size: 12.5px; font-weight: 500; color: #ccfbf1; margin: 0; }
        .fyt-user-role { font-size: 11px; color: rgba(94,234,212,0.45); margin: 0; }
      `}</style>

      <div className="fyt-sidebar">
        <div className="fyt-brand">
          <a href="/">File Your Tax</a>
        </div>

        <div className="fyt-sidebar-inner">
          <ul className="fyt-menu">
            {navItemArr.map((section, idx) => {
              const isActive = selectedMenu === section.menu;
              const isOpen = openMenus.has(section.menu);
              return (
                <React.Fragment key={section.menu}>
                  {idx > 0 && <li><div className="fyt-divider" /></li>}
                  <li className="fyt-menu-header">{section.menu}</li>
                  <li className={`fyt-menu-item${isActive ? " active" : ""}`}>
                    <div className="fyt-menu-link" onClick={() => toggleMenu(section.menu)}>
                      <i className={`menu-icon ${section.icon}`} aria-hidden="true" />
                      <span className="menu-label">{section.menu}</span>
                      {section.subMenu.length > 0 && (
                        <i className={`ti ti-chevron-right fyt-chevron${isOpen ? " open" : ""}`} aria-hidden="true" />
                      )}
                    </div>
                    {section.subMenu.length > 0 && (
                      <ul className={`fyt-submenu${isOpen ? " open" : ""}`}>
                        {section.subMenu.map((sub) => (
                          <li key={sub.name}>
                            <Link
                              to={sub.url}
                              className={selectedSubMenu === sub.name ? "active-sub" : ""}
                            >
                              {sub.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                </React.Fragment>
              );
            })}
          </ul>
        </div>

        <div className="fyt-footer">
          <div className="fyt-user">
            <div className="fyt-avatar">{user.initials}</div>
            <div>
              <p className="fyt-user-name">{user.name}</p>
              <p className="fyt-user-role">{user.role}</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Sidebar;