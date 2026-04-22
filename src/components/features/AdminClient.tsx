"use client";

import { useState, useRef } from "react";
import {
  Users,
  Heart,
  BookOpen,
  Eye,
  Edit2,
  Trash2,
  Upload,
  X,
  Plus,
  CheckCircle,
  Clock,
  XCircle,
  Award,
  ChevronDown,
  ChevronUp,
  Save,
} from "lucide-react";

interface Donation {
  id: string;
  type: string;
  status: string;
  validated: boolean;
  amount: number | null;
  paymentMethod: string | null;
  itemType: string | null;
  quantity: number | null;
  deliveryMethod: string | null;
  collectionAddress: string | null;
  description: string | null;
  reference: string | null;
  mobileNumber: string | null;
  proofUrl: string | null;
  createdAt: string;
  user: { id: string; name: string | null; email: string };
}

interface Donor {
  id: string;
  name: string | null;
  email: string;
  totalDonated: number;
  tier: string;
  createdAt: string;
}

interface BlogPost {
  id: string;
  title: string;
  titleEn: string | null;
  content: string;
  contentEn: string | null;
  excerpt: string | null;
  excerptEn: string | null;
  slug: string;
  published: boolean;
  publishedAt: string | null;
  expiresAt: string | null;
  archivedAt: string | null;
  coverImage: string | null;
  author: { name: string | null };
}

interface Props {
  locale: string;
  initialDonations: Donation[];
  donors: Donor[];
  initialBlogPosts: BlogPost[];
}

const l = {
  fr: {
    admin: "Administration",
    donations: "Donations",
    donors: "Donateurs",
    blog: "Blog",
    totalDonations: "Donations totales",
    pendingDonations: "En attente",
    confirmedDonations: "Confirmées",
    allDonors: "Tous les donateurs",
    name: "Nom",
    email: "Email",
    tier: "Niveau",
    total: "Total donné",
    memberSince: "Membre depuis",
    donationsList: "Liste des donations",
    donor: "Donateur",
    type: "Type",
    amount: "Montant",
    method: "Méthode",
    items: "Articles",
    status: "Statut",
    date: "Date",
    actions: "Actions",
    view: "Voir",
    edit: "Modifier",
    delete: "Supprimer",
    uploadProof: "Preuve",
    confirm: "Confirmer",
    cancel: "Annuler",
    pending: "En attente",
    confirmed: "Confirmé",
    cancelled: "Annulé",
    financial: "Financier",
    inkind: "En nature",
    blogPosts: "Articles de blog",
    newPost: "Nouvel article",
    postTitle: "Titre (FR)",
    postTitleEn: "Titre (EN)",
    postContent: "Contenu (FR)",
    postContentEn: "Contenu (EN)",
    postExcerpt: "Extrait (FR)",
    postExcerptEn: "Extrait (EN)",
    postSlug: "Slug URL",
    postPublished: "Publié",
    postExpires: "Date d'expiration",
    savePost: "Sauvegarder",
    publishPost: "Publier",
    archivePost: "Archiver",
    deletePost: "Supprimer",
    gold: "Or",
    silver: "Argent",
    bronze: "Bronze",
    deleteConfirm: "Supprimer cette donation ?",
    proofUploaded: "Preuve uploadée",
    uploadError: "Erreur d'upload",
    saved: "Sauvegardé",
    error: "Erreur",
  },
  en: {
    admin: "Admin Panel",
    donations: "Donations",
    donors: "Donors",
    blog: "Blog",
    totalDonations: "Total Donations",
    pendingDonations: "Pending",
    confirmedDonations: "Confirmed",
    allDonors: "All Donors",
    name: "Name",
    email: "Email",
    tier: "Tier",
    total: "Total Donated",
    memberSince: "Member Since",
    donationsList: "Donations List",
    donor: "Donor",
    type: "Type",
    amount: "Amount",
    method: "Method",
    items: "Items",
    status: "Status",
    date: "Date",
    actions: "Actions",
    view: "View",
    edit: "Edit",
    delete: "Delete",
    uploadProof: "Proof",
    confirm: "Confirm",
    cancel: "Cancel",
    pending: "Pending",
    confirmed: "Confirmed",
    cancelled: "Cancelled",
    financial: "Financial",
    inkind: "In-Kind",
    blogPosts: "Blog Posts",
    newPost: "New Post",
    postTitle: "Title (FR)",
    postTitleEn: "Title (EN)",
    postContent: "Content (FR)",
    postContentEn: "Content (EN)",
    postExcerpt: "Excerpt (FR)",
    postExcerptEn: "Excerpt (EN)",
    postSlug: "URL Slug",
    postPublished: "Published",
    postExpires: "Expiry Date",
    savePost: "Save",
    publishPost: "Publish",
    archivePost: "Archive",
    deletePost: "Delete",
    gold: "Gold",
    silver: "Silver",
    bronze: "Bronze",
    deleteConfirm: "Delete this donation?",
    proofUploaded: "Proof uploaded",
    uploadError: "Upload error",
    saved: "Saved",
    error: "Error",
  },
};

type Tab = "donations" | "donors" | "blog";

function TierBadge({ tier, t }: { tier: string; t: typeof l.fr }) {
  const map: Record<string, { color: string; label: string }> = {
    GOLD: { color: "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300", label: t.gold },
    SILVER: { color: "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200", label: t.silver },
    BRONZE: { color: "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300", label: t.bronze },
  };
  const { color, label } = map[tier] ?? map.BRONZE;
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${color}`}>
      <Award size={11} />
      {label}
    </span>
  );
}

function StatusBadge({ status, t }: { status: string; t: typeof l.fr }) {
  if (status === "CONFIRMED")
    return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300"><CheckCircle size={11} />{t.confirmed}</span>;
  if (status === "CANCELLED")
    return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300"><XCircle size={11} />{t.cancelled}</span>;
  return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300"><Clock size={11} />{t.pending}</span>;
}

export function AdminClient({ locale, initialDonations, donors, initialBlogPosts }: Props) {
  const t = l[locale as "fr" | "en"] ?? l.fr;
  const [tab, setTab] = useState<Tab>("donations");
  const [donations, setDonations] = useState<Donation[]>(initialDonations);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>(initialBlogPosts);
  const [expandedDonation, setExpandedDonation] = useState<string | null>(null);
  const [editDonation, setEditDonation] = useState<Donation | null>(null);
  const [showBlogForm, setShowBlogForm] = useState(false);
  const [editPost, setEditPost] = useState<BlogPost | null>(null);
  const [message, setMessage] = useState("");
  const fileInputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  const [blogForm, setBlogForm] = useState({
    title: "",
    titleEn: "",
    content: "",
    contentEn: "",
    excerpt: "",
    excerptEn: "",
    slug: "",
    published: false,
    expiresAt: "",
  });

  const stats = {
    total: donations.length,
    pending: donations.filter((d) => d.status === "PENDING").length,
    confirmed: donations.filter((d) => d.status === "CONFIRMED").length,
  };

  const notify = (msg: string) => { setMessage(msg); setTimeout(() => setMessage(""), 3000); };

  const updateDonationStatus = async (id: string, status: string) => {
    const res = await fetch(`/api/donations/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status, validated: status === "CONFIRMED" }),
    });
    if (res.ok) {
      const updated = await res.json();
      setDonations(donations.map((d) => (d.id === id ? updated : d)));
    }
  };

  const deleteDonation = async (id: string) => {
    if (!confirm(t.deleteConfirm)) return;
    const res = await fetch(`/api/donations/${id}`, { method: "DELETE" });
    if (res.ok) setDonations(donations.filter((d) => d.id !== id));
  };

  const uploadProof = async (donationId: string, file: File) => {
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/upload", { method: "POST", body: fd });
    if (!res.ok) { notify(t.uploadError); return; }
    const { url } = await res.json();
    const patchRes = await fetch(`/api/donations/${donationId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ proofUrl: url }),
    });
    if (patchRes.ok) {
      const updated = await patchRes.json();
      setDonations(donations.map((d) => (d.id === donationId ? updated : d)));
      notify(t.proofUploaded);
    }
  };

  const saveBlogPost = async () => {
    if (editPost) {
      // Update
      const res = await fetch(`/api/blog/${editPost.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(blogForm),
      });
      if (res.ok) {
        const updated = await res.json();
        setBlogPosts(blogPosts.map((p) => (p.id === editPost.id ? updated : p)));
        setEditPost(null);
        setShowBlogForm(false);
        notify(t.saved);
      } else {
        notify(t.error);
      }
    } else {
      // Create
      const res = await fetch("/api/blog", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(blogForm),
      });
      if (res.ok) {
        const created = await res.json();
        setBlogPosts([created, ...blogPosts]);
        setShowBlogForm(false);
        setBlogForm({ title: "", titleEn: "", content: "", contentEn: "", excerpt: "", excerptEn: "", slug: "", published: false, expiresAt: "" });
        notify(t.saved);
      } else {
        const data = await res.json();
        notify(data.error === "SLUG_EXISTS" ? "Slug already exists" : t.error);
      }
    }
  };

  const togglePublish = async (post: BlogPost) => {
    const res = await fetch(`/api/blog/${post.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ published: !post.published }),
    });
    if (res.ok) {
      const updated = await res.json();
      setBlogPosts(blogPosts.map((p) => (p.id === post.id ? updated : p)));
    }
  };

  const deleteBlogPost = async (id: string) => {
    if (!confirm(locale === "fr" ? "Supprimer cet article ?" : "Delete this post?")) return;
    const res = await fetch(`/api/blog/${id}`, { method: "DELETE" });
    if (res.ok) setBlogPosts(blogPosts.filter((p) => p.id !== id));
  };

  const openEditPost = (post: BlogPost) => {
    setEditPost(post);
    setBlogForm({
      title: post.title,
      titleEn: post.titleEn ?? "",
      content: post.content,
      contentEn: post.contentEn ?? "",
      excerpt: post.excerpt ?? "",
      excerptEn: post.excerptEn ?? "",
      slug: post.slug,
      published: post.published,
      expiresAt: post.expiresAt ? new Date(post.expiresAt).toISOString().slice(0, 10) : "",
    });
    setShowBlogForm(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Header */}
      <div className="bg-gradient-to-br from-emerald-900 to-teal-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold">{t.admin}</h1>
          <div className="flex gap-6 mt-4">
            <div className="text-center">
              <div className="text-2xl font-bold">{stats.total}</div>
              <div className="text-emerald-200 text-sm">{t.totalDonations}</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">{stats.pending}</div>
              <div className="text-emerald-200 text-sm">{t.pendingDonations}</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">{stats.confirmed}</div>
              <div className="text-emerald-200 text-sm">{t.confirmedDonations}</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">{donors.length}</div>
              <div className="text-emerald-200 text-sm">{t.donors}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {message && (
          <div className="mb-4 p-3 rounded-xl text-sm font-medium bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300">
            {message}
          </div>
        )}

        {/* Tabs */}
        <div className="flex gap-1 mb-6 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl p-1 w-fit">
          {(["donations", "donors", "blog"] as Tab[]).map((tabId) => (
            <button
              key={tabId}
              onClick={() => setTab(tabId)}
              className={`px-5 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${tab === tabId ? "bg-emerald-600 text-white" : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800"}`}
            >
              {tabId === "donations" && <Heart size={15} />}
              {tabId === "donors" && <Users size={15} />}
              {tabId === "blog" && <BookOpen size={15} />}
              {t[tabId]}
            </button>
          ))}
        </div>

        {/* Donations Tab */}
        {tab === "donations" && (
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm">
            <div className="p-4 border-b border-gray-100 dark:border-gray-700">
              <h2 className="font-bold text-gray-900 dark:text-white">{t.donationsList}</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
                    <th className="text-left p-3 text-gray-500 dark:text-gray-400 font-medium">{t.donor}</th>
                    <th className="text-left p-3 text-gray-500 dark:text-gray-400 font-medium">{t.type}</th>
                    <th className="text-left p-3 text-gray-500 dark:text-gray-400 font-medium">{t.amount}</th>
                    <th className="text-left p-3 text-gray-500 dark:text-gray-400 font-medium">{t.status}</th>
                    <th className="text-left p-3 text-gray-500 dark:text-gray-400 font-medium">{t.date}</th>
                    <th className="text-left p-3 text-gray-500 dark:text-gray-400 font-medium">{t.actions}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 dark:divide-gray-700">
                  {donations.map((donation) => (
                    <>
                      <tr key={donation.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                        <td className="p-3">
                          <div className="font-medium text-gray-900 dark:text-white">{donation.user.name ?? "—"}</div>
                          <div className="text-xs text-gray-400">{donation.user.email}</div>
                        </td>
                        <td className="p-3">
                          <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${donation.type === "FINANCIAL" ? "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300" : "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300"}`}>
                            {donation.type === "FINANCIAL" ? t.financial : t.inkind}
                          </span>
                        </td>
                        <td className="p-3 text-gray-700 dark:text-gray-300">
                          {donation.type === "FINANCIAL"
                            ? `${donation.amount?.toLocaleString() ?? "—"} XOF`
                            : `${donation.itemType} x${donation.quantity}`}
                        </td>
                        <td className="p-3">
                          <StatusBadge status={donation.status} t={t} />
                        </td>
                        <td className="p-3 text-gray-500 dark:text-gray-400 text-xs">
                          {new Date(donation.createdAt).toLocaleDateString(locale === "fr" ? "fr-FR" : "en-US")}
                        </td>
                        <td className="p-3">
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => setExpandedDonation(expandedDonation === donation.id ? null : donation.id)}
                              className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400"
                              title={t.view}
                            >
                              <Eye size={14} />
                            </button>
                            {donation.status === "PENDING" && (
                              <button
                                onClick={() => updateDonationStatus(donation.id, "CONFIRMED")}
                                className="p-1.5 rounded-lg hover:bg-emerald-100 dark:hover:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400"
                                title={t.confirm}
                              >
                                <CheckCircle size={14} />
                              </button>
                            )}
                            {donation.status === "PENDING" && (
                              <button
                                onClick={() => updateDonationStatus(donation.id, "CANCELLED")}
                                className="p-1.5 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 text-red-600 dark:text-red-400"
                                title={t.cancel}
                              >
                                <XCircle size={14} />
                              </button>
                            )}
                            <button
                              onClick={() => fileInputRefs.current[donation.id]?.click()}
                              className="p-1.5 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 text-blue-600 dark:text-blue-400"
                              title={t.uploadProof}
                            >
                              <Upload size={14} />
                            </button>
                            <input
                              type="file"
                              accept="image/*,application/pdf"
                              className="hidden"
                              ref={(el) => { fileInputRefs.current[donation.id] = el; }}
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) uploadProof(donation.id, file);
                              }}
                            />
                            <button
                              onClick={() => deleteDonation(donation.id)}
                              className="p-1.5 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 text-red-600 dark:text-red-400"
                              title={t.delete}
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                      {expandedDonation === donation.id && (
                        <tr key={`${donation.id}-detail`} className="bg-gray-50 dark:bg-gray-800/50">
                          <td colSpan={6} className="p-4">
                            <div className="grid sm:grid-cols-3 gap-3 text-sm text-gray-600 dark:text-gray-400">
                              {donation.description && <p><span className="font-medium">Description:</span> {donation.description}</p>}
                              {donation.paymentMethod && <p><span className="font-medium">{t.method}:</span> {donation.paymentMethod}</p>}
                              {donation.mobileNumber && <p><span className="font-medium">Mobile:</span> {donation.mobileNumber}</p>}
                              {donation.reference && <p><span className="font-medium">Ref:</span> {donation.reference}</p>}
                              {donation.deliveryMethod && <p><span className="font-medium">Livraison:</span> {donation.deliveryMethod}</p>}
                              {donation.collectionAddress && <p><span className="font-medium">Adresse:</span> {donation.collectionAddress}</p>}
                              {donation.proofUrl && (
                                <p>
                                  <a href={donation.proofUrl} target="_blank" rel="noopener noreferrer" className="text-emerald-600 dark:text-emerald-400 hover:underline font-medium">
                                    {locale === "fr" ? "Voir la preuve" : "View proof"}
                                  </a>
                                </p>
                              )}
                            </div>
                          </td>
                        </tr>
                      )}
                    </>
                  ))}
                </tbody>
              </table>
              {donations.length === 0 && (
                <div className="py-12 text-center text-gray-400 dark:text-gray-500">
                  {locale === "fr" ? "Aucune donation" : "No donations"}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Donors Tab */}
        {tab === "donors" && (
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm">
            <div className="p-4 border-b border-gray-100 dark:border-gray-700">
              <h2 className="font-bold text-gray-900 dark:text-white">{t.allDonors}</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
                    <th className="text-left p-3 text-gray-500 dark:text-gray-400 font-medium">{t.name}</th>
                    <th className="text-left p-3 text-gray-500 dark:text-gray-400 font-medium">{t.email}</th>
                    <th className="text-left p-3 text-gray-500 dark:text-gray-400 font-medium">{t.tier}</th>
                    <th className="text-left p-3 text-gray-500 dark:text-gray-400 font-medium">{t.total}</th>
                    <th className="text-left p-3 text-gray-500 dark:text-gray-400 font-medium">{t.memberSince}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 dark:divide-gray-700">
                  {donors.map((donor) => (
                    <tr key={donor.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                      <td className="p-3 font-medium text-gray-900 dark:text-white">{donor.name ?? "—"}</td>
                      <td className="p-3 text-gray-500 dark:text-gray-400">{donor.email}</td>
                      <td className="p-3"><TierBadge tier={donor.tier} t={t} /></td>
                      <td className="p-3 text-gray-700 dark:text-gray-300">{donor.totalDonated.toLocaleString()} XOF</td>
                      <td className="p-3 text-gray-500 dark:text-gray-400 text-xs">
                        {new Date(donor.createdAt).toLocaleDateString(locale === "fr" ? "fr-FR" : "en-US")}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {donors.length === 0 && (
                <div className="py-12 text-center text-gray-400 dark:text-gray-500">
                  {locale === "fr" ? "Aucun donateur" : "No donors"}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Blog Tab */}
        {tab === "blog" && (
          <div>
            {!showBlogForm && (
              <button
                onClick={() => { setEditPost(null); setBlogForm({ title: "", titleEn: "", content: "", contentEn: "", excerpt: "", excerptEn: "", slug: "", published: false, expiresAt: "" }); setShowBlogForm(true); }}
                className="mb-4 bg-emerald-600 text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-emerald-700 transition-colors flex items-center gap-2 text-sm"
              >
                <Plus size={16} />
                {t.newPost}
              </button>
            )}

            {showBlogForm && (
              <div className="mb-6 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-gray-900 dark:text-white">
                    {editPost ? t.edit : t.newPost}
                  </h3>
                  <button onClick={() => { setShowBlogForm(false); setEditPost(null); }} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                    <X size={20} />
                  </button>
                </div>
                <div className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">{t.postTitle} *</label>
                      <input
                        required
                        value={blogForm.title}
                        onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">{t.postTitleEn}</label>
                      <input
                        value={blogForm.titleEn}
                        onChange={(e) => setBlogForm({ ...blogForm, titleEn: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                      />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">{t.postExcerpt}</label>
                      <input
                        value={blogForm.excerpt}
                        onChange={(e) => setBlogForm({ ...blogForm, excerpt: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">{t.postExcerptEn}</label>
                      <input
                        value={blogForm.excerptEn}
                        onChange={(e) => setBlogForm({ ...blogForm, excerptEn: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">{t.postContent} *</label>
                    <textarea
                      required
                      rows={6}
                      value={blogForm.content}
                      onChange={(e) => setBlogForm({ ...blogForm, content: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">{t.postContentEn}</label>
                    <textarea
                      rows={6}
                      value={blogForm.contentEn}
                      onChange={(e) => setBlogForm({ ...blogForm, contentEn: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                    />
                  </div>
                  <div className="grid sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">{t.postSlug} *</label>
                      <input
                        required
                        value={blogForm.slug}
                        onChange={(e) => setBlogForm({ ...blogForm, slug: e.target.value.toLowerCase().replace(/\s+/g, "-") })}
                        className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                        placeholder="mon-article"
                        disabled={!!editPost}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">{t.postExpires}</label>
                      <input
                        type="date"
                        value={blogForm.expiresAt}
                        onChange={(e) => setBlogForm({ ...blogForm, expiresAt: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                      />
                    </div>
                    <div className="flex items-end">
                      <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={blogForm.published}
                          onChange={(e) => setBlogForm({ ...blogForm, published: e.target.checked })}
                          className="w-4 h-4 accent-emerald-600"
                        />
                        {t.postPublished}
                      </label>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button
                      onClick={saveBlogPost}
                      className="bg-emerald-600 text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-emerald-700 transition-colors flex items-center gap-2"
                    >
                      <Save size={15} />
                      {t.savePost}
                    </button>
                    <button
                      onClick={() => { setShowBlogForm(false); setEditPost(null); }}
                      className="border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 px-5 py-2 rounded-lg text-sm font-semibold hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                    >
                      {t.cancel}
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm">
              <div className="p-4 border-b border-gray-100 dark:border-gray-700">
                <h2 className="font-bold text-gray-900 dark:text-white">{t.blogPosts}</h2>
              </div>
              <div className="divide-y divide-gray-100 dark:divide-gray-700">
                {blogPosts.map((post) => (
                  <div key={post.id} className="p-4 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <h3 className="font-medium text-gray-900 dark:text-white truncate">{post.title}</h3>
                      <div className="flex items-center gap-3 mt-1 text-xs text-gray-400 dark:text-gray-500">
                        <span>/{post.slug}</span>
                        {post.published ? (
                          <span className="text-emerald-600 dark:text-emerald-400">{locale === "fr" ? "Publié" : "Published"}</span>
                        ) : (
                          <span>{locale === "fr" ? "Brouillon" : "Draft"}</span>
                        )}
                        {post.archivedAt && <span className="text-yellow-600 dark:text-yellow-400">{locale === "fr" ? "Archivé" : "Archived"}</span>}
                        {post.expiresAt && <span>{locale === "fr" ? "Expire: " : "Expires: "}{new Date(post.expiresAt).toLocaleDateString()}</span>}
                      </div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        onClick={() => openEditPost(post)}
                        className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400"
                        title={t.edit}
                      >
                        <Edit2 size={14} />
                      </button>
                      <button
                        onClick={() => togglePublish(post)}
                        className={`p-1.5 rounded-lg ${post.published ? "hover:bg-amber-100 dark:hover:bg-amber-900/30 text-amber-600" : "hover:bg-emerald-100 dark:hover:bg-emerald-900/30 text-emerald-600"}`}
                        title={post.published ? t.archivePost : t.publishPost}
                      >
                        {post.published ? <XCircle size={14} /> : <CheckCircle size={14} />}
                      </button>
                      <button
                        onClick={() => deleteBlogPost(post.id)}
                        className="p-1.5 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 text-red-600 dark:text-red-400"
                        title={t.deletePost}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
                {blogPosts.length === 0 && (
                  <div className="py-12 text-center text-gray-400 dark:text-gray-500">
                    {locale === "fr" ? "Aucun article" : "No posts yet"}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
