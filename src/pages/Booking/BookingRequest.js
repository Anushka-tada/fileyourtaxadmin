// import React, { useEffect, useState } from "react";
// import Sidebar from "../../components/Sidebar";
// import Navbar from "../../components/Navbar";
// import Footer from "../../components/Footer";
// import { getVenderListServ } from "../../services/vender.services";
// import { getBookingListServ, assignVenderServ } from "../../services/bookingDashboard.services";
// import Skeleton from "react-loading-skeleton";
// import "react-loading-skeleton/dist/skeleton.css";
// import { toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import moment from "moment";
// import NoDataFound from "../../components/NoDataFound";

// function BookingRequest() {
//   const [list, setList] = useState([]);
//   const [statics, setStatics] = useState(null);

//   const [showSkelton, setShowSkelton] = useState(false);
//   const handleGetCategoryFunc = async () => {
//     if (list.length == 0) {
//       setShowSkelton(true);
//     }
//     try {
//       let response = await getBookingListServ({ bookingStatus: "orderPlaced" });
//       setList(response?.data?.data);
//       setStatics(response?.data?.documentCount);
//     } catch (error) {}
//     setShowSkelton(false);
//   };
//   const staticsArr = [
//     {
//       title: "Active Booking",
//       count: statics?.venderAssignedCount ? statics?.venderAssignedCount : 0,
//       bgColor: "bg-primary",
//     },
//     {
//       title: "Booking Request",
//       count: statics?.orderPlacedCount ? statics?.orderPlacedCount : 0,
//       bgColor: "bg-info",
//     },
//     {
//       title: "Completed Booking",
//       count: statics?.bookingCompletedCount ? statics?.bookingCompletedCount : 0,
//       bgColor: "bg-success",
//     },
//     {
//       title: "Cancelled Booking",
//       count: statics?.cancelCount ? statics?.cancelCount : 0,
//       bgColor: "bg-danger",
//     },
//   ];
//   const [venderList, setVenderList] = useState([]);
//   const handleGetVenderList = async () => {
//     try {
//       let response = await getVenderListServ();
//       if (response?.data?.statusCode == "200") {
//         setVenderList(response?.data?.data);
//       }
//     } catch (error) {}
//   };
//   useEffect(() => {
//     handleGetCategoryFunc();
//     handleGetVenderList();
//   }, []);
//   const renderPaymentDetails = (value) => {
//     if (value?.modeOfPayment == "cod") {
//       return <div className="bg-dark p-1 text-light rounded">Cash On Delivery</div>;
//     } else {
//       return (
//         <div className="bg-success p-1 text-dark rounded text-left" style={{ width: "220px", fontSize: "12px" }}>
//           <div>
//             <li>Payment Id : {value?.paymentId}</li>
//             <li>Order Id : {value?.orderId}</li>
//             <li>Signature : {value?.signature}</li>
//           </div>
//         </div>
//       );
//     }
//   };
//   const assignVenderFunc = async (bookingId, venderId) => {
//     if(bookingId && venderId){
//       try {
//         let response = await assignVenderServ({bookingId, venderId});
//         if (response?.data?.statusCode == "200") {
//           toast.success(response?.data?.message);
//           handleGetCategoryFunc()
//         }
//       } catch (error) {
//         toast?.error("Internal Server Error");
//       }
//     }else{
//       toast?.error("Booking Id and vender are required fields");
//     }
    
//   };
//   return (
//     <div className="main-wrapper main-wrapper-1">
//       <div className="navbar-bg" />
//       <Navbar />
//       <Sidebar selectedMenu="Booking Dashboard" selectedSubMenu="Booking Request" />
//       {/* Main Content */}
//       <div className="main-content">
//         <section className="section">
//           <div className="row">
//             {staticsArr?.map((v, i) => {
//               return (
//                 <div className="col-lg-3 col-md-4 col-sm-12">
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
//                     <h5 className="mb-md-3 mb-lg-0">Booking Request</h5>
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
//                           <th className="text-center">Service</th>
//                           <th className="text-center">User</th>

//                           <th className="text-center">Payment</th>
//                           <th className="text-center">Tip Amount</th>
//                           <th className="text-center">Booking Placed</th>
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
//                                       <div
//                                         className="border p-1 shadow-sm bg-light rounded d-flex  align-items-center"
//                                         style={{ width: "250px" }}
//                                       >
//                                         <div>
//                                           <img
//                                             src={v?.serviceData?.banner}
//                                             className="img-fluid rounded border  "
//                                             style={{ height: "50px", width: "80px" }}
//                                           />
//                                         </div>
//                                         <div className="ml-2">
//                                           <p className="mb-0 text-left"> {v?.serviceData?.name}</p>
//                                           <p className="mb-0 text-left" style={{ marginTop: "-5px" }}>
//                                             <span className="text-dark">Price :</span>&#x20b9;{v?.serviceData?.price}
//                                           </p>
//                                         </div>
//                                       </div>
//                                     </td>
//                                     <td className="font-weight-600 text-center">
//                                       <div
//                                         className="border p-1 shadow-sm bg-secondary rounded d-flex  align-items-center"
//                                         style={{ width: "250px" }}
//                                       >
//                                         <div>
//                                           <img
//                                             src={v?.userId?.image}
//                                             className="img-fluid  border  "
//                                             style={{ height: "50px", width: "50px", borderRadius: "50%" }}
//                                           />
//                                         </div>
//                                         <div className="ml-2">
//                                           <p className="mb-0 text-left">
//                                             {" "}
//                                             {v?.userId?.firstName + " " + v?.userId?.lastName}
//                                           </p>
//                                           <p className="mb-0 text-left" style={{ marginTop: "-5px" }}>
//                                             <span className="text-dark">Phone :</span>
//                                             {v?.userId?.phoneNumber}
//                                           </p>
//                                         </div>
//                                       </div>
//                                     </td>

//                                     <td className="text-center">{renderPaymentDetails(v)}</td>
//                                     <td className="text-center">{v?.tipAmount}</td>
//                                     <td className="text-center">
//                                       <p style={{ width: "100px" }}>{moment(v?.createdAt).format("DD-MM-YY")}</p>
//                                     </td>
//                                     <td className="text-center">
//                                       <div
//                                         className="border p-1 px-2 text-left shadow-sm bg-secondary rounded"
//                                         style={{ width: "250px" }}
//                                       >
//                                         <i className="fa fa-map-marker"></i> {v?.addressLine1}, {v?.addressLine2},{" "}
//                                         {v?.landmark} , {v?.pincode}, {v?.city}
//                                       </div>
//                                     </td>
//                                     <td className="">
//                                       <select
//                                         className="form-control bg-warning text-light shadow"
//                                         style={{ width: "200px" }}
//                                         onChange={(e)=>assignVenderFunc(v?._id, e?.target.value)}
//                                       >
//                                         <option value="">Assign Vender</option>
//                                         {venderList?.map((value, i) => {
//                                           return (
//                                             <option className="bg-light text-dark" value={ value?._id}>
//                                               {value?.firstName + " " + value?.lastName}
//                                             </option>
//                                           );
//                                         })}
//                                       </select>
//                                     </td>
//                                   </tr>
//                                   <div className="py-2"></div>
//                                 </>
//                               );
//                             })}
//                       </tbody>
//                     </table>
//                     {list?.length == 0 && !showSkelton && <NoDataFound />}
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

// export default BookingRequest;
