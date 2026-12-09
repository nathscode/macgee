import Accordion from "../accordion";
import Pager from "./pager";
import { ReactNode } from "react";

const PageWrapper = ({
	path,
	page,
	description,
	showFaq = true,
	children,
}: {
	path: string;
	page: string;
	description?: string;
	showFaq?: boolean;
	children: ReactNode;
}) => {
	return (
		<>
			<Pager path={path} page={page} description={description} />
			{children}
			{showFaq ? <Accordion /> : null}
		</>
	);
};

export default PageWrapper;
