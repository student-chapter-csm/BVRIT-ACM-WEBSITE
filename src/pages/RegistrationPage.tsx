
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Reveal } from '../components/Reveal';
import { GitHubIcon, LinkedInIcon, InstagramIcon, InfoIcon, CalendarIcon, MapPinIcon, ClockIcon, WhatsAppIcon } from '../components/icons';
import { api } from '../services/api';
import { useTheme } from '../context/ThemeContext';

interface EventDetails {
    id: string;
    title: string;
    description: string;
    date: string;
    time: string;
    location: string;
    image: string;
    status: 'live' | 'upcoming' | 'completed';
    registrationDeadline?: string;
    longDescription?: string;
    timeline?: string[];
    mapUrl?: string;
}



interface FormData {
    fullName: string;
    email: string;
    rollNumber: string;
    branch: string;
    year: string;
    phoneNumber: string;
    transactionId: string;
}

const RegistrationPage: React.FC = () => {
    const { theme } = useTheme();
    const { eventId } = useParams<{ eventId: string }>();
    const navigate = useNavigate();
    const [currentStep, setCurrentStep] = useState(1);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [event, setEvent] = useState<EventDetails | null>(null);
    const [isInfoModalOpen, setIsInfoModalOpen] = useState(false);

    useEffect(() => {
        const fetchEvent = async () => {
            if (!eventId) return;
            try {
                const item = await api.getEventById(eventId);
                const now = new Date();
                const startDate = new Date(item.startDate);
                const deadline = new Date(item.registrationDeadline);
                let status: 'live' | 'upcoming' | 'completed' = 'completed';
                if (now < deadline) status = 'live';
                else if (now < startDate) status = 'upcoming';

                setEvent({
                    id: item.id,
                    title: item.title,
                    description: item.shortDescription,
                    longDescription: item.description,
                    date: startDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
                    time: startDate.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
                    location: item.venue,
                    image: item.posterUrl || 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80',
                    status,
                    registrationDeadline: deadline.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
                });
            } catch (err) {
                navigate('/events');
            }
        };
        fetchEvent();
        window.scrollTo(0, 0);
    }, [eventId, navigate]);

    const [formData, setFormData] = useState<FormData>({
        fullName: '',
        email: '',
        rollNumber: '',
        branch: '',
        year: '',
        phoneNumber: '',
        transactionId: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            if (!eventId) return;
            const submissionData = {
                registrationType: 'SINGLE',
                name: formData.fullName,
                email: formData.email,
                phone: formData.phoneNumber,
                rollNo: formData.rollNumber,
                year: formData.year + " - " + formData.branch,
                college: "BVRIT",
                teamSize: 1,
                paymentReceiptNo: formData.transactionId,
            };
            await api.registerForEvent(eventId, submissionData);
            setIsSubmitted(true);
            window.scrollTo(0, 0);
        } catch (err: any) {
            alert("Registration failed: " + (err.response?.data?.message || err.message));
        } finally {
            setIsLoading(false);
        }
    };

    if (isSubmitted) {
        return (
            <div
                className="min-h-screen flex items-center justify-center p-6"
                style={{ backgroundColor: theme === 'light' ? '#f8fafc' : '#050d1a', backgroundImage: theme === 'light' ? "url('/bg5-light.jpg')" : "url('/bg5.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}
            >
                <div className="absolute inset-0 bg-[#f8fafc]/80 dark:bg-[#050d1a]/80 pointer-events-none" />
                <Reveal direction="up" width="100%">
                    <div className="bg-white rounded-[2rem] shadow-2xl p-12 text-center max-w-xl border border-slate-100 relative overflow-hidden mx-auto">
                        <div className="absolute top-0 left-0 w-full h-2 bg-emerald-500"></div>
                        <div className="w-24 h-24 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce">
                            <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                        <h1 className="text-4xl font-black text-slate-900 mb-4 uppercase tracking-tighter">Registration Confirmed!</h1>
                        <p className="text-slate-500 text-lg mb-10 leading-relaxed font-light">
                            We've locked in your spot for <span className="font-bold text-blue-600 underline decoration-blue-200 underline-offset-4">{event?.title}</span>. Get ready for an epic experience!
                        </p>
                        <button
                            onClick={() => navigate('/events')}
                            className="bg-slate-900 text-white font-black py-5 px-12 rounded-2xl hover:bg-blue-600 transition-all shadow-xl uppercase tracking-widest text-sm"
                        >
                            Finish & Go Back
                        </button>
                    </div>
                </Reveal>
            </div>
        );
    }

    return (
        <div
            className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 font-sans flex flex-col items-center relative"
            style={{ backgroundColor: theme === 'light' ? '#f8fafc' : '#050d1a', backgroundImage: theme === 'light' ? "url('/bg5-light.jpg')" : "url('/bg5.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}
        >
            <div className="absolute inset-0 bg-[#f8fafc]/78 dark:bg-[#050d1a]/78 pointer-events-none" />
            <div className="max-w-5xl w-full mx-auto space-y-10">

                {/* TOP CARD: Event Brief */}
                <Reveal direction="up" width="100%">
                    <div className="bg-white rounded-[2.5rem] shadow-xl overflow-hidden border border-slate-100 flex flex-col md:flex-row h-full md:h-64 group relative w-full">
                        <div className="absolute top-4 right-4 z-20 flex gap-2">
                            <button
                                onClick={() => setIsInfoModalOpen(true)}
                                className="p-3 bg-white/80 backdrop-blur-md rounded-full shadow-sm hover:bg-slate-900 hover:text-white transition-all text-slate-500 border border-slate-100"
                                title="View Event Info"
                            >
                                <InfoIcon className="w-5 h-5" />
                            </button>
                            <Link to="/events" className="p-3 bg-white/80 backdrop-blur-md rounded-full shadow-sm hover:bg-slate-900 hover:text-white transition-all text-slate-500 border border-slate-100">
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </Link>
                        </div>

                        <div className="md:w-1/3 h-56 md:h-auto overflow-hidden">
                            <img src={event?.image} alt={event?.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                        </div>
                        <div className="md:w-2/3 p-10 md:p-16 flex flex-col justify-center">
                            <span className="text-blue-600 text-sm font-black uppercase tracking-[0.3em] mb-2">You are registering for</span>
                            <h1 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tighter leading-tight mb-4">
                                {event?.title}
                            </h1>
                            <div className="flex flex-wrap gap-6 text-sm font-bold text-slate-400 uppercase tracking-[0.2em]">
                                <span className="flex items-center"><div className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-2"></div> {event?.date}</span>
                                <span className="flex items-center"><div className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-2"></div> {event?.location}</span>
                            </div>
                        </div>
                    </div>
                </Reveal>

                {/* STEP 1: Applicant Details Card */}
                {currentStep === 1 && (
                    <Reveal direction="up" delay={200} width="100%">
                        <div className="bg-white rounded-[2.5rem] shadow-xl p-6 md:p-16 border border-slate-100 w-full">
                            <div className="mb-12">
                                <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tighter mb-2">Applicant Details</h2>
                                <div className="w-12 h-1.5 bg-blue-600"></div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                                <InputGroup label="Full Name" required>
                                    <BoxInput name="fullName" placeholder="Enter your full name" value={formData.fullName} onChange={handleChange} required />
                                </InputGroup>

                                <InputGroup label="Email ID" required>
                                    <BoxInput type="email" name="email" placeholder="email@gmail.com" value={formData.email} onChange={handleChange} required />
                                </InputGroup>

                                <InputGroup label="Roll Number" required>
                                    <BoxInput name="rollNumber" placeholder="e.g. 22WH1A0501" value={formData.rollNumber} onChange={handleChange} required />
                                </InputGroup>

                                <InputGroup label="WhatsApp Number" required>
                                    <BoxInput type="tel" name="phoneNumber" placeholder="10-digit number" value={formData.phoneNumber} onChange={handleChange} required />
                                </InputGroup>

                                <InputGroup label="Branch" required>
                                    <div className="relative">
                                        <select
                                            name="branch"
                                            className="w-full bg-slate-50 border-2 border-transparent focus:border-blue-600 p-5 rounded-2xl font-bold text-slate-700 outline-none transition-all appearance-none uppercase text-sm tracking-wider"
                                            value={formData.branch}
                                            onChange={handleChange}
                                            required
                                        >
                                            <option value="">Select Branch</option>
                                            <option value="CSE">CSE</option>
                                            <option value="IT">IT</option>
                                            <option value="CSM">CSM/CSD/CSG</option>
                                            <option value="ECE">ECE</option>
                                            <option value="EEE">EEE</option>
                                        </select>
                                        <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" /></svg>
                                        </div>
                                    </div>
                                </InputGroup>

                                <InputGroup label="Year" required>
                                    <div className="flex gap-3">
                                        {['1st', '2nd', '3rd', '4th'].map(y => (
                                            <button
                                                key={y}
                                                type="button"
                                                onClick={() => setFormData(p => ({ ...p, year: `${y} Year` }))}
                                                className={`flex-1 py-4 rounded-xl border-2 font-black text-sm transition-all uppercase ${formData.year.includes(y)
                                                    ? 'bg-slate-900 border-slate-900 text-white shadow-lg'
                                                    : 'bg-white border-slate-50 text-slate-400 hover:border-slate-200'
                                                    }`}
                                            >
                                                {y}
                                            </button>
                                        ))}
                                    </div>
                                </InputGroup>
                            </div>

                            <div className="mt-16 flex justify-end">
                                <button
                                    onClick={nextStep}
                                    disabled={!formData.fullName || !formData.email || !formData.rollNumber || !formData.branch || !formData.year}
                                    className="bg-blue-600 text-white font-black py-5 px-16 rounded-[1.5rem] hover:bg-slate-900 transition-all shadow-xl shadow-blue-500/20 active:scale-95 uppercase tracking-[0.3em] text-sm flex items-center disabled:opacity-50"
                                >
                                    Next Step
                                    <svg className="ml-3 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7-7 7" /></svg>
                                </button>
                            </div>
                        </div>
                    </Reveal>
                )}

                {/* STEP 2: Payment & Social Media Card */}
                {currentStep === 2 && (
                    <Reveal direction="up" width="100%">
                        <div className="bg-white rounded-[2.5rem] shadow-xl p-6 md:p-16 border border-slate-100 w-full">
                            <div className="mb-12">
                                <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tighter mb-2">Final Step: Payment</h2>
                                <div className="w-12 h-1.5 bg-blue-600"></div>
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                                {/* Payment Side */}
                                <div className="space-y-10">
                                    <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 text-center">
                                        <span className="block text-sm font-black text-slate-400 uppercase tracking-[0.3em] mb-6">Scan to Pay</span>
                                        <div className="w-48 h-48 bg-white p-4 mx-auto rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center mb-6">
                                            {/* Using a placeholder for QR code */}
                                            <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=BVRIT-ACM-MOCK-PAYMENT" alt="Payment QR Code" className="w-full h-full" />
                                        </div>
                                        <p className="text-slate-900 font-bold uppercase tracking-tight text-sm">BVRIT ACM Student Chapter</p>
                                    </div>

                                    <InputGroup label="Transaction ID / UTR" required>
                                        <BoxInput name="transactionId" placeholder="Enter 12-digit transaction ID" value={formData.transactionId} onChange={handleChange} required />
                                    </InputGroup>
                                </div>

                                {/* Info Side */}
                                <div className="flex flex-col justify-center">
                                    <h3 className="text-xl font-bold text-slate-900 mb-6 uppercase tracking-tight">Stay Connected</h3>
                                    <p className="text-slate-500 text-base font-light mb-10 leading-relaxed italic">
                                        Follow us to stay updated with more such hackathons, workshops, and technical talks. We're excited to have you onboard!
                                    </p>

                                    <div className="flex gap-4 mb-12">
                                        <SocialLink href="https://chat.whatsapp.com/CLfZE6hsbw1JFqKWmEZ31o" bgColor="hover:bg-[#25D366]" icon={<WhatsAppIcon />} />
                                        <SocialLink href="https://www.linkedin.com/in/bvrit-acm" bgColor="hover:bg-[#0077b5]" icon={<LinkedInIcon />} />
                                        <SocialLink href="https://www.instagram.com/acm_bvritn?igsh=MTNsdXltcmZ1Y2ZtZg==" bgColor="hover:bg-[#E1306C]" icon={<InstagramIcon />} />
                                    </div>

                                    <div className="space-y-3 pt-6 border-t border-slate-100">
                                        <p className="text-sm font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Note</p>
                                        <p className="text-sm text-slate-500 font-medium flex items-start">
                                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-2 mt-0.5 shrink-0"></div>
                                            Ensure the transaction ID is correct for verification.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-16 flex flex-col sm:flex-row gap-4 justify-between">
                                <button
                                    onClick={prevStep}
                                    className="bg-white text-slate-500 font-black py-5 px-10 rounded-[1.5rem] border border-slate-200 hover:bg-slate-50 transition-all uppercase tracking-[0.3em] text-sm"
                                >
                                    Go Back
                                </button>
                                <form onSubmit={handleSubmit} className="flex-grow sm:flex-grow-0">
                                    <button
                                        type="submit"
                                        disabled={isLoading || !formData.transactionId}
                                        className="w-full sm:w-auto bg-emerald-600 text-white font-black py-5 px-16 rounded-[1.5rem] shadow-xl shadow-emerald-500/20 hover:bg-slate-900 transition-all uppercase tracking-[0.3em] text-sm flex items-center justify-center disabled:opacity-50"
                                    >
                                        {isLoading ? (
                                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-3"></div>
                                        ) : (
                                            <svg className="w-4 h-4 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
                                        )}
                                        {isLoading ? 'Submitting...' : 'Submit Form'}
                                    </button>
                                </form>
                            </div>
                        </div>
                    </Reveal>
                )}

                <p className="text-center text-sm text-slate-500/40 dark:text-slate-300/40 font-black uppercase tracking-[0.4em] pt-8">
                    BVRIT ACM Student Chapter Portal
                </p>

                {isInfoModalOpen && event && (
                    <EventModal event={event} onClose={() => setIsInfoModalOpen(false)} />
                )}
            </div>
        </div>
    );

    function nextStep() { setCurrentStep(2); window.scrollTo(0, 0); }
    function prevStep() { setCurrentStep(1); window.scrollTo(0, 0); }
};

// UI Components
const EventModal: React.FC<{ event: EventDetails; onClose: () => void }> = ({ event, onClose }) => {
    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
            <div
                className="bg-white w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-lg shadow-2xl relative animate-in zoom-in-95 duration-300 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
                onClick={(e) => e.stopPropagation()}
                data-lenis-prevent
            >
                <button
                    onClick={onClose}
                    className="absolute top-6 right-6 z-10 p-2 bg-slate-100 hover:bg-slate-200 rounded-md text-slate-500 transition-colors"
                >
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                <div className="flex flex-col">
                    <div className="h-64 sm:h-80 w-full overflow-hidden">
                        <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
                    </div>

                    <div className="p-8 sm:p-12">
                        <div className={`inline-block px-3 py-1 rounded-lg text-sm font-bold uppercase tracking-widest mb-6 ${event.status === 'live' ? 'bg-emerald-600 text-white' :
                            event.status === 'completed' ? 'bg-slate-500 text-white' :
                                'bg-blue-600 text-white'
                            }`}>
                            {event.status === 'live' ? 'Registrations Open' : event.status}
                        </div>

                        <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mb-6 tracking-tight leading-tight uppercase">
                            {event.title}
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                            <div className="space-y-4">
                                <div className="flex items-start text-slate-600">
                                    <CalendarIcon className="w-6 h-6 mr-4 text-blue-500 shrink-0" />
                                    <div>
                                        <span className="block text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Date</span>
                                        <span className="text-base font-semibold">{event.date}</span>
                                    </div>
                                </div>
                                <div className="flex items-start text-slate-600">
                                    <ClockIcon className="w-6 h-6 mr-4 text-blue-500 shrink-0" />
                                    <div>
                                        <span className="block text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Time</span>
                                        <span className="text-base font-semibold">{event.time}</span>
                                    </div>
                                </div>
                                <div className="flex items-start text-slate-600">
                                    <MapPinIcon className="w-6 h-6 mr-4 text-blue-500 shrink-0" />
                                    <div>
                                        <span className="block text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Location</span>
                                        <span className="text-base font-semibold">{event.location}</span>
                                    </div>
                                </div>
                                {event.status === 'live' && event.registrationDeadline && (
                                    <div className="flex items-start text-red-600 bg-red-50 p-4 rounded-xl border border-red-100">
                                        <div className="w-6 h-6 mr-4 bg-red-600 text-white rounded-full flex items-center justify-center shrink-0 text-sm font-bold font-sans">!</div>
                                        <div>
                                            <span className="block text-sm font-bold uppercase tracking-widest mb-1 opacity-70">Registration Deadline</span>
                                            <span className="text-sm font-black">{event.registrationDeadline}</span>
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div>
                                <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Event Timeline</h4>
                                <div className="space-y-3 border-l-2 border-slate-100 pl-6 relative">
                                    {event.timeline?.map((item, i) => (
                                        <div key={i} className="relative">
                                            <div className="absolute -left-[1.625rem] top-1.5 w-2 h-2 rounded-full bg-blue-500"></div>
                                            <p className="text-sm text-slate-600">{item}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="mb-10">
                            <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">About the Event</h4>
                            <p className="text-slate-600 leading-relaxed font-light">
                                {event.longDescription || event.description}
                            </p>
                        </div>

                        {event.mapUrl && (
                            <div className="mb-10 rounded-lg overflow-hidden border border-slate-100 shadow-sm h-48 sm:h-64">
                                <iframe
                                    src={event.mapUrl}
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    title="Event Location"
                                ></iframe>
                            </div>
                        )}

                        <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-slate-100">
                            <button
                                onClick={onClose}
                                className="flex-grow bg-blue-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition-all uppercase text-sm tracking-widest text-center"
                            >
                                Back to Registration
                            </button>
                            <button
                                onClick={onClose}
                                className="flex-grow bg-slate-50 text-slate-600 font-bold py-4 rounded-xl hover:bg-slate-100 transition-all uppercase text-sm tracking-widest"
                            >
                                Close Details
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const InputGroup: React.FC<{ label: string; children: React.ReactNode; required?: boolean }> = ({ label, children, required }) => (
    <div className="space-y-4">
        <label className="block text-sm font-black text-slate-400 uppercase tracking-[0.3em]">
            {label} {required && <span className="text-blue-600 ml-1 opacity-50">•</span>}
        </label>
        {children}
    </div>
);

const BoxInput: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = (props) => (
    <input
        {...props}
        className="w-full bg-slate-50 border-2 border-transparent focus:border-blue-600 p-4 md:p-5 rounded-2xl font-bold text-slate-700 outline-none transition-all placeholder:text-slate-500 dark:text-slate-300 shadow-sm"
    />
);

const SocialLink: React.FC<{ href: string; icon: React.ReactNode; bgColor?: string }> = ({ href, icon, bgColor = 'hover:bg-blue-600' }) => (
    <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className={`w-12 h-12 flex items-center justify-center bg-slate-50 rounded-2xl text-slate-400 ${bgColor} hover:text-[#0f172a] dark:text-white hover:scale-110 transition-all border border-slate-100 shadow-sm`}
    >
        {icon}
    </a>
);

export default RegistrationPage;
