import { useRouter } from "next/router";
import React from "react";

const TopHeader = () => {
  const router = useRouter();
  return (
    <div>
      {router.pathname === "/institute/[instituteId]" ||
      router.pathname === "/ostello-login" ||
      router.pathname === "/chat" ? (
        ""
      ) : (
        <div className="p-2 bg-primary text-white md:text-[16px] text-[14px] text-center hidden">
          For Coaching Discounts and Further Details,{" "}
          <br className="md:hidden block " />
          <a className="text-white" href="tel:+91-85952-62946">
            Call -8595262946
          </a>{" "}
        </div>
      )}
    </div>
  );
};

export default TopHeader;
