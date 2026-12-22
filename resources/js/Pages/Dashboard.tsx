import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, router } from '@inertiajs/react';
import React, { useState, useRef } from 'react';
import {
    Plus, Edit2, Trash2, Calendar, FileText, Award, Briefcase, ExternalLink,
    Globe, Users, Handshake, Layout, Image as ImageIcon, Upload, X, Check,
    Search, Layers, RefreshCw, Eye
} from 'lucide-react';
import Modal from '@/Components/Modal';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import InputError from '@/Components/InputError';
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';
import DangerButton from '@/Components/DangerButton';
import { prepareImageForD1Upload } from '@/lib/imageCompression';

interface Startup {
    id: number;
    name: string;
    logo?: string;
    description: string;
    founders: string;
    sector: string;
    stage: string;
    funding_stage: string;
    website?: string;
    linkedin?: string;
    twitter?: string;
    email: string;
}

interface Event {
    id: number;
    title: string;
    description: string;
    date: string;
    time?: string;
    location?: string;
    banner?: string;
    reg_link?: string;
    is_completed: boolean;
}

interface News {
    id: number;
    title: string;
    content: string;
    image?: string;
    category: string;
    date: string;
    author: string;
}

interface Mentor {
    id: number;
    name: string;
    role: string;
    organization: string;
    category: string;
    bio: string;
    expertise: string[] | string;
    image: string;
    email?: string;
    linkedin?: string;
    order: number;
}

interface Partner {
    id: number;
    name: string;
    category: string;
    description: string;
    logo: string;
    badge?: string;
    website?: string;
    order: number;
}

interface FundingOpp {
    id: number;
    name: string;
    eligibility: string;
    deadline: string;
    amount: string;
    link: string;
    category: string;
}

interface ExtOpp {
    id: number;
    name: string;
    eligibility: string;
    deadline: string;
    description: string;
    amount: string;
    link: string;
    category: string;
}

interface JobOpening {
    id: number;
    title: string;
    type: string;
    company: string;
    logo?: string;
    location: string;
    duration: string;
    stipend: string;
    deadline: string;
    apply_link: string;
    description: string;
}

interface SiteContentItem {
    id?: number;
    key: string;
    value: string;
    label: string;
    page: string;
    section: string;
    type: string;
    group: string;
}

interface DashboardProps {
    startups?: Startup[];
    events?: Event[];
    news?: News[];
    fundingOpps?: FundingOpp[];
    extOpps?: ExtOpp[];
    jobOpenings?: JobOpening[];
    mentors?: Mentor[];
    partners?: Partner[];
    siteContents?: SiteContentItem[];
}

type TabType = 'site-contents' | 'mentors' | 'partners' | 'startups' | 'events' | 'news' | 'opportunities' | 'media';
type OppSubTabType = 'funding' | 'external' | 'jobs';

export default function Dashboard({
    startups = [],
    events = [],
    news = [],
    fundingOpps = [],
    extOpps = [],
    jobOpenings = [],
    mentors = [],
    partners = [],
    siteContents = [],
}: DashboardProps) {
    const [activeTab, setActiveTab] = useState<TabType>('site-contents');
    const [oppSubTab, setOppSubTab] = useState<OppSubTabType>('funding');
    const [selectedPageFilter, setSelectedPageFilter] = useState<string>('all');
    const [searchQuery, setSearchQuery] = useState<string>('');
    const [toastMessage, setToastMessage] = useState<string | null>(null);

    const fileInputRef = useRef<HTMLInputElement>(null);
    const [uploading, setUploading] = useState(false);
    const [uploadedUrl, setUploadedUrl] = useState<string | null>(null);

    const showToast = (msg: string) => {
        setToastMessage(msg);
        setTimeout(() => setToastMessage(null), 3500);
    };

    // Modal state
    const [modalState, setModalState] = useState<{
        isOpen: boolean;
        type: 'startup' | 'event' | 'news' | 'mentor' | 'partner' | 'funding' | 'external' | 'jobs' | 'content';
        mode: 'create' | 'edit' | 'delete';
        selectedId?: number;
        selectedKey?: string;
    }>({ isOpen: false, type: 'content', mode: 'create' });

    // Forms
    const siteContentForm = useForm({
        key: '',
        value: '',
        label: '',
        page: 'global',
        section: 'general',
        type: 'text',
        group: 'General',
    });

    const mentorForm = useForm({
        name: '',
        role: '',
        organization: '',
        category: 'Leadership',
        bio: '',
        expertise: '',
        image: '',
        email: '',
        linkedin: '',
        order: 0,
    });

    const partnerForm = useForm({
        name: '',
        category: 'Corporate & Advisory',
        description: '',
        logo: '',
        badge: 'Partner',
        website: '',
        order: 0,
    });

    const startupForm = useForm({
        name: '',
        logo: '',
        founders: '',
        description: '',
        sector: '',
        stage: '',
        funding_stage: '',
        website: '',
        linkedin: '',
        twitter: '',
        email: '',
    });

    const eventForm = useForm({
        title: '',
        description: '',
        date: '',
        time: '',
        location: '',
        banner: '',
        reg_link: '',
        is_completed: false,
    });

    const newsForm = useForm({
        title: '',
        content: '',
        image: '',
        category: '',
        date: '',
        author: '',
    });

    const fundingForm = useForm({
        name: '',
        eligibility: '',
        deadline: '',
        amount: '',
        link: '',
        category: '',
    });

    const externalForm = useForm({
        name: '',
        eligibility: '',
        deadline: '',
        description: '',
        amount: '',
        link: '',
        category: '',
    });

    const jobsForm = useForm({
        title: '',
        type: 'internal',
        company: '',
        logo: '',
        location: '',
        duration: '',
        stipend: '',
        deadline: '',
        apply_link: '',
        description: '',
    });

    // Handle File Upload from admin (auto-compresses raster images under 1.5 MB for Cloudflare D1)
    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, targetField?: (url: string) => void) => {
        const rawFile = e.target.files?.[0];
        if (!rawFile) return;

        setUploading(true);
        try {
            const file = await prepareImageForD1Upload(rawFile);
            const formData = new FormData();
            formData.append('file', file);

            const response = await fetch('/media/upload', {
                method: 'POST',
                credentials: 'same-origin',
                body: formData,
            });

            const data = await response.json();

            if (data.success && data.url) {
                setUploadedUrl(data.url);
                if (targetField) {
                    targetField(data.url);
                }
                showToast('Picture uploaded successfully!');
            } else {
                alert(data.error || 'Failed to upload image.');
            }
        } catch (error: any) {
            console.error('Image upload failed', error);
            alert(error?.message || 'Upload error. Please try again.');
        } finally {
            setUploading(false);
        }
    };

    // Remove picture endpoint call
    const handleRemovePicture = async (url: string, clearCallback?: () => void) => {
        if (!url) return;
        if (!confirm('Are you sure you want to remove this picture?')) return;

        try {
            const response = await fetch('/media/delete', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': (document.querySelector('meta[name="csrf-token"]') as HTMLMetaElement)?.content || '',
                },
                body: JSON.stringify({ url }),
            });

            const data = await response.json();
            if (data.success) {
                if (clearCallback) clearCallback();
                showToast('Picture removed from server storage.');
            } else {
                if (clearCallback) clearCallback();
            }
        } catch (err) {
            if (clearCallback) clearCallback();
        }
    };

    // Modal open helpers
    const openCreateModal = (type: typeof modalState.type) => {
        if (type === 'mentor') mentorForm.reset();
        if (type === 'partner') partnerForm.reset();
        if (type === 'startup') startupForm.reset();
        if (type === 'event') eventForm.reset();
        if (type === 'news') newsForm.reset();
        if (type === 'funding') fundingForm.reset();
        if (type === 'external') externalForm.reset();
        if (type === 'jobs') jobsForm.reset();
        if (type === 'content') siteContentForm.reset();

        setModalState({ isOpen: true, type, mode: 'create' });
    };

    const openEditModal = (type: typeof modalState.type, item: any) => {
        if (type === 'content') {
            siteContentForm.setData({
                key: item.key || '',
                value: item.value || '',
                label: item.label || '',
                page: item.page || 'global',
                section: item.section || 'general',
                type: item.type || 'text',
                group: item.group || 'General',
            });
        } else if (type === 'mentor') {
            mentorForm.setData({
                name: item.name || '',
                role: item.role || '',
                organization: item.organization || '',
                category: item.category || 'Leadership',
                bio: item.bio || '',
                expertise: Array.isArray(item.expertise) ? item.expertise.join(', ') : item.expertise || '',
                image: item.image || '',
                email: item.email || '',
                linkedin: item.linkedin || '',
                order: item.order || 0,
            });
        } else if (type === 'partner') {
            partnerForm.setData({
                name: item.name || '',
                category: item.category || 'Corporate & Advisory',
                description: item.description || '',
                logo: item.logo || '',
                badge: item.badge || 'Partner',
                website: item.website || '',
                order: item.order || 0,
            });
        } else if (type === 'startup') {
            startupForm.setData({
                name: item.name || '',
                logo: item.logo || '',
                founders: item.founders || '',
                description: item.description || '',
                sector: item.sector || '',
                stage: item.stage || '',
                funding_stage: item.funding_stage || '',
                website: item.website || '',
                linkedin: item.linkedin || '',
                twitter: item.twitter || '',
                email: item.email || '',
            });
        } else if (type === 'event') {
            eventForm.setData({
                title: item.title || '',
                description: item.description || '',
                date: item.date || '',
                time: item.time || '',
                location: item.location || '',
                banner: item.banner || '',
                reg_link: item.reg_link || '',
                is_completed: !!item.is_completed,
            });
        } else if (type === 'news') {
            newsForm.setData({
                title: item.title || '',
                content: item.content || '',
                image: item.image || '',
                category: item.category || '',
                date: item.date || '',
                author: item.author || '',
            });
        } else if (type === 'funding') {
            fundingForm.setData({
                name: item.name || '',
                eligibility: item.eligibility || '',
                deadline: item.deadline || '',
                amount: item.amount || '',
                link: item.link || '',
                category: item.category || '',
            });
        } else if (type === 'external') {
            externalForm.setData({
                name: item.name || '',
                eligibility: item.eligibility || '',
                deadline: item.deadline || '',
                description: item.description || '',
                amount: item.amount || '',
                link: item.link || '',
                category: item.category || '',
            });
        } else if (type === 'jobs') {
            jobsForm.setData({
                title: item.title || '',
                type: item.type || 'internal',
                company: item.company || '',
                logo: item.logo || '',
                location: item.location || '',
                duration: item.duration || '',
                stipend: item.stipend || '',
                deadline: item.deadline || '',
                apply_link: item.apply_link || '',
                description: item.description || '',
            });
        }

        setModalState({ isOpen: true, type, mode: 'edit', selectedId: item.id, selectedKey: item.key });
    };

    const openDeleteModal = (type: typeof modalState.type, id: number) => {
        setModalState({ isOpen: true, type, mode: 'delete', selectedId: id });
    };

    const closeModal = () => {
        setModalState({ ...modalState, isOpen: false });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const { type, mode, selectedId } = modalState;

        if (mode === 'delete' && selectedId) {
            let url = '';
            if (type === 'mentor') url = `/mentors/${selectedId}`;
            if (type === 'partner') url = `/partners/${selectedId}`;
            if (type === 'startup') url = `/startups/${selectedId}`;
            if (type === 'event') url = `/events/${selectedId}`;
            if (type === 'news') url = `/news/${selectedId}`;
            if (type === 'funding') url = `/funding-opportunities/${selectedId}`;
            if (type === 'external') url = `/external-opportunities/${selectedId}`;
            if (type === 'jobs') url = `/job-openings/${selectedId}`;

            router.delete(url, {
                onSuccess: () => {
                    closeModal();
                    showToast('Item deleted successfully.');
                },
            });
            return;
        }

        if (type === 'content') {
            siteContentForm.post('/site-contents', {
                onSuccess: () => {
                    closeModal();
                    showToast('Site content key updated successfully!');
                },
            });
        } else if (type === 'mentor') {
            if (mode === 'create') {
                mentorForm.post('/mentors', { onSuccess: () => { closeModal(); showToast('Mentor added.'); } });
            } else {
                mentorForm.put(`/mentors/${selectedId}`, { onSuccess: () => { closeModal(); showToast('Mentor updated.'); } });
            }
        } else if (type === 'partner') {
            if (mode === 'create') {
                partnerForm.post('/partners', { onSuccess: () => { closeModal(); showToast('Partner added.'); } });
            } else {
                partnerForm.put(`/partners/${selectedId}`, { onSuccess: () => { closeModal(); showToast('Partner updated.'); } });
            }
        } else if (type === 'startup') {
            if (mode === 'create') {
                startupForm.post('/startups', { onSuccess: () => { closeModal(); showToast('Startup added.'); } });
            } else {
                startupForm.put(`/startups/${selectedId}`, { onSuccess: () => { closeModal(); showToast('Startup updated.'); } });
            }
        } else if (type === 'event') {
            if (mode === 'create') {
                eventForm.post('/events', { onSuccess: () => { closeModal(); showToast('Event added.'); } });
            } else {
                eventForm.put(`/events/${selectedId}`, { onSuccess: () => { closeModal(); showToast('Event updated.'); } });
            }
        } else if (type === 'news') {
            if (mode === 'create') {
                newsForm.post('/news', { onSuccess: () => { closeModal(); showToast('News article published.'); } });
            } else {
                newsForm.put(`/news/${selectedId}`, { onSuccess: () => { closeModal(); showToast('News article updated.'); } });
            }
        } else if (type === 'funding') {
            if (mode === 'create') {
                fundingForm.post('/funding-opportunities', { onSuccess: () => { closeModal(); showToast('Grant added.'); } });
            } else {
                fundingForm.put(`/funding-opportunities/${selectedId}`, { onSuccess: () => { closeModal(); showToast('Grant updated.'); } });
            }
        } else if (type === 'external') {
            if (mode === 'create') {
                externalForm.post('/external-opportunities', { onSuccess: () => { closeModal(); showToast('External opp added.'); } });
            } else {
                externalForm.put(`/external-opportunities/${selectedId}`, { onSuccess: () => { closeModal(); showToast('External opp updated.'); } });
            }
        } else if (type === 'jobs') {
            if (mode === 'create') {
                jobsForm.post('/job-openings', { onSuccess: () => { closeModal(); showToast('Job opening added.'); } });
            } else {
                jobsForm.put(`/job-openings/${selectedId}`, { onSuccess: () => { closeModal(); showToast('Job opening updated.'); } });
            }
        }
    };

    // Filter site contents by page and search query
    const pagesList = ['all', 'welcome', 'about', 'mentors', 'hum_club', 'partners', 'portfolio', 'events', 'news', 'centers', 'sie', 'aettl', 'cci', 'cse', 'bse', 'ecell'];

    const filteredSiteContents = siteContents.filter((sc) => {
        const matchesPage = selectedPageFilter === 'all' || sc.page === selectedPageFilter;
        const matchesSearch =
            !searchQuery ||
            sc.key.toLowerCase().includes(searchQuery.toLowerCase()) ||
            sc.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
            sc.value.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesPage && matchesSearch;
    });

    return (
        <AuthenticatedLayout
            header={
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                        <h2 className="text-2xl font-serif font-bold leading-tight text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                            Hatchery Dynamic CMS Portal
                        </h2>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                            Manage all site content, titles, hero banners, mentors, partners, startups &amp; news in real-time.
                        </p>
                    </div>
                    <div className="flex items-center gap-3">
                        <a
                            href="/"
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
                        >
                            <Globe className="w-3.5 h-3.5 text-[#C41230]" /> Live Website <ExternalLink className="w-3 h-3" />
                        </a>
                    </div>
                </div>
            }
        >
            <Head title="Admin CMS Portal" />

            {/* Toast Notification */}
            {toastMessage && (
                <div className="fixed top-5 right-5 z-50 flex items-center gap-2 px-4 py-3 bg-zinc-900 text-white rounded-xl shadow-2xl border border-zinc-800 text-sm animate-bounce">
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>{toastMessage}</span>
                </div>
            )}

            <div className="py-8 bg-zinc-50 dark:bg-zinc-950 min-h-screen text-zinc-900 dark:text-zinc-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                    {/* Stats Overview */}
                    <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-8">
                        <div className="bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 p-4 rounded-xl shadow-xs">
                            <div className="flex justify-between items-center mb-1">
                                <span className="text-[11px] text-zinc-500 uppercase tracking-wider font-bold">Content Keys</span>
                                <Layout className="h-4 w-4 text-[#C41230]" />
                            </div>
                            <p className="text-2xl font-serif font-bold text-zinc-900 dark:text-zinc-100">{siteContents.length}</p>
                        </div>
                        <div className="bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 p-4 rounded-xl shadow-xs">
                            <div className="flex justify-between items-center mb-1">
                                <span className="text-[11px] text-zinc-500 uppercase tracking-wider font-bold">Mentors</span>
                                <Users className="h-4 w-4 text-blue-500" />
                            </div>
                            <p className="text-2xl font-serif font-bold text-zinc-900 dark:text-zinc-100">{mentors.length}</p>
                        </div>
                        <div className="bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 p-4 rounded-xl shadow-xs">
                            <div className="flex justify-between items-center mb-1">
                                <span className="text-[11px] text-zinc-500 uppercase tracking-wider font-bold">Partners</span>
                                <Handshake className="h-4 w-4 text-emerald-500" />
                            </div>
                            <p className="text-2xl font-serif font-bold text-zinc-900 dark:text-zinc-100">{partners.length}</p>
                        </div>
                        <div className="bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 p-4 rounded-xl shadow-xs">
                            <div className="flex justify-between items-center mb-1">
                                <span className="text-[11px] text-zinc-500 uppercase tracking-wider font-bold">Startups</span>
                                <Briefcase className="h-4 w-4 text-indigo-500" />
                            </div>
                            <p className="text-2xl font-serif font-bold text-zinc-900 dark:text-zinc-100">{startups.length}</p>
                        </div>
                        <div className="bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 p-4 rounded-xl shadow-xs">
                            <div className="flex justify-between items-center mb-1">
                                <span className="text-[11px] text-zinc-500 uppercase tracking-wider font-bold">Events</span>
                                <Calendar className="h-4 w-4 text-amber-500" />
                            </div>
                            <p className="text-2xl font-serif font-bold text-zinc-900 dark:text-zinc-100">{events.length}</p>
                        </div>
                        <div className="bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 p-4 rounded-xl shadow-xs">
                            <div className="flex justify-between items-center mb-1">
                                <span className="text-[11px] text-zinc-500 uppercase tracking-wider font-bold">News</span>
                                <FileText className="h-4 w-4 text-purple-500" />
                            </div>
                            <p className="text-2xl font-serif font-bold text-zinc-900 dark:text-zinc-100">{news.length}</p>
                        </div>
                    </div>

                    {/* Navigation Tabs Bar */}
                    <div className="flex overflow-x-auto border-b border-zinc-200 dark:border-zinc-800 mb-8 scrollbar-none gap-2">
                        <button
                            onClick={() => setActiveTab('site-contents')}
                            className={`pb-3 px-4 text-xs font-bold tracking-wider uppercase border-b-2 whitespace-nowrap transition-all flex items-center gap-2 ${
                                activeTab === 'site-contents'
                                    ? 'border-[#C41230] text-[#C41230]'
                                    : 'border-transparent text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200'
                            }`}
                        >
                            <Layout className="w-4 h-4" /> Banners &amp; Content ({siteContents.length})
                        </button>
                        <button
                            onClick={() => setActiveTab('mentors')}
                            className={`pb-3 px-4 text-xs font-bold tracking-wider uppercase border-b-2 whitespace-nowrap transition-all flex items-center gap-2 ${
                                activeTab === 'mentors'
                                    ? 'border-[#C41230] text-[#C41230]'
                                    : 'border-transparent text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200'
                            }`}
                        >
                            <Users className="w-4 h-4" /> Mentors ({mentors.length})
                        </button>
                        <button
                            onClick={() => setActiveTab('partners')}
                            className={`pb-3 px-4 text-xs font-bold tracking-wider uppercase border-b-2 whitespace-nowrap transition-all flex items-center gap-2 ${
                                activeTab === 'partners'
                                    ? 'border-[#C41230] text-[#C41230]'
                                    : 'border-transparent text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200'
                            }`}
                        >
                            <Handshake className="w-4 h-4" /> Partners ({partners.length})
                        </button>
                        <button
                            onClick={() => setActiveTab('startups')}
                            className={`pb-3 px-4 text-xs font-bold tracking-wider uppercase border-b-2 whitespace-nowrap transition-all flex items-center gap-2 ${
                                activeTab === 'startups'
                                    ? 'border-[#C41230] text-[#C41230]'
                                    : 'border-transparent text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200'
                            }`}
                        >
                            <Briefcase className="w-4 h-4" /> Startups ({startups.length})
                        </button>
                        <button
                            onClick={() => setActiveTab('events')}
                            className={`pb-3 px-4 text-xs font-bold tracking-wider uppercase border-b-2 whitespace-nowrap transition-all flex items-center gap-2 ${
                                activeTab === 'events'
                                    ? 'border-[#C41230] text-[#C41230]'
                                    : 'border-transparent text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200'
                            }`}
                        >
                            <Calendar className="w-4 h-4" /> Events ({events.length})
                        </button>
                        <button
                            onClick={() => setActiveTab('news')}
                            className={`pb-3 px-4 text-xs font-bold tracking-wider uppercase border-b-2 whitespace-nowrap transition-all flex items-center gap-2 ${
                                activeTab === 'news'
                                    ? 'border-[#C41230] text-[#C41230]'
                                    : 'border-transparent text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200'
                            }`}
                        >
                            <FileText className="w-4 h-4" /> News ({news.length})
                        </button>
                        <button
                            onClick={() => setActiveTab('opportunities')}
                            className={`pb-3 px-4 text-xs font-bold tracking-wider uppercase border-b-2 whitespace-nowrap transition-all flex items-center gap-2 ${
                                activeTab === 'opportunities'
                                    ? 'border-[#C41230] text-[#C41230]'
                                    : 'border-transparent text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200'
                            }`}
                        >
                            <Award className="w-4 h-4" /> Opportunities ({fundingOpps.length + extOpps.length + jobOpenings.length})
                        </button>
                        <button
                            onClick={() => setActiveTab('media')}
                            className={`pb-3 px-4 text-xs font-bold tracking-wider uppercase border-b-2 whitespace-nowrap transition-all flex items-center gap-2 ${
                                activeTab === 'media'
                                    ? 'border-[#C41230] text-[#C41230]'
                                    : 'border-transparent text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200'
                            }`}
                        >
                            <ImageIcon className="w-4 h-4" /> Media &amp; Uploads
                        </button>
                    </div>

                    {/* Main Content Area */}
                    <div className="bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 rounded-2xl shadow-sm p-6">

                        {/* 1. BANNERS & SITE CONTENT EDITOR */}
                        {activeTab === 'site-contents' && (
                            <div>
                                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 pb-6 border-b border-zinc-150 dark:border-zinc-800">
                                    <div>
                                        <h3 className="text-lg font-serif font-bold text-zinc-900 dark:text-zinc-100">
                                            Page Titles, Subtitles, Badges &amp; Hero Banners
                                        </h3>
                                        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                                            Edit any hero banner background image, headline text, or badge label instantly across every site page.
                                        </p>
                                    </div>
                                    <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
                                        {/* Page Filter Pill */}
                                        <div className="relative">
                                            <select
                                                value={selectedPageFilter}
                                                onChange={(e) => setSelectedPageFilter(e.target.value)}
                                                className="text-xs font-semibold bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl px-3 py-2 text-zinc-700 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-[#C41230]"
                                            >
                                                {pagesList.map((p) => (
                                                    <option key={p} value={p}>
                                                        Page: {p.toUpperCase()}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>

                                        {/* Search Filter Input */}
                                        <div className="relative flex-1 md:w-64">
                                            <Search className="w-3.5 h-3.5 absolute left-3 top-3 text-zinc-400" />
                                            <input
                                                type="text"
                                                value={searchQuery}
                                                onChange={(e) => setSearchQuery(e.target.value)}
                                                placeholder="Search key, title..."
                                                className="w-full text-xs font-semibold pl-9 pr-3 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-[#C41230]"
                                            />
                                        </div>

                                        <button
                                            onClick={() => openCreateModal('content')}
                                            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider bg-[#C41230] hover:bg-[#a81a1a] text-white px-4 py-2 rounded-xl transition-colors shadow-sm"
                                        >
                                            <Plus className="h-3.5 w-3.5" /> Add Content Key
                                        </button>
                                    </div>
                                </div>

                                {/* Content Cards Grid */}
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {filteredSiteContents.map((sc) => (
                                        <div key={sc.key} className="bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200/80 dark:border-zinc-700/60 rounded-xl p-5 flex flex-col justify-between hover:border-[#C41230]/50 transition-all">
                                            <div>
                                                <div className="flex items-center justify-between gap-2 mb-2">
                                                    <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 bg-[#C41230]/10 text-[#C41230] rounded-md border border-[#C41230]/20">
                                                        {sc.page}
                                                    </span>
                                                    <span className="text-[10px] font-semibold text-zinc-400 tracking-wider">
                                                        {sc.type.toUpperCase()}
                                                    </span>
                                                </div>

                                                <h4 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 mb-1">
                                                    {sc.label}
                                                </h4>
                                                <p className="text-[11px] font-mono text-zinc-400 mb-3 truncate">
                                                    {sc.key}
                                                </p>

                                                {/* If image type, show live image preview */}
                                                {sc.type === 'image' && sc.value && (
                                                    <div className="relative aspect-video rounded-lg overflow-hidden border border-zinc-200 dark:border-zinc-700 mb-3 bg-zinc-900">
                                                        <img
                                                            src={sc.value}
                                                            alt={sc.label}
                                                            className="w-full h-full object-cover"
                                                            onError={(e) => {
                                                                (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80';
                                                            }}
                                                        />
                                                    </div>
                                                )}

                                                <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed line-clamp-4 bg-white dark:bg-zinc-900 p-3 rounded-lg border border-zinc-200/60 dark:border-zinc-800">
                                                    {sc.value || <span className="italic text-zinc-400">(Empty content value)</span>}
                                                </p>
                                            </div>

                                            <div className="mt-4 pt-3 border-t border-zinc-200/60 dark:border-zinc-700/60 flex justify-end items-center gap-2">
                                                {sc.type === 'image' && sc.value && (
                                                    <button
                                                        onClick={() => handleRemovePicture(sc.value, () => {
                                                            sc.value = '';
                                                        })}
                                                        className="text-xs font-semibold text-zinc-400 hover:text-red-500 flex items-center gap-1 mr-auto"
                                                    >
                                                        <Trash2 className="w-3 h-3" /> Remove Picture
                                                    </button>
                                                )}

                                                <button
                                                    onClick={() => openEditModal('content', sc)}
                                                    className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-[#C41230] text-white hover:bg-[#a81a1a] transition-colors"
                                                >
                                                    <Edit2 className="w-3 h-3" /> Edit Field
                                                </button>
                                            </div>
                                        </div>
                                    ))}

                                    {filteredSiteContents.length === 0 && (
                                        <div className="col-span-full py-12 text-center text-zinc-400 bg-zinc-50 dark:bg-zinc-800/30 rounded-xl border border-dashed border-zinc-300 dark:border-zinc-700">
                                            No content keys match your current filter query.
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* 2. MENTORS TAB */}
                        {activeTab === 'mentors' && (
                            <div>
                                <div className="flex justify-between items-center mb-6 pb-4 border-b border-zinc-150 dark:border-zinc-800">
                                    <div>
                                        <h3 className="text-lg font-serif font-bold">Mentors &amp; Advisory Board</h3>
                                        <p className="text-xs text-zinc-500 dark:text-zinc-400">Add, edit bios, photos, expertise tags, or remove mentors.</p>
                                    </div>
                                    <button
                                        onClick={() => openCreateModal('mentor')}
                                        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider bg-[#C41230] hover:bg-[#a81a1a] text-white px-4 py-2.5 rounded-xl transition-colors shadow-sm"
                                    >
                                        <Plus className="h-4 w-4" /> Add Mentor
                                    </button>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {mentors.map((m) => (
                                        <div key={m.id} className="bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200/80 dark:border-zinc-700/60 rounded-xl p-5 flex flex-col justify-between">
                                            <div>
                                                <div className="flex items-center gap-4 mb-4">
                                                    <img
                                                        src={m.image}
                                                        alt={m.name}
                                                        className="w-14 h-14 rounded-full object-cover border-2 border-[#C41230]"
                                                        onError={(e) => {
                                                            (e.target as HTMLImageElement).src = `https://avatar.vercel.sh/${encodeURIComponent(m.name)}.png`;
                                                        }}
                                                    />
                                                    <div>
                                                        <h4 className="text-base font-serif font-bold text-zinc-900 dark:text-zinc-100">{m.name}</h4>
                                                        <p className="text-xs font-semibold text-[#C41230]">{m.role}</p>
                                                        <p className="text-xs text-zinc-500">{m.organization}</p>
                                                    </div>
                                                </div>

                                                <span className="inline-block text-[10px] font-extrabold px-2 py-0.5 bg-zinc-200 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-300 rounded mb-3">
                                                    {m.category}
                                                </span>

                                                <p className="text-xs text-zinc-600 dark:text-zinc-300 line-clamp-3 mb-3 leading-relaxed">
                                                    {m.bio}
                                                </p>
                                            </div>

                                            <div className="pt-3 border-t border-zinc-200/60 dark:border-zinc-700/60 flex justify-between items-center">
                                                <button
                                                    onClick={() => handleRemovePicture(m.image, () => {
                                                        m.image = '';
                                                    })}
                                                    className="text-xs font-semibold text-zinc-400 hover:text-red-500 flex items-center gap-1"
                                                >
                                                    <Trash2 className="w-3 h-3" /> Remove Photo
                                                </button>
                                                <div className="flex gap-2">
                                                    <button
                                                        onClick={() => openEditModal('mentor', m)}
                                                        className="p-1.5 rounded-lg bg-zinc-200 dark:bg-zinc-700 hover:bg-zinc-300 text-zinc-800 dark:text-zinc-200"
                                                    >
                                                        <Edit2 className="w-3.5 h-3.5" />
                                                    </button>
                                                    <button
                                                        onClick={() => openDeleteModal('mentor', m.id)}
                                                        className="p-1.5 rounded-lg bg-red-100 dark:bg-red-950/40 text-red-600 hover:bg-red-200"
                                                    >
                                                        <Trash2 className="w-3.5 h-3.5" />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* 3. PARTNERS TAB */}
                        {activeTab === 'partners' && (
                            <div>
                                <div className="flex justify-between items-center mb-6 pb-4 border-b border-zinc-150 dark:border-zinc-800">
                                    <div>
                                        <h3 className="text-lg font-serif font-bold">Ecosystem &amp; Corporate Partners</h3>
                                        <p className="text-xs text-zinc-500 dark:text-zinc-400">Manage government schemes, AWS/Azure perks, VC funds, and mentors.</p>
                                    </div>
                                    <button
                                        onClick={() => openCreateModal('partner')}
                                        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider bg-[#C41230] hover:bg-[#a81a1a] text-white px-4 py-2.5 rounded-xl transition-colors shadow-sm"
                                    >
                                        <Plus className="h-4 w-4" /> Add Partner
                                    </button>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {partners.map((p) => (
                                        <div key={p.id} className="bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200/80 dark:border-zinc-700/60 rounded-xl p-5 flex flex-col justify-between">
                                            <div>
                                                <div className="flex items-center gap-4 mb-4">
                                                    <div className="w-14 h-14 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 p-2 flex items-center justify-center">
                                                        <img
                                                            src={p.logo}
                                                            alt={p.name}
                                                            className="max-w-full max-h-full object-contain"
                                                            onError={(e) => {
                                                                (e.target as HTMLImageElement).src = `https://avatar.vercel.sh/${encodeURIComponent(p.name)}.png`;
                                                            }}
                                                        />
                                                    </div>
                                                    <div>
                                                        <h4 className="text-base font-serif font-bold text-zinc-900 dark:text-zinc-100">{p.name}</h4>
                                                        <span className="text-[10px] font-extrabold px-2 py-0.5 bg-emerald-100 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 rounded">
                                                            {p.badge}
                                                        </span>
                                                    </div>
                                                </div>

                                                <p className="text-xs text-zinc-600 dark:text-zinc-300 line-clamp-3 mb-3 leading-relaxed">
                                                    {p.description}
                                                </p>
                                            </div>

                                            <div className="pt-3 border-t border-zinc-200/60 dark:border-zinc-700/60 flex justify-between items-center">
                                                <button
                                                    onClick={() => handleRemovePicture(p.logo, () => {
                                                        p.logo = '';
                                                    })}
                                                    className="text-xs font-semibold text-zinc-400 hover:text-red-500 flex items-center gap-1"
                                                >
                                                    <Trash2 className="w-3 h-3" /> Remove Logo
                                                </button>
                                                <div className="flex gap-2">
                                                    <button
                                                        onClick={() => openEditModal('partner', p)}
                                                        className="p-1.5 rounded-lg bg-zinc-200 dark:bg-zinc-700 hover:bg-zinc-300 text-zinc-800 dark:text-zinc-200"
                                                    >
                                                        <Edit2 className="w-3.5 h-3.5" />
                                                    </button>
                                                    <button
                                                        onClick={() => openDeleteModal('partner', p.id)}
                                                        className="p-1.5 rounded-lg bg-red-100 dark:bg-red-950/40 text-red-600 hover:bg-red-200"
                                                    >
                                                        <Trash2 className="w-3.5 h-3.5" />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* 4. STARTUPS TAB */}
                        {activeTab === 'startups' && (
                            <div>
                                <div className="flex justify-between items-center mb-6">
                                    <h3 className="text-lg font-serif font-bold">Incubated Startups</h3>
                                    <button
                                        onClick={() => openCreateModal('startup')}
                                        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider bg-[#C41230] hover:bg-[#a81a1a] text-white px-4 py-2.5 rounded-xl transition-colors shadow-sm"
                                    >
                                        <Plus className="h-4 w-4" /> Add Startup
                                    </button>
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left border-collapse">
                                        <thead>
                                            <tr className="border-b border-zinc-200 dark:border-zinc-800 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                                                <th className="py-4">Startup</th>
                                                <th className="py-4">Founders</th>
                                                <th className="py-4">Sector</th>
                                                <th className="py-4">Stage</th>
                                                <th className="py-4 text-right">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-zinc-150 dark:divide-zinc-800 text-sm">
                                            {startups.map((s) => (
                                                <tr key={s.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/20">
                                                    <td className="py-4 font-semibold text-zinc-900 dark:text-zinc-100 flex items-center gap-3">
                                                        {s.logo && (
                                                            <img src={s.logo} alt={s.name} className="w-8 h-8 rounded object-contain bg-zinc-100 dark:bg-zinc-800 p-0.5" />
                                                        )}
                                                        <span>{s.name}</span>
                                                    </td>
                                                    <td className="py-4 text-zinc-500 dark:text-zinc-400">{s.founders}</td>
                                                    <td className="py-4 text-zinc-500 dark:text-zinc-400">{s.sector}</td>
                                                    <td className="py-4">
                                                        <span className="inline-block text-xs bg-zinc-100 dark:bg-zinc-800 px-2.5 py-1 rounded font-medium text-zinc-600 dark:text-zinc-300">
                                                            {s.stage}
                                                        </span>
                                                    </td>
                                                    <td className="py-4 text-right">
                                                        <div className="flex justify-end gap-2">
                                                            {s.logo && (
                                                                <button
                                                                    onClick={() => handleRemovePicture(s.logo!, () => { s.logo = ''; })}
                                                                    className="p-1.5 text-zinc-400 hover:text-red-500"
                                                                    title="Remove Logo"
                                                                >
                                                                    <Trash2 className="h-3.5 w-3.5" />
                                                                </button>
                                                            )}
                                                            <button
                                                                onClick={() => openEditModal('startup', s)}
                                                                className="p-1.5 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
                                                            >
                                                                <Edit2 className="h-4 w-4" />
                                                            </button>
                                                            <button
                                                                onClick={() => openDeleteModal('startup', s.id)}
                                                                className="p-1.5 text-zinc-400 hover:text-red-600"
                                                            >
                                                                <Trash2 className="h-4 w-4" />
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}

                        {/* 5. EVENTS TAB */}
                        {activeTab === 'events' && (
                            <div>
                                <div className="flex justify-between items-center mb-6">
                                    <h3 className="text-lg font-serif font-bold">Upcoming &amp; Past Events</h3>
                                    <button
                                        onClick={() => openCreateModal('event')}
                                        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider bg-[#C41230] hover:bg-[#a81a1a] text-white px-4 py-2.5 rounded-xl transition-colors shadow-sm"
                                    >
                                        <Plus className="h-4 w-4" /> Add Event
                                    </button>
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left border-collapse">
                                        <thead>
                                            <tr className="border-b border-zinc-200 dark:border-zinc-800 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                                                <th className="py-4">Event Title</th>
                                                <th className="py-4">Date / Time</th>
                                                <th className="py-4">Location</th>
                                                <th className="py-4">Status</th>
                                                <th className="py-4 text-right">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-zinc-150 dark:divide-zinc-800 text-sm">
                                            {events.map((e) => (
                                                <tr key={e.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/20">
                                                    <td className="py-4 font-semibold text-zinc-900 dark:text-zinc-100 flex items-center gap-3">
                                                        {e.banner && (
                                                            <img src={e.banner} alt={e.title} className="w-10 h-6 rounded object-cover" />
                                                        )}
                                                        <span>{e.title}</span>
                                                    </td>
                                                    <td className="py-4 text-zinc-500 dark:text-zinc-400">{e.date}</td>
                                                    <td className="py-4 text-zinc-500 dark:text-zinc-400">{e.location}</td>
                                                    <td className="py-4">
                                                        <span className={`inline-block text-xs px-2.5 py-1 rounded font-medium ${
                                                            e.is_completed
                                                                ? 'bg-zinc-100 text-zinc-500 dark:bg-zinc-800'
                                                                : 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400'
                                                        }`}>
                                                            {e.is_completed ? 'Completed' : 'Upcoming'}
                                                        </span>
                                                    </td>
                                                    <td className="py-4 text-right">
                                                        <div className="flex justify-end gap-2">
                                                            <button onClick={() => openEditModal('event', e)} className="p-1.5 text-zinc-400 hover:text-zinc-200">
                                                                <Edit2 className="h-4 w-4" />
                                                            </button>
                                                            <button onClick={() => openDeleteModal('event', e.id)} className="p-1.5 text-zinc-400 hover:text-red-600">
                                                                <Trash2 className="h-4 w-4" />
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}

                        {/* 6. NEWS TAB */}
                        {activeTab === 'news' && (
                            <div>
                                <div className="flex justify-between items-center mb-6">
                                    <h3 className="text-lg font-serif font-bold">News &amp; Press Announcements</h3>
                                    <button
                                        onClick={() => openCreateModal('news')}
                                        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider bg-[#C41230] hover:bg-[#a81a1a] text-white px-4 py-2.5 rounded-xl transition-colors shadow-sm"
                                    >
                                        <Plus className="h-4 w-4" /> Add Article
                                    </button>
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left border-collapse">
                                        <thead>
                                            <tr className="border-b border-zinc-200 dark:border-zinc-800 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                                                <th className="py-4">Title</th>
                                                <th className="py-4">Category</th>
                                                <th className="py-4">Date</th>
                                                <th className="py-4">Author</th>
                                                <th className="py-4 text-right">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-zinc-150 dark:divide-zinc-800 text-sm">
                                            {news.map((n) => (
                                                <tr key={n.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/20">
                                                    <td className="py-4 font-semibold text-zinc-900 dark:text-zinc-100 max-w-sm truncate">{n.title}</td>
                                                    <td className="py-4 text-zinc-500 dark:text-zinc-400">{n.category}</td>
                                                    <td className="py-4 text-zinc-500 dark:text-zinc-400">{n.date}</td>
                                                    <td className="py-4 text-zinc-500 dark:text-zinc-400">{n.author}</td>
                                                    <td className="py-4 text-right">
                                                        <div className="flex justify-end gap-2">
                                                            <button onClick={() => openEditModal('news', n)} className="p-1.5 text-zinc-400 hover:text-zinc-200">
                                                                <Edit2 className="h-4 w-4" />
                                                            </button>
                                                            <button onClick={() => openDeleteModal('news', n.id)} className="p-1.5 text-zinc-400 hover:text-red-600">
                                                                <Trash2 className="h-4 w-4" />
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}

                        {/* 7. OPPORTUNITIES TAB */}
                        {activeTab === 'opportunities' && (
                            <div>
                                <div className="flex justify-between items-center mb-6">
                                    <div className="flex gap-4">
                                        <button
                                            onClick={() => setOppSubTab('funding')}
                                            className={`pb-1 text-sm font-semibold border-b-2 transition-all ${
                                                oppSubTab === 'funding' ? 'border-[#C41230] text-[#C41230]' : 'border-transparent text-zinc-400'
                                            }`}
                                        >
                                            Funding Grants ({fundingOpps.length})
                                        </button>
                                        <button
                                            onClick={() => setOppSubTab('external')}
                                            className={`pb-1 text-sm font-semibold border-b-2 transition-all ${
                                                oppSubTab === 'external' ? 'border-[#C41230] text-[#C41230]' : 'border-transparent text-zinc-400'
                                            }`}
                                        >
                                            External Opportunities ({extOpps.length})
                                        </button>
                                        <button
                                            onClick={() => setOppSubTab('jobs')}
                                            className={`pb-1 text-sm font-semibold border-b-2 transition-all ${
                                                oppSubTab === 'jobs' ? 'border-[#C41230] text-[#C41230]' : 'border-transparent text-zinc-400'
                                            }`}
                                        >
                                            Job/Internships ({jobOpenings.length})
                                        </button>
                                    </div>
                                    <button
                                        onClick={() => openCreateModal(oppSubTab)}
                                        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider bg-[#C41230] hover:bg-[#a81a1a] text-white px-4 py-2.5 rounded-xl transition-colors shadow-sm"
                                    >
                                        <Plus className="h-4 w-4" /> Add Opportunity
                                    </button>
                                </div>

                                {oppSubTab === 'funding' && (
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-left border-collapse">
                                            <thead>
                                                <tr className="border-b border-zinc-200 dark:border-zinc-800 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                                                    <th className="py-4">Grant Name</th>
                                                    <th className="py-4">Category</th>
                                                    <th className="py-4">Amount</th>
                                                    <th className="py-4">Deadline</th>
                                                    <th className="py-4 text-right">Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-zinc-150 dark:divide-zinc-800 text-sm">
                                                {fundingOpps.map((fo) => (
                                                    <tr key={fo.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/20">
                                                        <td className="py-4 font-semibold text-zinc-900 dark:text-zinc-100 max-w-sm truncate">{fo.name}</td>
                                                        <td className="py-4 text-zinc-500 dark:text-zinc-400">{fo.category}</td>
                                                        <td className="py-4 text-zinc-500 dark:text-zinc-400">{fo.amount}</td>
                                                        <td className="py-4 text-zinc-500 dark:text-zinc-400">{fo.deadline}</td>
                                                        <td className="py-4 text-right">
                                                            <div className="flex justify-end gap-2">
                                                                <button onClick={() => openEditModal('funding', fo)} className="p-1.5 text-zinc-400 hover:text-zinc-200">
                                                                    <Edit2 className="h-4 w-4" />
                                                                </button>
                                                                <button onClick={() => openDeleteModal('funding', fo.id)} className="p-1.5 text-zinc-400 hover:text-red-600">
                                                                    <Trash2 className="h-4 w-4" />
                                                                </button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                )}

                                {oppSubTab === 'external' && (
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-left border-collapse">
                                            <thead>
                                                <tr className="border-b border-zinc-200 dark:border-zinc-800 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                                                    <th className="py-4">Event Name</th>
                                                    <th className="py-4">Category</th>
                                                    <th className="py-4">Prize</th>
                                                    <th className="py-4">Deadline</th>
                                                    <th className="py-4 text-right">Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-zinc-150 dark:divide-zinc-800 text-sm">
                                                {extOpps.map((eo) => (
                                                    <tr key={eo.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/20">
                                                        <td className="py-4 font-semibold text-zinc-900 dark:text-zinc-100 max-w-sm truncate">{eo.name}</td>
                                                        <td className="py-4 text-zinc-500 dark:text-zinc-400">{eo.category}</td>
                                                        <td className="py-4 text-zinc-500 dark:text-zinc-400">{eo.amount}</td>
                                                        <td className="py-4 text-zinc-500 dark:text-zinc-400">{eo.deadline}</td>
                                                        <td className="py-4 text-right">
                                                            <div className="flex justify-end gap-2">
                                                                <button onClick={() => openEditModal('external', eo)} className="p-1.5 text-zinc-400 hover:text-zinc-200">
                                                                    <Edit2 className="h-4 w-4" />
                                                                </button>
                                                                <button onClick={() => openDeleteModal('external', eo.id)} className="p-1.5 text-zinc-400 hover:text-red-600">
                                                                    <Trash2 className="h-4 w-4" />
                                                                </button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                )}

                                {oppSubTab === 'jobs' && (
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-left border-collapse">
                                            <thead>
                                                <tr className="border-b border-zinc-200 dark:border-zinc-800 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                                                    <th className="py-4">Job Title</th>
                                                    <th className="py-4">Company</th>
                                                    <th className="py-4">Type</th>
                                                    <th className="py-4">Deadline</th>
                                                    <th className="py-4 text-right">Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-zinc-150 dark:divide-zinc-800 text-sm">
                                                {jobOpenings.map((jo) => (
                                                    <tr key={jo.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/20">
                                                        <td className="py-4 font-semibold text-zinc-900 dark:text-zinc-100 max-w-sm truncate">{jo.title}</td>
                                                        <td className="py-4 text-zinc-500 dark:text-zinc-400">{jo.company}</td>
                                                        <td className="py-4 text-zinc-500 dark:text-zinc-400 uppercase">{jo.type}</td>
                                                        <td className="py-4 text-zinc-500 dark:text-zinc-400">{jo.deadline}</td>
                                                        <td className="py-4 text-right">
                                                            <div className="flex justify-end gap-2">
                                                                <button onClick={() => openEditModal('jobs', jo)} className="p-1.5 text-zinc-400 hover:text-zinc-200">
                                                                    <Edit2 className="h-4 w-4" />
                                                                </button>
                                                                <button onClick={() => openDeleteModal('jobs', jo.id)} className="p-1.5 text-zinc-400 hover:text-red-600">
                                                                    <Trash2 className="h-4 w-4" />
                                                                </button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* 8. MEDIA & PICTURE UPLOADER TAB */}
                        {activeTab === 'media' && (
                            <div className="space-y-6">
                                <div>
                                    <h3 className="text-lg font-serif font-bold">Picture &amp; File Upload Center</h3>
                                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                                        Upload high-res banners, founder headshots, sponsor logos, or article cover images directly to server storage.
                                    </p>
                                </div>

                                <div className="p-8 border-2 border-dashed border-zinc-300 dark:border-zinc-700 rounded-2xl bg-zinc-50 dark:bg-zinc-800/40 text-center flex flex-col items-center justify-center">
                                    <Upload className="w-10 h-10 text-[#C41230] mb-3 animate-pulse" />
                                    <h4 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 mb-1">
                                        Drag and drop or click to upload picture
                                    </h4>
                                    <p className="text-xs text-zinc-500 mb-4">Supports PNG, JPG, WEBP, GIF, SVG (up to 10MB)</p>
                                    
                                    <input
                                        type="file"
                                        ref={fileInputRef}
                                        onChange={(e) => handleFileUpload(e)}
                                        accept="image/*"
                                        className="hidden"
                                    />

                                    <button
                                        onClick={() => fileInputRef.current?.click()}
                                        disabled={uploading}
                                        className="px-6 py-2.5 bg-[#C41230] hover:bg-[#a81a1a] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-md"
                                    >
                                        {uploading ? 'Uploading Picture...' : 'Select File From Computer'}
                                    </button>
                                </div>

                                {uploadedUrl && (
                                    <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 rounded-xl flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <img src={uploadedUrl} alt="Uploaded" className="w-12 h-12 rounded object-cover border border-emerald-300" />
                                            <div>
                                                <p className="text-xs font-bold text-emerald-800 dark:text-emerald-300">Picture Uploaded Successfully!</p>
                                                <p className="text-[11px] font-mono text-zinc-600 dark:text-zinc-400">{uploadedUrl}</p>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => navigator.clipboard.writeText(uploadedUrl)}
                                            className="text-xs font-bold px-3 py-1.5 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg"
                                        >
                                            Copy Link
                                        </button>
                                    </div>
                                )}
                            </div>
                        )}

                    </div>
                </div>
            </div>

            {/* 
                MODALS FOR EDITING CONTENT, MENTORS, PARTNERS, ETC.
             */}
            <Modal show={modalState.isOpen} onClose={closeModal}>
                <div className="p-8 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 max-h-[90vh] overflow-y-auto">

                    {modalState.mode === 'delete' ? (
                        <form onSubmit={handleSubmit}>
                            <h3 className="text-lg font-serif font-bold mb-4">Confirm Deletion</h3>
                            <p className="text-zinc-500 dark:text-zinc-400 mb-6 text-sm">
                                Are you sure you want to permanently remove this item from the database?
                            </p>
                            <div className="flex justify-end gap-4">
                                <SecondaryButton onClick={closeModal} type="button">Cancel</SecondaryButton>
                                <DangerButton type="submit">Delete Item</DangerButton>
                            </div>
                        </form>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-5">
                            <h3 className="text-xl font-serif font-bold border-b border-zinc-200 dark:border-zinc-800 pb-3">
                                {modalState.mode === 'create' ? 'Add New' : 'Edit'}{' '}
                                {modalState.type.charAt(0).toUpperCase() + modalState.type.slice(1)}
                            </h3>

                            {/* SITE CONTENT EDIT FORM */}
                            {modalState.type === 'content' && (
                                <div className="space-y-4">
                                    <div>
                                        <InputLabel htmlFor="sc_key" value="Content Unique Key" />
                                        <TextInput
                                            id="sc_key"
                                            value={siteContentForm.data.key}
                                            onChange={(e) => siteContentForm.setData('key', e.target.value)}
                                            className="mt-1 block w-full text-xs font-mono"
                                            placeholder="e.g. welcome.hero.title"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <InputLabel htmlFor="sc_label" value="Human Readable Label" />
                                        <TextInput
                                            id="sc_label"
                                            value={siteContentForm.data.label}
                                            onChange={(e) => siteContentForm.setData('label', e.target.value)}
                                            className="mt-1 block w-full"
                                            required
                                        />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <InputLabel htmlFor="sc_page" value="Target Page" />
                                            <TextInput
                                                id="sc_page"
                                                value={siteContentForm.data.page}
                                                onChange={(e) => siteContentForm.setData('page', e.target.value)}
                                                className="mt-1 block w-full"
                                                required
                                            />
                                        </div>
                                        <div>
                                            <InputLabel htmlFor="sc_type" value="Content Type (text / textarea / image)" />
                                            <select
                                                id="sc_type"
                                                value={siteContentForm.data.type}
                                                onChange={(e) => siteContentForm.setData('type', e.target.value)}
                                                className="mt-1 block w-full text-sm font-semibold rounded-md border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800"
                                            >
                                                <option value="text">Single Line Text</option>
                                                <option value="textarea">Multi-line Paragraph Body</option>
                                                <option value="image">Image Banner URL</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div>
                                        <InputLabel htmlFor="sc_value" value="Content Value" />
                                        {siteContentForm.data.type === 'textarea' ? (
                                            <textarea
                                                id="sc_value"
                                                rows={4}
                                                value={siteContentForm.data.value}
                                                onChange={(e) => siteContentForm.setData('value', e.target.value)}
                                                className="mt-1 block w-full rounded-md border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-sm"
                                            />
                                        ) : (
                                            <TextInput
                                                id="sc_value"
                                                value={siteContentForm.data.value}
                                                onChange={(e) => siteContentForm.setData('value', e.target.value)}
                                                className="mt-1 block w-full"
                                            />
                                        )}
                                    </div>

                                    {/* Upload Banner / Picture button if image type */}
                                    {siteContentForm.data.type === 'image' && (
                                        <div className="p-4 bg-zinc-50 dark:bg-zinc-800/40 rounded-xl border border-zinc-200 dark:border-zinc-700">
                                            <span className="text-xs font-bold text-zinc-600 dark:text-zinc-300 mb-2 block">Upload Banner Image File:</span>
                                            <input
                                                type="file"
                                                accept="image/*"
                                                onChange={(e) => handleFileUpload(e, (url) => siteContentForm.setData('value', url))}
                                                className="text-xs text-zinc-500"
                                            />
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* MENTOR EDIT FORM */}
                            {modalState.type === 'mentor' && (
                                <div className="space-y-4">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <InputLabel htmlFor="m_name" value="Full Name" />
                                            <TextInput id="m_name" value={mentorForm.data.name} onChange={(e) => mentorForm.setData('name', e.target.value)} className="mt-1 block w-full" required />
                                        </div>
                                        <div>
                                            <InputLabel htmlFor="m_role" value="Title / Role" />
                                            <TextInput id="m_role" value={mentorForm.data.role} onChange={(e) => mentorForm.setData('role', e.target.value)} className="mt-1 block w-full" required />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <InputLabel htmlFor="m_org" value="Organization / Company" />
                                            <TextInput id="m_org" value={mentorForm.data.organization} onChange={(e) => mentorForm.setData('organization', e.target.value)} className="mt-1 block w-full" required />
                                        </div>
                                        <div>
                                            <InputLabel htmlFor="m_cat" value="Category" />
                                            <select id="m_cat" value={mentorForm.data.category} onChange={(e) => mentorForm.setData('category', e.target.value)} className="mt-1 block w-full text-sm rounded-md border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800">
                                                <option value="Leadership">Leadership</option>
                                                <option value="Incubation">Incubation</option>
                                                <option value="Venture Capital & Angel">Venture Capital &amp; Angel</option>
                                                <option value="Technical & IP">Technical &amp; IP</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div>
                                        <InputLabel htmlFor="m_bio" value="Biography" />
                                        <textarea id="m_bio" rows={3} value={mentorForm.data.bio} onChange={(e) => mentorForm.setData('bio', e.target.value)} className="mt-1 block w-full rounded-md border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-sm" required />
                                    </div>
                                    <div>
                                        <InputLabel htmlFor="m_exp" value="Expertise (Comma separated tags)" />
                                        <TextInput id="m_exp" value={mentorForm.data.expertise} onChange={(e) => mentorForm.setData('expertise', e.target.value)} className="mt-1 block w-full" />
                                    </div>
                                    <div>
                                        <InputLabel htmlFor="m_img" value="Photo URL" />
                                        <TextInput id="m_img" value={mentorForm.data.image} onChange={(e) => mentorForm.setData('image', e.target.value)} className="mt-1 block w-full" />
                                        <div className="mt-2 flex items-center gap-3">
                                            <input type="file" accept="image/*" onChange={(e) => handleFileUpload(e, (url) => mentorForm.setData('image', url))} className="text-xs text-zinc-500" />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* PARTNER EDIT FORM */}
                            {modalState.type === 'partner' && (
                                <div className="space-y-4">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <InputLabel htmlFor="p_name" value="Partner Name" />
                                            <TextInput id="p_name" value={partnerForm.data.name} onChange={(e) => partnerForm.setData('name', e.target.value)} className="mt-1 block w-full" required />
                                        </div>
                                        <div>
                                            <InputLabel htmlFor="p_badge" value="Badge Tag (e.g. NITI Aayog Grant)" />
                                            <TextInput id="p_badge" value={partnerForm.data.badge} onChange={(e) => partnerForm.setData('badge', e.target.value)} className="mt-1 block w-full" />
                                        </div>
                                    </div>
                                    <div>
                                        <InputLabel htmlFor="p_desc" value="Partnership Description" />
                                        <textarea id="p_desc" rows={3} value={partnerForm.data.description} onChange={(e) => partnerForm.setData('description', e.target.value)} className="mt-1 block w-full rounded-md border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-sm" required />
                                    </div>
                                    <div>
                                        <InputLabel htmlFor="p_logo" value="Logo URL" />
                                        <TextInput id="p_logo" value={partnerForm.data.logo} onChange={(e) => partnerForm.setData('logo', e.target.value)} className="mt-1 block w-full" />
                                        <div className="mt-2">
                                            <input type="file" accept="image/*" onChange={(e) => handleFileUpload(e, (url) => partnerForm.setData('logo', url))} className="text-xs text-zinc-500" />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* STARTUP FORM */}
                            {modalState.type === 'startup' && (
                                <div className="space-y-4">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <InputLabel htmlFor="su_name" value="Startup Name" />
                                            <TextInput id="su_name" value={startupForm.data.name} onChange={(e) => startupForm.setData('name', e.target.value)} className="mt-1 block w-full" required />
                                        </div>
                                        <div>
                                            <InputLabel htmlFor="su_founders" value="Founders" />
                                            <TextInput id="su_founders" value={startupForm.data.founders} onChange={(e) => startupForm.setData('founders', e.target.value)} className="mt-1 block w-full" required />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-3 gap-4">
                                        <div>
                                            <InputLabel htmlFor="su_sec" value="Sector" />
                                            <TextInput id="su_sec" value={startupForm.data.sector} onChange={(e) => startupForm.setData('sector', e.target.value)} className="mt-1 block w-full" required />
                                        </div>
                                        <div>
                                            <InputLabel htmlFor="su_stg" value="Stage" />
                                            <TextInput id="su_stg" value={startupForm.data.stage} onChange={(e) => startupForm.setData('stage', e.target.value)} className="mt-1 block w-full" required />
                                        </div>
                                        <div>
                                            <InputLabel htmlFor="su_fnd" value="Funding Stage" />
                                            <TextInput id="su_fnd" value={startupForm.data.funding_stage} onChange={(e) => startupForm.setData('funding_stage', e.target.value)} className="mt-1 block w-full" required />
                                        </div>
                                    </div>
                                    <div>
                                        <InputLabel htmlFor="su_desc" value="Description" />
                                        <textarea id="su_desc" rows={3} value={startupForm.data.description} onChange={(e) => startupForm.setData('description', e.target.value)} className="mt-1 block w-full rounded-md border-zinc-300 dark:border-zinc-700 text-sm" required />
                                    </div>
                                    <div>
                                        <InputLabel htmlFor="su_logo" value="Logo" />
                                        <TextInput id="su_logo" value={startupForm.data.logo} onChange={(e) => startupForm.setData('logo', e.target.value)} className="mt-1 block w-full" />
                                        <div className="mt-2">
                                            <input type="file" accept="image/*" onChange={(e) => handleFileUpload(e, (url) => startupForm.setData('logo', url))} className="text-xs text-zinc-500" />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* EVENT FORM */}
                            {modalState.type === 'event' && (
                                <div className="space-y-4">
                                    <div>
                                        <InputLabel htmlFor="ev_title" value="Event Title" />
                                        <TextInput id="ev_title" value={eventForm.data.title} onChange={(e) => eventForm.setData('title', e.target.value)} className="mt-1 block w-full" required />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <InputLabel htmlFor="ev_date" value="Date" />
                                            <TextInput id="ev_date" value={eventForm.data.date} onChange={(e) => eventForm.setData('date', e.target.value)} className="mt-1 block w-full" required />
                                        </div>
                                        <div>
                                            <InputLabel htmlFor="ev_time" value="Time" />
                                            <TextInput id="ev_time" value={eventForm.data.time} onChange={(e) => eventForm.setData('time', e.target.value)} className="mt-1 block w-full" />
                                        </div>
                                    </div>
                                    <div>
                                        <InputLabel htmlFor="ev_desc" value="Description" />
                                        <textarea id="ev_desc" rows={3} value={eventForm.data.description} onChange={(e) => eventForm.setData('description', e.target.value)} className="mt-1 block w-full rounded-md border-zinc-300 dark:border-zinc-700 text-sm" required />
                                    </div>
                                    <div>
                                        <InputLabel htmlFor="ev_banner" value="Banner Image URL" />
                                        <TextInput id="ev_banner" value={eventForm.data.banner} onChange={(e) => eventForm.setData('banner', e.target.value)} className="mt-1 block w-full" />
                                        <div className="mt-2">
                                            <input type="file" accept="image/*" onChange={(e) => handleFileUpload(e, (url) => eventForm.setData('banner', url))} className="text-xs text-zinc-500" />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* NEWS FORM */}
                            {modalState.type === 'news' && (
                                <div className="space-y-4">
                                    <div>
                                        <InputLabel htmlFor="n_title" value="Article Title" />
                                        <TextInput id="n_title" value={newsForm.data.title} onChange={(e) => newsForm.setData('title', e.target.value)} className="mt-1 block w-full" required />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <InputLabel htmlFor="n_cat" value="Category" />
                                            <TextInput id="n_cat" value={newsForm.data.category} onChange={(e) => newsForm.setData('category', e.target.value)} className="mt-1 block w-full" required />
                                        </div>
                                        <div>
                                            <InputLabel htmlFor="n_date" value="Published Date" />
                                            <TextInput id="n_date" value={newsForm.data.date} onChange={(e) => newsForm.setData('date', e.target.value)} className="mt-1 block w-full" required />
                                        </div>
                                    </div>
                                    <div>
                                        <InputLabel htmlFor="n_content" value="Content" />
                                        <textarea id="n_content" rows={4} value={newsForm.data.content} onChange={(e) => newsForm.setData('content', e.target.value)} className="mt-1 block w-full rounded-md text-sm" required />
                                    </div>
                                    <div>
                                        <InputLabel htmlFor="n_img" value="Article Cover Image" />
                                        <TextInput id="n_img" value={newsForm.data.image} onChange={(e) => newsForm.setData('image', e.target.value)} className="mt-1 block w-full" />
                                        <div className="mt-2">
                                            <input type="file" accept="image/*" onChange={(e) => handleFileUpload(e, (url) => newsForm.setData('image', url))} className="text-xs text-zinc-500" />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* JOBS FORM */}
                            {modalState.type === 'jobs' && (
                                <div className="space-y-4">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <InputLabel htmlFor="j_title" value="Job/Internship Title" />
                                            <TextInput id="j_title" value={jobsForm.data.title} onChange={(e) => jobsForm.setData('title', e.target.value)} className="mt-1 block w-full" required />
                                        </div>
                                        <div>
                                            <InputLabel htmlFor="j_type" value="Type (internal or external)" />
                                            <select id="j_type" value={jobsForm.data.type} onChange={(e) => jobsForm.setData('type', e.target.value)} className="mt-1 block w-full text-sm rounded-md border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800">
                                                <option value="internal">Internal (Bennett Hatchery Startups)</option>
                                                <option value="external">External (Other Opportunities)</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <InputLabel htmlFor="j_company" value="Company / Startup" />
                                            <TextInput id="j_company" value={jobsForm.data.company} onChange={(e) => jobsForm.setData('company', e.target.value)} className="mt-1 block w-full" />
                                        </div>
                                        <div>
                                            <InputLabel htmlFor="j_location" value="Location" />
                                            <TextInput id="j_location" value={jobsForm.data.location} onChange={(e) => jobsForm.setData('location', e.target.value)} className="mt-1 block w-full" />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-3 gap-4">
                                        <div>
                                            <InputLabel htmlFor="j_duration" value="Duration" />
                                            <TextInput id="j_duration" value={jobsForm.data.duration} onChange={(e) => jobsForm.setData('duration', e.target.value)} className="mt-1 block w-full" />
                                        </div>
                                        <div>
                                            <InputLabel htmlFor="j_stipend" value="Stipend" />
                                            <TextInput id="j_stipend" value={jobsForm.data.stipend} onChange={(e) => jobsForm.setData('stipend', e.target.value)} className="mt-1 block w-full" />
                                        </div>
                                        <div>
                                            <InputLabel htmlFor="j_deadline" value="Deadline" />
                                            <TextInput id="j_deadline" value={jobsForm.data.deadline} onChange={(e) => jobsForm.setData('deadline', e.target.value)} className="mt-1 block w-full" />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <InputLabel htmlFor="j_apply_link" value="Apply Link (URL)" />
                                            <TextInput id="j_apply_link" value={jobsForm.data.apply_link} onChange={(e) => jobsForm.setData('apply_link', e.target.value)} className="mt-1 block w-full" />
                                        </div>
                                        <div>
                                            <InputLabel htmlFor="j_logo" value="Company Logo URL" />
                                            <TextInput id="j_logo" value={jobsForm.data.logo} onChange={(e) => jobsForm.setData('logo', e.target.value)} className="mt-1 block w-full" />
                                        </div>
                                    </div>
                                    <div>
                                        <InputLabel htmlFor="j_desc" value="Description" />
                                        <textarea id="j_desc" rows={4} value={jobsForm.data.description} onChange={(e) => jobsForm.setData('description', e.target.value)} className="mt-1 block w-full rounded-md text-sm" />
                                    </div>
                                </div>
                            )}

                            <div className="flex justify-end gap-3 pt-4 border-t border-zinc-200 dark:border-zinc-800">
                                <SecondaryButton onClick={closeModal} type="button">Cancel</SecondaryButton>
                                <PrimaryButton type="submit">Save Changes</PrimaryButton>
                            </div>
                        </form>
                    )}

                </div>
            </Modal>

        </AuthenticatedLayout>
    );
}
