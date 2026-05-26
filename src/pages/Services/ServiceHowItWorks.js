// import React, { useEffect, useState } from "react";
// import Sidebar from "../../components/Sidebar";
// import Navbar from "../../components/Navbar";
// import Footer from "../../components/Footer";
// import { addHowItWorksServ, deleteHowItWorksServiceServ } from "../../services/service.service";
// import { getServiceDetailsServ } from "../../services/service.service";
// import Skeleton from "react-loading-skeleton";
// import "react-loading-skeleton/dist/skeleton.css";
// import { toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import moment from "moment";
// import { useNavigate, useParams } from "react-router-dom";

// function ServiceHowItWorks() {
//   const navigate = useNavigate();
//   const params = useParams();
//   const [formData, setFormData] = useState({
//     title: "",
//     subTitle: "",
//     image: "",
//   });
//   const [btnLoader, setBtnLoader] = useState(false);
//   const handleSubmitFunc = async () => {
//     setBtnLoader(true);
//     try {
//       const finalFormData = new FormData();
//       finalFormData.append("title", formData.title);
//       finalFormData.append("subTitle", formData.subTitle);
//       finalFormData.append("image", formData.image);
//       finalFormData.append("id", params.id);
//       let response = await addHowItWorksServ(finalFormData);
//       if (response?.data?.statusCode === "200") {
//         toast.success(response?.data?.message);
//         setFormData({
//           title: "",
//           subTitle: "",
//           image: "",
//         });
//         getDetailsFunc();
//       } else {
//         toast.error(response?.data?.message);
//       }
//     } catch (error) {
//       toast.error(error?.response?.data?.message ? error?.response?.data?.message : "Internal Server Error");
//     }
//     setBtnLoader(false);
//   };
//   const [details, setDetails] = useState(null);
//   const getDetailsFunc = async () => {
//     try {
//       let response = await getServiceDetailsServ({ id: params?.id, serviceType: "service" });
//       setDetails(response?.data?.data);
//     } catch (error) {
//       toast.error("Internal Server Error");
//     }
//   };
//   useEffect(() => {
//     getDetailsFunc();
//   }, [params?.id]);
//   const deleteHowItWorksFunc = async (title) => {
//     const confirmed = window.confirm("Are you sure you want to delete this step?");
//     if (confirmed) {
//       try {
//         let response = await deleteHowItWorksServiceServ({ id: params?.id, title: title });
//         if (response?.data?.statusCode === "200") {
//           toast.success(response?.data?.message);
//           getDetailsFunc();
//         }
//       } catch (error) {
//         toast.error("Internal Server Error");
//       }
//     }
//   };
//   return (
//     <div className="main-wrapper main-wrapper-1">
//       <div className="navbar-bg" />
//       <Navbar />
//       <Sidebar selectedMenu="Services" selectedSubMenu="Service" />
//       {/* Main Content */}
//       <div className="main-content">
//         <section className="section">
//           <div className="row">
//             {details?.howItWorks?.map((v, i) => {
//               return (
//                 <div className="col-3">
//                   <div className="border p-2 bg-secondary shadow-sm rounded">
//                     <div className="d-flex justify-content-between align-items-center mb-2">
//                       <h6 className="mb-0">Step {i + 1}</h6>
//                       <img
//                         style={{ height: "16px" }}
//                         onClick={() => deleteHowItWorksFunc(v?.title)}
//                         src="https://cdn-icons-png.flaticon.com/128/9068/9068699.png"
//                       />
//                     </div>
//                     <img style={{ height: "120px", width: "100%" }} src={v?.image} className="img-fluid" />
//                     <h5 className="mb-0 mt-2">{v?.title}</h5>
//                     <p className="mb-0">{v?.subTitle}</p>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//           <div className="row">
//             <h4 className="mx-3 p-2 bg-dark text-light shadow rounded mb-4 mt-3">Add How It Works</h4>

//             <div className="col-md-12 row">
//               <div className="col-md-6 col-12 mb-4">
//                 <div className="bg-light border p-2 py-3 shadow rounded">
//                   <label>Tilte</label>
//                   <input
//                     value={formData?.title}
//                     onChange={(e) => setFormData({ ...formData, title: e.target.value })}
//                     className="form-control"
//                     placeholder="Enter title"
//                   />
//                 </div>
//               </div>
//               <div className="col-md-6 col-12 mb-4">
//                 <div className="bg-light border p-2 py-3 shadow rounded">
//                   <label>Sub Title</label>
//                   <input
//                     value={formData?.subTitle}
//                     onChange={(e) => setFormData({ ...formData, subTitle: e.target.value })}
//                     className="form-control"
//                     placeholder="Enter sub title"
//                   />
//                 </div>
//               </div>
//               <div className="col-md-12 col-12 mb-4">
//                 <div className="bg-light border p-2 py-3 shadow rounded">
//                   <label>Banner</label>
//                   <input
//                     onChange={(e) => setFormData({ ...formData, image: e.target.files[0] })}
//                     className="form-control"
//                     type="file"
//                   />
//                 </div>
//               </div>
//               {btnLoader ? (
//                 <button className="btn btn-success w-100 mx-3" style={{ opacity: "0.5" }}>
//                   Saving ...
//                 </button>
//               ) : formData?.title && formData?.subTitle && formData?.image ? (
//                 <button className="btn btn-success w-100 mx-3" onClick={handleSubmitFunc}>
//                   Save
//                 </button>
//               ) : (
//                 <button style={{ opacity: "0.5" }} className="btn btn-success w-100 mx-3">
//                   Save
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

// export default ServiceHowItWorks;
