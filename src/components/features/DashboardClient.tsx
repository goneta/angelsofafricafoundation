"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Heart,
  Wallet,
  HandHeart,
  Filter,
  Plus,
  X,
  CheckCircle,
  Clock,
  XCircle,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

interface Donation {
  id: string;
  type: string;
  status: string;
  validated: boolean;
  description: string | null;
  date: string | null;
  itemType: string | null;
  quantity: number | null;
  deliveryMethod: string | null;
  collectionAddress: string | null;
  deliveryDetails: string | null;
  deliveryTime: string | null;
  amount: number | null;
  paymentMethod: string | null;
  mobileNumber: string | null;
  reference: string | null;
  proofUrl: string | null;
  createdAt: string;
}

interface Props {
  locale: string;
  user: { name: string; email: string };
  initialDonations: Donation[];
}

const l = {
  fr: {
    welcome: "Bienvenue",
    dashboard: "Tableau de bord donateur",
    newDonation: "Nouveau don",
    myDonations: "Mes donations",
    inKind: "Don en nature",
    financial: "Don financier",
    filterType: "Type",
    filterStatus: "Statut",
    filterAll: "Tous",
    filterFinancial: "Financier",
    filterInKind: "En nature",
    filterPending: "En attente",
    filterConfirmed: "Confirmé",
    filterCancelled: "Annulé",
    date: "Date",
    type: "Type",
    status: "Statut",
    amount: "Montant",
    items: "Articles",
    method: "Méthode",
    noDonations: "Aucune donation pour le moment",
    startDonating: "Faites votre premier don !",
    itemType: "Type d'articles",
    quantity: "Quantité",
    description: "Description (optionnel)",
    donationDate: "Date",
    delivery: "Mode de livraison",
    pickup: "Collecte à domicile",
    dropoff: "Dépôt",
    collectionAddress: "Adresse de collecte",
    deliveryDetails: "Détails de livraison",
    deliveryTime: "Heure de livraison",
    paymentMethod: "Méthode de paiement",
    donationAmount: "Montant du don (XOF)",
    mobileNumber: "Numéro mobile",
    reference: "Référence de transaction",
    submit: "Soumettre le don",
    cancel: "Annuler",
    success: "Don soumis avec succès !",
    error: "Une erreur est survenue",
    pending: "En attente",
    confirmed: "Confirmé",
    cancelled: "Annulé",
    financial_label: "Financier",
    inkind_label: "En nature",
    referenceRequired: "Référence requise pour ce mode de paiement",
    mobileRequired: "Numéro mobile requis",
  },
  en: {
    welcome: "Welcome",
    dashboard: "Donor Dashboard",
    newDonation: "New Donation",
    myDonations: "My Donations",
    inKind: "In-Kind Donation",
    financial: "Financial Donation",
    filterType: "Type",
    filterStatus: "Status",
    filterAll: "All",
    filterFinancial: "Financial",
    filterInKind: "In-Kind",
    filterPending: "Pending",
    filterConfirmed: "Confirmed",
    filterCancelled: "Cancelled",
    date: "Date",
    type: "Type",
    status: "Status",
    amount: "Amount",
    items: "Items",
    method: "Method",
    noDonations: "No donations yet",
    startDonating: "Make your first donation!",
    itemType: "Item type",
    quantity: "Quantity",
    description: "Description (optional)",
    donationDate: "Date",
    delivery: "Delivery method",
    pickup: "Pick-up",
    dropoff: "Drop-off",
    collectionAddress: "Collection address",
    deliveryDetails: "Delivery details",
    deliveryTime: "Delivery time",
    paymentMethod: "Payment method",
    donationAmount: "Donation amount (XOF)",
    mobileNumber: "Mobile number",
    reference: "Transaction reference",
    submit: "Submit Donation",
    cancel: "Cancel",
    success: "Donation submitted successfully!",
    error: "An error occurred",
    pending: "Pending",
    confirmed: "Confirmed",
    cancelled: "Cancelled",
    financial_label: "Financial",
    inkind_label: "In-Kind",
    referenceRequired: "Reference required for this payment method",
    mobileRequired: "Mobile number required",
  },
};

const PAYMENT_METHODS = [
  { value: "STRIPE", label: "Stripe (Visa/Mastercard)", needsMobile: false, needsRef: false },
  { value: "BANK_TRANSFER", label: "Bank Transfer / Virement bancaire", needsMobile: false, needsRef: true },
  { value: "ORANGE", label: "Orange Money", needsMobile: true, needsRef: false },
  { value: "WAVE", label: "Wave", needsMobile: true, needsRef: false },
  { value: "MTN", label: "MTN Mobile Money", needsMobile: true, needsRef: false },
  { value: "MOOV", label: "Moov Money", needsMobile: true, needsRef: false },
  { value: "DJAMO", label: "Djamo", needsMobile: true, needsRef: true },
];

function StatusBadge({ status, t }: { status: string; t: typeof l.fr }) {
  if (status === "CONFIRMED")
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300">
        <CheckCircle size={11} />
        {t.confirmed}
      </span>
    );
  if (status === "CANCELLED")
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300">
        <XCircle size={11} />
        {t.cancelled}
      </span>
    );
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300">
      <Clock size={11} />
      {t.pending}
    </span>
  );
}

export function DashboardClient({ locale, user, initialDonations }: Props) {
  const t = l[locale as "fr" | "en"] ?? l.fr;
  const router = useRouter();
  const [donations, setDonations] = useState<Donation[]>(initialDonations);
  const [showForm, setShowForm] = useState(false);
  const [donationType, setDonationType] = useState<"IN_KIND" | "FINANCIAL">("FINANCIAL");
  const [filterType, setFilterType] = useState("ALL");
  const [filterStatus, setFilterStatus] = useState("ALL");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Form state
  const [form, setForm] = useState({
    itemType: "",
    quantity: "",
    description: "",
    date: new Date().toISOString().slice(0, 10),
    deliveryMethod: "PICKUP",
    collectionAddress: "",
    deliveryDetails: "",
    deliveryTime: "",
    amount: "",
    paymentMethod: "STRIPE",
    mobileNumber: "",
    reference: "",
  });

  const selectedPayment = PAYMENT_METHODS.find((m) => m.value === form.paymentMethod);

  const filtered = donations.filter((d) => {
    if (filterType !== "ALL" && d.type !== filterType) return false;
    if (filterStatus !== "ALL" && d.status !== filterStatus) return false;
    return true;
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const body =
      donationType === "IN_KIND"
        ? {
            type: "IN_KIND",
            itemType: form.itemType,
            quantity: form.quantity,
            description: form.description,
            date: form.date,
            deliveryMethod: form.deliveryMethod,
            collectionAddress: form.deliveryMethod === "PICKUP" ? form.collectionAddress : undefined,
            deliveryDetails: form.deliveryMethod === "DROPOFF" ? form.deliveryDetails : undefined,
            deliveryTime: form.deliveryMethod === "DROPOFF" ? form.deliveryTime : undefined,
          }
        : {
            type: "FINANCIAL",
            amount: form.amount,
            paymentMethod: form.paymentMethod,
            mobileNumber: selectedPayment?.needsMobile ? form.mobileNumber : undefined,
            reference: selectedPayment?.needsRef ? form.reference : undefined,
            description: form.description,
            date: form.date,
          };

    const res = await fetch("/api/donations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    setLoading(false);

    if (res.ok) {
      const newDonation = await res.json();
      setDonations([newDonation, ...donations]);
      setShowForm(false);
      setMessage(t.success);
      setForm({ ...form, itemType: "", quantity: "", description: "", mobileNumber: "", reference: "", amount: "", collectionAddress: "", deliveryDetails: "", deliveryTime: "" });
      router.refresh();
    } else {
      setMessage(t.error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Header */}
      <div className="bg-gradient-to-br from-emerald-900 to-teal-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-2">
            <Heart size={24} className="fill-emerald-300 text-emerald-300" />
            <span className="text-emerald-200 text-sm font-medium">{t.dashboard}</span>
          </div>
          <h1 className="text-3xl font-bold">
            {t.welcome}, {user.name || user.email}
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {message && (
          <div className={`mb-6 p-4 rounded-xl text-sm font-medium ${message === t.success ? "bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300" : "bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300"}`}>
            {message}
          </div>
        )}

        {/* New Donation Button */}
        {!showForm && (
          <button
            onClick={() => setShowForm(true)}
            className="mb-6 bg-emerald-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-emerald-700 transition-colors flex items-center gap-2"
          >
            <Plus size={18} />
            {t.newDonation}
          </button>
        )}

        {/* Donation Form */}
        {showForm && (
          <div className="mb-8 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm p-6">
            {/* Type Selector */}
            <div className="flex gap-3 mb-6">
              <button
                type="button"
                onClick={() => setDonationType("FINANCIAL")}
                className={`flex-1 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-colors ${donationType === "FINANCIAL" ? "bg-emerald-600 text-white" : "border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"}`}
              >
                <Wallet size={18} />
                {t.financial}
              </button>
              <button
                type="button"
                onClick={() => setDonationType("IN_KIND")}
                className={`flex-1 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-colors ${donationType === "IN_KIND" ? "bg-amber-500 text-white" : "border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"}`}
              >
                <HandHeart size={18} />
                {t.inKind}
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {donationType === "IN_KIND" ? (
                <>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t.itemType} *</label>
                      <input
                        required
                        value={form.itemType}
                        onChange={(e) => setForm({ ...form, itemType: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        placeholder={locale === "fr" ? "Ex: Vêtements, Jouets..." : "E.g. Clothing, Toys..."}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t.quantity} *</label>
                      <input
                        required
                        type="number"
                        min="1"
                        value={form.quantity}
                        onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t.donationDate}</label>
                      <input
                        type="date"
                        value={form.date}
                        onChange={(e) => setForm({ ...form, date: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t.delivery}</label>
                      <select
                        value={form.deliveryMethod}
                        onChange={(e) => setForm({ ...form, deliveryMethod: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      >
                        <option value="PICKUP">{t.pickup}</option>
                        <option value="DROPOFF">{t.dropoff}</option>
                      </select>
                    </div>
                  </div>
                  {form.deliveryMethod === "PICKUP" && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t.collectionAddress} *</label>
                      <input
                        required
                        value={form.collectionAddress}
                        onChange={(e) => setForm({ ...form, collectionAddress: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                  )}
                  {form.deliveryMethod === "DROPOFF" && (
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t.deliveryDetails} *</label>
                        <input
                          required
                          value={form.deliveryDetails}
                          onChange={(e) => setForm({ ...form, deliveryDetails: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t.deliveryTime} *</label>
                        <input
                          required
                          type="time"
                          value={form.deliveryTime}
                          onChange={(e) => setForm({ ...form, deliveryTime: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                      </div>
                    </div>
                  )}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t.description}</label>
                    <textarea
                      rows={2}
                      value={form.description}
                      onChange={(e) => setForm({ ...form, description: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </>
              ) : (
                <>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t.paymentMethod} *</label>
                      <select
                        required
                        value={form.paymentMethod}
                        onChange={(e) => setForm({ ...form, paymentMethod: e.target.value, mobileNumber: "", reference: "" })}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      >
                        {PAYMENT_METHODS.map((m) => (
                          <option key={m.value} value={m.value}>{m.label}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t.donationAmount} *</label>
                      <input
                        required
                        type="number"
                        min="1"
                        value={form.amount}
                        onChange={(e) => setForm({ ...form, amount: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                  </div>
                  {selectedPayment?.needsMobile && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t.mobileNumber} *</label>
                      <input
                        required
                        type="tel"
                        value={form.mobileNumber}
                        onChange={(e) => setForm({ ...form, mobileNumber: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        placeholder="+225 XX XX XX XX"
                      />
                    </div>
                  )}
                  {selectedPayment?.needsRef && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t.reference} *</label>
                      <input
                        required
                        value={form.reference}
                        onChange={(e) => setForm({ ...form, reference: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                  )}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t.donationDate}</label>
                      <input
                        type="date"
                        value={form.date}
                        onChange={(e) => setForm({ ...form, date: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t.description}</label>
                      <input
                        value={form.description}
                        onChange={(e) => setForm({ ...form, description: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                  </div>
                </>
              )}

              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-emerald-600 text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-emerald-700 transition-colors disabled:opacity-50 flex items-center gap-2"
                >
                  {loading ? "..." : <><Heart size={16} />{t.submit}</>}
                </button>
                <button
                  type="button"
                  onClick={() => { setShowForm(false); setMessage(""); }}
                  className="border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 px-6 py-2.5 rounded-xl font-semibold hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors flex items-center gap-2"
                >
                  <X size={16} />
                  {t.cancel}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Donations Table */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm">
          <div className="p-6 border-b border-gray-100 dark:border-gray-700">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">{t.myDonations}</h2>
              <div className="flex items-center gap-3">
                <Filter size={16} className="text-gray-400" />
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="text-sm px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="ALL">{t.filterAll}</option>
                  <option value="FINANCIAL">{t.filterFinancial}</option>
                  <option value="IN_KIND">{t.filterInKind}</option>
                </select>
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="text-sm px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="ALL">{t.filterAll}</option>
                  <option value="PENDING">{t.filterPending}</option>
                  <option value="CONFIRMED">{t.filterConfirmed}</option>
                  <option value="CANCELLED">{t.filterCancelled}</option>
                </select>
              </div>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="py-16 text-center">
              <Heart size={40} className="mx-auto mb-4 text-gray-300 dark:text-gray-600" />
              <p className="text-gray-500 dark:text-gray-400 font-medium">{t.noDonations}</p>
              <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">{t.startDonating}</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-100 dark:divide-gray-700">
              {filtered.map((donation) => (
                <div key={donation.id} className="p-4">
                  <div
                    className="flex items-center justify-between cursor-pointer"
                    onClick={() => setExpandedId(expandedId === donation.id ? null : donation.id)}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${donation.type === "FINANCIAL" ? "bg-emerald-100 dark:bg-emerald-900/30" : "bg-amber-100 dark:bg-amber-900/30"}`}>
                        {donation.type === "FINANCIAL" ? (
                          <Wallet size={15} className="text-emerald-600 dark:text-emerald-400" />
                        ) : (
                          <HandHeart size={15} className="text-amber-600 dark:text-amber-400" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white text-sm">
                          {donation.type === "FINANCIAL"
                            ? `${donation.amount?.toLocaleString() ?? "-"} XOF — ${donation.paymentMethod}`
                            : `${donation.itemType} (x${donation.quantity})`}
                        </p>
                        <p className="text-xs text-gray-400 dark:text-gray-500">
                          {new Date(donation.createdAt).toLocaleDateString(locale === "fr" ? "fr-FR" : "en-US")}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <StatusBadge status={donation.status} t={t} />
                      {expandedId === donation.id ? <ChevronUp size={16} className="text-gray-400" /> : <ChevronDown size={16} className="text-gray-400" />}
                    </div>
                  </div>

                  {expandedId === donation.id && (
                    <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700 grid sm:grid-cols-2 gap-2 text-sm text-gray-600 dark:text-gray-400">
                      {donation.description && <p><span className="font-medium">{t.description}:</span> {donation.description}</p>}
                      {donation.deliveryMethod && <p><span className="font-medium">{t.delivery}:</span> {donation.deliveryMethod}</p>}
                      {donation.collectionAddress && <p><span className="font-medium">{t.collectionAddress}:</span> {donation.collectionAddress}</p>}
                      {donation.deliveryDetails && <p><span className="font-medium">{t.deliveryDetails}:</span> {donation.deliveryDetails}</p>}
                      {donation.mobileNumber && <p><span className="font-medium">{t.mobileNumber}:</span> {donation.mobileNumber}</p>}
                      {donation.reference && <p><span className="font-medium">{t.reference}:</span> {donation.reference}</p>}
                      {donation.proofUrl && (
                        <p>
                          <a href={donation.proofUrl} target="_blank" rel="noopener noreferrer" className="text-emerald-600 dark:text-emerald-400 hover:underline">
                            {locale === "fr" ? "Voir la preuve" : "View proof"}
                          </a>
                        </p>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
