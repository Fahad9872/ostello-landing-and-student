import { createSlice } from "@reduxjs/toolkit";
import { ACCESS_TOKEN, REFRESH_TOKEN } from "../../utils/constant";

const initialState = {
  adminStudentSearch: { name: "", phonenumber: "", email: "", location: "", schoolname: '' },
  callerStudentSearch: { name: "", phonenumber: "", email: "", location: "", schoolname: '' },
};

const studentSearchSlice = createSlice({
  name: "studentSearch",
  initialState,
  reducers: {
    addadminStudentSearch: (state, { payload }) => {
      state.adminStudentSearch = payload;
    },
    addCallerStudentSearch: (state, { payload }) => {
      state.callerStudentSearch = payload;
    },
  },
});

export default studentSearchSlice.reducer;

export const { addadminStudentSearch, addCallerStudentSearch } = studentSearchSlice.actions;

export const studentSearchSelector = (state) => state.studentSearch;
