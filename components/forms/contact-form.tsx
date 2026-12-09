"use client";

import { ContactSchema, ContactSchemaInfer } from "@/lib/validators/customer";
import { cn } from "@/lib/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { ArrowUpRight, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { useToast } from "../ui/use-toast";

const fieldClass =
	"block w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-base text-[#0e132a] placeholder:text-neutral-400 transition-colors focus:border-[#0e132a] focus:outline-none focus:ring-4 focus:ring-[#0e132a]/10 disabled:cursor-not-allowed disabled:bg-neutral-50 sm:text-sm";

function FieldError({ id, message }: { id: string; message?: string }) {
	if (!message) return null;
	return (
		<p id={id} role="alert" className="m-0 mt-1.5 text-sm font-normal text-red-600">
			{message}
		</p>
	);
}

const ContactForm = () => {
	const { toast } = useToast();

	const form = useForm<ContactSchemaInfer>({
		resolver: zodResolver(ContactSchema),
		defaultValues: {
			fullname: "",
			email: "",
			message: "",
		},
	});

	const { mutate: submitContactForm, isPending } = useMutation({
		mutationFn: async (data: ContactSchemaInfer) => {
			const response = await axios.post("/api/send-message", data);
			return response.data;
		},
		onSuccess: () => {
			toast({
				title: "Message sent",
				description: "Thanks. We'll get back to you soon.",
			});
			form.reset();
		},
		onError: (error: any) => {
			toast({
				title: "Your message was not sent",
				description:
					error.response?.data?.message ||
					"Please try again, or call us on 0703 994 5629.",
				variant: "destructive",
			});
		},
	});

	const { errors } = form.formState;

	return (
		<form
			onSubmit={form.handleSubmit((data) => submitContactForm(data))}
			noValidate
			className="space-y-5"
		>
			<div className="grid gap-5 sm:grid-cols-2">
				<div>
					<label htmlFor="contact-name" className="mb-1.5 block text-sm font-semibold text-[#0e132a]">
						Full name
					</label>
					<input
						id="contact-name"
						autoComplete="name"
						{...form.register("fullname")}
						disabled={isPending}
						placeholder="e.g. Ada Okafor"
						aria-invalid={!!errors.fullname}
						aria-describedby={errors.fullname ? "contact-name-error" : undefined}
						className={cn(fieldClass, errors.fullname && "border-red-400")}
					/>
					<FieldError id="contact-name-error" message={errors.fullname?.message} />
				</div>
				<div>
					<label htmlFor="contact-email" className="mb-1.5 block text-sm font-semibold text-[#0e132a]">
						Email address
					</label>
					<input
						id="contact-email"
						type="email"
						autoComplete="email"
						{...form.register("email")}
						disabled={isPending}
						placeholder="you@company.com"
						aria-invalid={!!errors.email}
						aria-describedby={errors.email ? "contact-email-error" : undefined}
						className={cn(fieldClass, errors.email && "border-red-400")}
					/>
					<FieldError id="contact-email-error" message={errors.email?.message} />
				</div>
			</div>
			<div>
				<label htmlFor="contact-message" className="mb-1.5 block text-sm font-semibold text-[#0e132a]">
					What do you need?
				</label>
				<textarea
					id="contact-message"
					{...form.register("message")}
					disabled={isPending}
					rows={6}
					placeholder="Tell us the machine or part, model, quantity and where it needs to go."
					aria-invalid={!!errors.message}
					aria-describedby={errors.message ? "contact-message-error" : undefined}
					className={cn(fieldClass, "resize-y", errors.message && "border-red-400")}
				/>
				<FieldError id="contact-message-error" message={errors.message?.message} />
			</div>
			<button
				disabled={isPending}
				type="submit"
				className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-white transition-transform hover:scale-[1.02] active:scale-95 disabled:cursor-wait disabled:opacity-70 disabled:hover:scale-100 sm:w-auto"
			>
				{isPending ? (
					<>
						<Loader2 className="h-4 w-4 animate-spin" />
						Sending
					</>
				) : (
					<>
						Send message
						<ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
					</>
				)}
			</button>
		</form>
	);
};

export default ContactForm;
