"use client";

import { useEffect, useRef, useState } from "react";
import { createModalPortal } from "@/components/ModalPortal";
import { SubmitSongForm } from "@/components/SubmitSongForm";
import { ArchiveIcon } from "@/components/timeline/ArchiveIcon";
import type { SubmitSongFormTranslations } from "@/components/timeline/translations";

export function SubmitSongModal({
	label,
	translations,
	lang,
	artistNames,
	languageNames,
}: {
	label: string;
	translations: SubmitSongFormTranslations;
	lang: "en" | "he";
	artistNames: string[];
	languageNames: string[];
}) {
	const [isOpen, setIsOpen] = useState(false);

	const dialogRef = useRef<HTMLDialogElement>(null);

	useEffect(() => {
		const dialog = dialogRef.current;
		if (!isOpen || !dialog) return;
		const previousOverflow = document.body.style.overflow;
		dialog.showModal();
		document.body.style.overflow = "hidden";
		return () => {
			dialog.close();
			document.body.style.overflow = previousOverflow;
		};
	}, [isOpen]);

	return (
		<>
			<button
				type="button"
				onClick={() => setIsOpen(true)}
				className="boombox-submit-trigger"
				aria-label={label}
				aria-haspopup="dialog"
			>
				<ArchiveIcon name="add" />
				<span>{label}</span>
			</button>

			{isOpen &&
				createModalPortal(
					<dialog
						ref={dialogRef}
						lang={lang}
						dir={lang === "he" ? "rtl" : "ltr"}
						aria-label={translations.title}
						onClose={() => setIsOpen(false)}
						onClick={(event) => {
							if (event.target === event.currentTarget)
								event.currentTarget.close();
						}}
						onKeyDown={(event) => {
							if (event.key === "Escape") event.currentTarget.close();
						}}
						className="pass-it-on-dialog fixed inset-0 m-auto w-[calc(100%_-_2rem)] max-w-2xl max-h-[90dvh] overflow-y-auto text-(--color-card-foreground) backdrop:bg-black/70"
					>
						<div className="p-4 sm:p-6">
							<div className="mb-3 sm:mb-4 flex items-center justify-between">
								<h2 className="font-display text-base font-black sm:text-lg">
									{translations.title}
								</h2>
								<button
									type="button"
									onClick={() => dialogRef.current?.close()}
									className="min-h-11 min-w-11 text-(--color-muted-foreground) transition hover:bg-(--color-card-foreground)/10 hover:text-(--color-card-foreground) focus:outline-none focus-visible:ring-2 focus-visible:ring-(--color-accent)"
									aria-label={translations.modalCloseAria}
								>
									&#x2715;
								</button>
							</div>
							<SubmitSongForm
								lang={lang}
								artistNames={artistNames}
								languageNames={languageNames}
								translations={translations}
							/>
						</div>
					</dialog>,
				)}
		</>
	);
}
