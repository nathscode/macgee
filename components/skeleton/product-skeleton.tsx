"use client";

import { Skeleton } from "../ui/skeleton";

const ProductSkeleton = () => {
	return (
		<div className="flex w-full flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white">
			<div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-100">
				<Skeleton className="h-full w-full rounded-none" />
			</div>
			<div className="p-5">
				<Skeleton className="h-3 w-16 rounded-full" />
				<Skeleton className="mt-3 h-5 w-3/4 rounded-md" />
				<Skeleton className="mt-2 h-5 w-1/2 rounded-md" />
				<div className="mt-5 grid grid-cols-3 gap-2">
					<Skeleton className="h-12 rounded-lg" />
					<Skeleton className="h-12 rounded-lg" />
					<Skeleton className="h-12 rounded-lg" />
				</div>
				<div className="mt-5 flex items-center justify-between">
					<Skeleton className="h-6 w-24 rounded-md" />
					<Skeleton className="h-9 w-28 rounded-full" />
				</div>
			</div>
		</div>
	);
};

export default ProductSkeleton;
