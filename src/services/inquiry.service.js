import axios from "axios";

import { BASE_URL } from "../../src/utils/api_base_url_configration";

// CREATE ENQUIRY

export const createInquiryServ = async (formData) => {
  try {

    const response = await axios.post(
      `${BASE_URL}enquiry/create`,
      formData
    );

    return response;

  } catch (error) {

    console.error("Create enquiry error:", error);
    throw error;

  }
};

// GET ALL ENQUIRIES

export const getAllInquiryServ = async () => {
  try {

    const response = await axios.get(
      `${BASE_URL}enquiry/list`
    );

    return response;

  } catch (error) {

    console.error("Get enquiries error:", error);
    throw error;

  }
};

// GET SINGLE ENQUIRY DETAILS

export const getInquiryDetailsServ = async (id) => {
  try {

    const response = await axios.get(
      `${BASE_URL}enquiry/details/${id}`
    );

    return response;

  } catch (error) {

    console.error("Get enquiry details error:", error);
    throw error;

  }
};

// UPDATE ENQUIRY STATUS

export const updateInquiryStatusServ = async (
  id,
  status
) => {
  try {

    const response = await axios.put(
      `${BASE_URL}enquiry/update-status/${id}`,
      {
        status,
      }
    );

    return response;

  } catch (error) {

    console.error("Update enquiry status error:", error);
    throw error;

  }
};


// DELETE ENQUIRY


export const deleteInquiryServ = async (id) => {
  try {

    const response = await axios.delete(
      `${BASE_URL}enquiry/delete/${id}`
    );

    return response;

  } catch (error) {

    console.error("Delete enquiry error:", error);
    throw error;

  }
};