// import React, { useEffect, useState } from "react";
// import Sidebar from "../../components/Sidebar";
// import Navbar from "../../components/Navbar";
// import Footer from "../../components/Footer";
// import { getServiceServ, deleteServiceServ } from "../../services/service.service";
// import Skeleton from "react-loading-skeleton";
// import "react-loading-skeleton/dist/skeleton.css";
// import { toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import moment from "moment";
// import {useNavigate} from "react-router-dom"

// function ServiceList() {
//   const navigate = useNavigate()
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
//   const handleGetCategoryFunc = async () => {
//     if (list?.length === 0) {
//       setShowSkelton(true);
//     }
//     try {
//       let response = await getServiceServ(payload);
//       setList(response?.data?.data);
//       setStatics(response?.data?.documentCount);
//     } catch (error) {}
//     setShowSkelton(false);
//   };
//   const staticsArr = [
//     {
//       title: "Total Services",
//       count: statics?.totalCount,
//       bgColor: "bg-primary",
//     },
//     {
//       title: "Active Services",
//       count: statics?.activeCount,
//       bgColor: "bg-success",
//     },
//     {
//       title: "Inactive Services",
//       count: statics?.inactiveCount,
//       bgColor: "bg-warning",
//     },
//   ];
//   useEffect(() => {
//     handleGetCategoryFunc();
//   }, [payload]);
//   const [isLoading, setIsLoading] = useState(false);

//   const handleDeleteServiceFunc = async (id) => {
//     setIsLoading(id);
//     const confirmed = window.confirm("Are you sure you want to delete this service?");
//     if (confirmed) {
//       try {
//         let response = await deleteServiceServ(id);
//         if (response?.data?.statusCode === "200") {
//           toast?.success(response?.data?.message);
//           handleGetCategoryFunc();
//         }
//       } catch (error) {
//         toast.error(error?.response?.data?.message ? error?.response?.data?.message : "Internal Server Error");
//       }
//     }
//     setIsLoading(null);
//   };

//   return (
//     <div className="main-wrapper main-wrapper-1">
//       <div className="navbar-bg" />
//       <Navbar />
//       <Sidebar selectedMenu="Services" selectedSubMenu="Services" />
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
//                   <div className="col-12 col-md-12 col-lg-2 my-auto">
//                     <h5 className="mb-md-3 mb-lg-0">Services</h5>
//                   </div>
//                   <div className="col-12 col-md-4 col-lg-4">
//                     <div className="mb-3 mb-md-0">
//                       <input
//                         onChange={(e) => setPayload({ ...payload, searchKey: e.target.value })}
//                         className="form-control w-100"
//                         placeholder="Search"
//                         style={{ borderRadius: "20px" }}
//                       />
//                     </div>
//                   </div>
//                   <div className="col-12 col-md-4 col-lg-2">
//                     <select
//                       className="form-control w-100 mb-3 mb-md-0"
//                       style={{ borderRadius: "20px" }}
//                       onChange={(e) => setPayload({ ...payload, status: e.target.value })}
//                     >
//                       <option value="">Select Status</option>
//                       <option value={true}>Active</option>
//                       <option value={false}>Inactive</option>
//                     </select>
//                   </div>
//                   <div className="col-12 col-md-4 col-lg-2">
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
//                   <div className="col-12 col-md-4 col-lg-2">
//                     <button
//                       className="btn btn-danger w-100"
//                       onClick={() => navigate("/add-service")}
//                       style={{ height: "40px", borderRadius: "20px" }}
//                     >
//                       Add New <i className="fas fa-plus" />
//                     </button>
//                   </div>
//                 </div>
//                 {/* <hr/> */}
//                 <div className="card-body px-2">
//                   <div className="table-responsive table-invoice">
//                     <table className="table table-striped">
//                       <tbody>
//                         <tr style={{ background: "#F3F3F3" }}>
//                           <th className="text-center " style={{ borderRadius: "30px 0px 0px 30px" }}>
//                             Name
//                           </th>
//                           <th className="text-center">Status</th>
//                           <th className="text-center">Distance</th>
//                           <th className="text-center">Rate</th>
//                           <th className="text-center">Price</th>
//                           <th className="text-center">Description</th>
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
//                                   </tr>
//                                   <div className="py-2"></div>
//                                 </>
//                               );
//                             })
//                           : list?.map((v, i) => {
//                               return (
//                                 <>
//                                   <tr>
//                                     <td className="text-center">{v?.name}</td>
//                                     <td className="text-center">
//                                       {v?.status ? (
//                                         <div className="badge badge-success ">Active</div>
//                                       ) : (
//                                         <div className="badge badge-warning ">Inactive</div>
//                                       )}
//                                     </td>
//                                     <td className="font-weight-600 text-center">{v?.distance}</td>

//                                     <td className="text-center">{v?.rate}</td>
//                                     <td className="text-center">{v?.price} Rs</td>
//                                     <td className="">
//                                       <div
//                                         className="btn btn-secondary mx-2 text-dark border shadow"
//                                         style={{ width: "200px" }}
//                                       >
//                                         {v?.description?.map((v, i) => {
//                                           return <li>{v}</li>;
//                                         })}
//                                       </div>
//                                     </td>
//                                     <td className="text-center">
//                                       <a className="btn btn-info mx-2 text-light">View</a>
//                                       <a className="btn btn-primary mx-2 text-light" onClick={()=>navigate("/add-service-step2/"+v?._id)}>Edit</a>
//                                       {isLoading === v?._id ? (
//                                         <a style={{ opacity: "0.5" }} className="btn btn-warning mx-2 text-light">
//                                           Deleting ...
//                                         </a>
//                                       ) : (
//                                         <a
//                                           onClick={() => handleDeleteServiceFunc(v?._id)}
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

// export default ServiceList;
