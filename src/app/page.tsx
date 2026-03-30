"use client";
import { useState } from "react";
export default function ErrorMessageGenerator() {
  const [errorType, setErrorType] = useState("validation");
  const [context, setContext] = useState("");
  const [technicalDetails, setTechnicalDetails] = useState("");
  const [userRole, setUserRole] = useState("end-user");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const generate = async () => {
    setLoading(true); setError(""); setOutput("");
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ errorType, context, technicalDetails, userRole }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setOutput(data.result);
    } catch (err: any) { setError(err.message); } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent mb-3">⚠️ Error Message Generator</h1>
          <p className="text-gray-400 text-lg">Generate user-friendly error messages and feedback</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-6 space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Error Type</label>
                <select value={errorType} onChange={(e) => setErrorType(e.target.value)} className="w-full bg-gray-900/80 border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition">
                  <option value="validation">Validation Error</option><option value="network">Network Error</option><option value="auth">Authentication Error</option><option value="not-found">Not Found</option><option value="server">Server Error</option><option value="rate-limit">Rate Limit</option><option value="permission">Permission Denied</option><option value="payment">Payment Error</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">User Role</label>
                <select value={userRole} onChange={(e) => setUserRole(e.target.value)} className="w-full bg-gray-900/80 border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition">
                  <option value="end-user">End User</option><option value="developer">Developer</option><option value="admin">Admin</option><option value="support-agent">Support Agent</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Context (what was the user trying to do?)</label>
              <input type="text" value={context} onChange={(e) => setContext(e.target.value)} placeholder="e.g., uploading a profile photo"
                className="w-full bg-gray-900/80 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 transition" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Technical Details (optional)</label>
              <textarea value={technicalDetails} onChange={(e) => setTechnicalDetails(e.target.value)} rows={3} placeholder="e.g., HTTP 413, file size exceeds 5MB limit"
                className="w-full bg-gray-900/80 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 transition resize-none" />
            </div>
            {error && <div className="bg-red-900/40 border border-red-700 rounded-xl px-4 py-3 text-red-300 text-sm">{error}</div>}
            <button onClick={generate} disabled={loading}
              className="w-full bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition-all duration-200 cursor-pointer">
              {loading ? "Generating..." : "Generate Error Messages"}
            </button>
          </div>
          <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-gray-300 mb-4">Generated Messages</h2>
            {output ? <pre className="whitespace-pre-wrap text-sm text-gray-300 bg-gray-900/80 rounded-xl p-4 overflow-auto max-h-[600px] font-mono leading-relaxed">{output}</pre>
              : <div className="flex items-center justify-center h-64 text-gray-500"><div className="text-center"><div className="text-4xl mb-3">⚠️</div><p>Error messages will appear here</p></div></div>}
          </div>
        </div>
      </div>
    </div>
  );
}
