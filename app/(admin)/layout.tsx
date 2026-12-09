import { RoleType } from "@/db/enums";
import getCurrentUser from "@/actions/getCurrentUser";
import LeftSideBar from "@/components/layout/LeftSideBar";
import TopBar from "@/components/layout/TopBar";
import { redirect } from "next/navigation";

// The admin area is per-user (session cookie) and never cached. Let it block
// on the auth check instead of prerendering a static shell for it.
export const instant = false;

const MainLayout = async ({ children }: { children: React.ReactNode }) => {
	const user = await getCurrentUser();

	if (!user) {
		return redirect("/login");
	}

	if (user.role !== RoleType.ADMIN) {
		return redirect("/");
	}
	return (
		<div className="flex max-lg:flex-col text-grey-1">
			<LeftSideBar />
			<TopBar />
			<div className="md:pl-[250px] flex-1">{children}</div>
		</div>
	);
};
export default MainLayout;
