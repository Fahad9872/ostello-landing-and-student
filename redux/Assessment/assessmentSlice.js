import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  attemptedQuestions: [],
  flaggedQuestions: [],
  assessmentCourseBacktrack: "",
};

const assessmentSlice = createSlice({
  name: 'assessment',
  initialState,
  reducers: {
    setAttemptedQuestion: (state, action) => {
      const { questionId, OptionId } = action.payload;

      const existingQuestion = state.attemptedQuestions.find(
        (q) => q.questionId === questionId
      );

      if (existingQuestion) {
        existingQuestion.OptionId = OptionId;
      } else {
        state.attemptedQuestions.push({ questionId, OptionId });
      }
    },
    flagQuestion: (state, action) => {
      const questionId = action.payload;
      if (!state.flaggedQuestions.includes(questionId)) {
        state.flaggedQuestions.push(questionId);
      } else {
        state.flaggedQuestions = state.flaggedQuestions.filter(
          (q) => q !== questionId
        );
      }
    },
    backtrackCourseID: (state, action) => {
      const { courseId } = action.payload;
      state.assessmentCourseBacktrack = courseId;
    }
  }
});

export const { setAttemptedQuestion, flagQuestion, backtrackCourseID } = assessmentSlice.actions;

// Getters
export const getAttemptedQuestions = (state) => state.assessment.attemptedQuestions;
export const getFlaggedQuestions = (state) => state.assessment.flaggedQuestions;
export const getCourseBacktrack = (state) => state.assessment.assessmentCourseBacktrack;

export default assessmentSlice.reducer;
