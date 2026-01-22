export default function Home() {
	return (
		<section id="home" className="hero">
			<div className="container hero-left">
				<h1>Hi, I'm <strong>Joshna</strong></h1>
				<p>Graphic Designer & Web Developer. I craft visual identities and build delightful, responsive websites that convert.</p>
				<a className="cta" href="#contact">Get in touch</a>
			</div>
			<div className="container">
				<div className="card" style={{ textAlign: 'center' }}>
					<div style={{ width: 160, height: 160, borderRadius: 20, background: '#e6eefc', margin: '0 auto' }} />
					<p style={{ marginTop: 12 }}>Creative designer with experience in web UI and branding.</p>
				</div>
			</div>
		</section>
	);
}