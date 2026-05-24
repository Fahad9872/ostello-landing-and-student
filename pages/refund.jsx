import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import BackgroundGradient from "../assets/background/landing_gradient.png";
import useScreenWidth from "../components/hooks/useScreenWidth";
import Footer from "../components/layout/Footer";
import MetaHelmet from "../components/MetaHelmet";

import { setUserLocation } from "../redux/slices/UserAnalytics";
import Navbar from "../components/pages/HomeLanding/Header/Navbar";

const Refund = ({ meta }) => {
  const { screenWidth } = useScreenWidth();
  const dispatch = useDispatch();
  useEffect(() => {
    navigator.geolocation &&
      navigator.geolocation.getCurrentPosition(function (position) {
        dispatch(
          setUserLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          })
        );
      });
  });
  return (
    <>
      <div
        className="font-dm-sans min-h-screen"
        style={
          screenWidth > 768
            ? {
                backgroundImage: `url(${BackgroundGradient.src})`,
                backgroundRepeat: "no-repeat",
                backgroundSize: "100vw 80vh",
                backgroundPosition: "50% 0%",
              }
            : {}
        }
      >
        <MetaHelmet
          title={meta.title}
          description={meta.description}
          link={meta.link}
        />
        <div className="  mx-auto max-w-[1350px]">
          <Navbar />
        </div>

        <div className="bg-white max-w-[1450px] mx-auto  mt-12 sm:mt-20 block  p-7   sm:p-16 rounded-3xl">
          <h1 className="text-3xl sm:text-4xl font-bold ">
            Cancellation & Refund Policy
          </h1>

          {/* section-1 */}
          <section className="px-2">
            <h2 className="text-primary text-xl  font-bold py-6">
              Last updated on 26-12-2023 19:26:52
              <br />
              OSTELLO INDIA PRIVATE LIMITED believes in helping its customers as
              far as possible, and has therefore a liberal cancellation policy.
              Under this policy:
            </h2>
            <p className="text-lg">
              Cancellations will be considered only if the request is made
              immediately after placing the order. However, the cancellation
              request may not be entertained if the orders have been
              communicated to the vendors/merchants and they have initiated the
              process of shipping them.
            </p>
          </section>

          {/* section-2 */}

          <section className="px-2 my-3">
            <p className="text-lg ">
              OSTELLO INDIA PRIVATE LIMITED does not accept cancellation
              requests for perishable items like flowers, eatables etc. However,
              refund/replacement can be made if the customer establishes that
              the quality of product delivered is not good.
            </p>
          </section>

          {/* section-3 */}

          <section className="px-2 my-3">
            <p className="text-lg ">
              In case of receipt of damaged or defective items please report the
              same to our Customer Service team. The request will, however, be
              entertained once the merchant has checked and determined the same
              at his own end. This should be reported within 7 Days days of
              receipt of the products. In case you feel that the product
              received is not as shown on the site or as per your expectations,
              you must bring it to the notice of our customer service within 7
              Days days of receiving the product. The Customer Service Team
              after looking into your complaint will take an appropriate
              decision.
            </p>
          </section>

          {/* section-4 */}
          <section className="px-2 my-3">
            <p className="text-lg ">
              In case of complaints regarding products that come with a warranty
              from manufacturers, please refer the issue to them. In case of any
              Refunds approved by the OSTELLO INDIA PRIVATE LIMITED, it’ll take
              3-5 Days days for the refund to be processed to the end customer.
            </p>
          </section>
        </div>
        <Footer />
      </div>
    </>
  );
};

export default Refund;

export const getStaticProps = async () => {
  const meta = {
    title: "Privacy Policy - ostello.co.in",
    description:
      "Privacy Policy - ostello.co.in - Information on all tuition centers and institutes in India",
    link: "https://www.ostello.co.in/privacy",
  };

  return {
    props: {
      meta,
    },
  };
};
