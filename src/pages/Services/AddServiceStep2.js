// import React, { useEffect, useState } from "react";
// import Sidebar from "../../components/Sidebar";
// import Navbar from "../../components/Navbar";
// import Footer from "../../components/Footer";
// import { getCategoryServ, getCategoryDetailsServ } from "../../services/category.service";
// import { getServiceDetailsServ, updateServiceServ } from "../../services/service.service";
// import Skeleton from "react-loading-skeleton";
// import "react-loading-skeleton/dist/skeleton.css";
// import { toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import moment from "moment";
// import { useNavigate, useParams } from "react-router-dom";
// function AddServiceStep2() {
//   const navigate = useNavigate()
//   const params = useParams();
//   const [details, setDetails] = useState(null);
//   const [descriptionArr, setDescriptionArr] = useState([]);
//   const getDetailsFunc = async () => {
//     try {
//       let response = await getServiceDetailsServ({ id: params?.id, serviceType: "service" });
//       setDetails(response?.data?.data);
//       setDescriptionArr(response?.data?.data?.description);
//     } catch (error) {
//       toast.error("Internal Server Error");
//     }
//   };
//   useEffect(() => {
//     getDetailsFunc();
//   }, [params?.id]);
//   const [currentInp, setCurrentInp] = useState("");
//   const handleRemoveItem = (index) => {
//     let filteredArr = descriptionArr?.filter((v, i) => {
//       return index != i;
//     });
//     setDescriptionArr(filteredArr);
//   };
//   const [btnLoader, setBtnLoader] = useState(false);
//   const handleSubmitFunc = async () => {
//     setBtnLoader(true);
//     try {
//       const formData = new FormData();
//       formData?.append("id", params?.id)
//       // Arrow of Strings ko append karna
//       descriptionArr.forEach((desc, index) => {
//         formData.append(`description[${index}]`, desc);
//       });
//       let response = await updateServiceServ(formData);
//       if (response?.data?.statusCode === "200") {
//         toast.success(response?.data?.message);
//         navigate("/service-how-it-works/"+response?.data?.data?._id)
//       }
//     } catch (error) {
//       toast.error("Internal Server Error");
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
//             <h4 className="mx-3 p-2 bg-dark text-light shadow rounded mb-4 mt-3">Update Service : Step 2</h4>
//           </div>
//           <div className="row ">
//             <div className="d-flex mb-2 col-6 align-items-center">
//               <input
//                 className="form-control mr-3"
//                 placeholder="Add description"
//                 value={currentInp}
//                 onChange={(e) => setCurrentInp(e?.target?.value)}
//               />{" "}
//               <button
//                 className="btn btn-primary"
//                 onClick={() => {
//                   setDescriptionArr([...descriptionArr, currentInp]);
//                   setCurrentInp("");
//                 }}
//               >
//                 Add
//               </button>
//             </div>
//           </div>
//           <div className="w-50">
//             {descriptionArr?.map((v, i) => {
//               return (
//                 <div className="d-flex justify-content-between align-items-center bg-light p-2 mb-2">
//                   <li>{v}</li>
//                   <i className="fa fa-trash" onClick={() => handleRemoveItem(i)} />
//                 </div>
//               );
//             })}
//             {btnLoader ? (
//               <button className="btn btn-success w-50" style={{ opacity: "0.5" }}>
//                 Updating ...
//               </button>
//             ) : (
//               <button className="btn btn-success w-50" onClick={handleSubmitFunc}>
//                 {" "}
//                 Save and Continue
//               </button>
//             )}
//           </div>
//         </section>
//       </div>
//       <Footer />
//     </div>
//   );
// }

// export default AddServiceStep2;
