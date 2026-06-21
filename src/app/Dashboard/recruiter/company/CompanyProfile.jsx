"use client";
import { createCompany } from "@/lib/actions/company";
import { uploadToImgBB } from "@/lib/utils/uploadImage";
import { useState } from "react";
import { toast } from "react-toastify";

export default function CompanyProfile({recruiter,recruiterCompany}) {
  // 1. Initial State
  const [company, setCompany] = useState(recruiterCompany); 
  
  // 2. State for controlling view and inputs
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    website: "",
    logo: "",
    industry: "",
    location: "",
    employees: "",
    description: "",
    status: company && company.status?company.status: "Pending", 
    recruiterId: recruiter?.id || null,
  });

  // Handle Input Changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle Logo Upload to ImgBB
  const handleLogoChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    setLoading(true);
    const uploadedUrl = await uploadToImgBB(file);
    if (uploadedUrl) {
      setFormData((prev) => ({ ...prev, logo: uploadedUrl }));
    } else {
      toast.error("Failed to upload logo.");
    }
    setLoading(false);
  };

  // Submit / Save Logic
  const handleSave = async(e) => {
    e.preventDefault();
    setCompany(formData); 
    setIsEditing(false);

    const res =await createCompany(formData)
      if(res.insertedId){
           toast.success("Company successfully created!");
      }else{
            toast.error("Failed to create company profile.");
      }
  };
  
  

  // Status Badge Styling Helper (Dark Mode Compliant)
  const getStatusColor = (status) => {
    switch (status) {
      case "Approved": return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
      case "Rejected": return "bg-rose-500/10 text-rose-400 border-rose-500/20";
      default: return "bg-amber-500/10 text-amber-400 border-amber-500/20";
    }
  };

  // --- RENDERING CONDITIONS ---

  // CASE 1: No Company Registered
  if (!company._id && !isEditing) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center p-6">
        <div className="flex flex-col items-center justify-center p-12 max-w-xl w-full border border-dashed border-zinc-800 rounded-2xl bg-zinc-900/50 text-center shadow-xl backdrop-blur-sm">
          <div className="p-4 bg-zinc-900 rounded-2xl border border-zinc-800 mb-5 text-zinc-500 shadow-inner">
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-zinc-100 mb-2">No Company Registered Yet</h3>
          <p className="text-zinc-400 text-sm max-w-sm mb-8 leading-relaxed">
            To manage your platform credentials and setup workspaces, register your corporate entity profile.
          </p>
          <button
            onClick={() => setIsEditing(true)}
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm rounded-xl transition duration-200 shadow-lg shadow-indigo-600/20 tracking-wide"
          >
            Register Company
          </button>
        </div>
      </div>
    );
  }

  // CASE 2: Register/Edit Form Mode (Customized Upload File UI Area)
  if (isEditing) {
    return (
      <div className="max-w-3xl mx-auto my-12 p-8 bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl text-zinc-100">
        <div className="mb-8 pb-4 border-b border-zinc-800">
          <h2 className="text-2xl font-extrabold tracking-tight text-white">
            {company ? "Modify Corporate Profile" : "Establish Corporate Identity"}
          </h2>
          <p className="text-zinc-400 text-xs mt-1">Provide strict workspace metrics for profile verification.</p>
        </div>

        <form onSubmit={handleSave} className="space-y-6">
          {/* File Upload Dropzone Wrapper Area */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">Company Brand Logo</label>
            <div className="flex flex-col sm:flex-row items-center gap-5 p-5 bg-zinc-950 rounded-xl border border-zinc-800">
              <div className="relative w-20 h-20 bg-zinc-900 rounded-xl border border-zinc-800 flex items-center justify-center overflow-hidden flex-shrink-0 shadow-inner">
                {formData.logo ? (
                  <img src={formData.logo} alt="ImgBB Stack Preview" className="w-full h-full object-cover" />
                ) : (
                  <svg className="w-8 h-8 text-zinc-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                )}
              </div>

              {/* Enhanced Custom Upload Interactive Component Wrapper */}
              <div className="relative flex flex-col items-center justify-center w-full h-24 border-2 border-dashed border-zinc-800 hover:border-zinc-700 rounded-xl cursor-pointer bg-zinc-900/30 transition group">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleLogoChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                />
                <div className="text-center pointer-events-none">
                  <p className="text-sm font-medium text-indigo-400 group-hover:text-indigo-300">
                    {loading ? "Uploading File Data Stack..." : "Click or Drag to Upload Logo"}
                  </p>
                  <p className="text-xs text-zinc-500 mt-1">Supports PNG, JPG, WEBP formats via ImgBB</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5">Company Legal Name</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} required placeholder="e.g. Acme Tech Ltd" className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-xl focus:border-indigo-500 text-zinc-100 text-sm outline-none transition" />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5">Official Website URL</label>
              <input type="url" name="website" value={formData.website} onChange={handleChange} required placeholder="https://example.com" className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-xl focus:border-indigo-500 text-zinc-100 text-sm outline-none transition" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5">Core Industry</label>
              <input type="text" name="industry" value={formData.industry} onChange={handleChange} placeholder="e.g. Technology" className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-xl focus:border-indigo-500 text-zinc-100 text-sm outline-none transition" />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5">HQ Location</label>
              <input type="text" name="location" value={formData.location} onChange={handleChange} placeholder="e.g. Dhaka, BD" className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-xl focus:border-indigo-500 text-zinc-100 text-sm outline-none transition" />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5">Employee Scale</label>
              <input type="number" name="employees" value={formData.employees} onChange={handleChange} placeholder="e.g. 45" className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-xl focus:border-indigo-500 text-zinc-100 text-sm outline-none transition" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5">Executive Summary / Description</label>
            <textarea name="description" value={formData.description} onChange={handleChange} rows="4" placeholder="Brief statement detailing operational workflows..." className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-xl focus:border-indigo-500 text-zinc-100 text-sm outline-none transition resize-none"></textarea>
          </div>

          {/* Admin Context Simulator Block */}
          {/* <div className="bg-zinc-950/60 p-4 rounded-xl border border-zinc-800/80 flex items-center justify-between">
            <div>
              <h4 className="text-sm font-semibold text-zinc-300">[Simulation] Authority Validation Control</h4>
              <p className="text-xs text-zinc-500">Modify validation state parameters to test layout behaviors</p>
            </div>
            <select name="status" value={formData.status} onChange={handleChange} className="bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-300 outline-none focus:border-indigo-500">
              <option value="Pending">⌛ Pending</option>
              <option value="Approved">✅ Approved</option>
              <option value="Rejected">❌ Rejected</option>
            </select>
          </div> */}

          {/* Controls CTA Panel */}
          <div className="flex gap-4 justify-end pt-5 border-t border-zinc-800">
            <button type="button" onClick={() => setIsEditing(false)} className="px-5 py-2.5 border border-zinc-800 rounded-xl hover:bg-zinc-800/50 text-zinc-300 text-sm font-medium transition">Cancel</button>
            <button type="submit" disabled={loading} className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:bg-zinc-800 disabled:text-zinc-500 text-white text-sm font-semibold rounded-xl shadow-lg transition">Save Profile Stack</button>
          </div>
        </form>
      </div>
    );
  }

  // CASE 3: Active Profile Showcase Display Mode
  return (
    <div className="max-w-3xl mx-auto my-12 bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden text-zinc-100">
      {/* Dynamic Styled Banner Accent */}
      <div className="h-28 bg-gradient-to-r from-zinc-800 to-indigo-950 border-b border-zinc-800 relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-500/10 via-transparent to-transparent"></div>
      </div>

      <div className="p-8 relative pt-0">
        {/* Logo Placement & Meta Badging Section */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-5 mb-6 -mt-12 relative z-10">
          <div className="bg-zinc-900 p-2.5 rounded-2xl shadow-xl border border-zinc-800 inline-block backdrop-blur-md">
            {company.logo ? (
              <img src={company.logo} alt={`${company.name} Identity Logo`} className="w-20 h-20 object-cover rounded-xl" />
            ) : (
              <div className="w-20 h-20 bg-zinc-950 flex items-center justify-center rounded-xl text-zinc-600 font-bold border border-zinc-800 text-xs">NO BRAND</div>
            )}
          </div>
          
          <div className="flex gap-3 items-center w-full sm:w-auto justify-between sm:justify-start">
            <span className={`px-3 py-1 border text-xs font-bold uppercase tracking-wider rounded-full backdrop-blur-md ${getStatusColor(company.status)}`}>
              {company.status}
            </span>
            
            <button
              onClick={() => setIsEditing(true)}
              className="flex items-center gap-2 px-4 py-2 bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 text-sm font-semibold text-zinc-300 rounded-xl transition shadow-md"
            >
              <svg className="w-4 h-4 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
              Edit Details
            </button>
          </div>
        </div>

        {/* Brand Information Segment */}
        <div className="mb-6">
          <h1 className="text-3xl font-black tracking-tight text-white mb-1.5">{company.name}</h1>
          <a href={company.website} target="_blank" rel="noopener noreferrer" className="text-indigo-400 hover:text-indigo-300 text-sm font-semibold inline-flex items-center gap-1 transition">
            {company.website}
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>

        {/* Structural Metadata Data-Grid Layer */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 p-5 bg-zinc-950 rounded-xl border border-zinc-800/60 mb-6">
          <div>
            <span className="block text-zinc-500 text-[10px] font-bold uppercase tracking-widest mb-0.5">Segment</span>
            <span className="text-zinc-200 font-medium text-sm">{company.industry || "Not Categorized"}</span>
          </div>
          <div>
            <span className="block text-zinc-500 text-[10px] font-bold uppercase tracking-widest mb-0.5">Headquarters</span>
            <span className="text-zinc-200 font-medium text-sm">{company.location || "Undisclosed"}</span>
          </div>
          <div>
            <span className="block text-zinc-500 text-[10px] font-bold uppercase tracking-widest mb-0.5">Scale Vector</span>
            <span className="text-zinc-200 font-medium text-sm">{company.employees ? `${company.employees} Employees` : "Varying"}</span>
          </div>
        </div>

        {/* Operational Context Segment */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-400 mb-2">Corporate Profile Summary</h3>
          <p className="text-zinc-300 text-sm leading-relaxed whitespace-pre-line p-4 bg-zinc-950/40 rounded-xl border border-zinc-800/40">
            {company.description || "Operational profile context records remain blank."}
          </p>
        </div>
      </div>
    </div>
  );
}