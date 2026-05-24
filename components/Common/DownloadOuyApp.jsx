import React, { useState } from "react";
import playStoreImage from "../../assets/Pages/Home/images/playstore.png";
import appStoreImage from "../../assets/Pages/Home/images/appstore.png";
import Image from "next/image";
import { useRouter } from "next/router";
import { cdnHost } from "../../utils/constant";

const DownloadOurApp = () => {
  const router = useRouter();
  const [value, setValue] = useState("+91");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [errorText, setErrorText] = useState("");
  const handlePhoneNumber = (e) => {
    const normalizedPhoneNumber = (value, previousValue) => {
      if (!value) return value;
      const currentValue = value.replace(/[^\d]/g, "");
      const cvLength = currentValue.length;

      if (!previousValue || value.length !== previousValue.length) {
        if (cvLength < 4) return currentValue;
        else if (cvLength <= 7)
          return `${currentValue.slice(0, 3)} ${currentValue.slice(3)}`;
        else return `${currentValue.slice(0, 5)} ${currentValue.slice(5, 10)}`;
      }
    };

    e.preventDefault();
    setPhoneNumber(normalizedPhoneNumber(e.target.value, phoneNumber));
  };

  const [countryCode, setCountryCode] = useState("+91"); // Default to India
  const countryOptions = [
    { code: "+91", label: "India" },
    // { code: "+1", label: "USA" },
    // { code: "+44", label: "UK" },
    // { code: "+61", label: "Australia" },
    // Add more countries as needed
  ];
  return (
    <div id="app-download" className="bg-[#F1E7FB] md:py-16 py-8 md:px-10 px-3">
      {/* Section 2: Teach on Ostello */}
      <section className=" md:max-w-[1350px] mx-auto ">
        <div className="container mx-auto grid md:grid-cols-2 items-center gap-8">
          {/* Image */}

          <div className="flex justify-center order-1">
            <div>
              <Image
                width={600}
                height={600}
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 500px"
                priority={false}
                fetchPriority="low"
                src={`${cdnHost}/app.webp`}
                alt="Educators"
              />
            </div>
          </div>
          <div className="text-left order-2  ">
            <p className="text-[#7D23E0] font-medium md:text-[35px] text-[24px]">
              Download Our App
            </p>
            <p className="text-[#787878] md:text-[16px] text-[14px] mt-2 mb-3">
              Explore courses, track progress, and access live and recorded
              classes—all in one place.
            </p>

            <div className="  md:my-[50px]">
              <Image
                width="0"
                height="0"
                sizes="100vw"
                className="w-[205px] h-[60px] cursor-pointer my-5"
                src={playStoreImage.src}
                onClick={() =>
                  router.push(
                    "https://play.google.com/store/apps/details?id=com.ostello.mentors.mentorify"
                  )
                }
                alt=""
              />
              <Image
                width="0"
                height="0"
                sizes="100vw"
                className="w-[205px] h-[60px] cursor-pointer"
                src={appStoreImage.src}
                onClick={() =>
                  router.push(
                    "https://apps.apple.com/in/app/ostello/id6451157739"
                  )
                }
                alt=""
              />

              {/* <div className="mt-3 ">
                <p className="md:text-[16px] font-semibold mb-2">
                  Start learning with #Ostello
                </p>
                <div className="flex gap-2">
                  <div className={`   text-[#8E8E8E] flex items-center gap-1`}>
                    
                    <select
                      className="bg-white py-1 h-[38px] px-1 rounded-[10px] text-gray-600 focus:outline-none text-[14px]"
                      value={countryCode}
                      onChange={(e) => setCountryCode(e.target.value)}
                    >
                      {countryOptions.map((option) => (
                        <option key={option.code} value={option.code}>
                          {option.code}
                        </option>
                      ))}
                    </select>

                    <div className="bg-white px-2 py-1 h-[38px] m-auto flex items-center rounded-[10px] w-[150px]">
                      <input
                        type="text"
                        placeholder="00000 00000"
                        className="flex-1 focus:outline-none focus:border-0 text-[14px] w-full md:text-[16px]"
                        onChange={(e) => handlePhoneNumber(e)}
                        value={phoneNumber}
                      />
                    </div>
                  </div>
                  <button className="bg-[#7D23E0] text-white py-1 h-[38px]  px-4 w-fit font-medium rounded-[10px] ">
                    Send Link
                  </button>
                </div>
              </div> */}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DownloadOurApp;
