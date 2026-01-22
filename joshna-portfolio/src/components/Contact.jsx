export default function Contact() {
	return (
		<section id="contact" className="container" style={{paddingTop:40,paddingBottom:80}}>
			<h2>Contact Me</h2>
			<div className="card" style={{marginTop:12}}>
				<form className="grid" style={{gap:12}}>
					<div className="form-field">
						<label>Name</label>
						<input className="input" placeholder="Your Name" />
					</div>
					<div className="form-field">
						<label>Email</label>
						<input className="input" placeholder="you@example.com" />
					</div>
					<div className="form-field">
						<label>Message</label>
						<textarea className="textarea" placeholder="Your message"></textarea>
					</div>
					<div>
						<button className="btn-primary">Send Message</button>
					</div>
				</form>
			</div>
		</section>
	);
}