// import React, { useEffect, useState } from "react";
// import Sidebar from "../../components/Sidebar";
// import Navbar from "../../components/Navbar";
// import Footer from "../../components/Footer";
// import { getCategoryServ, getCategoryDetailsServ } from "../../services/category.service";
// import { addServiceServ } from "../../services/service.service";
// import Skeleton from "react-loading-skeleton";
// import "react-loading-skeleton/dist/skeleton.css";
// import { toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import moment from "moment";
// import { useNavigate } from "react-router-dom";

// function AddServiceData() {
//   const navigate = useNavigate()
//   const [formData, setFormData] = useState({
//     name: "",
//     banner: "",
//     categoryId: "",
//     subCategoryId: "",
//     price: "",
//     distance: "",
//     rate: "",
//     status: "",
//   });
//   const [categoryList, setCategoryList] = useState([]);
//   const [subCategoryList, setSubCategoryList] = useState([]);
//   const handleGetCategoryFunc = async () => {
//     try {
//       let response = await getCategoryServ({});
//       setCategoryList(response?.data?.data);
//     } catch (error) {}
//   };
//   const handleGetSubCategoryFunc = async (id) => {
//     try {
//       let response = await getCategoryDetailsServ(id);
//       setSubCategoryList(response?.data?.data?.SubCategoryList);
//     } catch (error) {}
//   };
//   useEffect(() => {
//     handleGetCategoryFunc();
//   }, []);
//   useEffect(() => {
//     if (formData?.categoryId) {
//       handleGetSubCategoryFunc(formData?.categoryId);
//     }
//   }, [formData?.categoryId]);
//   const [btnLoader, setBtnLoader] = useState(false);
//   const handleSubmitFunc = async () => {
//     setBtnLoader(true);
//     try {
//       const finalFormData = new FormData();
//       finalFormData.append("name", formData.name);
//       finalFormData.append("banner", formData.banner);
//       finalFormData.append("categoryId", formData.categoryId);
//       finalFormData.append("subCategoryId", formData.subCategoryId);
//       finalFormData.append("rate", formData.rate);
//       finalFormData.append("distance", formData.distance);
//       finalFormData.append("price", formData.price);
//       finalFormData.append("status", formData.status);
//       let response = await addServiceServ(finalFormData);
//       if (response?.data?.statusCode === "200") {
//         toast.success(response?.data?.message);
//         setFormData({
//           name: "",
//           banner: "",
//           categoryId: "",
//           subCategoryId: "",
//           price: "",
//           distance: "",
//           rate: "",
//           status: "",
//         });
//         navigate("/add-service-step2/"+response?.data?.data?._id)
//       } else {
//         toast.error(response?.data?.message);
//       }
//     } catch (error) {
//       toast.error(error?.response?.data?.message ? error?.response?.data?.message : "Internal Server Error");
//     }
//     setBtnLoader(false);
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
//             <h4 className="mx-3 p-2 bg-dark text-light shadow rounded mb-4 mt-3">Add Service : Step 1</h4>
//             <div className="col-md-12 row">
//               <div className="col-md-6 col-12 mb-4">
//                 <div className="bg-light border p-2 py-3 shadow rounded">
//                   <label>Name</label>
//                   <input
//                     value={formData?.name}
//                     onChange={(e) => setFormData({ ...formData, name: e.target.value })}
//                     className="form-control"
//                     placeholder="Enter service name"
//                   />
//                 </div>
//               </div>
//               <div className="col-md-6 col-12 mb-4">
//                 <div className="bg-light border p-2 py-3 shadow rounded">
//                   <label>Banner</label>
//                   <input
                    
//                     onChange={(e) => setFormData({ ...formData, banner: e.target.files[0] })}
//                     className="form-control"
//                     type="file"
//                   />
//                 </div>
//               </div>
//               <div className="col-md-6 col-12 mb-4">
//                 <div className="bg-light border p-2 py-3 shadow rounded">
//                   <label>Category</label>
//                   <select
//                     className="form-control"
//                     value={formData?.categoryId}
//                     onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
//                   >
//                     <option value="">Select Category</option>
//                     {categoryList?.map((v, i) => {
//                       return <option value={v?._id}>{v?.name}</option>;
//                     })}
//                   </select>
//                 </div>
//               </div>
//               <div className="col-md-6 col-12 mb-4">
//                 <div className="bg-light border p-2 py-3 shadow rounded">
//                   <label>Sub Category</label>
//                   <select
//                     className="form-control"
//                     value={formData?.subCategoryId}
//                     onChange={(e) => setFormData({ ...formData, subCategoryId: e.target.value })}
//                   >
//                     <option value="">Select Sub Category</option>
//                     {subCategoryList?.map((v, i) => {
//                       return <option value={v?._id}>{v?.name}</option>;
//                     })}
//                   </select>
//                 </div>
//               </div>
//               <div className="col-md-6 col-12 mb-4">
//                 <div className="bg-light border p-2 py-3 shadow rounded">
//                   <label>Price</label>
//                   <input
//                     value={formData?.price}
//                     onChange={(e) => setFormData({ ...formData, price: e.target.value })}
//                     className="form-control"
//                     placeholder="Enter price"
//                     type="number"
//                   />
//                 </div>
//               </div>
//               <div className="col-md-6 col-12 mb-4">
//                 <div className="bg-light border p-2 py-3 shadow rounded">
//                   <label>Distance</label>
//                   <input
//                     value={formData?.distance}
//                     onChange={(e) => setFormData({ ...formData, distance: e.target.value })}
//                     className="form-control"
//                     placeholder="Enter distance"
//                     type="text"
//                   />
//                 </div>
//               </div>
//               <div className="col-md-6 col-12 mb-4">
//                 <div className="bg-light border p-2 py-3 shadow rounded">
//                   <label>Rate</label>
//                   <input
//                     value={formData?.rate}
//                     onChange={(e) => setFormData({ ...formData, rate: e.target.value })}
//                     className="form-control"
//                     placeholder="Enter price"
//                     type="text"
//                   />
//                 </div>
//               </div>
//               <div className="col-md-6 col-12 mb-4">
//                 <div className="bg-light border p-2 py-3 shadow rounded">
//                   <label>Status</label>
//                   <select
//                     className="form-control"
//                     value={formData?.status}
//                     onChange={(e) => setFormData({ ...formData, status: e.target.value })}
//                   >
//                     <option value="">Select</option>
//                     <option value={true}>Active</option>
//                     <option value={false}>Inactive</option>
//                   </select>
//                 </div>
//               </div>
//               {btnLoader ? (
//                 <button className="btn btn-success w-100 mx-3" style={{ opacity: "0.5" }}>
//                   Saving ...
//                 </button>
//               ) : formData?.name &&
//                 formData?.banner &&
//                 formData?.categoryId &&
//                 formData?.subCategoryId &&
//                 formData?.price &&
//                 formData?.rate &&
//                 formData?.distance &&
//                 formData?.status ? (
//                 <button className="btn btn-success w-100 mx-3" onClick={handleSubmitFunc}>
//                   Save and Continue
//                 </button>
//               ) : (
//                 <button style={{ opacity: "0.5" }} className="btn btn-success w-100 mx-3">
//                   Save and Continue
//                 </button>
//               )}
//             </div>
//           </div>
//         </section>
//       </div>
//       <Footer />
//     </div>
//   );
// }

// export default AddServiceData;
