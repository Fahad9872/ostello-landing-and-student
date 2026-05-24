import Image from "next/image";
import { IoMdArrowRoundBack, IoMdNotifications } from "react-icons/io";
import { useSelector } from "react-redux";
import { authSelector } from "../../../../redux/slices/authSlice";
import { useRouter } from "next/router";

const StudentNavbar = ({ currentSection, route }) => {
  const { userData } = useSelector(authSelector);
  const router = useRouter();

  return (
    <nav className="flex justify-between items-center bg-white border-b border-[#E6EBF0] px-6 py-3 shadow-sm mb-3">
      {/* Section Title */}
      <h1 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
     
      {route != '' ? <IoMdArrowRoundBack size={20}  onClick={ () => { router.push(route)}}/>
        : '' }
     
        {currentSection || "My Courses"}
      </h1>

      {/* Right Side: Notifications & Profile */}
      <div className="flex items-center space-x-4">
        {/* Notifications */}
        <div className="w-9 h-9 border border-[#EAECF0] rounded-lg bg-white flex items-center justify-center hover:shadow-sm cursor-pointer">
          <IoMdNotifications className="w-5 h-5 text-gray-600" />
        </div>

        {/* Profile */}
        <div className="flex items-center space-x-3 bg-white px-3 py-1.5 rounded-lg">
          {userData?.avatar?.url ? (
            <div className="relative h-10 w-10 rounded-full overflow-hidden">
              <Image
                src={userData.avatar.url}
                alt="avatar"
                fill
                className="object-cover rounded-full"
                sizes="40px"
              />
            </div>
          ) : (
            <div className="bg-primary h-10 w-10 rounded-full flex items-center justify-center text-white font-semibold text-lg uppercase">
              {userData?.name?.charAt(0)}
            </div>
          )}

          <div className="flex flex-col justify-center">
            <p className="text-sm font-medium text-gray-800">
              {userData?.name}
            </p>
            {/* Optional: add a role or dropdown here */}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default StudentNavbar;
