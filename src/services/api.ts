import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const client = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const api = {
  getPublicEvents: async () => {
    // Return mock data based on the provided website content
    return [
      {
        id: 'inaugural-ceremony',
        title: 'Inaugural Ceremony of BVRIT ACM Student Chapter',
        shortDescription: 'The official launch of the BVRIT ACM Student Chapter.',
        description: 'The inaugural ceremony officially launched the BVRIT ACM Student Chapter. The event began with lamp lighting followed by a Ganesh Vandana. Distinguished guests shared their experiences and motivated students to actively participate in ACM activities. The official chapter logo was unveiled, office bearers were introduced, and the event concluded with a vote of thanks.',
        startDate: '2026-04-08T13:30:00+05:30',
        registrationDeadline: '2026-04-07T23:59:00+05:30',
        venue: 'ELN Block, Ground Floor Seminar Hall',
        posterUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1600&q=80',
        speakers: [
          {
            name: 'Dr. Muniraju Naidu Vadlamudi',
            title: 'Chairperson, ACM Hyderabad Deccan Professional Chapter\nAssociate Professor, KLH, Bachupally'
          },
          {
            name: 'Mr. Vikram Kuna',
            title: 'Senior Engineering Manager\nCapgemini Engineering'
          }
        ],
        keyTakeaways: [
          'Importance of active participation in ACM.',
          'Student leadership is central to the chapter.',
          'ACM provides opportunities for networking, recognition, and professional growth.',
          'Students are encouraged to organize technical and social initiatives.',
          'Activities should be documented and reported promptly to ACM.'
        ],
        galleryLink: 'https://drive.google.com/drive/folders/16AFH4WbPsO3tYg8LSKO6cs-pDIqUgd1r?usp=drive_link'
      },
      {
        id: 'utkarsh',
        title: 'UTKARSH',
        shortDescription: 'Inauguration Ceremony followed by an insightful Technical Session.',
        description: 'We cordially invite you to the Inauguration Ceremony of UDGOSH, followed by an insightful Technical Session by Mr. Rahul Sundar, Project Manager at Saral AI.',
        startDate: '2026-07-20T10:00:00+05:30',
        registrationDeadline: '2026-07-19T23:59:00+05:30',
        venue: 'ELN Block, BVRIT',
        posterUrl: new URL('../Assets/Events/utkarsh.png', import.meta.url).href,
        speaker: 'Mr. Rahul Sundar, Project Manager at Saral AI',
        registrationLink: 'https://docs.google.com/forms/d/e/1FAIpQLSdrkm26CPNcOhpALhv0pTCT8J9s6TudzCkS3wJTvytPKw1IEQ/viewform',
      },
      {
        id: 'dhruva',
        title: 'DHRUVA',
        shortDescription: 'Understand algorithmic truth — a Tech Talk followed by a Coding Contest.',
        description: 'Dive into the world of Data Structures and Algorithms, followed by a competitive Coding Event designed to challenge and inspire.',
        startDate: '2026-07-21T10:00:00+05:30',
        registrationDeadline: '2026-07-20T23:59:00+05:30',
        venue: 'ELN Block, BVRIT',
        posterUrl: new URL('../Assets/Events/dhruva.png', import.meta.url).href,
        speaker: 'Dr. Srinivas, CSE Faculty, BVRIT',
        registrationLink: 'https://docs.google.com/forms/d/e/1FAIpQLSdRzmo-IJKsL7SfXr9Ia5_doiUr5Y1p-aFQsP0yL69RerYngA/viewform',
      },
      {
        id: 'griva',
        title: 'GRIVA',
        shortDescription: 'Bridging the gap of knowledge — an ACM Eminent Speaker session.',
        description: 'Be part of an inspiring technical session under the ACM Eminent Speaker Program, led by an accomplished industry expert.',
        startDate: '2026-07-22T10:00:00+05:30',
        registrationDeadline: '2026-07-21T23:59:00+05:30',
        venue: 'ELN Block, BVRIT',
        posterUrl: new URL('../Assets/Events/griva.png', import.meta.url).href,
        speaker: 'Prof. Madhavan Mukund',
        registrationLink: 'https://docs.google.com/forms/d/e/1FAIpQLSciTU917MkEqHPiduzzYfhaM5l5C9PmEqaYNtVpsaNLXW5kOQ/viewform',
      },
      {
        id: 'ojas',
        title: 'OJAS',
        shortDescription: 'Faculty Hackathon — 1 Faculty member + 2 Students per team.',
        description: 'Collaborate, innovate, and build real-world solutions in an intensive six-hour hackathon alongside faculty mentors, transforming ideas into impactful prototypes.',
        startDate: '2026-07-23T10:00:00+05:30',
        registrationDeadline: '2026-07-22T23:59:00+05:30',
        venue: 'ELN Block, BVRIT',
        posterUrl: new URL('../Assets/Events/ojas.png', import.meta.url).href,
        speaker: 'Faculty Hackathon — Team of 1 Faculty + 2 Students',
        registrationLink: 'https://docs.google.com/forms/d/e/1FAIpQLSeUbyUlklCTTyjedIxHlsFr_QhmkTLSzTvbB_I_3HoiP98unw/viewform',
      },
      {
        id: 'shreyas',
        title: 'SHREYAS',
        shortDescription: 'The tech resolve — a Technical Alumni Interaction Session.',
        description: 'Join us for an engaging Technical Alumni Interaction session where distinguished alumni share their industry experiences, career insights, and professional journeys. Connect with invited alumni and student participants to network, exchange ideas, and gain valuable guidance for your future in technology.',
        startDate: '2026-07-24T10:00:00+05:30',
        registrationDeadline: '2026-07-23T23:59:00+05:30',
        venue: 'ELN Block, BVRIT',
        posterUrl: new URL('../Assets/Events/shreyas.png', import.meta.url).href,
        speaker: 'Alumni Meet',
        openForAll: true,
      }
    ];
  },

  getEventById: async (id: string) => {
    const response = await client.get(`/events/${id}`);
    return response.data;
  },

  registerForEvent: async (eventId: string, data: any) => {
    const response = await client.post(`/events/${eventId}/registrations`, data);
    return response.data;
  }
};

export default api;
