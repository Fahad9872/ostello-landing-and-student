import React, {  useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { host } from 'utils/constant';
import { getAttemptedQuestions, setAttemptedQuestion } from 'redux/Assessment/assessmentSlice';

const AssessmentQuestions = ({ question }) => {
  const mcq = question?.mcq_question;
  const dispatch = useDispatch();

  const attemptedQuestions = useSelector(getAttemptedQuestions);
  const attemptedQuestion = attemptedQuestions.find(
    (e) => e.questionId === question?.id
  );
  const selectedOptionId = attemptedQuestion?.OptionId || null;

  useEffect(() => {
    // Reset local selection if question changes
  }, [question]);

  const submitAnswer = async (optionId) => {
    dispatch(setAttemptedQuestion({ questionId: question?.id, OptionId: optionId }));

    const token =
      typeof window !== 'undefined'
        ? window.localStorage.getItem('ACCESS_TOKEN')
        : null;

    const config = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };

    const body = {
      response_id: question?.id,
      selected_option_id: optionId,
      status: 'submitted',
    };

    try {
      await axios.post(`${host}/assessments/submit-answer`, body, config);
    } catch (error) {
      console.error('Submission failed:', error);
    }
  };

  const renderOption = (option) => {
    const isSelected = selectedOptionId === option?.id;
    const baseStyle =
      'border rounded-lg p-2 w-full cursor-pointer transition-all';
    const activeStyle = isSelected
      ? 'bg-blue-100 border-blue-300'
      : 'border-gray-300';

    return (
      <div
        key={option?.id}
        className="flex items-start gap-3"
        onClick={() => submitAnswer(option?.id)}
      >
        {option?.option_image?.url ? (
          <div className={`${baseStyle} ${activeStyle}`}>
            <img
              src={option.option_image.url}
              alt="Option"
              className="w-[150px] h-[150px] object-cover rounded-md"
            />
          </div>
        ) : (
          <p className={`${baseStyle} ${activeStyle}`}>{option.option_text}</p>
        )}
      </div>
    );
  };

  return (
    <div className="w-full overflow-y-auto">
      <div className="space-y-4">
        <div className="bg-white rounded-lg p-6 shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <p className="font-medium text-sm text-[#7C7C7C]">Question</p>
            <div className="flex gap-2 text-sm">
              <span className="border border-green-500 text-green-500 rounded-full px-3 py-1">
                +{mcq?.positive_marks} marks
              </span>
              <span className="border border-red-500 text-red-500 rounded-full px-3 py-1">
                -{mcq?.negative_marks} marks
              </span>
            </div>
          </div>

          {mcq?.question_image?.url && (
            <div className="mb-4">
              <img
                src={mcq.question_image.url}
                alt="Question"
                className="w-[150px] h-[150px] object-cover rounded-lg"
              />
            </div>
          )}

          <p className="text-base font-medium mb-4">{mcq?.question_text}</p>

          <div className="space-y-3">
            {mcq?.options.map((option) => renderOption(option))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssessmentQuestions;
