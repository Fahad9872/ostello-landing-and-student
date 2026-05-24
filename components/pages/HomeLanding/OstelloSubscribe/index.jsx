import axios from "axios";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { host } from "../../../../utils/constant";
import Link from "next/link";

export default function OstelloSubscribe({ currentInstitute }) {
  const [email, setEmail] = useState("");

  const handleSubscribe = async () => {
    if (!email.length > 5) {
      return toast.error("Please enter valid email address");
    }
    try {
      const { data } = await axios.post(
        `${host}/mailing/`,
        {
          email,
        },
        {
          headers: {
            "Access-Control-Allow-Origin": "*",
            Authorization: `Bearer ${window.localStorage.getItem(
              "ACCESS_TOKEN"
            )}`,
          },
        }
      );
      toast.success("You are  subscribed to our newsletter !");
    } catch (err) {
      toast.error("You are already subscribed !");
    } finally {
      setEmail("");
    }
  };

  console.log(currentInstitute, "currentInstitute");

  return (
    <section className="bg-[#F4EBFF] md:max-w-[1400px] mx-auto">
      {currentInstitute?.has_whitelabelled_app === true ? (
        <div className="  md:flex justify-between py-10 md:px-10 px-5 items-center">
          <div className="text-md">
            <h1 className="text-2xl md:4xl">
              Important Links Of {currentInstitute?.name}
            </h1>

            <div className="flex flex-col mt-2">
              <Link
                href={`/institute/${currentInstitute?.slug}/termsAndCondition`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline hover:text-blue-800 "
              >
                Terms & Conditions
              </Link>

              <Link
                href={`/institute/${currentInstitute?.slug}/codeOfConduct`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline hover:text-blue-800 "
              >
                Code Of Conduct
              </Link>

              <Link
                href={`/institute/${currentInstitute?.slug}/refund-and-cancellation-policy`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline hover:text-blue-800 "
              >
                Refunds & Cancellation Policy
              </Link>
              <Link
                href={`/institute/${currentInstitute?.slug}/privacy-policy`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline hover:text-blue-800 "
              >
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      ) : (
        <div className="  md:flex justify-between py-10 md:px-10 px-5 items-center">
          <div className="text-md">
            <h1 className="text-2xl md:4xl">Join our newsletter</h1>
            <p>We'll send you a nice letter once per week. No spam</p>
          </div>
          <div className="flex flex-col lg:flex-row   space-y-5 lg:space-x-5 lg:space-y-0 mt-5 items-center">
            <input
              type="email"
              value={email}
              className="border border-gray/40 outline-none join p-2 rounded-md w-full md:w-[250px] "
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
            />

            <button
              onClick={() => {
                handleSubscribe();
              }}
              className="px-4  py-2 rounded-md bg-primary hover:bg-white border border-primary hover:text-primary text-white duration-300 w-full md:w-fit"
            >
              Subscribe
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
