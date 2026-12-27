'use client';

import { useRef } from 'react';

import styles from './styles.module.css';

export function ProjectImage({ alt, src }: { alt: string, src: string }) {
	const viewer = useRef<HTMLDialogElement>(null);

	return (
		<>
			<button
				aria-haspopup="dialog"
				aria-label={`Enlarge image: ${alt}`}
				className={styles.thumbnail}
				onClick={() => viewer.current?.showModal()}
				type="button"
			>
				<img alt={alt} loading="lazy" src={src} />
			</button>
			<dialog
				aria-label={alt}
				className={styles.viewer}
				onClick={() => viewer.current?.close()}
				ref={viewer}
			>
				<button aria-label="Close image" type="button">×</button>
				<img alt={alt} loading="lazy" src={src} />
			</dialog>
		</>
	);
}
