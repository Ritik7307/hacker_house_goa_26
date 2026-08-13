"use client";

import React, { useState, useRef, useEffect } from "react";
import { getBuilderTitleForRole } from "../lib/builderTitles";

export default function Generator() {
  const [photo, setPhoto] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [title, setTitle] = useState("THE BUILDER");
  const [isHovering, setIsHovering] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Update title when role changes
  useEffect(() => {
    setTitle(getBuilderTitleForRole(role));
  }, [role]);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setPhoto(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  useEffect(() => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Reset state to avoid carryover from previous renders
    ctx.setLineDash([]);
    ctx.shadowBlur = 0;
    ctx.shadowColor = "transparent";

    // Draw background
    const bgImg = new Image();
    bgImg.onload = () => {
      // Force a consistent 1080x1350 canvas resolution so pixel coordinates are always correct
      // (This fixes the issue where a high-res background makes the photo placeholder too small)
      canvas.width = 1080;
      canvas.height = 1350;

      // Clear canvas before drawing
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(bgImg, 0, 0, canvas.width, canvas.height);

      // Fill the entire white box (covering bottle, cup, and text)
      const photoWidth = 460; // Reduced width by 20px on each side (was 500)
      const photoHeight = 495;
      const photoX = canvas.width - photoWidth - 60; // Keeps it horizontally centered with the new width
      const photoY = canvas.height - photoHeight - 75;
      const photoRadius = 50;

      const drawEverythingElse = () => {
        // Draw photo placeholder or uploaded photo
        if (photo) {
          const img = new Image();
          img.onload = () => {
            const scale = Math.max(photoWidth / img.width, photoHeight / img.height);
            const x = (photoWidth / 2) - (img.width / 2) * scale;
            const y = (photoHeight / 2) - (img.height / 2) * scale;

            ctx.save();
            ctx.shadowColor = "rgba(0,0,0,0.4)";
            ctx.shadowBlur = 50;
            ctx.shadowOffsetY = 25;
            ctx.beginPath();
            ctx.roundRect(photoX, photoY, photoWidth, photoHeight, photoRadius);
            ctx.fillStyle = "#fff";
            ctx.fill();

            ctx.shadowColor = "transparent";
            ctx.clip();
            ctx.drawImage(img, photoX + x, photoY + y, img.width * scale, img.height * scale);
            ctx.restore();

            // Removed white stroke so it blends seamlessly with the background edge

            drawText(ctx);
          };
          img.src = photo;
        } else {
          ctx.save();
          ctx.shadowColor = "rgba(0,0,0,0.15)";
          ctx.shadowBlur = 40;
          ctx.shadowOffsetY = 20;
          ctx.fillStyle = "rgba(255,255,255,0.95)";
          ctx.beginPath();
          ctx.roundRect(photoX, photoY, photoWidth, photoHeight, photoRadius);
          ctx.fill();
          ctx.restore();

          ctx.strokeStyle = "rgba(11, 109, 58, 0.3)";
          ctx.lineWidth = 4;
          ctx.setLineDash([15, 15]);
          ctx.beginPath();
          ctx.roundRect(photoX, photoY, photoWidth, photoHeight, photoRadius); // Removed misleading inset
          ctx.stroke();
          ctx.setLineDash([]);
          drawText(ctx);
        }
      };

      // Draw everything (no dynamic QR code as requested)
      drawEverythingElse();

    };
    bgImg.src = "/bg.png";
  }, [photo, name, role, title]);

  const drawText = (ctx: CanvasRenderingContext2D) => {
    // We align text to the left in the bottom white strip
    ctx.textAlign = "left";

    const textX = 80;
    // Shifted up by 25px
    const nameY = ctx.canvas.height - 115;
    const roleY = ctx.canvas.height - 65;
    const maxTextWidth = ctx.canvas.width - 400; // Leave space for photo box

    // Draw Name
    ctx.fillStyle = "#0b6d3a"; // Dark green for visibility on white
    ctx.font = "900 48px sans-serif";
    ctx.fillText(name.toUpperCase() || "RITIK PRAJAPATI", textX, nameY, maxTextWidth);

    // Draw Role
    ctx.fillStyle = "#ff007b"; // Pink
    ctx.font = "bold 26px sans-serif";
    ctx.fillText(role.toUpperCase() || "FULL STACK DEVELOPER", textX, roleY, maxTextWidth);

    // Removed Title Pill as requested
  };

  const downloadCard = () => {
    if (!canvasRef.current) return;
    const url = canvasRef.current.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = url;
    a.download = `hh-goa-2026-${name.toLowerCase().replace(/\s+/g, '-') || 'builder'}.png`;
    a.click();
  };

  const handleShare = () => {
    const text = encodeURIComponent(`I just claimed my official ID card for Hacker House Goa 2026! 🌴☀️\n\nReady to build, ship, and make something incredible. Let's go! 🚀\n\n#HHGoa2026 #FrameInGoa #BuildInPublic #HackerHouse #Builders`);

    // 1. Download the card to the user's device
    downloadCard();

    // 2. Open Twitter compose window immediately (must be synchronous to bypass popup blockers)
    window.open(`https://twitter.com/intent/tweet?text=${text}`, "_blank");
  };

  return (
    <div className="flex flex-col min-h-screen font-sans bg-[#0b6d3a] text-white">

      {/* Decorative website background elements mimicking the retro flat art */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden flex items-end justify-between opacity-30 z-0">
        <img src="/image.png" alt="Beach Background" className="absolute inset-0 w-full h-full object-cover opacity-80 mix-blend-overlay" />
        <img src="/image2.png" alt="Secondary Background" className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-overlay" />
        <svg viewBox="0 0 100 100" className="w-96 h-96 -ml-20 -mb-20 text-[#074f29] relative z-10" fill="currentColor">
          <path d="M50 10 L90 90 L10 90 Z" />
        </svg>
        <div className="w-[800px] h-[800px] rounded-full bg-[#ffde00] -mr-[400px] mb-[-400px] relative z-10"></div>
      </div>

      {/* Main Content Area */}
      <main className="flex flex-col lg:flex-row flex-1 w-full z-10">
        
        {/* LEFT PANEL - Form */}
        <div className="w-full lg:w-5/12 p-6 md:p-12 lg:p-16 flex flex-col justify-center relative">

        {/* Studio Logo (Now in normal flow to prevent overlap) */}
        <div className="flex flex-col transform -rotate-3 select-none mb-12 self-start opacity-90">
          <span className="text-[#ffde00] font-bold text-4xl md:text-5xl tracking-tight drop-shadow-md" style={{ fontFamily: 'monospace' }}>2:47<span className="text-xl md:text-2xl ml-1">PM</span></span>
          <span className="text-white/90 font-bold text-2xl md:text-3xl tracking-wider -mt-1 drop-shadow-md">STUDIO</span>
        </div>

        <div className="mb-12">

          {/* Typographic Header matching HH Goa style */}
          <h1 className="text-5xl md:text-7xl font-bold mb-2 tracking-tight text-white drop-shadow-lg font-serif" style={{ lineHeight: 1.1 }}>
            Hacker<br />House
          </h1>
          <h2 className="text-4xl md:text-5xl font-bold mb-2 tracking-tight text-[#ffde00] drop-shadow-lg mt-2">
            Goa 2026
          </h2>
          <p className="text-white/80 text-lg font-medium tracking-wide mt-4 max-w-sm">
            Generate your official event identity.
          </p>
        </div>

        <div className="space-y-6 max-w-lg w-full bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/20 shadow-2xl shadow-black/20">

          {/* Photo Upload - Soft Modern */}
          <div className="group relative bg-white/20 backdrop-blur-sm rounded-2xl p-1 transition-all hover:shadow-lg">
            <div className="relative h-32 w-full border-2 border-dashed border-white/40 rounded-xl bg-black/10 flex items-center justify-center cursor-pointer transition-colors group-hover:bg-black/20 group-hover:border-white/60">
              <input type="file" accept="image/*" className="absolute inset-0 opacity-0 cursor-pointer z-10" onChange={handlePhotoUpload} />

              {photo ? (
                <div className="flex items-center gap-4 text-white font-bold uppercase tracking-widest text-lg">
                  Photo Uploaded
                </div>
              ) : (
                <div className="flex flex-col items-center gap-2 text-white/80 font-semibold tracking-wide">
                  <svg className="w-8 h-8 opacity-70" fill="none" stroke="currentColor" viewBox="0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                  <span>Upload Profile Pic</span>
                </div>
              )}
            </div>
          </div>

          {/* Name Input */}
          <div className="space-y-2">
            <label className="text-sm font-semibold tracking-wide text-white/90 ml-1">What should we call you?</label>
            <input
              type="text"
              placeholder="Ritik Prajapati"
              className="w-full bg-white/90 border border-white/20 rounded-2xl focus:ring-4 focus:ring-[#ff007b]/30 focus:border-[#ff007b] outline-none px-5 py-4 text-black text-lg font-medium transition-all placeholder:text-zinc-500 shadow-inner"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          {/* Role Input */}
          <div className="space-y-2">
            <label className="text-sm font-semibold tracking-wide text-white/90 ml-1">What's your superpower?</label>
            <input
              type="text"
              placeholder="Full Stack Developer"
              className="w-full bg-white/90 border border-white/20 rounded-2xl focus:ring-4 focus:ring-[#ffde00]/30 focus:border-[#ffde00] outline-none px-5 py-4 text-black text-lg font-medium transition-all placeholder:text-zinc-500 shadow-inner"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            />
          </div>

          {/* Action Buttons */}
          <div className="pt-6 flex flex-col sm:flex-row gap-4">
            <button
              onClick={downloadCard}
              className="flex-1 bg-gradient-to-r from-[#ff007b] to-[#d60067] rounded-2xl text-white font-bold tracking-wide py-4 px-6 text-lg transition-all hover:scale-[1.02] hover:shadow-xl hover:shadow-[#ff007b]/20 active:scale-[0.98] shadow-lg"
            >
              Save ID Card
            </button>
            <button
              onClick={handleShare}
              className="flex-1 bg-gradient-to-r from-[#ffde00] to-[#e5c700] rounded-2xl text-black font-bold tracking-wide py-4 px-6 text-lg transition-all hover:scale-[1.02] hover:shadow-xl hover:shadow-[#ffde00]/20 active:scale-[0.98] shadow-lg"
            >
              Share
            </button>
          </div>
        </div>
      </div>

      {/* RIGHT PANEL - Preview */}
      <div className="w-full lg:w-7/12 p-6 md:p-12 flex flex-col items-center justify-center z-10 relative">
        <div
          className="w-full max-w-[500px] aspect-[1080/1350] h-[70vh] flex justify-center items-center relative transition-all duration-500 hover:scale-[1.02]"
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          {/* Soft shadow for the card itself */}
          <div className="absolute inset-4 bg-black/20 blur-2xl translate-y-8 rounded-[40px] pointer-events-none"></div>

          {/* Canvas that generates the actual high-res image */}
          <canvas
            ref={canvasRef}
            className="h-full object-contain relative z-10 bg-white rounded-[40px] shadow-2xl overflow-hidden border border-white/50"
          />
        </div>
      </div>
      </main>

      {/* FOOTER SECTION */}
      <footer className="w-full relative z-20 bg-[#074f29]/80 backdrop-blur-md border-t border-[#ffde00]/20 py-8 px-6 md:px-12 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-10 md:gap-8">
          
          {/* Left Column - Contact Links */}
          <div className="flex flex-col gap-4">
            {/* Twitter / X */}
            <a href="https://twitter.com/247PMSTUDIO" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-white/90 hover:text-white transition-colors group">
              <svg className="w-6 h-6 text-[#ffde00] group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 24.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              <span className="font-mono tracking-wider font-semibold text-sm">@247PMSTUDIO</span>
            </a>
            
            {/* Telegram */}
            <a href="https://t.me/TWOFOURTYSEVENPM" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-white/90 hover:text-white transition-colors group">
              <svg className="w-6 h-6 text-[#ffde00] group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.892-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
              <span className="font-mono tracking-wider font-semibold text-sm">@TWOFOURTYSEVENPM</span>
            </a>

            {/* Email */}
            <a href="mailto:SATAPATHYPRAYASU@GMAIL.COM" className="flex items-center gap-4 text-white/90 hover:text-white transition-colors group">
              <svg className="w-6 h-6 text-[#ffde00] group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
              <span className="font-mono tracking-wider font-semibold text-sm">SATAPATHYPRAYASU@GMAIL.COM</span>
            </a>
          </div>

          {/* Right Column - Links & Copyright */}
          <div className="flex flex-col md:items-end gap-3 mt-4 md:mt-0">
            <a href="#" className="font-mono tracking-wider font-semibold text-sm text-white hover:text-[#ffde00] transition-colors">BRAND KIT</a>
            <a href="#" className="font-mono tracking-wider font-semibold text-sm text-white hover:text-[#ffde00] transition-colors mb-2 md:mb-4">TERM & CONDITIONS</a>
            <p className="font-mono tracking-wider font-semibold text-sm text-[#ffde00]">© 2026 HH-GOA. ALL RIGHTS RESERVED.</p>
          </div>

        </div>
      </footer>
    </div>
  );
}
