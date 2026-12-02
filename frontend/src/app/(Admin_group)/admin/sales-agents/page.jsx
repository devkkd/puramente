"use client";

import React, { useState, useEffect } from "react";
import {
  getAdminSalesAgentRequests,
  updateSalesAgentRequestStatus,
  deleteAdminSalesAgentRequest,
} from "@/lib/api";
import {
  Briefcase,
  ChevronDown,
  CheckCircle2,
  Clock,
  XCircle,
  Search,
  Phone,
  Mail,
  Globe,
  MapPin,
  UserCheck,
  MessageSquare,
  Trash2,
  ExternalLink,
} from "lucide-react";

const STATUS_OPTIONS = ["All", "Pending", "Reviewed", "Approved", "Rejected"];

export default function AdminSalesAgentsPage() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState(null);

  // Filter States
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const res = await getAdminSalesAgentRequests();
      if (res.success) setRequests(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      const res = await updateSalesAgentRequestStatus(id, newStatus);
      if (res.success) {
        setRequests((prev) =>
          prev.map((req) =>
            req._id === id ? { ...req, status: newStatus } : req
          )
        );
      }
    } catch (error) {
      alert("Failed to update status.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this sales agent request?")) {
      return;
    }
    try {
      const res = await deleteAdminSalesAgentRequest(id);
      if (res.success) {
        setRequests((prev) => prev.filter((req) => req._id !== id));
        if (expandedId === id) setExpandedId(null);
      }
    } catch (error) {
      alert("Failed to delete request.");
    }
  };

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "Pending":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200">
            <Clock size={12} /> Pending
          </span>
        );
      case "Reviewed":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-600 border border-blue-100">
            <CheckCircle2 size={12} /> Reviewed
          </span>
        );
      case "Approved":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-green-50 text-green-600 border border-green-100">
            <UserCheck size={12} /> Approved
          </span>
        );
      case "Rejected":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-red-50 text-red-600 border border-red-100">
            <XCircle size={12} /> Rejected
          </span>
        );
      default:
        return (
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-gray-100 text-gray-600">
            {status}
          </span>
        );
    }
  };

  const filteredRequests = requests.filter((req) => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !q ||
      req.fullName?.toLowerCase().includes(q) ||
      req.email?.toLowerCase().includes(q) ||
      req.phone?.toLowerCase().includes(q) ||
      req.country?.toLowerCase().includes(q) ||
      req.city?.toLowerCase().includes(q) ||
      req.currentOccupation?.toLowerCase().includes(q) ||
      req.message?.toLowerCase().includes(q);

    const matchesStatus =
      statusFilter === "All" || (req.status || "Pending") === statusFilter;

    let matchesDate = true;
    if (startDate) {
      const sDate = new Date(startDate);
      sDate.setHours(0, 0, 0, 0);
      if (new Date(req.createdAt) < sDate) matchesDate = false;
    }
    if (endDate) {
      const eDate = new Date(endDate);
      eDate.setHours(23, 59, 59, 999);
      if (new Date(req.createdAt) > eDate) matchesDate = false;
    }

    return matchesSearch && matchesStatus && matchesDate;
  });

  const pendingCount = requests.filter(
    (r) => (r.status || "Pending") === "Pending"
  ).length;

  return (
    <div className="max-w-7xl mx-auto font-mona">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-[#E2FCFF] text-[#0082A4] rounded-full flex items-center justify-center shrink-0">
            <Briefcase size={28} strokeWidth={1.5} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1 flex items-center gap-3">
              Sales Agent Requests
              {!loading && (
                <span className="bg-[#E2FCFF] text-[#0082A4] text-xs font-bold px-3 py-1 rounded-full border border-[#0082A4]/20">
                  {pendingCount} Pending
                </span>
              )}
            </h1>
            <p className="text-sm text-gray-500">
              Review and manage partnership requests from prospective sales agents.
            </p>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      {!loading && requests.length > 0 && (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative w-full md:w-80">
              <Search
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                size={18}
              />
              <input
                type="text"
                placeholder="Search name, email, country, city..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0082A4]/20 focus:border-[#0082A4] transition-all text-gray-900"
              />
            </div>

            {/* Date Filters */}
            <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-end">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-gray-500">From:</span>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0082A4]/20 focus:border-[#0082A4] text-gray-900"
                />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-gray-500">To:</span>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0082A4]/20 focus:border-[#0082A4] text-gray-900"
                />
              </div>
              {(searchQuery || statusFilter !== "All" || startDate || endDate) && (
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setStatusFilter("All");
                    setStartDate("");
                    setEndDate("");
                  }}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl text-xs uppercase tracking-wider transition-colors"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Status Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-gray-100">
            {STATUS_OPTIONS.map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                  statusFilter === status
                    ? "bg-[#0082A4] text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Main Content */}
      {loading ? (
        <div className="flex flex-col items-center justify-center min-h-[40vh] bg-white rounded-2xl shadow-sm border border-gray-100">
          <div className="w-10 h-10 border-4 border-[#E2FCFF] border-t-[#0082A4] rounded-full animate-spin mb-4"></div>
          <p className="text-[#0082A4] font-medium tracking-widest animate-pulse text-sm uppercase">
            Loading Requests...
          </p>
        </div>
      ) : filteredRequests.length === 0 ? (
        <div className="flex flex-col items-center justify-center min-h-[40vh] bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center">
          <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-4">
            <Briefcase size={32} className="text-gray-300" />
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            No Sales Agent Requests Found
          </h2>
          <p className="text-gray-500 max-w-md mb-4">
            {requests.length === 0
              ? "No one has submitted a sales agent partnership request yet."
              : "No requests match your current search or filter criteria."}
          </p>
          {requests.length > 0 && (
            <button
              onClick={() => {
                setSearchQuery("");
                setStatusFilter("All");
                setStartDate("");
                setEndDate("");
              }}
              className="text-[#0082A4] font-semibold text-sm hover:underline"
            >
              Clear Filters
            </button>
          )}
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-gray-50/50 text-xs text-gray-400 uppercase tracking-wider border-b border-gray-100">
                <tr>
                  <th className="p-5 font-semibold">Date</th>
                  <th className="p-5 font-semibold">Applicant</th>
                  <th className="p-5 font-semibold">Location</th>
                  <th className="p-5 font-semibold">Experience</th>
                  <th className="p-5 font-semibold">Status</th>
                  <th className="p-5 font-semibold text-right">Details</th>
                </tr>
              </thead>
              <tbody className="text-sm divide-y divide-gray-50">
                {filteredRequests.map((req) => (
                  <React.Fragment key={req._id}>
                    <tr
                      onClick={() => toggleExpand(req._id)}
                      className={`hover:bg-[#F4f9fa]/50 transition-colors cursor-pointer group ${
                        (req.status || "Pending") === "Pending"
                          ? "bg-amber-50/20"
                          : ""
                      }`}
                    >
                      <td className="p-5 align-middle text-gray-500">
                        {new Date(req.createdAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </td>
                      <td className="p-5 align-middle">
                        <p className="font-bold text-gray-900">{req.fullName}</p>
                        <p className="text-xs text-gray-500">{req.email}</p>
                      </td>
                      <td className="p-5 align-middle">
                        {req.city || req.country ? (
                          <span className="font-medium text-gray-700">
                            {[req.city, req.country].filter(Boolean).join(", ")}
                          </span>
                        ) : (
                          <span className="text-gray-400 italic">N/A</span>
                        )}
                      </td>
                      <td className="p-5 align-middle">
                        {req.experience ? (
                          <span className="font-medium text-gray-700">
                            {req.experience}
                          </span>
                        ) : (
                          <span className="text-gray-400 italic">N/A</span>
                        )}
                      </td>
                      <td className="p-5 align-middle">
                        {getStatusBadge(req.status || "Pending")}
                      </td>
                      <td className="p-5 align-middle text-right">
                        <button className="p-2 bg-gray-50 text-gray-500 rounded-lg group-hover:bg-[#0082A4] group-hover:text-white transition-colors">
                          <ChevronDown
                            size={18}
                            className={`transition-transform duration-300 ${
                              expandedId === req._id ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                      </td>
                    </tr>

                    {expandedId === req._id && (
                      <tr className="bg-[#F4f9fa] border-b border-gray-100">
                        <td colSpan="6" className="p-0">
                          <div className="p-6 md:p-8">
                            {/* Action Bar */}
                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-white p-4 rounded-xl border border-[#0082A4]/20 mb-6 shadow-sm gap-4">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-sm font-bold text-gray-900 mr-2">
                                  Update Status:
                                </span>
                                {["Pending", "Reviewed", "Approved", "Rejected"].map(
                                  (statusOption) => (
                                    <button
                                      key={statusOption}
                                      onClick={() =>
                                        handleStatusChange(req._id, statusOption)
                                      }
                                      className={`px-4 py-2 text-xs font-bold rounded-lg transition-colors ${
                                        (req.status || "Pending") === statusOption
                                          ? "bg-[#0082A4] text-white"
                                          : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                                      }`}
                                    >
                                      {statusOption}
                                    </button>
                                  )
                                )}
                              </div>
                              <button
                                onClick={() => handleDelete(req._id)}
                                className="px-4 py-2 text-xs font-bold rounded-lg bg-red-50 text-red-600 border border-red-100 hover:bg-red-100 flex items-center gap-1.5 ml-auto sm:ml-0"
                              >
                                <Trash2 size={12} /> Delete Request
                              </button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                              {/* Column 1: Contact Info */}
                              <div>
                                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
                                  Applicant Details
                                </h4>
                                <div className="space-y-3 text-sm text-gray-700 bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                                  <p className="flex items-center gap-3">
                                    <Phone size={16} className="text-[#0082A4] shrink-0" />
                                    {req.phone}
                                  </p>
                                  <p className="flex items-center gap-3">
                                    <Mail size={16} className="text-[#0082A4] shrink-0" />
                                    <a
                                      href={`mailto:${req.email}`}
                                      className="text-[#0082A4] hover:underline font-medium break-all"
                                    >
                                      {req.email}
                                    </a>
                                  </p>
                                  <p className="flex items-center gap-3">
                                    <Globe size={16} className="text-[#0082A4] shrink-0" />
                                    {req.country || "Country not specified"}
                                  </p>
                                  <p className="flex items-center gap-3">
                                    <MapPin size={16} className="text-[#0082A4] shrink-0" />
                                    {req.city || "City not specified"}
                                  </p>
                                </div>
                              </div>

                              {/* Column 2: Professional Profile */}
                              <div>
                                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
                                  Professional Profile
                                </h4>
                                <div className="space-y-4 text-sm bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                                  <div className="flex items-center gap-3 border-b border-gray-50 pb-3">
                                    <Briefcase
                                      size={16}
                                      className="text-[#0082A4] shrink-0"
                                    />
                                    <span className="text-gray-600">
                                      Experience:{" "}
                                      <span className="font-bold text-gray-900">
                                        {req.experience || "N/A"}
                                      </span>
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-3 border-b border-gray-50 pb-3">
                                    <UserCheck
                                      size={16}
                                      className="text-[#0082A4] shrink-0"
                                    />
                                    <span className="text-gray-600">
                                      Role:{" "}
                                      <span className="font-bold text-gray-900">
                                        {req.currentOccupation || "N/A"}
                                      </span>
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-3">
                                    <ExternalLink
                                      size={16}
                                      className="text-[#0082A4] shrink-0"
                                    />
                                    {req.linkedinOrWebsite ? (
                                      <a
                                        href={
                                          req.linkedinOrWebsite.startsWith("http")
                                            ? req.linkedinOrWebsite
                                            : `https://${req.linkedinOrWebsite}`
                                        }
                                        target="_blank"
                                        rel="noreferrer"
                                        className="text-[#0082A4] hover:underline truncate"
                                      >
                                        {req.linkedinOrWebsite}
                                      </a>
                                    ) : (
                                      <span className="text-gray-400 italic">
                                        No profile/website provided
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </div>

                              {/* Column 3: Message */}
                              <div>
                                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                                  <MessageSquare size={14} /> Network & Pitch
                                </h4>
                                <div className="bg-white p-5 rounded-xl border border-gray-100 text-sm text-gray-800 leading-relaxed shadow-sm min-h-[150px] whitespace-pre-wrap">
                                  {req.message}
                                </div>

                                <div className="mt-4 text-right">
                                  <a
                                    href={`mailto:${req.email}?subject=Re: Sales Agent Partnership at Puramente Jewel`}
                                    className="inline-flex items-center gap-2 bg-[#0082A4] text-white px-5 py-2.5 rounded-lg text-sm font-bold hover:bg-[#006a86] transition-colors shadow-sm"
                                  >
                                    <Mail size={16} /> Reply via Email
                                  </a>
                                </div>
                              </div>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
