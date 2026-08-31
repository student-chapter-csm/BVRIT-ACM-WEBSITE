import React from 'react';
import { LinkedInIcon, InstagramIcon, MailIcon, WhatsAppIcon } from '../components/icons';

const ContactPage: React.FC = () => {
    const [isSubmitted, setIsSubmitted] = React.useState(false);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);
        const name = formData.get('name') as string;
        const email = formData.get('email') as string;
        const formSubject = formData.get('subject') as string;
        const message = formData.get('message') as string;

        const subject = encodeURIComponent(formSubject || "Contact Form Submission - BVRIT ACM");
        const body = encodeURIComponent(
            `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
        );

        const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=studentchaptercsm@bvrit.ac.in&su=${subject}&body=${body}`;
        window.open(gmailUrl, '_blank');

        setTimeout(() => {
            setIsSubmitted(true);
        }, 500);
    };

    return (
        <div
            className="min-h-screen relative overflow-hidden"
            style={{ backgroundColor: '#050d1a', backgroundImage: "url('/bg.jpg')", backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}
        >
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-[#050d1a]/50 pointer-events-none" />
            {/* Ambient glows */}
            <div className="pointer-events-none absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[140px]" />
            <div className="pointer-events-none absolute bottom-0 left-0 w-[400px] h-[400px] bg-cyan-600/10 rounded-full blur-[120px]" />

            <div className="relative z-10 pt-[140px] pb-24">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">

                    {/* Page Header */}
                    <div className="text-center mb-16">
                        <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0f172a] dark:text-white tracking-tight mb-4">
                            Contact Us
                        </h1>
                        <p className="text-blue-200/70 text-base max-w-xl mx-auto leading-relaxed">
                            Have questions or want to collaborate? Reach out to us.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                        {/* Contact Form */}
                        <div className="lg:col-span-2 bg-[rgba(10,25,55,0.60)] backdrop-blur-md p-8 md:p-12 rounded-[2.5rem] shadow-2xl shadow-blue-900/30 border border-blue-400/15">
                            {isSubmitted ? (
                                <div className="flex flex-col items-center justify-center text-center py-10 relative z-10 h-full min-h-[400px]">
                                    <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-green-500/30 animate-bounce-short">
                                        <svg className="w-10 h-10 text-[#0f172a] dark:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    <h3 className="text-3xl font-bold text-[#0f172a] dark:text-white mb-4">Message Sent!</h3>
                                    <p className="text-blue-200 text-lg max-w-sm">
                                        Thank you! Our team will review your query shortly. We'll get back to you soon.
                                    </p>
                                    <button
                                        onClick={() => setIsSubmitted(false)}
                                        className="mt-8 text-cyan-400 hover:text-[#0f172a] dark:text-white font-semibold transition-colors text-sm"
                                    >
                                        Send another message
                                    </button>
                                </div>
                            ) : (
                                <>
                                    <h2 className="text-2xl font-bold text-[#0f172a] dark:text-white mb-8 tracking-tight uppercase">Send a Message</h2>

                                    <form onSubmit={handleSubmit} className="space-y-6">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div>
                                                <label className="block text-xs font-bold text-blue-300 uppercase tracking-widest mb-2">Full Name</label>
                                                <input type="text" name="name" required placeholder="John Doe" className="block w-full px-5 py-3.5 bg-slate-100 dark:bg-white/5 border border-slate-300 dark:border-blue-400/20 text-[#0f172a] dark:text-white placeholder-blue-300/40 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" />
                                            </div>

                                            <div>
                                                <label className="block text-xs font-bold text-blue-300 uppercase tracking-widest mb-2">Email Address</label>
                                                <input type="email" name="email" required placeholder="john@example.com" className="block w-full px-5 py-3.5 bg-slate-100 dark:bg-white/5 border border-slate-300 dark:border-blue-400/20 text-[#0f172a] dark:text-white placeholder-blue-300/40 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" />
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-xs font-bold text-blue-300 uppercase tracking-widest mb-2">Subject</label>
                                            <input type="text" name="subject" required placeholder="What is this regarding?" className="block w-full px-5 py-3.5 bg-slate-100 dark:bg-white/5 border border-slate-300 dark:border-blue-400/20 text-[#0f172a] dark:text-white placeholder-blue-300/40 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" />
                                        </div>

                                        <div>
                                            <label className="block text-xs font-bold text-blue-300 uppercase tracking-widest mb-2">Message</label>
                                            <textarea rows={5} name="message" required placeholder="Tell us how we can help..." className="block w-full px-5 py-3.5 bg-slate-100 dark:bg-white/5 border border-slate-300 dark:border-blue-400/20 text-[#0f172a] dark:text-white placeholder-blue-300/40 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"></textarea>
                                        </div>

                                        <button type="submit" className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold uppercase rounded-xl transition duration-300 tracking-wider text-sm shadow-md shadow-blue-500/20 hover:-translate-y-0.5">
                                            Submit Message
                                        </button>
                                    </form>
                                </>
                            )}
                        </div>

                        {/* Contact Info */}
                        <div className="space-y-8">

                            <div className="bg-gradient-to-br from-blue-700 via-blue-800 to-indigo-900 p-8 rounded-[2.5rem] text-white shadow-2xl shadow-blue-900/40 border border-blue-400/20 relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-400 rounded-full blur-2xl opacity-15 pointer-events-none" />
                                <h3 className="text-xl font-bold uppercase mb-4 tracking-tight">Our Location</h3>

                                <div className="flex items-start gap-3 mb-4">
                                    <svg className="h-5 w-5 text-cyan-300 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                    <p className="text-sm md:text-base leading-relaxed font-light text-blue-100">
                                        BVRIT Narsapur,<br />
                                        Vishnupur, Medak,<br />
                                        Telangana 502313
                                    </p>
                                </div>

                                <div className="pt-6 border-t border-white/15">
                                    <span className="block text-xs font-bold uppercase tracking-wider mb-1 text-cyan-300">Email Us</span>
                                    <a href="mailto:studentchaptercsm@bvrit.ac.in" className="font-bold hover:underline text-[#0f172a] dark:text-white break-all">
                                        studentchaptercsm@bvrit.ac.in
                                    </a>
                                </div>

                                <div className="pt-6 border-t border-white/15 mt-6">
                                    <span className="block text-xs font-bold uppercase tracking-wider mb-1 text-cyan-300">Faculty Coordinator</span>
                                    <p className="font-bold text-[#0f172a] dark:text-white text-base mb-1">Dr. G. Uday Kiran</p>
                                    <p className="text-sm text-blue-100 font-light mb-1">Program Coordinator, Dept of CSE (AI&ML)</p>
                                    <p className="text-sm text-blue-100 font-light">
                                        <a href="mailto:udaykiran.goru@bvrit.ac.in" className="hover:text-[#0f172a] dark:text-white transition-colors">udaykiran.goru@bvrit.ac.in</a>
                                    </p>
                                </div>
                            </div>

                            {/* Social Links */}
                            <div className="bg-[rgba(10,25,55,0.60)] backdrop-blur-md p-8 rounded-[2.5rem] shadow-xl border border-blue-400/15">
                                <h3 className="text-sm font-bold text-[#0f172a] dark:text-white text-center mb-6 tracking-widest uppercase">
                                    Follow Us
                                </h3>

                                <div className="flex justify-around">

                                    {/* WhatsApp */}
                                    <a
                                        href="https://chat.whatsapp.com/CLfZE6hsbw1JFqKWmEZ31o"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="p-4 bg-white/5 text-blue-300 border border-blue-400/20 rounded-2xl hover:bg-[#25D366] hover:text-[#0f172a] dark:text-white hover:border-[#25D366] transition-all shadow-sm hover:scale-110 duration-300"
                                    >
                                        <WhatsAppIcon />
                                    </a>

                                    {/* LinkedIn */}
                                    <a
                                        href="https://www.linkedin.com/in/bvrit-acm"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="p-4 bg-white/5 text-blue-300 border border-blue-400/20 rounded-2xl hover:bg-[#0077b5] hover:text-[#0f172a] dark:text-white hover:border-[#0077b5] transition-all shadow-sm hover:scale-110 duration-300"
                                    >
                                        <LinkedInIcon />
                                    </a>

                                    {/* Instagram */}
                                    <a
                                        href="https://www.instagram.com/acm_bvritn?igsh=MTNsdXltcmZ1Y2ZtZg=="
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="p-4 bg-white/5 text-blue-300 border border-blue-400/20 rounded-2xl hover:bg-[#E1306C] hover:text-[#0f172a] dark:text-white hover:border-[#E1306C] transition-all shadow-sm hover:scale-110 duration-300"
                                    >
                                        <InstagramIcon />
                                    </a>

                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;