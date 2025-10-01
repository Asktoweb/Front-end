import React, { useState } from 'react';
import { motion } from 'framer-motion';
import HealthMeter from '../components/HealthMeter';
import AnimatedButton from '../components/AnimatedButton';
import { Link } from 'react-router-dom';

// --- Accessibility Audit Demo Component and data ---
const accessibilityDemoData = [
	{
		id: 1,
		severity: 'High',
		description: 'Image missing alt attribute',
		fix: 'Add alt text to all images.',
		details:
			'Images without alt attributes are inaccessible to screen readers and harm SEO.',
		selector: 'img[src="/hero.png"]',
	},
	{
		id: 6,
		severity: 'Medium',
		description: 'Missing document language',
		fix: 'Add lang attribute to the <html> tag.',
		details:
			'Screen readers rely on the lang attribute to determine pronunciation.',
		selector: 'html',
	},
	{
		id: 2,
		severity: 'Medium',
		description: 'Button lacks accessible label',
		fix: 'Use aria-label or visible text.',
		details:
			'Buttons without labels are not accessible to assistive technology.',
		selector: 'button.cta',
	},
	{
		id: 3,
		severity: 'Low',
		description: 'Low color contrast',
		fix: 'Adjust text/background contrast.',
		details: 'Low contrast makes text hard to read for many users.',
		selector: '.footer-links',
	},
	{
		id: 7,
		severity: 'Low',
		description: 'No skip navigation link',
		fix: 'Add a skip link at the top of the page.',
		details:
			'Skip links help keyboard users bypass repetitive navigation.',
		selector: 'body',
	},
];

const severityColor = {
	High: 'bg-red-500',
	Medium: 'bg-yellow-500',
	Low: 'bg-green-500',
};

const badgeColor = {
	High: 'bg-red-100 text-red-700 border-red-400',
	Medium: 'bg-yellow-100 text-yellow-700 border-yellow-400',
	Low: 'bg-green-100 text-green-700 border-green-400',
};

const AccessibilityAuditDemo: React.FC = () => {
	const [expanded, setExpanded] = useState<number | null>(null);
	const [fixed, setFixed] = useState<number[]>([]);
	const handleToggle = (id: number) => setExpanded(expanded === id ? null : id);
	const handleFix = (id: number) => {
		if (!fixed.includes(id)) setFixed([...fixed, id]);
	};
	return (
		<div className="w-full max-w-2xl mx-auto">
			<div className="flex items-center justify-between mb-4">
				<div className="text-lg font-semibold text-gray-800">
					Accessibility Issues
				</div>
				<div className="text-sm text-gray-500">{fixed.length} fixed</div>
			</div>
			<div className="space-y-4">
				{accessibilityDemoData.map((issue) => (
					<div
						key={issue.id}
						className={`rounded-xl border border-[#EAE4D5] bg-[#F9F8F6] shadow-sm p-4 transition-all duration-300 ${
							expanded === issue.id ? 'ring-2 ring-[#B6B09F]' : ''
						}`}
					>
						<div className="flex flex-col items-start gap-2 mb-2">
							<span
								className={`px-2 py-0.5 rounded-full border text-xs font-semibold ${
									badgeColor[issue.severity as keyof typeof badgeColor]
								}`}
							>
								{issue.severity} Risk
							</span>
						</div>
						<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 cursor-pointer" onClick={() => handleToggle(issue.id)}>
							<div className="flex items-center gap-3 flex-wrap justify-start w-full">
								<span className="text-gray-700 font-medium text-base">
									{issue.description}
								</span>
							</div>
							<button
								className={`ml-0 sm:ml-4 mt-2 sm:mt-0 px-3 py-1 rounded text-xs font-semibold transition ${
									fixed.includes(issue.id)
										? 'bg-green-100 text-green-700'
										: 'bg-[#B6B09F] text-white hover:bg-black'
								}`}
								onClick={e => { e.stopPropagation(); handleFix(issue.id); }}
								disabled={fixed.includes(issue.id)}
							>
								{fixed.includes(issue.id) ? 'Fixed' : 'Mark as Fixed'}
							</button>
						</div>
						{/* Expandable details */}
						{expanded === issue.id && (
							<div className="mt-3 pl-0 sm:pl-7 text-sm text-gray-700 animate-fade-in">
								<div>
									<span className="font-semibold">Fix:</span> {issue.fix}
								</div>
								<div className="mt-1">
									<span className="font-semibold">Details:</span> {issue.details}
								</div>
								<div className="mt-1">
									<span className="font-semibold">Selector:</span>{' '}
									<span className="font-mono bg-gray-100 px-1 rounded">
										{issue.selector}
									</span>
								</div>
								<div className="mt-2 text-xs text-gray-400">
									(Simulated highlight: {issue.description})
								</div>
							</div>
						)}
					</div>
				))}
			</div>
		</div>
	);
};

const Demo = () => {
	// --- Website Health Score Demo State ---
	const [healthScore, setHealthScore] = useState(82);
	const [categories, setCategories] = useState({
		Performance: 76,
		Accessibility: 88,
		SEO: 91,
		'Best Practices': 72,
	});
	const [hovered, setHovered] = useState<string | null>(null);

	// Simulate real-time updates
	React.useEffect(() => {
		const interval = setInterval(() => {
			setHealthScore((prev) => {
				let next =
					prev + (Math.random() > 0.5 ? 1 : -1) * Math.floor(Math.random() * 3);
				if (next > 95) next = 95;
				if (next < 65) next = 65;
				return next;
			});
			setCategories((prev) => {
				type CatKey = keyof typeof prev;
				const keys = Object.keys(prev) as CatKey[];
				const idx = Math.floor(Math.random() * keys.length);
				const key = keys[idx];
				let val =
					prev[key] + (Math.random() > 0.5 ? 1 : -1) * Math.floor(Math.random() * 3);
				if (val > 100) val = 100;
				if (val < 60) val = 60;
				return { ...prev, [key]: val };
			});
		}, 3000);
		return () => clearInterval(interval);
	}, []);

	// Color for score
	const getScoreColor = (score: number) => {
		if (score >= 80) return 'text-green-500';
		if (score >= 60) return 'text-yellow-500';
		return 'text-red-500';
	};

	// --- Page Speed Simulator Demo State ---
	const [connection, setConnection] = useState('4G');
	const [speed, setSpeed] = useState(2.1); // seconds
	const [progress, setProgress] = useState(0);
	const [optimized, setOptimized] = useState(false);
	React.useEffect(() => {
		setProgress(0);
		const duration =
			connection === '3G' ? 4 : connection === '4G' ? 2.1 : 1.2;
		setSpeed(duration);
		let pct = 0;
		const interval = setInterval(() => {
			pct += 100 / (duration * 10);
			setProgress(Math.min(100, pct));
			if (pct >= 100) clearInterval(interval);
		}, 100);
		return () => clearInterval(interval);
	}, [connection, optimized]);

	// --- Usability Heatmap Demo State ---
	const [showHeatmap, setShowHeatmap] = useState(true);
	const heatmapPoints = [
		{ x: 60, y: 40, label: 'Click', count: 12 },
		{ x: 180, y: 90, label: 'Scroll', count: 7 },
		{ x: 120, y: 160, label: 'Hover', count: 4 },
	];

	return (
		<div className="pt-16 bg-[#F7F6F3] min-h-screen">
			{/* Hero Section */}
			<section className="py-20 bg-gradient-to-br from-[#F2F2F2] to-[#EAE4D5]">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
							  <h1 className="text-5xl lg:text-7xl font-black leading-tight text-center">
								Live{' '}
								<motion.span
								  initial={{ backgroundColor: '#000' }}
								  animate={{ backgroundColor: ['#000', '#222', '#000'] }}
								  transition={{ duration: 2.5, repeat: Infinity, repeatType: 'loop' }}
								  className="inline-block px-3 py-1 rounded mb-2 text-white"
								  style={{ backgroundColor: '#000' }}
								>
								  Demo
								</motion.span>
							  </h1>
							  <motion.p
								initial={{ opacity: 0, y: 30 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ delay: 0.2 }}
								className="text-md text-gray-700 max-w-3xl mx-auto text-center"
							  >
								Experience our interactive demo to see how it works. Explore features, follow simple steps, and understand the process instantly.
							  </motion.p>
							</div>
				</div>
			</section>
			{/* Responsive Grid for Demo Modules */}
			<div className="max-w-6xl mx-auto p-4 sm:px-6 lg:px-8">
				<div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
					{/* 1. Website Health Score Demo */}
					<section className="bg-white rounded-2xl shadow-lg p-8 flex flex-col justify-between">
						<div>
							<div className="text-2xl font-black gradient-text mb-2">
								1. Live Website Health Score Demo
							</div>
							<p className="text-gray-700 mb-6">
								Real-time, color-coded, and interactive health score for your
								website.
							</p>
							<div className="flex flex-col items-center gap-8">
								<HealthMeter
									score={healthScore}
									size="large"
									animated={true}
								/>
								<div
									className={`mt-4 text-2xl font-bold ${getScoreColor(
										healthScore
									)}`}
								>
									Overall Score: {healthScore}/100
								</div>
								<div className="grid grid-cols-2 gap-4 w-full max-w-xs md:max-w-sm">
									{Object.entries(categories).map(([cat, val]) => (
										<div
											key={cat}
											className="relative group bg-[#F9F8F6] rounded-xl shadow p-4 flex flex-col items-center transition hover:scale-105 cursor-pointer"
											onMouseEnter={() => setHovered(cat)}
											onMouseLeave={() => setHovered(null)}
										>
											<div className="flex items-center gap-2">
												<span className="font-semibold text-gray-800">
													{cat}
												</span>
												<span
													className={`font-bold ${getScoreColor(val)}`}
												>
													{val}
												</span>
											</div>
										</div>
									))}
								</div>
								<div className="mt-6 text-xs text-gray-500 text-center w-full">
									Hover a category for details. Colors match your theme.
								</div>
							</div>
						</div>
					</section>
					{/* 2. Accessibility Audit Preview Demo */}
					<section className="bg-white rounded-2xl shadow-lg p-8 flex flex-col justify-between">
						<div>
							<div className="text-2xl font-black gradient-text mb-2">
								2. Accessibility Audit Preview
							</div>
							<p className="text-gray-700 mb-6">
								See detected accessibility issues, severity, and quick fix
								suggestions.
							</p>
							<AccessibilityAuditDemo />
						</div>
					</section>
					{/* 3. Page Speed & Responsiveness Simulator Demo */}
					<section className="bg-white rounded-2xl shadow-lg p-8 flex flex-col justify-between">
						<div>
							<div className="text-2xl font-black gradient-text mb-2">
								3. Page Speed & Responsiveness Simulator
							</div>
							<p className="text-gray-700 mb-6">
								Simulate page load speed and responsiveness on different devices and
								connections.
							</p>
							<div className="flex flex-col md:flex-row gap-8 items-center">
								<div className="relative w-56 h-96 bg-[#EAE4D5] rounded-3xl border-4 border-[#B6B09F] flex items-center justify-center">
									<div className="w-44 h-80 bg-white rounded-2xl shadow-inner flex flex-col items-center justify-center">
										<span className="text-5xl">📱</span>
										<span className="mt-2 text-xs text-gray-500">
											Device Preview
										</span>
									</div>
									{optimized && (
										<span className="absolute top-2 right-2 bg-green-200 text-green-800 text-xs px-2 py-1 rounded">
											Optimized
										</span>
									)}
								</div>
								<div className="flex-1">
									<div className="mb-4">
										<label className="block text-sm font-medium mb-1">
											Connection Type
										</label>
										<select
											value={connection}
											onChange={(e) => setConnection(e.target.value)}
											className="rounded border-gray-300 px-3 py-2"
										>
											<option value="3G">3G</option>
											<option value="4G">4G</option>
											<option value="WiFi">WiFi</option>
										</select>
									</div>
									<div className="mb-4">
										<label className="block text-sm font-medium mb-1">
											Simulated Load Time
										</label>
										<div className="flex items-center gap-2">
											<span className="text-lg font-bold">
												{speed.toFixed(1)}s
											</span>
											<span className="text-xs text-gray-500">
												({connection})
											</span>
										</div>
									</div>
									<div className="mb-4">
										<label className="block text-sm font-medium mb-1">
											Progress
										</label>
										<div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
											<div
												className="bg-blue-400 h-4 transition-all duration-300"
												style={{ width: `${progress}%` }}
											></div>
										</div>
									</div>
									<button
										className={`mt-2 px-4 py-2 rounded font-semibold ${
											optimized
												? 'bg-green-500 text-white'
												: 'bg-[#B6B09F] text-white hover:bg-black'
										}`}
										onClick={() => setOptimized((o) => !o)}
									>
										{optimized
											? 'Optimized Mode On'
											: 'Enable Optimized Mode'}
									</button>
								</div>
							</div>
						</div>
					</section>
					{/* 4. Usability Issue Heatmap Demo */}
					<section className="bg-white rounded-2xl shadow-lg p-8 flex flex-col justify-between">
						<div>
							<div className="text-2xl font-black gradient-text mb-2">
								4. Usability Issue Heatmap
							</div>
							<p className="text-gray-700 mb-6">
								Visualize usability issues and user interactions as a heatmap
								overlay.
							</p>
							<div className="flex flex-col md:flex-row gap-8 items-center">
								<div className="relative w-64 h-96 bg-[#EAE4D5] rounded-3xl border-4 border-[#B6B09F] flex items-center justify-center">
									<img
										src="/dashboard.png"
										alt="Page Mockup"
										className="w-56 h-80 object-cover rounded-2xl"
									/>
									{showHeatmap &&
										heatmapPoints.map((pt, i) => (
											<div
												key={i}
												className="absolute z-10"
												style={{ left: pt.x, top: pt.y }}
											>
												<span className="block w-8 h-8 bg-pink-400 bg-opacity-60 rounded-full border-2 border-pink-600 animate-pulse"></span>
												<span className="absolute left-10 top-1 text-xs bg-white rounded px-2 py-1 shadow">
													{pt.label} ({pt.count})
												</span>
											</div>
										))}
									<button
										className="absolute bottom-2 right-2 bg-black border border-gray-500 text-gray-100 px-3 py-1 rounded shadow"
										onClick={() => setShowHeatmap((h) => !h)}
									>
										{showHeatmap ? 'Hide Heatmap' : 'Show Heatmap'}
									</button>
								</div>
								<div className="flex-1">
									<div className="mb-4">
										<span className="font-semibold">Simulated Metrics:</span>
										<ul className="list-disc ml-6 mt-2 text-gray-700 text-sm">
											<li>Clicks: 12</li>
											<li>Scrolls: 7</li>
											<li>Hovers: 4</li>
											<li>Issues flagged: 3</li>
										</ul>
									</div>
									<div className="mb-4">
										<span className="font-semibold">
											Toggle heatmap overlay to see user interaction hotspots.
										</span>
									</div>
								</div>
							</div>
						</div>
					</section>
				</div>
			</div>
			{/* CTA Section */}
			<section className="py-20 bg-gradient-to-r from-black to-[#B6B09F]">
				<div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
					<motion.div
						initial={{ opacity: 0, y: 30 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						className="space-y-8"
					>
						<h2 className="text-4xl lg:text-5xl font-black text-white">
							Ready to Experience These Features?
						</h2>
						<p className="text-md text-white/90 max-w-2xl mx-auto">
							Start your free trial today and see how our features can transform your user experience optimization.
						</p>
						<Link to="/contact">
							<AnimatedButton 
								variant="secondary" 
								size="lg"
								className="bg-white text-black hover:bg-black mt-5"
							>
								Start Free Trial Today
							</AnimatedButton>
						</Link>
						<p className="text-sm text-white/70">
							No setup fees • 14-day free trial • Cancel anytime
						</p>
					</motion.div>
				</div>
			</section>
		</div>
	);
};

export default Demo;
