'use client';

import { motion } from 'framer-motion';

export default function TechnicalMetrics() {
	return (
		<section className="py-20 px-4 bg-gray-900/50">
			<div className="max-w-6xl mx-auto">
				<motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-3xl font-bold mb-12 text-center">
					Internships & Achievements
				</motion.h2>

				<div className="grid grid-cols-1 gap-12">
					{/* System Performance */}
					<div>
						<h3 className="text-xl font-semibold mb-6 text-green-400">Internships</h3>
						<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
							<motion.div
								initial={{ opacity: 0, scale: 0.95 }}
								whileInView={{ opacity: 1, scale: 1 }}
								viewport={{ once: true }}
								className="bg-gray-800/50 rounded-lg p-6 border border-gray-700"
							>
								<h4 className="text-lg font-semibold text-gray-300">Nezuware</h4>
								<ul className="mt-2 space-y-2 text-gray-400">
									<li>• Built Personal Portfolio Website showcasing projects, skills, and resume</li>
									<li>• Created a Technical Blog to share insights, tutorials & learning experiences</li>
									<li>• Explored Full-Stack Technologies </li>
								</ul>
							</motion.div>
							<motion.div
								initial={{ opacity: 0, scale: 0.95 }}
								whileInView={{ opacity: 1, scale: 1 }}
								viewport={{ once: true }}
								className="bg-gray-800/50 rounded-lg p-6 border border-gray-700"
							>
								<h4 className="text-lg font-semibold text-gray-300"> Varcons Technologies Pvt. Ltd </h4>
								<ul className="mt-2 space-y-2 text-gray-400">
									<li>• Focused on extracting financial insights from social media data.</li>
									<li>• Developed a pipeline to fetch, preprocess, and analyze live Twitter data</li>
									<li>• Predicted stock movement trends</li>
								</ul>
							</motion.div>
						</div>
					</div>

					{/* Infrastructure & DevOps */}
					<div>
						<h3 className="text-xl font-semibold mb-6 text-green-400">Achievements</h3>
						<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
							<motion.div
								initial={{ opacity: 0, scale: 0.95 }}
								whileInView={{ opacity: 1, scale: 1 }}
								viewport={{ once: true }}
								className="bg-gray-800/50 rounded-lg p-6 border border-gray-700"
							>
								<h4 className="text-lg font-semibold text-gray-300">Pragyatha’22</h4>
								<ul className="mt-2 space-y-2 text-gray-400">
									<li>• Attended a 3 day workshop conducted by Malanad College of Engg</li>
									<li>• Workshop on block chain and technologies</li>
									<li>• We also got to learn about crypto currency</li>
								</ul>
							</motion.div>
							<motion.div
								initial={{ opacity: 0, scale: 0.95 }}
								whileInView={{ opacity: 1, scale: 1 }}
								viewport={{ once: true }}
								className="bg-gray-800/50 rounded-lg p-6 border border-gray-700"
							>
								<h4 className="text-lg font-semibold text-gray-300">Ethical Hacking &Cyber Security</h4>
								<ul className="mt-2 space-y-2 text-gray-400">
									<li>• Certified by ministry of electronics and information technology,Gov of India</li>
									<li>• Attended a 2 day workshop</li>
									<li>• We got to learn about hacking, types & security</li>
								</ul>
							</motion.div>
						</div>
					</div>

					{/* Development & Leadership */}
					<div>
						<h3 className="text-xl font-semibold mb-6 text-green-400">Other Skills & Hobbies</h3>
						<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
							<motion.div
								initial={{ opacity: 0, scale: 0.95 }}
								whileInView={{ opacity: 1, scale: 1 }}
								viewport={{ once: true }}
								className="bg-gray-800/50 rounded-lg p-6 border border-gray-700"
							>
								<h4 className="text-lg font-semibold text-gray-300">Other Skills</h4>
								<ul className="mt-2 space-y-2 text-gray-400">
									<li>• Decision Making</li>
									<li>• Communication</li>
									<li>• Strong work ethic</li>
								</ul>
							</motion.div>
							<motion.div
								initial={{ opacity: 0, scale: 0.95 }}
								whileInView={{ opacity: 1, scale: 1 }}
								viewport={{ once: true }}
								className="bg-gray-800/50 rounded-lg p-6 border border-gray-700"
							>
								<h4 className="text-lg font-semibold text-gray-300">Hobbies</h4>
								<ul className="mt-2 space-y-2 text-gray-400">
									<li>• Reading</li>
									<li>• Volunteering</li>
									<li>• Travelling</li>
								</ul>
							</motion.div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
