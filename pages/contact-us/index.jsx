import React, { useRef, useState } from "react";
import MetaHelmet from "../../components/MetaHelmet";
import PhoneInputWithCountrySelect from "react-phone-number-input";
import facebook from "../../assets/facebook.svg";
import linkedin from "../../assets/linkedin.svg";
import instagram from "../../assets/instagram.svg";
import twitter from "../../assets/twitter.svg";
import whatsapp from "../../assets/whatsapp.svg";
import dynamic from "next/dynamic";
import Footer from "../../components/layout/Footer";
import DownloadOurApp from "../../components/Common/DownloadOuyApp";
import LearnOstello from "../../components/LearnOstello";
import Head from "next/head";
const Navbar = dynamic(
  () => {
    return import("../../components/pages/HomeLanding/Header/Navbar");
  },
  { ssr: false },
);

export const socialLinks = [
  {
    title: "instagram",
    img: instagram.src,
    url: "https://www.instagram.com/ostelloindia?igsh=MWk2MjBuaXM5Z2Rlbg%3D%3D&utm_source=qr",
  },
  {
    title: "Twitter",
    img: twitter.src,
    url: "https://x.com/ostelloai?s=21",
  },
  {
    title: "LinkedIn",
    img: linkedin.src,
    url: "https://www.linkedin.com/company/ostello-india/",
  },
  {
    title: "Facebook",
    img: facebook.src,
    url: "https://www.facebook.com/share/1GhZ7JmgLs/?mibextid=wwXIfr",
  },
  {
    title: "Whatsapp",
    img: whatsapp.src,
    url: "https://api.whatsapp.com/send?phone=918595262946",
  },
  // {
  //   title: 'Github',
  //   img: github.src,
  //   url: 'https://github.com/',
  // },
  // {
  //   title: 'Twitch',
  //   img: twitch.src,
  //   url: 'https://twitch.com/',
  // },
  // {
  //   title: 'Dribble',
  //   img: dribble.src,
  //   url: 'https://dribble.com/',
  // },
];

const ContactUs = ({ meta }) => {
  const [value, setValue] = useState("+91");
  const mobileNumRef = useRef(null);
  const emailRef = useRef(null);
  const [name, setName] = useState(false);
  const [email, setEmail] = useState(false);
  const [checked, setChecked] = useState(false);
  const [message, setMessage] = useState(false);
  const [checkNumber, setCheckNumber] = useState(false);
  const [firstNameValue, setFirstNameValue] = useState("");
  const [lastNameValue, setLastNameValue] = useState("");
  const [emailValue, setEmailValue] = useState("");
  const [messageValue, setMessageValue] = useState("");

  const submitHandler = () => {
    firstNameValue.length && lastNameValue.length < 1
      ? setName(true)
      : setName(false);
    emailValue.length < 1 ? setEmail(true) : setEmail(false);
    messageValue.length < 1 ? setMessage(true) : setMessage(false);
    checked ? setChecked(true) : setChecked(false);
    value.length < 1 ? setCheckNumber(true) : setCheckNumber(false);

    toast.success("Message has been sent!");
  };

  const positions = [
    {
      id: "ostelloadindiaprivatelimited",
      lat: 28.581009,
      lng: 77.247162,
      text: "Ostello India Private Limited",
    },
  ];

  return (
    <>
      <Head>
        <title>
          Contact Ostello – Get in Touch with India’s Leading Education
          Marketplace
        </title>
        <meta
          name="description"
          content="Have questions? Contact Ostello for support, partnerships, or educator inquiries. Reach us via email, phone, or chat for quick assistance."
        />
        <meta name="robots" content="index, follow" />
      </Head>

      <MetaHelmet
        title={meta.title}
        description={meta.description}
        link={meta.link}
        keywords={meta.keywords}
      />
      <div className=" w-full md:max-w-[1350px] mx-auto bg-white mx-auto shadow">
        <Navbar />
      </div>
      <main className="mt-8">
        <section className="lg:pl-24 lg:mb-28 flex justify-center lg:flex-row items-center bg-[#ffff] ">
          <div className="max-w-md w-full space-y-3">
            <div>
              <h1 className="text-xl md:text-2xl font-bold mb-2">
                Contact Ostello – We’re Here to Help
              </h1>
            </div>
            <div className="block p-3 rounded-[10px] bg-white max-w-md">
              <form>
                <div className="grid grid-cols-2 gap-4">
                  <div className="form-group">
                    <label
                      htmlFor="first-name"
                      className="block text-gray-500 pb-2"
                    >
                      First Name
                    </label>
                    <input
                      type="text"
                      className="form-control
          block
          w-full
          px-3
          py-1.5
          text-base
          font-normal
          text-gray-700
          bg-white bg-clip-padding
          border border-solid border-[#D0D5DD]
          rounded-[10px]
          transition
          ease-in-out
          m-0
          focus:text-gray-700 focus:bg-white focus:border-primary focus:outline-none"
                      placeholder="First name"
                      onChange={(e) => {
                        setFirstNameValue(e.target.value);
                      }}
                    />
                  </div>
                  <div className="form-group">
                    <label
                      htmlFor="last-name"
                      className="block text-gray-500 pb-2"
                    >
                      Last Name
                    </label>
                    <input
                      type="text"
                      className="form-control
          block
          w-full
          px-3
          py-1.5
          text-base
          font-normal
          text-gray-700
          bg-white bg-clip-padding
          border border-solid border-[#D0D5DD]
          rounded-[10px]
          transition
          ease-in-out
          m-0
          focus:text-gray-700 focus:bg-white focus:border-primary focus:outline-none"
                      placeholder="Last name"
                      onChange={(e) => {
                        setLastNameValue(e.target.value);
                      }}
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label
                    htmlFor="email"
                    className="block text-gray-500 pb-2 mt-2"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    className="form-control block
        w-full
        px-3
        py-1.5
        text-base
        font-normal
        text-gray-700
        bg-white bg-clip-padding
        border border-solid border-[#D0D5DD]
        rounded-[10px]
        transition
        ease-in-out
        m-0
        focus:text-gray-700 focus:bg-white focus:border-primary focus:outline-none"
                    placeholder="Email address"
                    onChange={(e) => {
                      setEmailValue(e.target.value);
                    }}
                  />
                </div>
                <label
                  htmlFor="phone"
                  className="block text-gray-500 pb-2 mt-2"
                >
                  Phone Number
                </label>
                <div
                  className="px-3
          py-1.5 h-10 rounded-[10px] border border-[#D0D5DD] lg:w-5/5 flex items-center text-lg"
                >
                  <PhoneInputWithCountrySelect
                    className="w-10"
                    placeholder="Enter your mobile number"
                    defaultCountry="IN"
                    value={value}
                    onChange={setValue}
                    international
                  />
                  <div className="py-2">{value}</div>
                  <div className="px-2 text-3xl text-gray">|</div>
                  <input
                    onKeyDown={(evt) =>
                      ["e", "E", "+", "-"].includes(evt.key) &&
                      evt.preventDefault()
                    }
                    type="number"
                    ref={mobileNumRef}
                    className="w-full outline-none focus:text-gray-700 focus:bg-white focus:border-primary focus:outline-none "
                    placeholder="Enter Your Number"
                  />
                </div>

                <div className="form-group">
                  <label
                    htmlFor="first-name"
                    className="block text-gray-500 font-base pb-2 mt-2"
                  >
                    Message
                  </label>
                  <textarea
                    type="text-area"
                    rows="3"
                    className="form-control
          block
          w-full
          px-3
          py-1.5
          text-base
          font-normal
          text-gray-700
          bg-white bg-clip-padding
          border border-solid border-[#D0D5DD]
          rounded-[10px]
          transition
          ease-in-out
          m-0
          focus:text-gray-700 focus:bg-white focus:border-primary focus:outline-none"
                    placeholder=""
                    onChange={(e) => {
                      setMessageValue(e.target.value);
                    }}
                  />
                </div>
                <div
                  className="px-3
          py-3 form-group form-check md:text-center"
                >
                  <input
                    onChange={() => {
                      setChecked(!checked);
                    }}
                    type="checkbox"
                    className="form-check-input appearance-none h-4 w-4 border border-[#D0D5DD] rounded[10px] bg-white checked:bg-primary checked:border-primary focus:outline-none transition duration-200 align-top bg-no-repeat bg-center bg-contain mr-2 cursor-pointer"
                    checked={checked}
                  />
                  <label
                    className="form-check-label inline-block text-gray-500"
                    htmlFor="Ostello Policy"
                  >
                    You agree to our friendly{" "}
                    <span className="underline">privacy policy</span>.
                  </label>
                </div>
                <button
                  onClick={submitHandler}
                  type="submit"
                  className="
      w-full
      px-6
      py-2.5
      bg-primary
      text-white
      font-medium
      text-xs
      leading-tight
      uppercase
      border border-solid border-primary
      rounded-[10px]
      shadow-md
      hover:bg-white hover:text-primary hover:shadow-lg hover:border
      focus:bg-white focus:text-primary focus:shadow-lg focus:outline-none focus:ring-0
      active:bg-primary active:shadow-lg
      transition
      duration-150
      ease-in-out"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* Production building */}
        <div className=" md:pb-20 pt-10 md:border-b-2 md:border-[#E5E7EB] ">
          <DownloadOurApp />
        </div>
        <LearnOstello />
        <Footer />
      </main>
    </>
  );
};

export default ContactUs;

export const getStaticProps = async () => {
  const meta = {
    title: "Contact Ostello | Reach Us for Support & Inquiries",
    description:
      "Have questions? Contact Ostello for support, course inquiries, or educator registration. We're here to assist with your exam preparation needs.",
    link: "https://www.ostello.co.in/contact-us",
    keywords:
      "Contact Us, Customer Support, Inquiries, Contact Ostello, Reach Us",
  };
  //
  return {
    props: {
      meta,
    },
  };
};
