import React from 'react'
import {Routes, Route} from "react-router-dom";
import MainDashboard from '../pages/Dashboard/MainDashboard';
// import MainCategoryList from '../pages/Category/MainCategoryList';
// import SubCategoryList from '../pages/Category/SubCategoryList'; 
// import ServiceList from '../pages/Services/ServiceList'; 
//import AddServiceData from '../pages/Services/AddServiceData';
// import ActiveBooking from '../pages/Booking/ActiveBooking';
// import BookingRequest from '../pages/Booking/BookingRequest';
// import CompletedBooking from '../pages/Booking/CompletedBooking';
// import CancelledBooking from '../pages/Booking/CancelledBooking';
// import RepairList from '../pages/Repair/RepairList';
// import InstallationList from '../pages/Installation/InstallationList';
// import AddRepairData from '../pages/Repair/AddRepairData';
// import RepairHowItWorks from '../pages/Repair/RepairHowItWorks';
// import AddInstallationData from '../pages/Installation/AddInstallationData';
// import BannerList from '../pages/Banner/BannerList';
import UserList from '../pages/User/UserList';
// import VenderList from '../pages/Vender/VenderList';
import Faq from '../pages/Support/Faq';
import TermsAndCondition from '../pages/Support/TermsAndCondition';
import PrivacyPolicy from '../pages/Support/PrivacyPolicy';
import ContactUs from '../pages/Support/ContactUs';
// import AddServiceStep2 from '../pages/Services/AddServiceStep2';
// import ServiceHowItWorks from '../pages/Services/ServiceHowItWorks';
import ItrList from '../pages/Itr/ItrRequest';
import ManageInquiry from '../pages/Support/Manageinquiry';
function AuthenticatedRoutes() {
  return (
    <Routes>
        <Route path="/" element={<MainDashboard/>}/>

        {/* ITR routes */}
        <Route path="/itr-request" element={<ItrList/>}/>

        {/* booking routes */}
        {/* <Route path="/active-booking" element={<ActiveBooking/>}/> */}
        {/* <Route path="/booking-request" element={<BookingRequest/>}/> */}
        {/* <Route path="/completed-booking" element={<CompletedBooking/>}/> */}
        {/* <Route path="/cancelled-booking" element={<CancelledBooking/>}/> */}

         {/* category routes */}
        {/* <Route path="/main-category-list" element={<MainCategoryList/>}/>
        <Route path="/sub-category-list" element={<SubCategoryList/>}/> */}

        {/* service routes */}
        {/* <Route path="/service-list" element={<ServiceList/>}/>
        <Route path="/add-service" element={<AddServiceData/>}/> */}
        {/* <Route path="/add-service-step2/:id" element={<AddServiceStep2/>}/>
        <Route path="/service-how-it-works/:id" element={<ServiceHowItWorks/>}/> */}

        {/* repair routes */}
        {/* <Route path="/repair-list" element={<RepairList/>}/>
        <Route path="/add-repair" element={<AddRepairData/>}/>
        <Route path="/repair-how-it-works/:id" element={<RepairHowItWorks/>}/> */}

        {/* installation routes */}
        {/* <Route path="/installation-list" element={<InstallationList/>}/>
        <Route path="/add-installation" element={<AddInstallationData/>}/> */}

        {/* banner routes */}
        {/* <Route path="/banner-list" element={<BannerList/>}/> */}

        {/* user routes */}
        <Route path="/user-list" element={<UserList/>}/>

        {/* vender routes */}
        {/* <Route path="/vender-list" element={<VenderList/>}/> */}

        {/* support routes */}
        <Route path="/faq" element={<Faq/>}/>
        <Route path="/terms-and-condition" element={<TermsAndCondition/>}/>
        <Route path="/privacy-policy" element={<PrivacyPolicy/>}/>
        <Route path="/contact-us" element={<ContactUs/>}/>
        <Route path="/inquiry-list" element = {<ManageInquiry/>}/>
    </Routes> 
  )
}

export default AuthenticatedRoutes