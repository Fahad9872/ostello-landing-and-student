const LecturesTag = ({ lectures }) => {

    const displayName = `${lectures[0]?.name || "User"}${lectures.length > 1 ? ` +${lectures.length - 1}` : ""}`;

    return (
        <div className="flex items-center   space-x-2 w-fit">
            <span className="font-medium text-xm ">{displayName}</span>
        </div>
    );
}

export default LecturesTag
