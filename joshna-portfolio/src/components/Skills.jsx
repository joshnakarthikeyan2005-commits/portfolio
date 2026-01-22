export default function Skills() {
	return (
		<section id="skills" className="container" style={{paddingTop:40}}>
			<h2>Skills</h2>
			<div className="cards" style={{marginTop:12}}>
				{[
					"HTML","CSS","JavaScript","React","Photoshop","Illustrator","Canva"
				].map((skill) => (
					<div key={skill} className="card" style={{textAlign:'center', fontWeight:700}}>
						{skill}
					</div>
				))}
			</div>
		</section>
	);
}