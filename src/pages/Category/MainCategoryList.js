// import React, { useEffect, useState } from "react";
// import Sidebar from "../../components/Sidebar";
// import Navbar from "../../components/Navbar";
// import Footer from "../../components/Footer";
// import {
//   getCategoryServ,
//   addCategoryServ,
//   deleteCategoryServ,
//   updateCategoryServ,
// } from "../../services/category.service";
// import Skeleton from "react-loading-skeleton";
// import "react-loading-skeleton/dist/skeleton.css";
// import { toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import moment from "moment";

// function MainCategoryList() {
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
//     if (list.length == 0) {
//       setShowSkelton(true);
//     }
//     try {
//       let response = await getCategoryServ(payload);
//       setList(response?.data?.data);
//       setStatics(response?.data?.documentCount);
//     } catch (error) {}
//     setShowSkelton(false);
//   };
//   const staticsArr = [
//     {
//       title: "Total Category",
//       count: statics?.totalCount,
//       bgColor: "bg-primary",
//     },
//     {
//       title: "Active Category",
//       count: statics?.activeCount,
//       bgColor: "bg-success",
//     },
//     {
//       title: "Inactive Category",
//       count: statics?.inactiveCount,
//       bgColor: "bg-warning",
//     },
//   ];
//   useEffect(() => {
//     handleGetCategoryFunc();
//   }, [payload]);
//   const [isLoading, setIsLoading] = useState(false);
//   const [addFormData, setAddFormData] = useState({
//     name: "",
//     image: "",
//     status: "",
//     show: false,
//     imgPrev:''
//   });
//   const handleAddCategoryFunc = async () => {
//     setIsLoading(true);
//     const formData = new FormData();
//     formData?.append("name", addFormData?.name);
//     formData?.append("image", addFormData?.image);
//     formData?.append("status", addFormData?.status);
//     try {
//       let response = await addCategoryServ(formData);
//       if (response?.data?.statusCode == "200") {
//         toast.success(response?.data?.message);
//         setAddFormData({
//           name: "",
//           image: "",
//           status: "",
//           show: false,
//           imgPrev:""
//         });
//         handleGetCategoryFunc();
//       }
//     } catch (error) {
//       toast.error(error?.response?.data?.message ? error?.response?.data?.message : "Internal Server Error");
//     }
//     setIsLoading(false);
//   };
//   const handleDeleteCategoryFunc = async (id) => {
//     const confirmed = window.confirm("Are you sure you want to delete this category?");
//     if (confirmed) {
//       try {
//         let response = await deleteCategoryServ(id);
//         if (response?.data?.statusCode == "200") {
//           toast?.success(response?.data?.message);
//           handleGetCategoryFunc();
//         }
//       } catch (error) {
//         toast.error(error?.response?.data?.message ? error?.response?.data?.message : "Internal Server Error");
//       }
//     }
//   };
//   const [editFormData, setEditFormData] = useState({
//     name: "",
//     image: "",
//     status: "",
//     _id: "",
//     imgPrev:""
//   });
//   const handleUpdateCategoryFunc = async () => {
//     setIsLoading(true);
//     const formData = new FormData();
//     if(editFormData?.image){
//       formData?.append("image", editFormData?.image);
//     }
//     formData?.append("name", editFormData?.name);
//     formData?.append("status", editFormData?.status);
//     formData?.append("_id", editFormData?._id);
//     try {
//       let response = await updateCategoryServ(formData);
//       if (response?.data?.statusCode == "200") {
//         toast.success(response?.data?.message);
//         setEditFormData({
//           name: "",
//           image: "",
//           status: "",
//           _id: "",
//         });
//         handleGetCategoryFunc();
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
//       <Sidebar selectedMenu="Category" selectedSubMenu="Main Category" />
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
//                     <h5 className="mb-md-3 mb-lg-0">Category</h5>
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
//                       onClick={() => setAddFormData({ ...addFormData, show: true })}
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
//                             Image
//                           </th>
//                           <th className="text-center">Category Name</th>
//                           <th className="text-center">Status</th>
//                           <th className="text-center">Created At</th>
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
//                                   </tr>
//                                   <div className="py-2"></div>
//                                 </>
//                               );
//                             })
//                           : list?.map((v, i) => {
//                               return (
//                                 <>
//                                   <tr>
//                                     <td className="text-center">
//                                       <img src={v?.image} style={{ height: "30px" }} />
//                                     </td>
//                                     <td className="font-weight-600 text-center">{v?.name}r</td>
//                                     <td className="text-center">
//                                       {v?.status ? (
//                                         <div className="badge badge-success ">Active</div>
//                                       ) : (
//                                         <div className="badge badge-warning ">Inactive</div>
//                                       )}
//                                     </td>
//                                     <td className="text-center">{moment(v?.createdAt).format("DD-MM-YY")}</td>
//                                     <td className="text-center">
//                                       <a
//                                         onClick={() =>{
//                                           setEditFormData({ name: v?.name, image: "",imgPrev:v?.image, status: v?.status, _id: v?._id })
//                                         }
//                                         }
//                                         className="btn btn-info mx-2 text-light"
//                                       >
//                                         Edit
//                                       </a>
//                                       <a
                                       
//                                         onClick={() => handleDeleteCategoryFunc(v?._id)}
//                                         className="btn btn-warning mx-2 text-light"
//                                       >
//                                         Delete
//                                       </a>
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
//       {addFormData?.show && (
//         <div className="modal fade show d-flex align-items-center  justify-content-center " tabIndex="-1">
//           <div className="modal-dialog">
//             <div className="modal-content" style={{ borderRadius: "16px", background: "#f7f7f5", width: "364px" }}>
//               <div className="d-flex justify-content-end pt-4 pb-0 px-4">
//                 <img
//                   src="https://cdn-icons-png.flaticon.com/128/9068/9068699.png"
//                   style={{ height: "20px" }}
//                   onClick={() =>
//                     setAddFormData({
//                       name: "",
//                       image: "",
//                       status: "",
//                       show: false,
//                     })
//                   }
//                 />
//               </div>

//               <div className="modal-body">
//                 <div
//                   style={{
//                     wordWrap: "break-word",
//                     whiteSpace: "pre-wrap",
//                   }}
//                   className="d-flex justify-content-center w-100"
//                 >
//                   <div className="w-100 px-2">
//                     <h5 className="mb-4">Add Category</h5>
//                     <div className="p-3 border rounded mb-2">
//                       {addFormData?.imgPrev ? <img src={addFormData?.imgPrev} className="img-fluid w-100 shadow rounded" />:<p className="mb-0 text-center">No Item Selected !</p>}
                      
//                       </div>
//                     <label className="">Upload Image</label>
//                     <input
//                       className="form-control"
//                       type="file"
//                       onChange={(e) => setAddFormData({ ...addFormData, image: e.target.files[0], imgPrev: URL.createObjectURL(e.target.files[0])})}
//                     />
//                     <label className="mt-3">Name</label>
//                     <input
//                       className="form-control"
//                       type="text"
//                       onChange={(e) => setAddFormData({ ...addFormData, name: e.target.value })}
//                     />
//                     <label className="mt-3">Status</label>
//                     <select
//                       className="form-control"
//                       onChange={(e) => setAddFormData({ ...addFormData, status: e.target.value })}
//                     >
//                       <option value="">Select Status</option>
//                       <option value={true}>Active</option>
//                       <option value={false}>Inactive</option>
//                     </select>
//                     {addFormData?.name && addFormData?.status && addFormData?.image ? (
//                       <button className="btn btn-success w-100 mt-4" onClick={!isLoading && handleAddCategoryFunc}>
//                         {isLoading ? "Saving..." : "Submit"}
//                       </button>
//                     ) : (
//                       <button className="btn btn-success w-100 mt-4" style={{ opacity: "0.5" }}>
//                         Submit
//                       </button>
//                     )}
//                   </div>
//                 </div>
//                 <div className="d-flex justify-content-center"></div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//       {addFormData?.show && <div className="modal-backdrop fade show"></div>}
//       {editFormData?._id && (
//         <div className="modal fade show d-flex align-items-center  justify-content-center " tabIndex="-1">
//           <div className="modal-dialog">
//             <div className="modal-content" style={{ borderRadius: "16px", background: "#f7f7f5", width: "364px" }}>
//               <div className="d-flex justify-content-end pt-4 pb-0 px-4">
//                 <img
//                   src="https://cdn-icons-png.flaticon.com/128/9068/9068699.png"
//                   style={{ height: "20px" }}
//                   onClick={() =>
//                     setEditFormData({
//                       name: "",
//                       image: "",
//                       status: "",
//                       _id: "",
//                     })
//                   }
//                 />
//               </div>

//               <div className="modal-body">
//                 <div
//                   style={{
//                     wordWrap: "break-word",
//                     whiteSpace: "pre-wrap",
//                   }}
//                   className="d-flex justify-content-center w-100"
//                 >
//                   <div className="w-100 px-2">
//                     <h5 className="mb-4">Update Category</h5>
//                     <div className="p-3 border rounded mb-2">
//                       <img src={editFormData?.imgPrev} className="img-fluid w-100 shadow rounded" />
//                       </div>
//                     <label className="">Upload Image</label>
//                     <input
//                       className="form-control"
//                       type="file"
//                       onChange={(e) => setEditFormData({ ...editFormData, image: e.target.files[0], imgPrev: URL.createObjectURL(e.target.files[0])})}
//                     />
//                     <label className="mt-3">Name</label>
//                     <input
//                       className="form-control"
//                       type="text"
//                       onChange={(e) => setEditFormData({ ...editFormData, name: e.target.value })}
//                       value={editFormData?.name}
//                     />
//                     <label className="mt-3">Status</label>
//                     <select
//                       className="form-control"
//                       onChange={(e) => setEditFormData({ ...editFormData, status: e.target.value })}    
//                       value={editFormData?.status}
//                     >
//                       <option value="">Select Status</option>
//                       <option value={true}>Active</option>
//                       <option value={false}>Inactive</option>
//                     </select>
//                     {editFormData?.name && editFormData?.status  ? (
//                       <button className="btn btn-success w-100 mt-4" onClick={!isLoading && handleUpdateCategoryFunc}>
//                         {isLoading ? "Saving..." : "Submit"}
//                       </button>
//                     ) : (
//                       <button className="btn btn-success w-100 mt-4" style={{ opacity: "0.5" }}>
//                         Submit
//                       </button>
//                     )}
//                   </div>
//                 </div>
//                 <div className="d-flex justify-content-center"></div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//       {editFormData?._id && <div className="modal-backdrop fade show"></div>}
//     </div>
//   );
// }

// export default MainCategoryList;
