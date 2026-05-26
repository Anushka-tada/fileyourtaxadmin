// import React, { useEffect, useState } from "react";
// import Sidebar from "../../components/Sidebar";
// import Navbar from "../../components/Navbar";
// import Footer from "../../components/Footer";
// import { getUserListServ, deleteUserServ } from "../../services/user.service";
// import Skeleton from "react-loading-skeleton";
// import "react-loading-skeleton/dist/skeleton.css";
// import { toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import moment from "moment";
// import NoDataFound from "../../components/NoDataFound"
// function VenderList() {
//   const [list, setList] = useState([]);
//   const [statics, setStatics] = useState(null);
//   const [payload, setPayload] = useState({
//     searchKey: "",
//     status: "",
//     pageNo: 1,
//     pageCount: 10,
//     sortByField: "",
//   });
//   const [showSkelton, setShowSkelton] = useState(false);
//   const handleGetUserFunc = async () => {
//     if (list.length == 0) {
//       setShowSkelton(true);
//     }
//     try {
//       let response = await getUserListServ(payload);
//       setList(response?.data?.data);
//       setStatics(response?.data?.documentCount);
//     } catch (error) {}
//     setShowSkelton(false);
//   };
//   const staticsArr = [
//     {
//       title: "Total Users",
//       count: statics?.totalCount,
//       bgColor: "bg-primary",
//     },
//     {
//       title: "Profile Completed",
//       count: statics?.activeCount,
//       bgColor: "bg-success",
//     },
//     {
//       title: "Incompleted Profile",
//       count: statics?.inactiveCount,
//       bgColor: "bg-warning",
//     },
//   ];
//   useEffect(() => {
//     handleGetUserFunc();
//   }, [payload]);
//   const [deleteId, setDeleteId] = useState(null);

//   const handleDeleteUserFunc = async (id) => {
//     setDeleteId(id);
//     const confirmed = window.confirm("Are you sure you want to delete the User?");
//     if (confirmed) {
//       try {
//         let response = await deleteUserServ(id);
//         if (response?.data?.statusCode == "200") {
//           toast?.success(response?.data?.message);
//           handleGetUserFunc();
//         }
//       } catch (error) {
//         toast.error(error?.response?.data?.message ? error?.response?.data?.message : "Internal Server Error");
//       }
//     }
//     setDeleteId(null);
//   };
// return(
//     <div className="main-wrapper main-wrapper-1">
//     <div className="navbar-bg" />
//     <Navbar />
//     <Sidebar selectedMenu="User Management" selectedSubMenu="Vendors" />
//     {/* Main Content */}
//     <div className="main-content">
//       <section className="section mt-5 pt-5">
//         <NoDataFound/>
//       </section>
//     </div>
//     <Footer />
//   </div> 
// )
//   return (
//     <div className="main-wrapper main-wrapper-1">
//       <div className="navbar-bg" />
//       <Navbar />
//       <Sidebar selectedMenu="User Management" selectedSubMenu="Venders" />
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
//             <div className="col-md-12">
//               <div className="card">
//                 <div className="row  py-2 py-md-4 px-3">
//                   <div className="col-12 col-md-12 col-lg-3 my-auto">
//                     <h5 className="mb-md-3 mb-lg-0">User</h5>
//                   </div>
//                   <div className="col-12 col-md-4 col-lg-3">
//                     <div className="mb-3 mb-md-0">
//                       <input
//                         onChange={(e) => setPayload({ ...payload, searchKey: e.target.value })}
//                         className="form-control w-100"
//                         placeholder="Search"
//                         style={{ borderRadius: "20px" }}
//                       />
//                     </div>
//                   </div>
//                   <div className="col-12 col-md-4 col-lg-3">
//                     <select
//                       className="form-control w-100 mb-3 mb-md-0"
//                       style={{ borderRadius: "20px" }}
//                       onChange={(e) => setPayload({ ...payload, status: e.target.value })}
//                     >
//                       <option value="">Select Status</option>
//                       <option value="">All</option>
//                       <option value="completed">Profile Completed</option>
//                     </select>
//                   </div>
//                   <div className="col-12 col-md-4 col-lg-3">
//                     <select
//                       className="form-control w-100 mb-3 mb-md-0"
//                       style={{ borderRadius: "20px" }}
//                       onChange={(e) => setPayload({ ...payload, sortByField: e.target.value })}
//                     >
//                       <option value="">Sort By</option>
//                       <option value="name">A To Z</option>
//                       <option value="createdAt">Newest to Oldest</option>
//                     </select>
//                   </div>
//                 </div>
//                 {/* <hr/> */}
//                 <div className="card-body px-2">
//                   <div className="table-responsive table-invoice">
//                     <table className="table table-striped">
//                       <tbody>
//                         <tr style={{ background: "#F3F3F3" }}>
//                           <th className="text-center " style={{ borderRadius: "30px 0px 0px 30px" }}>
//                             Sr No.
//                           </th>
//                           <th className="text-center">Profile Image</th>
//                           <th className="text-center">Full Name</th>
//                           <th className="text-center">Phone Number</th>
//                           <th className="text-center">Email</th>
//                           <th className="text-center">Wishlist</th>
//                           <th className="text-center">Order List</th>
//                           <th className="text-center">Address</th>
//                           <th className="text-center" style={{ borderRadius: "0px 30px 30px 0px" }}>
//                             Action
//                           </th>
//                         </tr>
//                         <div className="py-2"></div>
//                         {showSkelton
//                           ? [1, 2, 3, 4, 5, 6, 7, 8, 9]?.map((v, i) => {
//                               return (
//                                 <>
//                                   <tr key={i}>
//                                     <td className="text-center">
//                                       <Skeleton width={50} height={50} borderRadius={25} />
//                                     </td>
//                                     <td className="text-center">
//                                       <Skeleton width={100} height={25} />
//                                     </td>
//                                     <td className="text-center">
//                                       <Skeleton width={100} height={25} />
//                                     </td>
//                                     <td className="text-center">
//                                       <Skeleton width={100} height={25} />
//                                     </td>
//                                     <td className="text-center">
//                                       <Skeleton width={100} height={25} />
//                                     </td>
//                                     <td className="text-center">
//                                       <Skeleton width={100} height={25} />
//                                     </td>
//                                     <td className="text-center">
//                                       <Skeleton width={100} height={25} />
//                                     </td>
//                                     <td className="text-center">
//                                       <Skeleton width={100} height={25} />
//                                     </td>
//                                     <td className="text-center">
//                                       <Skeleton width={100} height={25} />
//                                     </td>
//                                   </tr>
//                                   <div className="py-2"></div>
//                                 </>
//                               );
//                             })
//                           : list?.map((v, i) => {
//                               return (
//                                 <>
//                                   <tr>
//                                     <td className="text-center">{i + 1}</td>
//                                     <td className="font-weight-600 text-center">
//                                       {" "}
//                                       <img
//                                         src={
//                                           v?.image
//                                             ? v?.image
//                                             : "https://cdn-icons-png.flaticon.com/128/3177/3177440.png"
//                                         }
//                                         style={{ height: "40px", width: "40px", borderRadius: "50%" }}
//                                       />
//                                     </td>

//                                     <td className="text-center">{v?.firstName + " " + v?.lastName}</td>
//                                     <td className="text-center">{v?.phoneNumber}</td>
//                                     <td className="text-center">{v?.email}</td>
//                                     <td className="text-center">{v?.wishList?.length} Items</td>
//                                     <td className="text-center">{v?.bookingList?.length} Items</td>
//                                     <td className="text-center">
//                                       {v?.addressList?.length > 0 ? (
//                                         <div
//                                           className="border p-1 px-2 text-left shadow-sm bg-secondary rounded"
//                                           style={{ width: "250px" }}
//                                         >
//                                           <i className="fa fa-map-marker"></i> {v?.addressList[0].addressLine1},{" "}
//                                           {v?.addressList[0]?.addressLine2}, {v?.addressList[0]?.landmark} ,{" "}
//                                           {v?.addressList[0]?.pincode}, {v?.addressList[0]?.city}
//                                         </div>
//                                       ) : (
//                                         "Not Provided"
//                                       )}
//                                     </td>

//                                     <td className="text-center">
//                                       {deleteId == v?._id ? (
//                                         <a style={{ opacity: "0.5" }} className="btn btn-warning mx-2 text-light">
//                                           Deleting ...
//                                         </a>
//                                       ) : (
//                                         <a
//                                           onClick={() => handleDeleteUserFunc(v?._id)}
//                                           className="btn btn-warning mx-2 text-light"
//                                         >
//                                           Delete
//                                         </a>
//                                       )}
//                                     </td>
//                                   </tr>
//                                   <div className="py-2"></div>
//                                 </>
//                               );
//                             })}
//                       </tbody>
//                     </table>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>
//       </div>
//       <Footer />
//     </div>
//   );
// }

// export default VenderList;
