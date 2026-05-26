// import "./App.css";
// import AuthenticatedRoutes from "./navigation/AuthenticatedRoutes";
// import UnauthenticatedRoutes from "./navigation/UnauthenticatedRoutes";
// import { useGlobalState } from "./GlobalProvider";
// import { ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// function App() {
//   const { globalState } = useGlobalState();
//    // Conditional rendering based on user authentication status
//    const renderLayout = () => {
//    const renderLayout = () => {
//   if (globalState?.user) {
//     return <AuthenticatedRoutes />;
//   } else {
//     return <UnauthenticatedRoutes />;
//   }
// };
//   };
//   return (
//     <div id="app">
      
//       {renderLayout()}
//       <ToastContainer />
//     </div>
//   );
// }

// export default App;



import "./App.css";
import AuthenticatedRoutes from "./navigation/AuthenticatedRoutes";
import UnauthenticatedRoutes from "./navigation/UnauthenticatedRoutes";
import { useGlobalState } from "./GlobalProvider";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const { globalState } = useGlobalState();

  // Conditional rendering based on user authentication status
  const renderLayout = () => {
    if (globalState?.user) {
      return <AuthenticatedRoutes />;
    } else {
      return <UnauthenticatedRoutes />;
    }
  };

  return (
    <div id="app">
      {renderLayout()}
      <ToastContainer />
    </div>
  );
}

export default App;