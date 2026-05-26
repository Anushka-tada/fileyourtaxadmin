import axios from "axios";
import { BASE_URL } from "../../src/utils/api_base_url_configration";


// GET ALL ITR REQUESTS

export const getItrRequestsServ = async () => {
  try {

    const response = await axios.get(
      `${BASE_URL}itr/list`
    );

    return response;

  } catch (error) {

    console.error("Error fetching ITR requests:", error);
    throw error;

  }
};


// GET SINGLE ITR REQUEST

export const getSingleItrRequestServ = async (id) => {
  try {

    const response = await axios.get(
      `${BASE_URL}itr/details/${id}`
    );

    return response;

  } catch (error) {

    console.error("Error fetching single ITR:", error);
    throw error;

  }
};


// UPDATE ITR STATUS

export const updateItrStatusServ = async (id, payload) => {
  try {

    const response = await axios.put(
      `${BASE_URL}itr/update/${id}`,
      payload
    );

    return response;

  } catch (error) {

    console.error("Error updating ITR status:", error);
    throw error;

  }
};


// DELETE ITR REQUEST
export const deleteItrRequestServ = async (id) => {
  try {

    const response = await axios.delete(
      `${BASE_URL}itr/delete/${id}`
    );

    return response;

  } catch (error) {

    console.error("Error deleting ITR request:", error);
    throw error;

  }
};