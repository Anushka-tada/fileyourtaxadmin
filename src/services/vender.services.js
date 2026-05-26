import axios from "axios";

import { BASE_URL } from "../../src/utils/api_base_url_configration";



export const getVenderListServ = async (formData) => {
  try {
    const response = await axios.post(BASE_URL + "vender/list", formData);
    return response;
  } catch (error) {
    // Handle error (e.g., log or throw an error)
    console.error("Error fetching data:", error);
    throw error;
  }
};
export const deleteUserServ = async (id) => {
  try {
    const response = await axios.delete(BASE_URL + "user/delete/"+id);
    return response;
  } catch (error) {
    // Handle error (e.g., log or throw an error)
    console.error("Error fetching data:", error);
    throw error;
  }
};
