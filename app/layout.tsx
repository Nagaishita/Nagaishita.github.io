import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
	variable: '--font-geist-sans',
	subsets: ['latin'],
});

const geistMono = Geist_Mono({
	variable: '--font-geist-mono',
	subsets: ['latin'],
});

export const metadata: Metadata = {
	title: 'Naga Ishita P B - Full Stack  Developer',
	description:
		'Welcome to my portfolio! I am a passionate Full Stack Developer skilled in building dynamic front-end interfaces and scalable back-end systems. With expertise in modern frameworks, API development, and cloud deployment, I deliver complete, efficient, and user-centric web applications.',
	keywords: [
		'Backend Developer',
		 'Full Stack Developer',
		'Software Engineer',
		'System Architecture',
		'API Development',
		'Database Design',
		'Cloud Computing',
		'Microservices',
		'DevOps',
		'Naga Ishita P B',
		'Node.js',
		'html',
		'css',
		'javascript',
		'sql',
		'Python',
		'Java',
		'Distributed Systems',
		'System Design',
		'Backend Architecture',
	],
	authors: [{ name: 'Naga Ishita P B' }],
	creator: 'Naga Ishita P B',
	openGraph: {
		title: 'Naga Ishita P B-  Full Stack Developer Portfolio',
		description: 'Passionate Full Stack Developer building seamless user experiences and scalable backend systems. Explore my projects and technical expertise.',
		url: 'Nagaishita.github.io',
		siteName: 'Naga Ishita P B - Portfolio',
		images: [
			{
				url: '/og-image.jpg',
				width: 1200,
				height: 630,
				alt: 'Naga Ishita P B -  Full Stack DeveloperPortfolio',
			},
		],
		locale: 'en_IN',
		type: 'website',
	},
	twitter: {
		card: 'summary_large_image',
		title: 'Naga Ishita P B - Full Stack Developer',
		description: 'Passionate Full Stack Developer building seamless user experiences and scalable backend systems. Explore my projects and technical expertise.',
		creator: '@NagaIshitaPB',
		images: ['/og-image.jpg'],
	},
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			'max-video-preview': -1,
			'max-image-preview': 'large',
			'max-snippet': -1,
		},
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>{children}</body>
		</html>
	);
}
