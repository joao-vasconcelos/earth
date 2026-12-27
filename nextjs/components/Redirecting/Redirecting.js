'use client';

/* * */

import { sitePath } from '@/utils/site-path';
import { useEffect } from 'react';

import styles from './Redirecting.module.css';

/* * */

export default function Redirecting({ destination }) {
	const href = sitePath(destination);

	useEffect(() => {
		window.location.replace(href);
	}, [href]);

	return (
		<div className={styles.container}>
			<meta httpEquiv="refresh" content={`0;url=${href}`} />
			<a href={href}>Continue to {destination}</a>
		</div>
	);
}
