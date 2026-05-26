// import axios from "axios";

// import { BASE_URL } from "../../src/utils/api_base_url_configration";

// const token = localStorage.getItem("token");

// const getConfig = () => {
//   return {
//     headers: {
//       "Content-Type": "multipart/form-data",
//       Accept: "application/json",
//       Authorization: `Bearer ${JSON.parse(localStorage.getItem("token"))}`,
//     },
//   };
// };
// export const getUserListServ = async (formData) => {
//   try {
//     const response = await axios.post(BASE_URL + "user/list", formData);
//     return response;
//   } catch (error) {
//     // Handle error (e.g., log or throw an error)
//     console.error("Error fetching data:", error);
//     throw error;
//   }
// };

// export const deleteUserServ = async (id) => {
//   try {
//     const response = await axios.delete(BASE_URL + "user/delete/"+id);
//     return response;
//   } catch (error) {
//     // Handle error (e.g., log or throw an error)
//     console.error("Error fetching data:", error);
//     throw error;
//   }
// };
// export const dashboardDetailsServ = async () => {
//   try {
//     const response = await axios.get(BASE_URL + "user/dashboard-details");
//     return response;
//   } catch (error) {
//     // Handle error (e.g., log or throw an error)
//     console.error("Error fetching data:", error);
//     throw error;
//   }
// };

import axios from "axios";
import { BASE_URL } from "../../src/utils/api_base_url_configration";

// reusable config with token
const getConfig = () => {
  return {
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Authorization: `Bearer ${JSON.parse(localStorage.getItem("token"))}`,
    },
  };
};


export const getUserListServ = async (params) => {
  try {
    const response = await axios.get(
      BASE_URL + "user/list",
      {
        params,
        ...getConfig(),
      }
    );
    return response;
  } catch (error) {
    console.error("Error fetching user list:", error);
    throw error;
  }
};


export const deleteUserServ = async (id) => {
  try {
    const response = await axios.delete(
      BASE_URL + "user/delete/" + id,
      getConfig()
    );
    return response;
  } catch (error) {
    console.error("Error deleting user:", error);
    throw error;
  }
};


export const dashboardDetailsServ = async () => {
  try {
    const response = await axios.get(
      BASE_URL + "user/dashboard-details",
      getConfig()
    );
    return response;
  } catch (error) {
    console.error("Error fetching dashboard data:", error);
    throw error;
  }
};