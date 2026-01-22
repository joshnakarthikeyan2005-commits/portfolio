export default function Projects() {
	const data = [
		{ title: "Movie Ticket Booking System", desc: "Full frontend + backend app" },
		{ title: "Event Management System", desc: "React-based event planner UI" },
		{ title: "Spotify Clone", desc: "Music player with login system" },
	];

	return (
		<section id="projects" className="container" style={{paddingTop:40}}>
			<h2>Projects</h2>
			<div className="cards" style={{marginTop:12}}>
				{data.map((p) => (
					<div key={p.title} className="card">
						<h3 style={{margin:'0 0 8px 0'}}>{p.title}</h3>
						<p style={{margin:0,color:'#445566'}}>{p.desc}</p>
					</div>
				))}
			</div>
		</section>
	);
}