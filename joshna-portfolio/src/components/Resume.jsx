export default function Resume() {
return (
<section id="resume" className="p-10 mt-20">
<h2 className="text-3xl font-bold mb-4">Resume</h2>
<a
href="/resume.pdf"
download
className="px-6 py-3 bg-black text-white rounded-lg dark:bg-white dark:text-black"
>
Download Resume
</a>
</section>
);
}