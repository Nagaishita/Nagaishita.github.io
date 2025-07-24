'use client';

import { motion } from 'framer-motion';

export default function SystemArchitecture() {
	return (
		<section className="py-20 px-4">
			<div className="max-w-6xl mx-auto">
				<motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-3xl font-bold mb-12 text-center">
					 Projects
				</motion.h2>

				<div className="grid grid-cols-1 gap-8">
					{[
						{
							title: 'Expense Tracker Application',
							description: 'Built a robust full-stack application for tracking expenses with seamless SQL database integration and real-time UI updates',
							details: [
								'Developed RESTful APIs with Node.js and Express',
								'Designed responsive frontend',
								'Integrated SQL (MySQL) for structured and efficient data management',
								'Optimized queries to ensure fast load times and efficient data retrieval',
							],
							tech: ['Express', 'NodeJS', 'MySQL', 'HTML', 'Javascript', 'React'],
						},
						{
							title: 'MoviePiracy Detterence Using IR Transmitters and Steganography Technique',
							description: 'Engineered a system to deter movie piracy by embedding unique viewer identifiers in real-time using IR transmission and steganography techniques',
							details: [
								'Designed a hardware-software integrated system using IR transmitters and receivers',
								'Processed video streams frame-by-frame to encode and later decode embedded data',
								'Developed a desktop application for automated detection of pirated content using steganalysis',
								'Embedded hidden viewer-specific data into movie frames using LSB-based image steganography',
							],
							tech: ['Python', 'OpenCV', 'Arduino', 'IR Transmitters', 'Steganography', 'NumPy'],
						},
						{
							title: 'Public Transit Administration System',
							description: 'Developed a web-based platform for transport owners to efficiently manage and monitor public transit operations',
							details: [
								'Used SQL database for structured storage of vehicle, route, and personnel data',
								'Implemented role-based login system for admin, drivers, and conductors',
								'Built a responsive frontend for seamless access across devices',
								'Enabled data visualization for trip analytics and daily operations',
							],
							tech: ['HTML', 'CSS', 'SQL', 'PHP'],
						},
						{
							title: 'Image Steganography Application',
							description: 'Created a secure application to hide and retrieve secret messages within images using encryption and steganography techniques',
							details: [
								'Added encryption layer requiring a secret key to encode and decode messages',
								'Supported various image formats and ensured minimal visual distortion',
								'Enabled secure decoding only when correct secret key is provided',
								'Implemented Least Significant Bit (LSB) steganography to embed messages into image pixels',
							],
							tech: ['Python', 'Tkinter / Flask', 'PIL (Pillow)', 'Cryptography', 'NumPy', 'OpenCV'],
						},


					].map((project, index) => (
						<motion.div
							key={index}
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ delay: index * 0.2 }}
							className="bg-gray-900/50 rounded-xl p-6 backdrop-blur-sm border border-gray-800"
						>
							<h3 className="text-2xl font-bold mb-4">{project.title}</h3>
							<p className="text-gray-400 mb-6">{project.description}</p>
							<div className="mb-6">
								<h4 className="text-lg font-semibold mb-2">Key Achievements:</h4>
								<ul className="list-disc list-inside space-y-2 text-gray-300">
									{project.details.map((detail, i) => (
										<li key={i}>{detail}</li>
									))}
								</ul>
							</div>
							<div className="flex flex-wrap gap-2">
								{project.tech.map((tech, i) => (
									<span key={i} className="text-sm px-3 py-1 bg-blue-500/10 rounded-full border border-blue-500/20">
										{tech}
									</span>
								))}
							</div>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
}
