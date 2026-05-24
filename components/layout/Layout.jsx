import React from "react";
import { Toaster } from "react-hot-toast";
import PageWrapper from "./PageWrapper";
import WhatsAppFloatButton from "components/Common/WhatsAppFloatButton";

export default function Layout({ children }) {
  return (
    <PageWrapper>
      <>
        <Toaster position="top-center" reverseOrder={true} />
        <WhatsAppFloatButton />
        {children}
      </>
    </PageWrapper>
  );
}
