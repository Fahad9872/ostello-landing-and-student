import { GoogleOAuthProvider } from "@react-oauth/google";
import "@stream-io/video-react-sdk/dist/css/styles.css";
import "antd/dist/antd.css";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import "react-phone-number-input/style.css";
import "../styles/globals.css";
import "../styles/reset.css"; // Example path to your reset or normalization CSS file
import "swiper/css";
import "swiper/css/effect-cards";
import "swiper/css/navigation";
import "swiper/css/pagination";

import dynamic from "next/dynamic";
import Layout from "../components/layout/Layout";
import { pageview } from "../lib/gtm";
import { wrapper } from "../redux/store";
import { useStore } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import axios from "axios";
import { Mixpanel } from "lib/mixpanel";

const gtag = dynamic(
  () => {
    return import("../lib/gtag");
  },
  { ssr: false },
);

const LoadingSpinner = dynamic(
  () => {
    return import("../components/layout/LoadingSpinner");
  },
  { ssr: false },
);

function MyApp({ Component, pageProps }) {
  const store = useStore((state) => state);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  useEffect(() => {
    const start = () => {
      setLoading(true);
    };
    const end = () => {
      setLoading(false);
    };
    const handleRouteChange = (url) => {
      gtag.pageview(url);
    };

    router.events.on("routeChangeStart", start);
    router.events.on("routeChangeComplete", end, handleRouteChange, pageview);
    router.events.on("routeChangeError", end);
    router.events.on("hashChangeComplete", handleRouteChange);
    return () => {
      router.events.off("routeChangeStart", start);
      router.events.off(
        "routeChangeComplete",
        end,
        handleRouteChange,
        pageview,
      );
      router.events.off("routeChangeError", end);
      router.events.off("hashChangeComplete", handleRouteChange);
    };
  }, [router.events]);

  useEffect(() => {
    // This creates a global "listener" for all Axios responses
    const interceptor = axios.interceptors.response.use(
      (response) => response, // If response is 2xx, do nothing
      (error) => {
        // Check if error is 401 Unauthorized
        if (error.response && error.response.status === 401) {
          console.log("Unauthorized! Clearing session...");

          // 1. Clear storage
          window.localStorage.clear();

          // 2. Force a hard reload to reset the app state and redirect
          window.location.href = "/";
          // Note: Using window.location.href ensures everything is wiped.
        }
        return Promise.reject(error);
      },
    );

    // Cleanup interceptor when app unmounts
    return () => axios.interceptors.response.eject(interceptor);
  }, []);

  useEffect(() => {
    const jssStyles = document.querySelector("#jss-server-side");
    if (jssStyles) {
      jssStyles.parentElement.removeChild(jssStyles);
    }
  }, []);

  // useEffect(() => {
  //   const handleRouteChange = (url) => {
  //     // This sends the exact page name and path to Mixpanel
  //     Mixpanel.track("Page Viewed", {
  //       "Page Path": url,
  //       "Page Title": document.title,
  //       "Project Section": "Ostello Web",
  //     });
  //   };

  //   // 1. Track the initial page load
  //   handleRouteChange(router.asPath);

  //   // 2. Track every time the user navigates to a new page
  //   router.events.on("routeChangeComplete", handleRouteChange);

  //   // Cleanup listeners when the component unmounts
  //   return () => {
  //     router.events.off("routeChangeComplete", handleRouteChange);
  //   };
  // }, [router.events, router.asPath]);

  return (
    <>
      <meta name="robots" content="index, follow" />
      <meta httpEquiv="Content-Type" content="text/html; charset=utf-8" />
      <meta name="language" content="English" />
      <meta name="revisit-after" content="1 days" />
      <meta name="author" content="Ostello" />
      <main
        onClick={(e) => {
          if (e.target.tagName === "A") {
            e.preventDefault();
            router.push(e.target.href);
          }
        }}
      >
        <GoogleOAuthProvider
          clientId={`256919710681-tlm919omvd1evadlb8gllbcjt6ilr6ln.apps.googleusercontent.com`}
        >
          {loading ? (
            <LoadingSpinner />
          ) : process.browser ? (
            <PersistGate persistor={store.__persistor}>
              {() => (
                <Layout>
                  <Component {...pageProps} />
                </Layout>
              )}
            </PersistGate>
          ) : (
            <PersistGate persistor={store}>
              {() => (
                <Layout>
                  <Component {...pageProps} />
                </Layout>
              )}
            </PersistGate>
          )}
        </GoogleOAuthProvider>
      </main>
    </>
  );
}

export default wrapper.withRedux(MyApp);
