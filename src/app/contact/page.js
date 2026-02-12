"use client";

import { useState } from "react";

export const dynamic = "force-static";

export default function ContactPage() {
  return (
    <main className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen flex flex-col justify-center">
      <header className="mb-12 md:mb-16 text-center max-w-3xl mx-auto">
        <span className="text-primary font-bold uppercase tracking-widest text-xs mb-4 block">
          Collaboration Hub
        </span>
        <h1 className="text-5xl md:text-7xl font-bold text-slate-900 dark:text-white mb-6 leading-tight">
          Ready to build <br />
          <span className="text-primary relative inline-block">
            something real?
            <svg
              className="absolute w-full h-3 -bottom-1 left-0 text-primary opacity-30"
              preserveAspectRatio="none"
              viewBox="0 0 100 10"
            >
              <path
                d="M0 5 Q 50 10 100 5"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
              ></path>
            </svg>
          </span>
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl mx-auto">
          Whether it&apos;s a data pipeline overhaul, a custom analytics
          dashboard, or just a friendly chat about the modern data stack.
        </p>
      </header>

      <div className="bento-grid max-w-6xl mx-auto w-full">
        {/* Contact Form */}
        <ContactForm />

        {/* Schedule a Call */}
        <a
          href="mailto:datdino.data@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
          className="card-schedule bg-white dark:bg-neutral-surface-dark rounded-2xl p-8 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.05)] border border-slate-100 dark:border-slate-800 hover:shadow-[0_20px_50px_-12px_rgba(255,94,0,0.15)] transition-all duration-300 group flex flex-col justify-between cursor-pointer no-underline"
        >
          <div>
            <div className="w-12 h-12 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center mb-6 text-blue-600 dark:text-blue-400 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
              <span className="material-symbols-outlined text-2xl">
                calendar_month
              </span>
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
              Schedule a Call
            </h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">
              Skip the email tag. Pick a time slot that works for you directly
              on my calendar.
            </p>
          </div>
          <div className="mt-auto">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 dark:bg-background-dark border border-slate-100 dark:border-slate-700 group-hover:border-primary/20 transition-colors">
              <div className="flex -space-x-2">
                <div className="w-8 h-8 rounded-full bg-slate-200 border-2 border-white dark:border-slate-800 flex items-center justify-center text-[10px] font-bold text-slate-600">
                  You
                </div>
                <div className="w-8 h-8 rounded-full bg-primary text-white border-2 border-white dark:border-slate-800 flex items-center justify-center text-[10px] font-bold">
                  DP
                </div>
              </div>
              <div className="text-xs font-medium text-slate-600 dark:text-slate-300">
                30 min intro call
              </div>
              <span className="material-symbols-outlined text-sm ml-auto text-slate-400 group-hover:text-primary">
                arrow_forward_ios
              </span>
            </div>
          </div>
        </a>

        {/* Status & Social Links */}
        <div className="card-status bg-slate-900 dark:bg-neutral-surface-dark rounded-2xl p-8 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.05)] border border-slate-800 relative overflow-hidden flex flex-col justify-between">
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/20 rounded-full blur-2xl"></div>
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
              </div>
              <span className="text-green-400 font-bold text-xs uppercase tracking-wider">
                Available for work
              </span>
            </div>
            <LiveClock />
            <p className="text-slate-400 text-sm">Ho Chi Minh City, Vietnam (GMT+7)</p>
          </div>
          <div className="mt-8 pt-6 border-t border-slate-800">
            <p className="text-slate-300 text-sm mb-3 font-medium">
              Connect directly
            </p>
            <div className="flex gap-3 flex-wrap">
              {/* Email - Real mailto: link */}
              <a
                className="h-10 rounded-full bg-white/5 hover:bg-primary hover:text-white text-slate-400 flex items-center justify-center transition-all px-4 gap-2"
                href="mailto:datdino.data@gmail.com"
                title="Send Email"
              >
                <span className="material-symbols-outlined text-lg">mail</span>
                <span className="text-xs font-bold">Email</span>
              </a>
              {/* LinkedIn - Real link */}
              <a
                className="h-10 rounded-full bg-white/5 hover:bg-primary hover:text-white text-slate-400 flex items-center justify-center transition-all px-4 gap-2"
                href="https://linkedin.com/in/tdp-uit/"
                target="_blank"
                rel="noopener noreferrer"
                title="LinkedIn Profile"
              >
                <span className="text-sm font-bold">in</span>
                <span className="text-xs font-bold">LinkedIn</span>
              </a>
              {/* Facebook Messenger - Real link */}
              <a
                className="h-10 rounded-full bg-white/5 hover:bg-primary hover:text-white text-slate-400 flex items-center justify-center transition-all px-4 gap-2"
                href="https://m.me/thanhdatpham.uit"
                target="_blank"
                rel="noopener noreferrer"
                title="Facebook Messenger"
              >
                <span className="material-symbols-outlined text-lg">chat</span>
                <span className="text-xs font-bold">Messenger</span>
              </a>
              {/* GitHub */}
              <a
                className="h-10 rounded-full bg-white/5 hover:bg-primary hover:text-white text-slate-400 flex items-center justify-center transition-all px-4 gap-2"
                href="https://github.com/dinopham"
                target="_blank"
                rel="noopener noreferrer"
                title="GitHub"
              >
                <span className="text-sm font-bold">Gh</span>
                <span className="text-xs font-bold">GitHub</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

function ContactForm() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "Project Inquiry",
    message: "",
  });
  const [status, setStatus] = useState("idle"); // idle, sending, sent, error

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Option 1: Direct mailto (always works, no backend needed)
    const mailtoLink = `mailto:datdino.data@gmail.com?subject=${encodeURIComponent(
      `[Portfolio] ${formState.subject} from ${formState.name}`
    )}&body=${encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\nTopic: ${formState.subject}\n\n${formState.message}`
    )}`;
    window.location.href = mailtoLink;
    setStatus("sent");

    // Option 2: Formspree (uncomment below and set your Formspree form ID)
    // setStatus("sending");
    // try {
    //   const response = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
    //     method: "POST",
    //     headers: { "Content-Type": "application/json" },
    //     body: JSON.stringify({
    //       name: formState.name,
    //       email: formState.email,
    //       subject: formState.subject,
    //       message: formState.message,
    //     }),
    //   });
    //   if (response.ok) {
    //     setStatus("sent");
    //     setFormState({ name: "", email: "", subject: "Project Inquiry", message: "" });
    //   } else {
    //     setStatus("error");
    //   }
    // } catch {
    //   setStatus("error");
    // }
  };

  return (
    <div className="card-form bg-white dark:bg-neutral-surface-dark rounded-2xl p-8 md:p-10 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.05)] border border-slate-100 dark:border-slate-800 relative overflow-hidden group">
      <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
        <span className="material-symbols-outlined text-9xl text-slate-300 dark:text-slate-600 transform rotate-12">
          mail
        </span>
      </div>
      <div className="relative z-10 h-full flex flex-col">
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
            Quick Message
          </h3>
          <p className="text-slate-500 dark:text-slate-400">
            Drop the details here. I usually respond within 24 hours.
          </p>
        </div>
        <form
          onSubmit={handleSubmit}
          className="space-y-6 flex-grow flex flex-col justify-center"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label
                className="block text-sm font-semibold text-slate-700 dark:text-slate-300"
                htmlFor="name"
              >
                Name
              </label>
              <input
                className="w-full px-4 py-3 rounded-lg bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-slate-700 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                id="name"
                placeholder="Jane Doe"
                type="text"
                required
                value={formState.name}
                onChange={(e) =>
                  setFormState({ ...formState, name: e.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <label
                className="block text-sm font-semibold text-slate-700 dark:text-slate-300"
                htmlFor="email"
              >
                Email
              </label>
              <input
                className="w-full px-4 py-3 rounded-lg bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-slate-700 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                id="email"
                placeholder="jane@company.com"
                type="email"
                required
                value={formState.email}
                onChange={(e) =>
                  setFormState({ ...formState, email: e.target.value })
                }
              />
            </div>
          </div>
          <div className="space-y-2">
            <label
              className="block text-sm font-semibold text-slate-700 dark:text-slate-300"
              htmlFor="subject"
            >
              Topic
            </label>
            <select
              className="w-full px-4 py-3 rounded-lg bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-slate-700 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all appearance-none cursor-pointer"
              id="subject"
              value={formState.subject}
              onChange={(e) =>
                setFormState({ ...formState, subject: e.target.value })
              }
            >
              <option>Project Inquiry</option>
              <option>Consultation</option>
              <option>Speaking Opportunity</option>
              <option>Just saying hi</option>
            </select>
          </div>
          <div className="space-y-2 flex-grow">
            <label
              className="block text-sm font-semibold text-slate-700 dark:text-slate-300"
              htmlFor="message"
            >
              Message
            </label>
            <textarea
              className="w-full px-4 py-3 rounded-lg bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-slate-700 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
              id="message"
              placeholder="Tell me a bit about what you're building..."
              rows="4"
              required
              value={formState.message}
              onChange={(e) =>
                setFormState({ ...formState, message: e.target.value })
              }
            ></textarea>
          </div>
          <div className="pt-2">
            <button
              type="submit"
              disabled={status === "sending"}
              className="group w-full md:w-auto px-8 py-3.5 bg-primary hover:bg-primary-dark text-white rounded-lg font-bold shadow-lg shadow-primary/30 transition-all flex items-center justify-center gap-2 transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {status === "sending" ? (
                "Sending..."
              ) : status === "sent" ? (
                <>
                  <span className="material-symbols-outlined text-lg">
                    check_circle
                  </span>
                  Opened in Mail Client
                </>
              ) : (
                <>
                  Send Message
                  <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">
                    send
                  </span>
                </>
              )}
            </button>
            {status === "error" && (
              <p className="text-red-500 text-sm mt-2">
                Something went wrong. Please try emailing directly.
              </p>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

function LiveClock() {
  const [time, setTime] = useState(
    new Date().toLocaleTimeString("en-US", {
      timeZone: "Asia/Ho_Chi_Minh",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    })
  );

  // Update time every minute
  if (typeof window !== "undefined") {
    setTimeout(() => {
      setTime(
        new Date().toLocaleTimeString("en-US", {
          timeZone: "Asia/Ho_Chi_Minh",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        })
      );
    }, 60000);
  }

  const [hours, period] = time.split(" ");

  return (
    <h3 className="text-3xl font-bold text-white mb-1">
      {hours}{" "}
      <span className="text-lg font-normal text-slate-400">{period}</span>
    </h3>
  );
}
