"use client";

import { useState } from "react";
import AppShell from "@/components/layout/AppShell";

interface Message {
  id: number;
  role: "user" | "assistant";
  content: string;
  time: string;
  toolCalls?: { name: string; status: string; detail: string }[];
  isVoice?: boolean;
}

const demoMessages: Message[] = [
  {
    id: 1,
    role: "assistant",
    content: "Hello! I'm Angelina, your AI operating system. I can help you manage emails, calendar, tasks, CRM, and more. How can I help you today?",
    time: "2:30 PM",
  },
  {
    id: 2,
    role: "user",
    content: "Check my email and summarize anything important from today.",
    time: "2:31 PM",
  },
  {
    id: 3,
    role: "assistant",
    content: "I've scanned your inbox. Here are 3 important emails from today:",
    time: "2:32 PM",
    toolCalls: [
      { name: "Gmail: Read Inbox", status: "completed", detail: "Found 3 priority messages" },
    ],
  },
  {
    id: 4,
    role: "assistant",
    content: "Would you like me to draft responses to any of these, or create follow-up tasks in ClickUp?",
    time: "2:32 PM",
    isVoice: true,
  },
  {
    id: 5,
    role: "user",
    content: "Yes, create a ClickUp task for the client meeting reschedule and draft a confirmation reply.",
    time: "2:33 PM",
  },
  {
    id: 6,
    role: "assistant",
    content: "Done! I've created the ClickUp task and drafted the email. Here's what I did:",
    time: "2:34 PM",
    toolCalls: [
      { name: "ClickUp: Create Task", status: "completed", detail: '"Client Meeting Reschedule" in Sprint Board' },
      { name: "Gmail: Draft Email", status: "completed", detail: "Confirmation reply to Sarah Chen" },
      { name: "Calendar: Update Event", status: "pending_approval", detail: "Move to Tomorrow 3 PM — Needs approval" },
    ],
  },
];

const quickActions = [
  { icon: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z", label: "Check Email" },
  { icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4", label: "Tasks" },
  { icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z", label: "Calendar" },
  { icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z", label: "Costs" },
  { icon: "M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z", label: "Analytics" },
  { icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z", label: "Documents" },
];

const activityItems = [
  { icon: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z", label: "Email Checked", detail: "Found 3 important messages", time: "2m ago", color: "from-cyan-glow to-cyan-teal" },
  { icon: "M5 13l4 4L19 7", label: "Task Completed", detail: "Weekly report submitted", time: "15m ago", color: "from-success to-emerald-600" },
  { icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z", label: "Meeting Reminder", detail: "Team sync at 3:00 PM", time: "1h ago", color: "from-warning to-amber-600" },
  { icon: "M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z", label: "Analytics Update", detail: "Monthly metrics ready", time: "2h ago", color: "from-cyan-glow to-cyan-teal" },
  { icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z", label: "Document Shared", detail: "Q4 Strategy.pdf", time: "3h ago", color: "from-purple-500 to-purple-600" },
  { icon: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z", label: "System Alert", detail: "Server maintenance scheduled", time: "5h ago", color: "from-error to-red-600" },
];

export default function CommandCenter() {
  const [input, setInput] = useState("");
  const [showActivity, setShowActivity] = useState(true);

  return (
    <AppShell>
      <div className="flex h-[calc(100vh-4rem)]">
        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4">
            {demoMessages.map((msg) => (
              <div key={msg.id} className={`flex items-start gap-3 animate-fade-in ${msg.role === "user" ? "justify-end" : ""}`}>
                {msg.role === "assistant" && (
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-glow to-cyan-teal flex items-center justify-center border-2 avatar-glow shrink-0" style={{ borderColor: "rgba(0, 200, 232, 0.3)" }}>
                    <svg className="w-4 h-4 text-deep-space" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                    </svg>
                  </div>
                )}
                <div className={`flex flex-col ${msg.role === "user" ? "items-end" : ""} max-w-[70%]`}>
                  <div className={`px-4 py-3 ${
                    msg.role === "user"
                      ? "rounded-2xl rounded-tr-sm border border-cyan-glow/20"
                      : "bg-charcoal border border-steel-dark rounded-2xl rounded-tl-sm"
                  }`} style={msg.role === "user" ? { background: "linear-gradient(135deg, #1e1e24 0%, #141418 100%)" } : undefined}>
                    {msg.isVoice && (
                      <div className="flex items-center gap-4 mb-2">
                        <div className="flex gap-0.5">
                          {[...Array(8)].map((_, i) => (
                            <div key={i} className="voice-bar w-1 bg-gradient-to-t from-cyan-glow to-cyan-teal rounded-full" />
                          ))}
                        </div>
                        <span className="text-sm text-cyan-glow">Speaking...</span>
                      </div>
                    )}
                    <p className="text-[15px] leading-relaxed">{msg.content}</p>
                    {msg.toolCalls && (
                      <div className="mt-3 space-y-2">
                        {msg.toolCalls.map((tool, i) => (
                          <div key={i} className="bg-gunmetal rounded-lg p-3 border border-steel-dark">
                            <div className="flex items-center justify-between mb-1">
                              <div className="flex items-center gap-2">
                                <div className={`w-2 h-2 rounded-full ${
                                  tool.status === "completed" ? "bg-success" : "bg-warning"
                                }`} style={{ boxShadow: tool.status === "completed" ? "0 0 6px rgba(0, 232, 140, 0.5)" : "0 0 6px rgba(232, 168, 0, 0.5)" }} />
                                <span className="font-medium text-sm text-cyan-glow">{tool.name}</span>
                              </div>
                              <span className={`text-xs px-2 py-0.5 rounded-full ${
                                tool.status === "completed"
                                  ? "bg-success/10 text-success"
                                  : "bg-warning/10 text-warning"
                              }`}>
                                {tool.status === "completed" ? "Done" : "Needs Approval"}
                              </span>
                            </div>
                            <p className="text-xs text-text-secondary">{tool.detail}</p>
                            {tool.status === "pending_approval" && (
                              <div className="flex gap-2 mt-2">
                                <button className="px-3 py-1 text-xs font-medium bg-cyan-glow text-deep-space rounded-lg hover:bg-cyan-teal transition-all">
                                  Approve
                                </button>
                                <button className="px-3 py-1 text-xs font-medium bg-steel-dark text-text-secondary rounded-lg hover:bg-steel-mid transition-all">
                                  Reject
                                </button>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  <span className={`text-xs text-text-muted mt-1 ${msg.role === "user" ? "mr-2" : "ml-2"}`}>{msg.time}</span>
                </div>
                {msg.role === "user" && (
                  <div className="w-8 h-8 rounded-full bg-steel-mid flex items-center justify-center shrink-0">
                    <svg className="w-4 h-4 text-cyan-glow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                )}
              </div>
            ))}

            {/* Typing indicator */}
            <div className="flex items-start gap-3 animate-fade-in">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-glow to-cyan-teal flex items-center justify-center border-2 avatar-glow shrink-0" style={{ borderColor: "rgba(0, 200, 232, 0.3)" }}>
                <svg className="w-4 h-4 text-deep-space" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
              </div>
              <div className="bg-charcoal border border-steel-dark rounded-2xl rounded-tl-sm px-4 py-3">
                <div className="flex items-center gap-2">
                  <div className="typing-dot w-2 h-2 rounded-full bg-cyan-glow" />
                  <div className="typing-dot w-2 h-2 rounded-full bg-cyan-glow" />
                  <div className="typing-dot w-2 h-2 rounded-full bg-cyan-glow" />
                  <span className="text-sm text-text-secondary italic ml-2">Thinking...</span>
                </div>
              </div>
            </div>
          </div>

          {/* Input Area */}
          <div className="border-t border-steel-dark" style={{ background: "linear-gradient(to top, #0a0a0f 0%, transparent 100%)" }}>
            <div className="px-6 pt-4 pb-6">
              <div className="flex items-end gap-3 mb-3">
                <div className="flex-1 relative">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type a message or speak..."
                    className="w-full h-12 bg-charcoal border border-steel-dark rounded-full px-5 pl-12 text-base text-text-primary placeholder-text-muted focus:border-cyan-glow/40 focus:ring-0 focus:outline-none transition-all"
                  />
                  <button className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted hover:text-cyan-glow transition-all">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                    </svg>
                  </button>
                </div>
                <button className="w-14 h-14 bg-gunmetal rounded-full flex items-center justify-center border-2 glow-medium hover:glow-strong transition-all shrink-0" style={{ borderColor: "rgba(0, 200, 232, 0.3)" }}>
                  <svg className="w-6 h-6 text-cyan-glow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                  </svg>
                </button>
              </div>

              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {quickActions.map((action) => (
                  <button key={action.label} className="bg-gunmetal border border-steel-dark rounded-full px-3 py-1.5 text-xs text-text-secondary whitespace-nowrap transition-all flex items-center gap-2 shrink-0 hover:border-cyan-glow/30 hover:text-cyan-glow">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={action.icon} />
                    </svg>
                    <span>{action.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Activity Panel */}
        {showActivity && (
          <aside className="w-80 bg-charcoal border-l border-steel-dark overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-orbitron text-lg font-semibold">Activity Feed</h2>
                <button
                  onClick={() => setShowActivity(false)}
                  className="w-8 h-8 bg-gunmetal rounded-lg flex items-center justify-center hover:bg-steel-mid transition-all"
                >
                  <svg className="w-4 h-4 text-cyan-glow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="space-y-3">
                {activityItems.map((item, i) => (
                  <div key={i} className="bg-gunmetal rounded-lg p-4 border border-steel-dark transition-all cursor-pointer hover:bg-steel-dark/50">
                    <div className="flex items-start gap-3">
                      <div className={`w-10 h-10 bg-gradient-to-br ${item.color} rounded-lg flex items-center justify-center shrink-0 glow-soft`}>
                        <svg className="w-5 h-5 text-deep-space" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                        </svg>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-semibold text-sm">{item.label}</span>
                          <span className="text-xs text-text-muted">{item.time}</span>
                        </div>
                        <p className="text-xs text-text-secondary">{item.detail}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick Stats */}
              <div className="mt-8">
                <h3 className="font-orbitron text-sm font-semibold text-cyan-glow mb-4">Quick Stats</h3>
                <div className="space-y-3">
                  <div className="bg-gunmetal rounded-lg p-4 border border-steel-dark">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-text-secondary">Tasks Today</span>
                      <span className="text-lg font-bold text-cyan-glow">8/12</span>
                    </div>
                    <div className="w-full h-1.5 bg-steel-dark rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-cyan-glow to-cyan-teal rounded-full" style={{ width: "67%", boxShadow: "0 0 8px rgba(0, 200, 232, 0.4)" }} />
                    </div>
                  </div>
                  <div className="bg-gunmetal rounded-lg p-4 border border-steel-dark">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-text-secondary">Unread Messages</span>
                      <span className="text-lg font-bold text-cyan-glow">23</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-text-muted">
                      <svg className="w-3 h-3 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" /></svg>
                      <span>+5 from yesterday</span>
                    </div>
                  </div>
                  <div className="bg-gunmetal rounded-lg p-4 border border-steel-dark">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-text-secondary">API Cost Today</span>
                      <span className="text-lg font-bold text-cyan-glow">$0.42</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-text-muted">
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                      <span>Budget: $5.00/day</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        )}
      </div>
    </AppShell>
  );
}
