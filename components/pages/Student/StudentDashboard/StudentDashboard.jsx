import StudentSidebar from "../Student-Sidebar/StudentSidebar";
import StudentNavbar from "../Navbar/StudentNavbar";

export default function StudentDashboard({
  children,
  currentSection,
  route,
  hideSidebar,
}) {
  return (
    <main className="md:flex min-h-screen">
      <section>{!hideSidebar && <StudentSidebar />}</section>
      <section className="px-5 w-full">
        {!hideSidebar && currentSection !== "Whats App" && (
          <>
            <StudentNavbar
              currentSection={currentSection}
              route={route || ""}
            />
          </>
        )}
        {children}
      </section>
    </main>
  );
}
