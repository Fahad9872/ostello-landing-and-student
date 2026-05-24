import Image from "next/image";

const FacultyTag = ({ faculties }) => {
    const displayName = `${faculties[0]?.name || "User"}${faculties.length > 1 ? ` +${faculties.length - 1}` : ""}`;

    return (
        <div className="flex items-center rounded-full border border-[#EAECF0] p-1 px-2  space-x-2 w-fit ">
            <div className="flex -space-x-4">
                {faculties.slice(0, 2).map((user, index) => (
                    <div
                        key={index}
                        className="w-8 h-8 rounded-full border-2 border-white overflow-hidden"
                    >
                        <Image
                            src={user?.images[0]?.url}
                            alt={user.name}
                            width={20}
                            height={20}
                            className="object-cover w-full h-full"
                        />
                    </div>
                ))}
            </div>
            <span className="font-medium text-xm text-black">{displayName}</span>
        </div>
    );
}

export default FacultyTag
