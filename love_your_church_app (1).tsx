import React, { useState, useEffect, useRef } from 'react';
import { BookOpen, Instagram, ChevronDown, CheckCircle2, BookMarked, Quote } from 'lucide-react';

const numSlides = 9;

const chapterData = {
  questions: [
    { 
      q: "How do we see God at work through people as the Antioch church is established (11 v 19-25)?", 
      insight: [
        "God uses unnamed, ordinary believers scattered by persecution to cross cultural boundaries.",
        "The 'hand of the Lord' was with them, proving that church growth is ultimately God's sovereign work.",
        "He intentionally uses the diverse men of Cyprus and Cyrene to reach the Hellenists."
      ] 
    },
    { 
      q: "What different roles do Barnabas and Saul play?", 
      insight: [
        "Barnabas acts as the encourager and visionary, validating the grace of God and exhorting them to remain faithful.", 
        "Saul is brought in as the structured teacher.",
        "Together, they balance radical encouragement with deep doctrinal discipleship over a whole year."
      ] 
    },
    { 
      q: "What attitude do the Antioch Christians have toward other churches, toward Saul and Barnabas, toward unreached people, and toward God himself? What does this teach you as a local church today?", 
      insight: [
        "Toward others: They showed generous corporate mercy to Jerusalem during the famine.", 
        "Toward leaders: They submitted to Saul and Barnabas's teaching with humility.",
        "Toward unreached: They actively evangelized Greeks across cultural lines.",
        "Toward God: They worshipped and fasted, deeply sensitive to the Holy Spirit's guidance."
      ] 
    },
    { 
      q: "How outward-looking are you as a church? What would be one step you could take to grow in this area together?", 
      insight: [
        "It is easy to default to a 'bomb-shelter' mentality.",
        "An outward-looking church actively looks for ways to bless its city and send its best to the unreached.",
        "Growth step: Look at local demographic needs or global missions that you can collectively support."
      ] 
    },
    { 
      q: "In your church, what could you do to follow the example of Barnabas? How could you encourage others to do the same?", 
      insight: [
        "Be quick to spot evidence of God's grace instead of auditing faults.", 
        "Pour 'gasoline on the fire' when you see believers stepping out in faith.",
        "Actively bridge connections, just as Barnabas went to Tarsus to bring Saul into the work."
      ] 
    },
    { 
      q: "What will you pray for your church, your community, and the world in the light of this passage?", 
      insight: null 
    }
  ],
  actionSteps: [
    "Adopt a cultural-engagement mentality over a bomb-shelter mindset.",
    "Be a Barnabas! Intentionally look for grace and voice real encouragement.",
    "Meditate deeply on Christ's mercy to fuel your hands-on mercy ministry.",
    "Get actively involved in church planting by praying, giving, supporting, or going."
  ]
};

const s3Data = {
  'da': { 
    icon: '🗣', 
    label: 'Evangelism', 
    text: <>Anonymous believers from Cyprus and Cyrene crossed the ultimate cultural divide, preaching Jesus as <strong>Kurios (Lord)</strong> to Gentiles who knew nothing of Jewish prophecy. To scale impact, we must know both the gospel and our audience deeply.</> 
  },
  'db': { 
    icon: '🌱', 
    label: 'Discipleship', 
    text: <>Barnabas celebrated God's grace and poured gasoline on the fire. He brought in Paul for a full year of intensive structural teaching. True discipleship balances <strong>high accountability</strong> with <strong>radical encouragement</strong>.</> 
  },
  'dc': { 
    icon: '🤲', 
    label: 'Mercy', 
    text: <>When global famine struck, the young Antioch church immediately sent relief to Jerusalem across cultural boundaries. Generous mercy ministry is corporate, sacrificial, and proves that gospel transformation is real.</> 
  },
  'dd': { 
    icon: '🤝', 
    label: 'Diversity', 
    text: <>Acts 13:1 records a multi-ethnic leadership team: a Cypriot Jew, an African (Simeon 'Niger'), a North African, an aristocratic royal insider, and an academic scholar. Diversity was the core driver of their global reach.</> 
  },
  'de': { 
    icon: '✈', 
    label: 'Sending', 
    text: <><em>"If a church isn't sending, it's ending."</em> Antioch worshiped, fasted, and laid hands on their absolute best leaders to launch them out. We endure temporary <strong>"gospel goodbyes"</strong> because the harvest demands it.</> 
  }
};

const s6Items = [
  "⛪ Kingdom Alignment: God focuses on a gathered people, not isolated consumers. Planting matches where cosmic history is headed. (Acts 18:9–10)",
  "📜 The Great Commission: Discipling all nations requires baptizing and teaching, which inherently forms a concrete local body. (Matt 28:19–20)",
  "📖 Biblical Default: The entire New Testament is an organic network of church plants. Every single epistle is a letter to a fresh church plant.",
  "🌆 Strategic Methodology: Paul's explicit blueprint was urban church planting—establishing hubs in major cities to naturally reach rural areas."
];

const s7Items = [
  <>🗣 <strong>Engage</strong> — Shed the bomb-shelter mentality. Actively pray for tactical wisdom and boldness to speak winsomely to non-believers.</>,
  <>💬 <strong>Encourage</strong> — Reject critical, suspicious cynicism. Spot evidence of the Holy Spirit's grace in someone this week and loudly celebrate it.</>,
  <>🤲 <strong>Serve Mercy</strong> — Look at the brokenness around you (widows, refugees, the poor) and organize corporate or personal avenues of real relief.</>,
  <>✈ <strong>Support Sending</strong> — Commit to church planting through targeted prayer, active giving, or stepping up to join a church-planting team.</>
];

export default function App() {
  const [tab, setTab] = useState('story');
  const [cur, setCur] = useState(0);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const timer = useRef(null);

  const [activePill, setActivePill] = useState('da');
  const [s6Checked, setS6Checked] = useState(new Set());
  const [s7Checked, setS7Checked] = useState(new Set());

  useEffect(() => {
    if (tab !== 'story' || paused) return;
    
    const duration = 7000; // 7 seconds per slide for high-density reading
    const intervalStep = 40; 

    timer.current = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          if (cur < numSlides - 1) { 
            setCur(c => c + 1); 
            return 0; 
          }
          clearInterval(timer.current);
          setTab('guide');
          return 100;
        }
        return p + (100 / (duration / intervalStep));
      });
    }, intervalStep);
    
    return () => clearInterval(timer.current);
  }, [tab, paused, cur]);

  const go = (n) => {
    if (n < 0) return;
    if (n >= numSlides) {
      setTab('guide');
      return;
    }
    setCur(n); 
    setProgress(0);
  };

  const toggleCheck = (setFn, state, index) => {
    const next = new Set(state);
    if (next.has(index)) next.delete(index); else next.add(index);
    setFn(next);
  };

  const renderSlide = (index) => {
    switch(index) {
      case 0: return (
        <div className="w-full h-full flex flex-col items-center justify-center text-center p-8 pt-24" style={{ background: 'linear-gradient(175deg,#0d0020,#3b0764,#6d28d9,#a78bfa)' }}>
          <div className="inline-block text-[11px] tracking-[0.12em] font-medium uppercase text-white/60 border border-white/25 rounded-full px-5 py-2 mb-8">Love Your Church</div>
          <div className="text-xs tracking-[0.18em] uppercase text-white/60 mb-6">Chapter 8</div>
          <div className="text-5xl font-bold leading-tight text-white mb-4">Sending</div>
          <div className="text-base text-white/80 leading-relaxed mb-10">Continuing the Mission<br/>and Planting Healthy Churches</div>
          <div className="w-12 h-px bg-white/30 mx-auto mb-10"></div>
          <div className="text-xs text-white/50 tracking-[0.08em]">Acts 11 & 13</div>
        </div>
      );
      case 1: return (
        <div className="w-full h-full flex flex-col justify-between p-8 pt-20 pb-12" style={{ background: 'linear-gradient(160deg,#1a0533,#6c3baa,#a78bfa)' }}>
          <div>
            <div className="text-[11px] tracking-[0.14em] uppercase font-semibold text-white/60 mb-6">Love Your Church · Chapter 8</div>
            <div className="text-5xl mb-6">⛪</div>
            <div className="text-3xl font-bold leading-tight text-white mb-4">How old is your church?</div>
          </div>
          <div className="flex-1 flex flex-col justify-center">
            <div className="text-base leading-relaxed italic border-l-2 border-white/40 pl-5 my-6 text-white/95">"The story of the church in Acts 2 is our history."</div>
            <div className="text-sm sm:text-base leading-relaxed text-white/80">God has always been gathering a people—chosen, blessed, and sent. Your local church isn't a modern invention; it's a living, breathing continuation of redemptive history.</div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-black/25 rounded-3xl p-6 text-center">
              <div className="text-3xl font-bold text-white leading-none">2,000+</div>
              <div className="text-[11px] uppercase tracking-wider text-white/60 mt-3">Years of History</div>
            </div>
            <div className="bg-black/25 rounded-3xl p-6 text-center">
              <div className="text-3xl font-bold text-white leading-none">Acts 29</div>
              <div className="text-[11px] uppercase tracking-wider text-white/60 mt-3">Our Current Page</div>
            </div>
          </div>
        </div>
      );
      case 2: return (
        <div className="w-full h-full flex flex-col justify-between p-8 pt-20 pb-12" style={{ background: 'linear-gradient(160deg,#042c1e,#0f6e56,#34d399)' }}>
          <div>
            <div className="text-[11px] tracking-[0.14em] uppercase font-semibold text-white/60 mb-6">Continuing the story · Acts 28</div>
            <div className="text-5xl mb-6">📖</div>
            <div className="text-3xl font-bold leading-tight text-white mb-4">An abrupt ending. By design.</div>
          </div>
          <div className="flex-1 flex flex-col justify-center">
            <div className="text-sm sm:text-base leading-relaxed text-white/80">Acts 28 drops you off on a cliffhanger with unbound loose ends. Luke leaves this narrative unfinished because the structural mission of the gospel is still wide open.</div>
            <div className="text-base leading-relaxed italic border-l-2 border-white/40 pl-5 my-6 text-white/95">"God replaces the messengers, but the church's message and mission are unchanging until the King returns."</div>
          </div>
          <div className="bg-white/10 rounded-3xl p-6 border border-white/20 mt-4">
            <div className="text-[10px] sm:text-xs uppercase tracking-[0.12em] font-semibold text-white/50 mb-3">The Hero of the Drama</div>
            <div className="text-sm font-medium leading-relaxed text-white">Jesus is the driving hero of Acts—working dynamically through the Holy Spirit. The book finishes, but His mission does not.</div>
          </div>
        </div>
      );
      case 3: return (
        <div className="w-full h-full flex flex-col justify-between p-8 pt-20 pb-12" style={{ background: 'linear-gradient(160deg,#2d0a00,#c2410c,#fb923c)' }}>
          <div>
            <div className="text-[11px] tracking-[0.14em] uppercase font-semibold text-white/60 mb-4">The Antioch model · Acts 11 & 13</div>
            <div className="text-5xl mb-5">🌍</div>
            <div className="text-3xl font-bold leading-tight text-white mb-3">Blueprints of a global launchpad</div>
            <div className="text-sm leading-relaxed text-white/80">Antioch was diverse, pluralistic, and highly interconnected. Tap below to see how they changed the world.</div>
            
            <div className="flex flex-wrap gap-2 mt-5 relative z-40">
              {Object.entries(s3Data).map(([id, data]) => (
                <button 
                  key={id}
                  onClick={(e) => { e.stopPropagation(); setActivePill(id); }}
                  className={`text-xs font-medium px-3 py-2 rounded-full border transition-all flex items-center gap-1.5 ${activePill === id ? 'bg-white text-gray-900 border-transparent scale-105 shadow-md' : 'bg-white/10 text-white/90 border-white/30 hover:bg-white/20'}`}
                >
                  <span>{data.icon}</span> <span>{data.label}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="flex-1 flex flex-col justify-start pt-4 cursor-default" onClick={(e) => e.stopPropagation()}>
            <div key={activePill} className="bg-black/30 backdrop-blur-md rounded-2xl p-5 text-sm sm:text-base leading-relaxed text-white/95 min-h-[150px] border border-white/10 shadow-xl">
              <div className="font-bold text-white mb-2 text-base flex items-center gap-2">
                <span>{s3Data[activePill].icon}</span> <span>{s3Data[activePill].label}</span>
              </div>
              <div className="text-white/80 text-xs sm:text-sm">{s3Data[activePill].text}</div>
            </div>
          </div>
        </div>
      );
      case 4: return (
        <div className="w-full h-full flex flex-col justify-between p-8 pt-20 pb-12" style={{ background: 'linear-gradient(160deg,#3b0764,#7e22ce,#e879f9)' }}>
          <div>
            <div className="text-[11px] tracking-[0.14em] uppercase font-semibold text-white/60 mb-6">Faithful and Forgotten · Acts 11</div>
            <div className="text-5xl mb-6">👤</div>
            <div className="text-3xl font-bold leading-tight text-white mb-4">No names recorded. Known by Christ.</div>
          </div>
          <div className="flex-1 flex flex-col justify-center">
            <div className="text-base leading-relaxed italic border-l-2 border-white/40 pl-5 my-4 text-white/95">
              "And the hand of the Lord was with them, and a great number of people who believed turned to the Lord."
              <div className="text-[10px] text-white/50 mt-1 font-semibold not-italic tracking-widest uppercase">Acts 11:21</div>
            </div>
            <div className="text-sm sm:text-base leading-relaxed text-white/80 mb-4">The trailblazers who scaled the wall to reach the Greek world go completely unnamed in Luke's account. They didn't seek personal legacy; they sought the Lord's hand.</div>
            <div className="text-sm leading-relaxed italic border-l-2 border-white/40 pl-5 text-white/90">"The most important people in the church aren't always the most recognized. Don't confuse admiration with importance."</div>
          </div>
        </div>
      );
      case 5: return (
        <div className="w-full h-full flex flex-col justify-between p-8 pt-20 pb-12" style={{ background: 'linear-gradient(160deg,#1a2e05,#365314,#84cc16)' }}>
          <div>
            <div className="text-[11px] tracking-[0.14em] uppercase font-semibold text-white/60 mb-6">Fanning the Flame · Acts 11</div>
            <div className="text-5xl mb-6">🔥</div>
            <div className="text-3xl font-bold leading-tight text-white mb-4">Pour gasoline on the fire.</div>
            <div className="text-sm sm:text-base leading-relaxed text-white/80">When Barnabas witnessed the unconventional move of God among the Gentiles, he didn't set up an auditing blockade—he rejoiced and reinforced the work.</div>
          </div>
          <div className="flex-1 flex flex-col justify-center">
            <div className="text-sm leading-relaxed italic border-l-2 border-white/40 pl-5 my-4 text-white/95">"Don't think lightly of encouragement. This is what the saints needed then, and it is what saints need today."</div>
            <div className="text-sm sm:text-base leading-relaxed text-white/80">By combining Barnabas's vital encouragement with Saul's deep doctrine, believers were so explicitly shaped into Christ's image that the world gave them a new brand: <strong>"Christians."</strong></div>
          </div>
        </div>
      );
      case 6: return (
        <div className="w-full h-full flex flex-col justify-between p-8 pt-20 pb-12" style={{ background: 'linear-gradient(160deg,#0c2d6b,#1d4ed8,#60a5fa)' }}>
          <div>
            <div className="text-[11px] tracking-[0.14em] uppercase font-semibold text-white/60 mb-4">Planting Strategy · Acts 13–14</div>
            <div className="text-5xl mb-4">🏗</div>
            <div className="text-3xl font-bold leading-tight text-white mb-1">Why we plant churches.</div>
            <div className="text-xs leading-relaxed italic text-white/70 mb-4">"Church planting is the air we breathe in the God-breathed Bible." Tap items to study.</div>
          </div>
          <div className="flex-1 flex flex-col justify-start overflow-y-auto no-scrollbar">
            {s6Items.map((text, i) => (
              <div 
                key={i} 
                onClick={(e) => { e.stopPropagation(); toggleCheck(setS6Checked, s6Checked, i); }}
                className={`flex items-start gap-2.5 p-3 rounded-xl border cursor-pointer mb-2 transition-colors relative z-40 select-none ${s6Checked.has(i) ? 'bg-white/20 border-white/40' : 'bg-white/10 border-white/20 hover:bg-white/15'}`}
              >
                <div className={`w-4 h-4 rounded border flex-shrink-0 mt-0.5 flex items-center justify-center text-[10px] transition-all ${s6Checked.has(i) ? 'bg-white text-gray-900 border-white' : 'border-white/40'}`}>
                  {s6Checked.has(i) && '✓'}
                </div>
                <div className={`text-xs leading-relaxed ${s6Checked.has(i) ? 'text-white font-medium' : 'text-white/80'}`}>{text}</div>
              </div>
            ))}
          </div>
        </div>
      );
      case 7: return (
        <div className="w-full h-full flex flex-col justify-between p-8 pt-20 pb-12" style={{ background: 'linear-gradient(160deg,#422006,#b45309,#fbbf24)' }}>
          <div>
            <div className="text-[11px] tracking-[0.14em] uppercase font-semibold text-white/60 mb-4">Living Out the Call · Action Steps</div>
            <div className="text-5xl mb-4">✋</div>
            <div className="text-3xl font-bold leading-tight text-white mb-1">Your tactical response.</div>
            <div className="text-xs leading-relaxed text-white/70 mb-4">Every member is structural to the mission. Select your commitment for this week:</div>
          </div>
          <div className="flex-1 flex flex-col justify-start overflow-y-auto no-scrollbar">
            {s7Items.map((text, i) => (
              <div 
                key={i} 
                onClick={(e) => { e.stopPropagation(); toggleCheck(setS7Checked, s7Checked, i); }}
                className={`flex items-start gap-2.5 p-3 rounded-xl border cursor-pointer mb-2 transition-colors relative z-40 select-none ${s7Checked.has(i) ? 'bg-white/20 border-white/40' : 'bg-white/10 border-white/20 hover:bg-white/15'}`}
              >
                <div className={`w-4 h-4 rounded border flex-shrink-0 mt-0.5 flex items-center justify-center text-[10px] transition-all ${s7Checked.has(i) ? 'bg-white text-gray-900 border-white' : 'border-white/40'}`}>
                  {s7Checked.has(i) && '✓'}
                </div>
                <div className={`text-xs leading-relaxed ${s7Checked.has(i) ? 'text-white font-medium' : 'text-white/80'}`}>{text}</div>
              </div>
            ))}
          </div>
        </div>
      );
      case 8: return (
        <div className="w-full h-full flex flex-col justify-between p-8 pt-20 pb-12" style={{ background: 'linear-gradient(160deg,#0f172a,#1e3a5f,#1d4ed8,#7e22ce)' }}>
          <div>
            <div className="text-[11px] tracking-[0.14em] uppercase font-semibold text-white/60 mb-3">Takeaways · Chapter 8 Summary</div>
            <div className="text-4xl mb-4">✨</div>
            <div className="text-2xl font-bold leading-tight text-white mb-4">Run hard on mission.</div>
          </div>
          <div className="flex-1 flex flex-col justify-start space-y-3 overflow-y-auto no-scrollbar">
            {[
              { dot: '⛪', text: 'You are part of an ancient story. Acts remains open-ended because we are actively writing the current chapter.' },
              { dot: '🌍', text: 'The Antioch Model demands contextual engagement, rigorous discipleship, corporate mercy, and heavy diversity.' },
              { dot: '👤', text: 'Anonymous believers moved the needle most. Aim for structural faithfulness over platform popularity.' },
              { dot: '🔥', text: 'Actively look for grace and pour gasoline on the fire. Consistent encouragement protects momentum.' },
              { dot: '🏗', text: 'Church planting is the direct application of the Great Commission. Every single member must support sending.' }
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-2.5">
                <div className="text-base leading-snug flex-shrink-0">{item.dot}</div>
                <div className="text-xs sm:text-sm leading-relaxed text-white/90">{item.text}</div>
              </div>
            ))}
          </div>
          <div className="text-xs leading-relaxed italic border-l-2 border-white/40 pl-3 mt-4 text-white/95">
            "We reflect the very nature of our God when we send or when we go."
          </div>
        </div>
      );
      default: return null;
    }
  };

  return (
    <>
      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
      
      <div className="min-h-screen bg-black text-white selection:bg-white/20 font-sans">
        <div className="max-w-md mx-auto h-[100svh] relative bg-[#0a0a0a] flex flex-col shadow-2xl overflow-hidden">
          
          {/* Navigation Tabs with Dynamic Iconography */}
          <div className="flex border-b border-white/10 bg-[#0a0a0a]/90 backdrop-blur-md z-50">
            <button 
              onClick={() => setTab('story')} 
              className={`flex-1 py-4 text-[10px] tracking-[0.15em] font-bold uppercase transition-colors flex items-center justify-center gap-2 ${tab === 'story' ? 'text-white border-b border-white' : 'text-white/30 hover:text-white/50'}`}
            >
              <Instagram size={13} /> Story Mode
            </button>
            <button 
              onClick={() => setTab('guide')} 
              className={`flex-1 py-4 text-[10px] tracking-[0.15em] font-bold uppercase transition-colors flex items-center justify-center gap-2 ${tab === 'guide' ? 'text-white border-b border-white' : 'text-white/30 hover:text-white/50'}`}
            >
              <BookOpen size={13} /> Study Guide
            </button>
          </div>

          {/* Interactive Core */}
          {tab === 'story' ? (
            <div 
              className="flex-1 relative touch-none overflow-hidden select-none" 
              onTouchStart={() => setPaused(true)} 
              onTouchEnd={() => setPaused(false)}
              onMouseDown={() => setPaused(true)}
              onMouseUp={() => setPaused(false)}
            >
              
              {/* Top Progress Segment Line indicators */}
              <div className="absolute top-3 left-3 right-3 z-50 flex gap-1 pointer-events-none">
                {Array.from({ length: numSlides }).map((_, i) => (
                  <div key={i} className="flex-1 h-1 bg-white/20 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-white transition-all duration-100 ease-linear" 
                      style={{ width: i === cur ? `${progress}%` : i < cur ? '100%' : '0%' }} 
                    />
                  </div>
                ))}
              </div>
              
              {/* Region-Based Tapping Container */}
              <div 
                className="absolute inset-0 z-20 cursor-pointer"
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const x = e.clientX - rect.left;
                  if (x < rect.width / 3) go(cur - 1);
                  else go(cur + 1);
                }}
              >
                {renderSlide(cur)}
              </div>

            </div>
          ) : (
            <div className="flex-1 p-5 overflow-y-auto no-scrollbar bg-[#0a0a0a] relative">
              
              {}
              <div className="mb-8 mt-2 relative rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-br from-[#1a0533] to-[#0d0020] p-6 shadow-2xl">
                <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                  <BookOpen size={100} />
                </div>
                <div className="relative z-10">
                  <div className="flex items-center gap-2 text-[#a78bfa] mb-3">
                    <BookMarked size={16} />
                    <span className="text-[10px] font-bold tracking-[0.2em] uppercase">Scripture Reading</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">Acts 11:19-30;<br/>13:1-3</h3>
                  
                  <details className="group">
                    <summary className="text-xs font-semibold bg-white/10 hover:bg-white/20 transition-colors inline-flex items-center gap-2 px-4 py-2 rounded-full cursor-pointer text-white/90 select-none shadow-sm">
                      Read Text <ChevronDown size={14} className="group-open:rotate-180 transition-transform" />
                    </summary>
                    <div className="mt-5 text-[13px] text-white/70 leading-relaxed space-y-3 pl-3 border-l-2 border-[#a78bfa]/40 max-h-64 overflow-y-auto pr-2">
                      <p><strong className="text-white/90">11:19</strong> Now those who were scattered because of the persecution that arose over Stephen traveled as far as Phoenicia and Cyprus and Antioch, speaking the word to no one except Jews. <strong className="text-white/90">20</strong> But there were some of them, men of Cyprus and Cyrene, who on coming to Antioch spoke to the Hellenists also, preaching the Lord Jesus. <strong className="text-white/90">21</strong> And the hand of the Lord was with them, and a great number who believed turned to the Lord.</p>
                      <p><strong className="text-white/90">22</strong> The report of this came to the ears of the church in Jerusalem, and they sent Barnabas to Antioch. <strong className="text-white/90">23</strong> When he came and saw the grace of God, he was glad, and he exhorted them all to remain faithful to the Lord with steadfast purpose, <strong className="text-white/90">24</strong> for he was a good man, full of the Holy Spirit and of faith. And a great many people were added to the Lord. <strong className="text-white/90">25</strong> So Barnabas went to Tarsus to look for Saul, <strong className="text-white/90">26</strong> and when he had found him, he brought him to Antioch. For a whole year they met with the church and taught a great many people. And in Antioch the disciples were first called Christians.</p>
                      <p><strong className="text-white/90">27</strong> Now in these days prophets came down from Jerusalem to Antioch. <strong className="text-white/90">28</strong> And one of them named Agabus stood up and foretold by the Spirit that there would be a great famine over all the world (this took place in the days of Claudius). <strong className="text-white/90">29</strong> So the disciples determined, every one according to his ability, to send relief to the brothers living in Judea. <strong className="text-white/90">30</strong> And they did so, sending it to the elders by the hand of Barnabas and Saul.</p>
                      <p className="pt-2 border-t border-white/10"><strong className="text-white/90">13:1</strong> Now there were in the church at Antioch prophets and teachers, Barnabas, Simeon who was called Niger, Lucius of Cyrene, Manaen a lifelong friend of Herod the tetrarch, and Saul. <strong className="text-white/90">2</strong> While they were worshiping the Lord and fasting, the Holy Spirit said, “Set apart for me Barnabas and Saul for the work to which I have called them.” <strong className="text-white/90">3</strong> Then after fasting and praying they laid their hands on them and sent them off.</p>
                    </div>
                  </details>
                </div>
              </div>

              {}
              <div className="space-y-4 pb-6">
                {chapterData.questions.map((item, i) => (
                  <div key={i} className="relative bg-[#111] rounded-3xl p-6 border border-white/5 hover:border-white/10 transition-all overflow-hidden group shadow-lg">
                    <div className="absolute -top-6 -right-2 text-[100px] font-black text-white/[0.02] group-hover:text-white/[0.04] transition-colors pointer-events-none select-none leading-none">
                      {i + 1}
                    </div>
                    
                    <div className="relative z-10">
                      <div className="flex gap-3 items-start mb-2">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#a78bfa]/10 text-[#a78bfa] flex items-center justify-center text-xs font-bold mt-0.5">
                          {i + 1}
                        </span>
                        <p className="font-medium text-[15px] sm:text-base leading-relaxed text-white/90 pr-4">{item.q}</p>
                      </div>
                      
                      {item.insight && (
                        <details className="mt-4 ml-9 group/details">
                          <summary className="text-[10px] text-white/40 cursor-pointer list-none flex items-center gap-1.5 font-bold uppercase tracking-wider select-none hover:text-[#a78bfa]/80 transition-colors w-max">
                            <Quote size={12} className="text-[#a78bfa]/50" /> Discussion Insights <ChevronDown size={12} className="group-open/details:rotate-180 transition-transform ml-1 opacity-50" />
                          </summary>
                          <div className="mt-3 bg-white/[0.02] rounded-xl p-4 border border-white/[0.05]">
                            <ul className="space-y-2.5 text-white/70 text-xs sm:text-sm list-none p-0 m-0">
                              {item.insight.map((msg, j) => (
                                <li key={j} className="flex gap-2 items-start">
                                  <span className="text-[#a78bfa]/40 mt-1 flex-shrink-0">•</span>
                                  <span className="leading-relaxed">{msg}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </details>
                      )}
                    </div>
                  </div>
                ))}

                <div className="mt-8 bg-gradient-to-br from-[#2a1605] to-[#1a0a00] rounded-3xl p-6 border border-[#fbbf24]/20 shadow-xl relative overflow-hidden">
                  <div className="absolute -right-4 -bottom-4 text-[#fbbf24]/5 pointer-events-none">
                    <CheckCircle2 size={120} />
                  </div>
                  <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-5">
                      <CheckCircle2 size={16} className="text-[#fbbf24]" />
                      <h4 className="font-bold text-[#fbbf24] uppercase text-[11px] tracking-[0.2em]">Action Steps</h4>
                    </div>
                    <ul className="space-y-3 text-white/80 text-[13px] sm:text-sm">
                      {chapterData.actionSteps.map((step, k) => (
                        <li key={k} className="flex gap-3 items-start bg-black/20 p-3.5 rounded-xl border border-white/5">
                          <span className="text-[#fbbf24]/50 mt-0.5 flex-shrink-0">▹</span> 
                          <span className="leading-relaxed">{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}