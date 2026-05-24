import React, { useState, useEffect } from "react";
import { SidebarItems } from "./Data";
import { ImCross } from "react-icons/im";
import { GiHamburgerMenu } from "react-icons/gi";
import { LogOut } from "lucide-react";
import LogoWhiteWhiteBG from "../../../../assets/logoWhiteBG.svg";
import Link from "next/link";
import { useRouter } from "next/router";
import { motion, AnimatePresence } from "framer-motion";

const StudentSidebar = () => {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const currentPath = router.asPath;

  useEffect(() => {
    const handleRouteChange = () => setOpen(false);
    router.events.on("routeChangeStart", handleRouteChange);
    return () => router.events.off("routeChangeStart", handleRouteChange);
  }, [router]);

  const handleLogout = () => {
    if (typeof window !== "undefined") {
      window.localStorage.clear();
      router.push("/").then(() => {
        window.location.reload();
      });
    }
  };

  // ✅ Reusable NavItem Component
  const NavItem = ({ item, isMobile = false }) => {
    const isActive =
      currentPath === `/student/${item.route}` ||
      currentPath.startsWith(`/student/${item.route}/`);

    return (
      <Link
        href={`/student/${item.route}`}
        prefetch={false}
        className="no-underline"
      >
        <motion.div
          whileTap={{ scale: 0.98 }}
          className={`relative group flex items-center justify-between px-4 py-3 mx-3 my-1 rounded-xl transition-all duration-200 cursor-pointer
            ${isActive ? "bg-[#7D23E0]/10 text-[#7D23E0] shadow-sm" : "text-[#667085] hover:bg-gray-50 hover:text-[#7D23E0]"}`}
        >
          <div className="flex items-center gap-3">
            <span
              className={`text-xl transition-colors ${isActive ? "text-[#7D23E0]" : "text-[#98A2B3] group-hover:text-[#7D23E0]"}`}
            >
              {item.icon}
            </span>
            <span
              className={`text-[14px] font-semibold tracking-tight ${isActive ? "font-bold" : "font-medium"}`}
            >
              {item.title}
            </span>
          </div>

          {isActive && (
            <motion.div
              layoutId="activePill"
              className="w-1.5 h-1.5 rounded-full bg-[#7D23E0]"
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />
          )}
        </motion.div>
      </Link>
    );
  };

  // ✅ Logout Button Styled exactly like NavItem
  const LogoutButton = () => (
    <motion.div
      whileTap={{ scale: 0.98 }}
      onClick={handleLogout}
      className="relative group flex items-center gap-3 px-4 py-3 mx-3 my-1 rounded-xl transition-all duration-200 cursor-pointer text-gray-500 hover:bg-red-50 hover:text-red-600"
    >
      <LogOut
        size={20}
        className="text-[#98A2B3] group-hover:text-red-600 group-hover:translate-x-1 transition-all"
      />
      <span className="text-[14px] font-semibold tracking-tight">Sign Out</span>
    </motion.div>
  );

  return (
    <>
      {/* --- DESKTOP SIDEBAR --- */}
      <aside className="hidden md:flex flex-col w-[260px] h-screen sticky top-0 bg-white border-r border-light-gray">
        <div className="p-8 flex justify-center">
          <img
            src={LogoWhiteWhiteBG.src}
            className="h-8 w-auto object-contain"
            alt="Brand Logo"
          />
        </div>

        <nav className="flex-1 overflow-y-auto px-2 py-4 custom-scrollbar">
          <p className="px-6 mb-2 text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">
            Main Menu
          </p>

          {/* Main Items */}
          {SidebarItems?.map((item, index) => (
            <NavItem key={index} item={item} />
          ))}

          {/* ✅ Logout Item integrated in the list */}
          <div className=" ">
            <LogoutButton />
          </div>
        </nav>
      </aside>

      {/* --- MOBILE TOP HEADER --- */}
      <header className="md:hidden flex items-center justify-between bg-white/80 backdrop-blur-md px-6 py-4 border-b border-light-gray sticky top-0 z-40">
        <img src={LogoWhiteWhiteBG.src} className="h-6" alt="Logo" />
        <button
          onClick={() => setOpen(true)}
          className="p-2.5 rounded-xl bg-gray-50 text-[#7D23E0]"
        >
          <GiHamburgerMenu size={20} />
        </button>
      </header>

      {/* --- MOBILE OVERLAY SIDEBAR --- */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[50]"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 h-full w-[280px] bg-white z-[60] shadow-2xl flex flex-col"
            >
              <div className="flex items-center justify-between p-6 border-b border-light-gray">
                <img src={LogoWhiteWhiteBG.src} className="h-6" alt="Logo" />
                <button
                  onClick={() => setOpen(false)}
                  className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-50 text-gray-400"
                >
                  <ImCross size={10} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto py-6">
                {SidebarItems?.map((item, index) => (
                  <NavItem key={index} item={item} isMobile />
                ))}

                {/* ✅ Logout Item in mobile list */}
                <div className=" ">
                  <LogoutButton />
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #f1f1f1;
          border-radius: 10px;
        }
      `}</style>
    </>
  );
};

export default StudentSidebar;
