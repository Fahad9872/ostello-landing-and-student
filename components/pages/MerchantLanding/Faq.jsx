import React, { useState } from "react";
import dynamic from "next/dynamic";
import { MinusCircleOutlined, PlusCircleOutlined } from "@ant-design/icons";

const FAQsData = [
  {
    id: 1,
    question: "Why should I choose Ostello?",
    answer: `<p className="text-[#645D69] md:text-[18px] text-[13px]  p-4 md:leading-8 leading-[25px]">
        Ostello provides an all-in-one app for managing offline and online
        student admissions, attendance, and fee collection. We charge 0%
        commission on your revenue—you keep 100% of your earnings.
      </p>`,
  },
  {
    id: 2,
    question: "What is a Branded App?",
    answer: ` <p className="text-[#645D69] md:text-[18px] text-[13px]  p-4 md:leading-8 leading-[25px]">
        A Branded App is a white-labeled mobile application personalized for
        your brand, pre-loaded with your courses and student community. You’ll
        have your own app(s) on the Apple App Store and Google Play Store, fully
        customized with your branding and content, without any Ostello branding.
      </p>`,
  },
  {
    id: 3,
    question: "How is a Branded App different from a custom app?",
    answer: `<p className="text-[#645D69] md:text-[18px] text-[13px]  p-4 md:leading-8 leading-[25px]">
        With a Branded App, you can launch your own mobile app in a fraction of
        the time and cost of building a custom app. A custom app typically costs
        between $40,000 and $100,000 and takes 3-6 months to build, plus ongoing
        maintenance. With Ostello's Branded App, your app goes live in just a
        few weeks.
      </p>`,
  },
  {
    id: 4,
    question: "What is your Marketplace, and how will I get students from it?",
    answer: `<p className="text-[#645D69] md:text-[18px] text-[13px]  p-4 md:leading-8 leading-[25px]">
        Ostello’s Marketplace connects you with a large student base, allowing
        you to sell your courses in both online and offline teaching modes. Over
        50,000 students have downloaded Ostello’s app to buy courses, book demo
        classes, attend live teaching sessions, and explore career options.
      </p>`,
  },
  {
    id: 5,
    question: "Who can use Ostello’s services?",
    answer: `<p className="text-[#645D69] md:text-[18px] text-[13px]  p-4 md:leading-8 leading-[25px]">
        Ostello’s services are available to anyone offering courses—whether
        you're a content creator, private tutor, coaching center, or influencer.
        <br />
        Ostello offers a full-service app-building experience, included in the
        cost of your Branded App subscription. All we need are a few key
        details, like your app name and color preferences, and we’ll handle the
        rest
      </p>`,
  },
];
export default function Faq() {
  const [isOpen, setIsOpen] = useState([]);
  return (
    <div className="    md:p-5 px-5">
      <div className=" space-y-5 text-center">
        <p className="md:text-[48px] font-medium text-[#4C4452] text-[24px]">
          For more understanding, visit{" "}
          <span className="font-bold text-[#7D23E0]">FAQs</span>
        </p>
        {/* <p className="md:text-[18px] text-[14px] font-[400px] mx-auto text-[#725F88]  max-w-[700px] md:leading-[35px] leading-[25px]">
          FAQs enable you to deal with specific queries that your students have
          about their future coaching institutions. The FAQs also represent
          another way to reach out your favorable institutions.
        </p> */}
      </div>
      <div className="md:mt-10 mt-5 mb-8">
        {FAQsData.map((element, i) => {
          return (
            <div
              key={i}
              onClick={() => {
                if (isOpen.includes(i)) {
                  setIsOpen(isOpen.filter((e) => e !== i));
                } else {
                  setIsOpen([...isOpen, i]);
                }
              }}
              className=" text-lg w-full md:my-5 my-3  leading-6"
            >
              <div className="flex justify-between bg-[#FBF6FF] md:p-4 p-2 rounded-md cursor-pointer">
                <div className="  ">
                  <p className="flex font-medium justify-between items-center text-[#474747] cursor-pointer  select-none md:text-[22px] text-[14px]">
                    {element?.question}
                  </p>
                </div>
                <span className="text-gray cursor-pointer text-primary text-[23px]">
                  {isOpen.includes(i) ? (
                    <MinusCircleOutlined className="text-primary " />
                  ) : (
                    <PlusCircleOutlined />
                  )}
                </span>
              </div>

              {isOpen.includes(i) && (
                <p className="text-[#645D69] md:text-[18px] text-[13px]  p-4 md:leading-8 leading-[25px]">
                  <div dangerouslySetInnerHTML={{ __html: element?.answer }} />
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
