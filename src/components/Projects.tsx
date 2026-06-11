import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Github, ExternalLink, Cpu, Sparkles, TrendingUp, Radio, CreditCard, ShieldAlert, 
  Database, HelpCircle, Send, Check, Terminal, ShieldCheck, Eye, RefreshCw, 
  FileText, CloudLightning, DollarSign, Server, AlertTriangle, Layers, User, Truck 
} from "lucide-react";
import { Project } from "../types";
import { projectsData } from "../data";

export default function Projects() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // States to drive live telemetry simulators
  const [socketCounter, setSocketCounter] = useState(12840);
  const [latencyMs, setLatencyMs] = useState(24);
  const [activeOplogEvents, setActiveOplogEvents] = useState<{ id: number; type: string; table: string }[]>([
    { id: 1, type: "INSERT", table: "users" },
    { id: 2, type: "UPDATE", table: "subscriptions" },
    { id: 3, type: "DELETE", table: "tokens" }
  ]);

  // --- NEW INTERACTIVE SIMULATOR STATES ---
  // A. Stripe Webhooks Simulator
  const [stripeLogs, setStripeLogs] = useState<any[]>([
    { id: "evt_948", type: "invoice.payment_succeeded", status: "200_OK", amount: "+$249.00", date: "Just now" },
    { id: "evt_731", type: "customer.subscription.created", status: "200_OK", amount: "-", date: "2m ago" }
  ]);
  const [mrrValue, setMrrValue] = useState(142500);
  const [dunningValue, setDunningValue] = useState(12480);
  const [stripeStatusMessage, setStripeStatusMessage] = useState<string>("Listening for secure webhook payload...");
  const [isStripeProcessing, setIsStripeProcessing] = useState<boolean>(false);

  // B. Foodzippy Multi-Tenant Portals Simulator
  const [foodzippyPortal, setFoodzippyPortal] = useState<"superadmin" | "admin" | "user" | "delivery">("superadmin");
  const [foodzippyDispatchStage, setFoodzippyDispatchStage] = useState<"created" | "preparing" | "dispatched" | "delivered">("preparing");
  const [foodzippyActiveClient, setFoodzippyActiveClient] = useState<string>("Aesthetic Diner B5");

  // C. Suvai Live Dispatch Coordinates and Logs
  const [suvaiActiveFranchise, setSuvaiActiveFranchise] = useState<string>("Suvai Town-Hall Franchise");
  const [suvaiDriverStatus, setSuvaiDriverStatus] = useState<string>("Online / Near Franchise");
  const [suvaiLogs, setSuvaiLogs] = useState<string[]>([
    "Suvai dispatch pipeline is authorized.",
    "Geo-query resolved: 3 active delivery boys online.",
    "Order #1209 assigned to Vignesh (Proximity match)"
  ]);

  // D. ParseEasy OCR Document Extractor
  const [parseDocType, setParseDocType] = useState<"resume" | "bill">("resume");
  const [parseState, setParseState] = useState<"idle" | "reading" | "gemini_schema" | "success">("idle");
  const [extractedData, setExtractedData] = useState<any>(null);

  // Synchronized random telemetry loop
  useEffect(() => {
    const interval = setInterval(() => {
      // Socket simulated activity
      setSocketCounter((prev) => prev + Math.floor(Math.random() * 5));
      setLatencyMs((prev) => Math.max(12, Math.min(48, prev + (Math.random() > 0.5 ? 2 : -2))));

      // Oplog additions
      setActiveOplogEvents((prev) => {
        const types = ["INSERT", "UPDATE", "DELETE", "REPLACE"];
        const tables = ["subscriptions", "billing_address", "webhooks", "sessions"];
        const newEvent = {
          id: Date.now(),
          type: types[Math.floor(Math.random() * types.length)],
          table: tables[Math.floor(Math.random() * tables.length)]
        };
        return [newEvent, ...prev.slice(0, 2)];
      });
    }, 2800);

    return () => clearInterval(interval);
  }, []);

  // Handler functions for simulations
  const handleStripeWebhookTrigger = (type: string) => {
    setIsStripeProcessing(true);
    setStripeStatusMessage(`POST /api/webhooks/stripe signature verification ongoing...`);

    setTimeout(() => {
      setIsStripeProcessing(false);
      const randomId = "evt_" + Math.floor(Math.random() * 900 + 100);
      let amt = "-";
      let msg = "";

      if (type === "invoice.payment_succeeded") {
        const generatedRev = Math.random() > 0.4 ? 149 : 249;
        setMrrValue(prev => prev + generatedRev);
        amt = `+$${generatedRev}.00`;
        msg = `Succeeded: Card charged ${amt}. Event persisted to Database.`;
      } else if (type === "charge.failed") {
        setDunningValue(prev => prev + 149);
        amt = "$149 (Dunning)";
        msg = `Alert: Payment failed. SMTP notification queued via Nodemailer.`;
      } else if (type === "customer.subscription.deleted") {
        setMrrValue(prev => Math.max(100000, prev - 199));
        amt = "-$199.00 (Churn)";
        msg = `Subscription deleted. Database tenant flags disabled accordingly.`;
      }

      setStripeStatusMessage(msg);
      setStripeLogs(prev => [
        { id: randomId, type, status: "200_OK", amount: amt, date: "Just now" },
        ...prev.slice(0, 1)
      ]);
    }, 900);
  };

  const handleParseDocument = () => {
    setParseState("reading");
    setExtractedData(null);

    setTimeout(() => {
      setParseState("gemini_schema");
      setTimeout(() => {
        setParseState("success");
        if (parseDocType === "resume") {
          setExtractedData({
            candidate: "Anantha S",
            score: "98% ATS Rating",
            designation: "Fullstack Developer",
            stack: ["MongoDB", "Express", "Angular", "Node.js"]
          });
        } else {
          setExtractedData({
            merchant: "Suvai Restaurant Corp",
            dateTime: "2026-06-10",
            total: "$85.50",
            tax: "$4.12",
            status: "Auto-Matched"
          });
        }
      }, 750);
    }, 600);
  };

  // System Simulator renderer for project displays
  const renderSystemSimulation = (projectId: string) => {
    switch (projectId) {
      case "foodzippy":
        return (
          <div className="w-full aspect-video bg-zinc-950 border border-zinc-850 rounded-xl p-3 text-left font-mono text-[10px] text-zinc-300 overflow-hidden flex flex-col justify-between">
            {/* Multi-portal Header tabs */}
            <div className="flex items-center justify-between border-b border-zinc-800 pb-1.5 flex-wrap gap-1">
              <span className="flex items-center gap-1 text-[8px] text-rose-500 font-bold uppercase tracking-wider">
                <Layers className="w-3 h-3 text-rose-500" /> FOODZIPPY HUB
              </span>
              <div className="flex gap-1">
                {(["superadmin", "admin", "delivery"] as const).map((r) => (
                  <button
                    key={r}
                    onClick={(e) => {
                      e.preventDefault();
                      setFoodzippyPortal(r);
                    }}
                    className={`px-1.5 py-0.5 rounded text-[7px] font-bold uppercase transition-all ${
                      foodzippyPortal === r 
                        ? "bg-rose-500 text-white" 
                        : "bg-zinc-900 text-zinc-500 hover:text-zinc-300 hover:bg-zinc-850 border border-zinc-800"
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            {/* Portal Viewports */}
            <AnimatePresence mode="wait">
              {foodzippyPortal === "superadmin" && (
                <motion.div 
                  key="superadmin"
                  initial={{ opacity: 0, y: 3 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="space-y-1 my-1 flex-1 flex flex-col justify-center text-[8px]"
                >
                  <div className="flex justify-between text-zinc-500">
                    <span>GLOBAL FRANCHISES:</span>
                    <span className="text-zinc-200">142 Activated</span>
                  </div>
                  <div className="flex justify-between text-zinc-500">
                    <span>SUPER-ADMIN COMMISSION:</span>
                    <span className="text-emerald-400 font-bold">18% Flat-Rate</span>
                  </div>
                  <div className="flex justify-between text-zinc-500">
                    <span>REAL-TIME REDIS RELAYS:</span>
                    <span className="text-sky-400">ACTIVE (340 sockets)</span>
                  </div>
                </motion.div>
              )}

              {foodzippyPortal === "admin" && (
                <motion.div 
                  key="admin"
                  initial={{ opacity: 0, y: 3 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="space-y-1.5 my-1 flex-1 flex flex-col justify-center text-[8px]"
                >
                  <div className="bg-zinc-900 p-1 rounded border border-zinc-800 flex justify-between">
                    <span className="text-zinc-400">⚡ Biryani Palace:</span>
                    <span className="text-emerald-400 font-bold uppercase">Online & Subscribed</span>
                  </div>
                  <div className="flex justify-between text-zinc-500 px-1">
                    <span>Payout Threshold:</span>
                    <span className="text-zinc-350">₹12,480.00 Accumulated</span>
                  </div>
                </motion.div>
              )}

              {foodzippyPortal === "delivery" && (
                <motion.div 
                  key="delivery"
                  initial={{ opacity: 0, y: 3 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="space-y-1.5 my-1 flex-1 flex flex-col justify-center text-[8px]"
                >
                  <div className="p-1 rounded bg-zinc-900 border border-zinc-805 flex items-center justify-between">
                    <div className="flex items-center gap-1 text-[8.5px] font-bold text-amber-400">
                      <Truck className="w-3 h-3 text-amber-500" />
                      <span>Rider ID: #R-802</span>
                    </div>
                    <span className="text-emerald-400 font-extrabold">₹3,400.00 Paid</span>
                  </div>
                  <div className="flex justify-between text-[7px] text-zinc-500 px-1">
                    <span>Tracking status:</span>
                    <span className="text-sky-400 px-1 bg-sky-950/40 rounded border border-sky-900">Push-Broadcast Active</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="text-[7.5px] text-zinc-500 border-t border-zinc-900 pt-1 flex items-center justify-between">
              <span>Multi-Tenant logical isolation: OK</span>
              <span className="text-rose-500 font-bold uppercase">Socket.io Broadcast</span>
            </div>
          </div>
        );

      case "suvai-app":
        return (
          <div className="w-full aspect-video bg-zinc-950 border border-zinc-850 rounded-xl p-3 text-left font-mono text-[10px] text-emerald-400 overflow-hidden flex flex-col justify-between">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-1 text-zinc-500 text-[8px]">
              <span className="flex items-center gap-1 text-emerald-500 font-bold uppercase tracking-wider">
                <Radio className="w-3 h-3 text-emerald-500 animate-pulse" /> SUVAI DISPATCHER
              </span>
              <span className="text-zinc-400">{suvaiActiveFranchise}</span>
            </div>

            {/* Live coordinating dispatch log feeds */}
            <div className="space-y-1 my-1 flex-1 justify-center flex flex-col">
              <div className="text-[7.5px] text-zinc-450 leading-tight space-y-0.5">
                {suvaiLogs.map((log, i) => (
                  <div key={i} className="flex gap-1.5 items-start">
                    <span className="text-emerald-600 font-bold">&gt;&gt;</span>
                    <span className="text-zinc-300 break-all">{log}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Test action trigger for dispatcher */}
            <div className="flex gap-1 py-1">
              <button
                onClick={(e) => {
                  e.preventDefault();
                  // Simulate new order dispatches
                  setSuvaiLogs(prev => [
                    `Suvai Alert: Order #${Math.floor(Math.random() * 8000 + 1000)} dispatched to local boy.`,
                    ...prev.slice(0, 1)
                  ]);
                }}
                className="w-full py-1 rounded bg-emerald-950 hover:bg-emerald-900 border border-emerald-800 font-bold text-emerald-400 text-[8px] uppercase tracking-wider transition-all cursor-pointer"
              >
                ⚡ Dispatch Test Order
              </button>
            </div>

            <div className="text-[7.5px] text-zinc-500 border-t border-zinc-900 pt-1 flex items-center justify-between">
              <span>ACTIVE ZONE COORDS: 8.7139, 78.1348</span>
              <span className="text-emerald-400">15 franchises</span>
            </div>
          </div>
        );

      case "parseeasy":
        return (
          <div className="w-full aspect-video bg-zinc-950 border border-zinc-850 rounded-xl p-3 text-left font-mono text-[9px] text-indigo-400 overflow-hidden flex flex-col justify-between">
            <div className="flex items-center justify-between border-b border-zinc-805 pb-1">
              <span className="flex items-center gap-1 text-indigo-400 font-bold uppercase tracking-wider text-[8px]">
                <FileText className="w-3 h-3 text-indigo-500" /> ParseEasy AI OCR
              </span>
              <div className="flex gap-1">
                {(["resume", "bill"] as const).map((t) => (
                  <button
                    key={t}
                    onClick={(e) => {
                      e.preventDefault();
                      setParseDocType(t);
                      setParseState("idle");
                      setExtractedData(null);
                    }}
                    className={`px-1 rounded text-[7px] font-bold uppercase transition-all ${
                      parseDocType === t 
                        ? "bg-indigo-600 text-white" 
                        : "bg-zinc-900 text-zinc-550 border border-zinc-800"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Simulated Parsing status display */}
            <div className="my-1.5 flex-1 flex flex-col justify-center text-[8.5px]">
              {parseState === "idle" && (
                <div className="text-center text-zinc-505 py-2">
                  <span className="block italic text-[8.2px] text-zinc-500">Ready to ingest document</span>
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      handleParseDocument();
                    }}
                    className="mt-1.5 px-2 py-1 rounded bg-indigo-950 hover:bg-indigo-900 border border-indigo-800 text-indigo-300 font-bold uppercase text-[7px] tracking-wider transition-all cursor-pointer"
                  >
                    🔍 Trigger AI Extraction Model
                  </button>
                </div>
              )}

              {parseState === "reading" && (
                <div className="space-y-1 animate-pulse py-2">
                  <span className="text-amber-400 flex items-center gap-1">
                    <RefreshCw className="w-2.5 h-2.5 animate-spin" /> Ingesting file stream...
                  </span>
                  <div className="w-full h-1 bg-zinc-800 rounded-full overflow-hidden">
                    <div className="w-[40%] h-full bg-amber-400" />
                  </div>
                </div>
              )}

              {parseState === "gemini_schema" && (
                <div className="space-y-1 animate-pulse py-2">
                  <span className="text-sky-400 flex items-center gap-1">
                    <Cpu className="w-2.5 h-2.5 animate-spin" /> Deep zero-shot Gemini schema maps mapping...
                  </span>
                  <div className="w-full h-1 bg-zinc-800 rounded-full overflow-hidden">
                    <div className="w-[80%] h-full bg-sky-400" />
                  </div>
                </div>
              )}

              {parseState === "success" && extractedData && (
                <div className="p-1 px-1.5 rounded bg-zinc-900/60 border border-zinc-805 space-y-1 font-mono text-[7px] text-zinc-350">
                  {parseDocType === "resume" ? (
                    <>
                      <div><span className="text-zinc-500">CANDIDATE:</span> {extractedData.candidate}</div>
                      <div><span className="text-zinc-500">RATING:</span> <span className="text-emerald-400 font-bold">{extractedData.score}</span></div>
                      <div><span className="text-zinc-500">SKILLS:</span> {extractedData.stack?.join(", ")}</div>
                    </>
                  ) : (
                    <>
                      <div><span className="text-zinc-500">MERCHANT:</span> {extractedData.merchant}</div>
                      <div><span className="text-zinc-500">TOTAL BILL:</span> <span className="text-emerald-400 font-bold">{extractedData.total}</span></div>
                      <div><span className="text-zinc-500">EXTRACTEDTAX:</span> {extractedData.tax} ({extractedData.status})</div>
                    </>
                  )}
                </div>
              )}
            </div>

            <div className="text-[7.5px] text-zinc-500 border-t border-zinc-900 pt-1 flex items-center justify-between">
              <span>OCR + Deep Schema Extraction</span>
              <span className="text-indigo-400 font-bold">Done in ~1.3s</span>
            </div>
          </div>
        );

      case "websocket-analytics":
        return (
          <div className="w-full aspect-video bg-zinc-900 border border-zinc-800 rounded-xl p-3 text-left font-mono text-[10px] text-sky-400 overflow-hidden flex flex-col justify-between">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-1.5 text-zinc-550">
              <span className="flex items-center gap-1"><Radio className="w-3 h-3 text-emerald-400 animate-pulse" /> CLUSTER_NODE_L4</span>
              <span>LIVE FEED</span>
            </div>
            
            {/* Mock Telemetry Wave */}
            <div className="flex items-end justify-between h-14 px-2 gap-0.5">
              {[25, 45, 12, 60, 35, 80, 50, 95, 40, 65, 30, 85, 20, 75, 45, 90, 10, 55].map((h, i) => (
                <motion.div
                  key={i}
                  animate={{ height: `${h}%` }}
                  transition={{ repeat: Infinity, repeatType: "reverse", duration: 1 + (i % 3) * 0.2 }}
                  className="w-full bg-gradient-to-t from-sky-600 to-cyan-400 rounded-t"
                />
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2 border-t border-zinc-800 pt-1.5 text-[9px]">
              <div>
                <span className="text-zinc-500">INGEST_RATE:</span>
                <span className="text-zinc-100 block font-bold">{socketCounter.toLocaleString()} msg/sec</span>
              </div>
              <div className="text-right">
                <span className="text-zinc-500">PING_SPEED:</span>
                <span className="text-emerald-400 block font-bold">{latencyMs} ms latency</span>
              </div>
            </div>
          </div>
        );

      case "stripe-analytics":
        return (
          <div className="w-full aspect-video bg-zinc-950 border border-zinc-850 rounded-xl p-3 text-left font-mono text-[10px] text-indigo-400 overflow-hidden flex flex-col justify-between">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-1.5 text-zinc-500">
              <span className="flex items-center gap-1"><CreditCard className="w-3 h-3 text-sky-400 animate-pulse" /> stripe_hooks_aggregator.ts</span>
              <span className="text-[7.5px] bg-emerald-950 text-emerald-400 px-1 rounded uppercase font-bold border border-emerald-800 flex items-center gap-1">
                <ShieldCheck className="w-2.5 h-2.5" /> IDEMPOTENCY_OK
              </span>
            </div>

            {/* Dynamic simulated Revenue logs */}
            <div className="space-y-1 flex-1 py-1 text-[8px] flex flex-col justify-center">
              <div className="flex justify-between items-center text-zinc-400">
                <span>Active MRR Buffer:</span>
                <span className="text-zinc-100 font-bold">${mrrValue.toLocaleString()}.00</span>
              </div>
              <div className="flex justify-between items-center text-zinc-400">
                <span>Dunning Recovery Rate:</span>
                <span className="text-emerald-400 font-bold">+${dunningValue.toLocaleString()}.00</span>
              </div>
              
              {/* Webhook Status output */}
              <div className="p-1 px-1.5 mt-1 bg-zinc-900 rounded border border-zinc-805 text-zinc-350 text-[7px] text-center italic">
                {stripeStatusMessage}
              </div>
            </div>

            {/* Interactive Webhook trigger buttons inside the mock frame */}
            <div className="grid grid-cols-3 gap-1 py-1">
              <button
                onClick={(e) => {
                  e.preventDefault();
                  handleStripeWebhookTrigger("invoice.payment_succeeded");
                }}
                disabled={isStripeProcessing}
                className="py-1 rounded bg-zinc-900 border border-zinc-800 hover:border-emerald-500 hover:text-emerald-400 text-zinc-400 font-bold text-[7px] uppercase tracking-wider transition-all disabled:opacity-50 cursor-pointer"
              >
                📥 succ_pay
              </button>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  handleStripeWebhookTrigger("charge.failed");
                }}
                disabled={isStripeProcessing}
                className="py-1 rounded bg-zinc-900 border border-zinc-800 hover:border-red-500 hover:text-red-405 text-zinc-400 font-bold text-[7px] uppercase tracking-wider transition-all disabled:opacity-50 cursor-pointer"
              >
                ⚠️ fail_chg
              </button>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  handleStripeWebhookTrigger("customer.subscription.deleted");
                }}
                disabled={isStripeProcessing}
                className="py-1 rounded bg-zinc-900 border border-zinc-800 hover:border-amber-500 hover:text-amber-400 text-zinc-400 font-bold text-[7px] uppercase tracking-wider transition-all disabled:opacity-50 cursor-pointer"
              >
                💔 churn_sub
              </button>
            </div>

            <div className="flex items-center justify-between text-[7px] text-zinc-550 pt-1.5 border-t border-zinc-900">
              <span>Webhooks Queue: Active // Blocked=0</span>
              <span className="text-sky-400 font-bold">200_OK Handshake</span>
            </div>
          </div>
        );

      case "jwt-auth":
        return (
          <div className="w-full aspect-video bg-black border border-zinc-900 rounded-xl p-3 text-left font-mono text-[9px] text-zinc-300 overflow-hidden flex flex-col justify-between">
            <div className="flex items-center justify-between border-b border-zinc-850 pb-1.5 text-zinc-555 text-[8px]">
              <span className="flex items-center gap-1 text-red-400"><Cpu className="w-3 h-3" /> SECURITY_MIDDLEWARE</span>
              <span>VERIFICATION</span>
            </div>

            {/* Simulated Handshake */}
            <div className="space-y-1 py-1 text-[8px]">
              <div className="flex justify-between">
                <span className="text-zinc-500">&gt; Headers:</span>
                <span className="text-zinc-200">"Authorization": "Bearer jwt_pk_..."</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">&gt; Signature:</span>
                <span className="text-amber-500">SHA256_RSA verified [OK]</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">&gt; Revocation check:</span>
                <span className="text-emerald-400 bg-emerald-950/40 px-1 rounded border border-emerald-800 font-mono">NOT_REVOKED</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">&gt; Storage context:</span>
                <span className="text-sky-402">HTTPOnly Secured</span>
              </div>
            </div>

            <div className="bg-zinc-900/60 p-1 rounded-sm border border-zinc-800 text-[8px] flex items-center justify-between text-zinc-400">
              <span>Auth Handshake delay:</span>
              <span className="text-emerald-400 font-bold">&lt;1.82 ms</span>
            </div>
          </div>
        );

      case "change-streams-sync":
        return (
          <div className="w-full aspect-video bg-zinc-900 border border-zinc-800 rounded-xl p-3 text-left font-mono text-[9px] text-purple-400 overflow-hidden flex flex-col justify-between">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-1 text-zinc-500">
              <span className="flex items-center gap-1 text-purple-400"><Database className="w-3 h-3" /> oplog_watcher_runner</span>
              <span className="text-amber-400 animate-pulse">STREAM_ACTIVE</span>
            </div>

            {/* streaming event log */}
            <div className="space-y-1 my-1">
              {activeOplogEvents.map((ev) => (
                <div key={ev.id} className="flex items-center justify-between py-0.5 border-b border-zinc-850 last:border-0">
                  <span className={`px-1 rounded text-[8px] uppercase tracking-wide font-bold ${
                    ev.type === "INSERT" ? "bg-emerald-950 text-emerald-400 border border-emerald-800" :
                    ev.type === "UPDATE" ? "bg-sky-950 text-sky-400 border border-sky-800" : "bg-red-950 text-red-400 border border-red-805"
                  }`}>
                    {ev.type}
                  </span>
                  <span className="text-zinc-200">db.collections.{ev.table}</span>
                  <span className="text-zinc-505 text-[7px]">{ev.id.toString().slice(-4)}ms</span>
                </div>
              ))}
            </div>

            <div className="text-[8px] text-zinc-550 border-t border-zinc-800 pt-1 flex items-center justify-between">
              <span>STREAM LAG: 280ms</span>
              <span>BUFFER: REDIS_STREAMS</span>
            </div>
          </div>
        );

      case "angular-billing-portal":
      default:
        return (
          <div className="w-full aspect-video bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-850 rounded-xl p-3 text-left font-mono text-[9px] text-zinc-700 dark:text-zinc-400 overflow-hidden flex flex-col justify-between">
            <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-850 pb-1.5 text-zinc-500">
              <span className="flex items-center gap-1 text-sky-500 font-bold">&lt;billing-form.component&gt;</span>
              <span>Lighthouse: 100</span>
            </div>

            <div className="space-y-1.5 my-2">
              <div className="p-1 px-1.5 rounded bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-805 flex items-center justify-between text-[8px]">
                <span className="text-zinc-850 dark:text-zinc-200 font-bold">Stripe Plan Tier:</span>
                <span className="text-emerald-555 font-extrabold uppercase">Growth_Annual_99</span>
              </div>
              <div className="p-1 px-1.5 rounded bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-805 flex items-center justify-between text-[8px]">
                <span className="text-zinc-850 dark:text-zinc-200 font-bold">Payment Protection:</span>
                <span className="text-sky-505 font-semibold font-mono">TLS_Signature_Ok</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[7px] text-zinc-400">
              <span>RxJS State: Sync</span>
              <span className="text-amber-500">Type safe: Standalone=True</span>
            </div>
          </div>
        );
    }
  };

  return (
    <section 
      id="projects"
      className="py-24 bg-white dark:bg-zinc-950 border-t border-zinc-200/50 dark:border-zinc-900 transition-colors duration-300 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-left max-w-3xl mb-16 space-y-3.5">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-sky-600 dark:text-amber-400 font-mono">
            <span>03 // Showcase</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Production-Grade Implementations
          </h2>
          <div className="h-1 w-12 bg-sky-600 dark:bg-amber-400 rounded" />
          <p className="text-zinc-550 dark:text-zinc-400 text-sm max-w-xl">
            A meticulous assembly of specialized portals, pipelines, and authorization fabrics built with high performance and recruiter review in mind.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 items-stretch">
          {projectsData.map((project) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="p-6 rounded-2xl bg-white dark:bg-zinc-900/60 border border-neutral-200/50 dark:border-zinc-850 shadow-md hover:shadow-xl transition-all flex flex-col justify-between relative text-left group"
            >
              
              {/* Highlight bar with project's specific coloring */}
              <div className={`absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r ${project.displayColor} rounded-t-2xl`} />

              <div className="space-y-5">
                {/* Visual Emulator Display Area representing a real system */}
                <div className="pt-2">
                  {renderSystemSimulation(project.id)}
                </div>

                {/* Project Identity */}
                <div className="space-y-1 pt-1">
                  <h3 className="text-lg font-bold tracking-tight text-zinc-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-amber-400 transition-colors">
                    {project.title}
                  </h3>
                  {project.highlightMetrics && (
                    <div className="inline-flex items-center gap-1 bg-amber-50 dark:bg-amber-950/20 border border-amber-200/40 dark:border-amber-800/20 rounded px-2 py-0.5 text-[10px] text-amber-700 dark:text-amber-300 font-medium tracking-wide">
                      <Sparkles className="w-3 h-3" />
                      <span>{project.highlightMetrics}</span>
                    </div>
                  )}
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-zinc-550 dark:text-zinc-400 leading-relaxed font-sans">
                  {project.description}
                </p>

                {/* Deep System Specs details */}
                <div className="p-3 bg-neutral-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-900 rounded-xl space-y-2.5">
                  <div className="text-[11px] font-sans">
                    <span className="font-bold text-zinc-700 dark:text-zinc-300 uppercase block tracking-wider text-[9px] mb-0.5">Architecture:</span>
                    <span className="text-zinc-500 dark:text-zinc-450 leading-relaxed block">{project.architecture}</span>
                  </div>
                  <div className="text-[11px] font-sans border-t border-zinc-200/30 dark:border-zinc-800/30 pt-2">
                    <span className="font-bold text-zinc-700 dark:text-zinc-300 uppercase block tracking-wider text-[9px] mb-0.5">Business KPI Impact:</span>
                    <span className="text-zinc-650 dark:text-zinc-400 font-medium leading-relaxed block">{project.businessImpact}</span>
                  </div>
                </div>

                {/* Technology Tags */}
                <div className="flex flex-wrap gap-1.5 pt-1.5">
                  {project.techStack.map((tech) => (
                    <span 
                      key={tech} 
                      className="px-2 py-1 text-[10px] font-bold tracking-wider font-mono uppercase bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-402 rounded border border-zinc-200/30 dark:border-zinc-700/30"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer Coordinate Action buttons */}
              <div className="flex items-center gap-3 pt-6 mt-6 border-t border-zinc-100 dark:border-zinc-850">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-1.5 text-xs font-bold text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors py-1 cursor-pointer"
                >
                  <Github className="w-4 h-4 opacity-75" />
                  <span>GitHub Source</span>
                </a>
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-1 text-xs font-bold text-sky-650 dark:text-amber-400 hover:underline transition-colors py-1 ml-auto cursor-pointer"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Live Demo Link</span>
                </a>
              </div>

            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
}
