import React, { useState, useEffect, useRef } from 'react';
import { Send, Sparkles, TrendingUp, Target, AlertCircle, BarChart3, Mail, Clock, HelpCircle, Newspaper, Upload, FileText, X, Paperclip } from 'lucide-react';

export default function App() {
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [newsCount, setNewsCount] = useState('10');
  const [newsDays, setNewsDays] = useState('7 days');
  const [newsAccount, setNewsAccount] = useState('All Accounts');
  const [uploadedFile, setUploadedFile] = useState(null);
  const [chatFile, setChatFile] = useState(null);
  const [inputText, setInputText] = useState('');
  const ref = useRef(null);
  const fileInputRef = useRef(null);
  const chatFileInputRef = useRef(null);

  useEffect(() => { ref.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, isTyping]);
  useEffect(() => { setTimeout(() => addMsg('greeting'), 500); }, []);

  const addMsg = (t) => { setIsTyping(true); setTimeout(() => { setIsTyping(false); setMessages(p => [...p, { type: 'ai', content: t }]); }, 700); };
  const click = (t, l) => { setMessages(p => [...p, { type: 'user', content: l }]); setTimeout(() => addMsg(t), 500); };

  const handleFileUpload = (e) => { const file = e.target.files[0]; if (file) { setUploadedFile(file); } };
  const handleChatFileUpload = (e) => { const file = e.target.files[0]; if (file) { setChatFile(file); } };
  const handleGenerateFromFile = () => { if (uploadedFile) { setMessages(p => [...p, { type: 'user', content: `Generate RFP from: ${uploadedFile.name}` }]); setTimeout(() => addMsg('rfp-generated'), 500); setUploadedFile(null); } };
  const handleSendMessage = () => { if (inputText.trim() || chatFile) { const msg = chatFile ? `${inputText || 'Analyze this file'} [📎 ${chatFile.name}]` : inputText; setMessages(p => [...p, { type: 'user', content: msg }]); setInputText(''); setChatFile(null); setTimeout(() => addMsg('greeting'), 500); } };

  const Btn = ({ l, a }) => <button onClick={() => click(a, l)} className="w-full text-left px-4 py-3 bg-blue-50 hover:bg-blue-100 rounded-lg text-sm text-blue-900 border border-blue-200">{l}</button>;
  const CatBtn = ({ i, l, a }) => <button onClick={() => click(a, l)} className="px-3 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2 text-xs">{i}{l}</button>;
  const Info = ({ l, v, c = "text-gray-900" }) => <div className="flex justify-between py-2 border-b border-gray-200 text-sm"><span className="text-gray-600">{l}</span><span className={`font-semibold ${c}`}>{v}</span></div>;
  const Metric = ({ l, v, c }) => <div className="p-2 bg-gray-50 rounded-lg border text-center"><div className={`text-lg font-bold ${c}`}>{v}</div><div className="text-xs text-gray-600">{l}</div></div>;

  const RecCard = ({ p, b, bc, t, d, m, a, al }) => (
    <button onClick={() => click(a, al)} className="w-full text-left p-3 bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200">
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-purple-600 text-white rounded-full flex items-center justify-center font-bold text-sm">{p}</div>
        <div className="flex-1">
          <span className={`px-2 py-0.5 rounded text-xs font-semibold ${bc}`}>{b}</span>
          <h4 className="font-semibold text-gray-900 text-sm mt-1">{t}</h4>
          <p className="text-xs text-gray-600">{d}</p>
          <p className="text-xs text-gray-500 mt-1">{m}</p>
        </div>
      </div>
    </button>
  );

  const NewsItem = ({ co, h, d, ty, cat, a }) => (
    <button onClick={() => click(a, `Tell me about: ${h}`)} className="w-full text-left p-3 bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200">
      <div className="flex justify-between items-start mb-1"><span className="font-semibold text-gray-900 text-sm">{co}</span><span className="text-xs text-gray-500">{d}</span></div>
      <p className="text-sm text-gray-700 mb-2">{h}</p>
      <div className="flex gap-2">
        <span className={`px-2 py-0.5 rounded text-xs font-medium ${cat === 'Expansion' ? 'bg-green-100 text-green-700' : cat === 'Leadership' ? 'bg-purple-100 text-purple-700' : cat === 'Funding' ? 'bg-blue-100 text-blue-700' : cat === 'Pain Point' ? 'bg-red-100 text-red-700' : cat === 'Competitor' ? 'bg-orange-100 text-orange-700' : cat === 'Regulation' ? 'bg-yellow-100 text-yellow-700' : cat === 'Product' ? 'bg-cyan-100 text-cyan-700' : 'bg-gray-100 text-gray-700'}`}>{cat}</span>
        <span className="px-2 py-0.5 rounded text-xs bg-gray-100 text-gray-600">{ty}</span>
      </div>
    </button>
  );

  const NewsCat = ({ i, t, c, col, a }) => (
    <button onClick={() => click(a, `Show ${t} news`)} className={`p-2 rounded-lg border ${col} hover:opacity-80 text-left`}>
      <div className="flex items-center gap-1 mb-1"><span>{i}</span><span className="font-semibold text-xs">{t}</span></div>
      <p className="text-xs text-gray-600">{c} updates</p>
    </button>
  );

  const FilterBtn = ({ label, active, onClick }) => (
    <button onClick={onClick} className={`px-3 py-1.5 rounded-lg text-xs font-medium border ${active ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'}`}>{label}</button>
  );

  const allNews = [
    { co: "Apex FinTech", h: "Apex acquires Lumina Financial for $200M, expanding into enterprise payments", d: "Today", ty: "Breaking", cat: "Expansion", a: "news-apex" },
    { co: "DataGuard Systems", h: "DataGuard closes $50M Series C led by Sequoia to accelerate AI-driven security", d: "Yesterday", ty: "Funding", cat: "Funding", a: "news-dataguard" },
    { co: "CloudVault Co", h: "CTO posts about critical latency issues affecting customer deployments", d: "2 days ago", ty: "Social", cat: "Pain Point", a: "news-cloudvault" },
    { co: "Global Bank", h: "New CISO appointed: Former AWS security chief Sarah Martinez joins", d: "3 days ago", ty: "Press Release", cat: "Leadership", a: "news-globalbank" },
    { co: "SafeStorage", h: "EU announces new 7-year data retention requirements for financial services", d: "4 days ago", ty: "Regulation", cat: "Regulation", a: "news-safestorage" },
    { co: "Apex FinTech", h: "Apex launches real-time fraud detection suite for enterprise clients", d: "5 days ago", ty: "Product", cat: "Product", a: "news-apex" },
    { co: "Industry", h: "Veeam announces AI-powered recovery orchestration competing with NexusFlow", d: "6 days ago", ty: "Competitor", cat: "Competitor", a: "greeting" },
    { co: "DataGuard Systems", h: "DataGuard opens APAC headquarters in Singapore, targets 3x regional growth", d: "1 week ago", ty: "Expansion", cat: "Expansion", a: "news-dataguard" },
    { co: "Global Bank", h: "New US-EU data transfer framework impacts Global Bank's European operations", d: "2 weeks ago", ty: "Policy", cat: "Geo-Political", a: "news-globalbank" },
  ];

  const NewsFilters = ({ showCategory = null }) => (
    <div className="space-y-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
      <div><p className="text-xs text-gray-500 mb-2">Show top:</p><div className="flex gap-2">{['10', '30', '50'].map(n => <FilterBtn key={n} label={n} active={newsCount === n} onClick={() => setNewsCount(n)} />)}</div></div>
      <div><p className="text-xs text-gray-500 mb-2">Time period:</p><div className="flex gap-2">{['7 days', '14 days', '30 days'].map(d => <FilterBtn key={d} label={d} active={newsDays === d} onClick={() => setNewsDays(d)} />)}</div></div>
      <div><p className="text-xs text-gray-500 mb-2">Account:</p><select value={newsAccount} onChange={(e) => setNewsAccount(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white"><option>All Accounts</option><option>Apex FinTech</option><option>CloudVault Co</option><option>DataGuard Systems</option><option>Global Bank</option><option>SafeStorage</option></select></div>
      <p className="text-xs text-gray-600 pt-2 border-t">Showing top {newsCount} {showCategory || 'news'} from last {newsDays} for {newsAccount}</p>
    </div>
  );

  const filterNews = (category = null) => {
    let filtered = allNews;
    if (category) filtered = allNews.filter(n => n.cat === category);
    if (newsAccount !== 'All Accounts') filtered = filtered.filter(n => n.co === newsAccount || n.co === 'Industry');
    return filtered.slice(0, parseInt(newsCount));
  };

  const ChatInput = () => (
    <div className="bg-white rounded-xl shadow-lg border-2 border-blue-100 p-4 mx-4 my-3">
      <p className="text-xs text-gray-500 mb-2 flex items-center gap-1"><Sparkles size={12} className="text-purple-500"/>Ask me anything or upload a file to analyze</p>
      <div className="flex gap-2 items-end">
        <div className="flex-1">
          {chatFile && (<div className="flex items-center gap-2 mb-2 px-3 py-2 bg-blue-50 rounded-lg border border-blue-200"><FileText size={16} className="text-blue-600"/><span className="text-xs text-blue-800 flex-1 truncate">{chatFile.name}</span><button onClick={() => setChatFile(null)} className="text-blue-600 hover:text-blue-800"><X size={14}/></button></div>)}
          <div className="flex gap-2">
            <input type="text" value={inputText} onChange={(e) => setInputText(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()} placeholder="Ask about accounts, deals, strategies..." className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"/>
            <input type="file" ref={chatFileInputRef} onChange={handleChatFileUpload} className="hidden" accept=".pdf,.doc,.docx,.txt,.csv,.xlsx"/>
            <button onClick={() => chatFileInputRef.current?.click()} className="px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg border border-gray-300"><Paperclip size={18} className="text-gray-600"/></button>
            <button onClick={handleSendMessage} className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg"><Send size={18}/></button>
          </div>
        </div>
      </div>
    </div>
  );

  const render = (type) => {
    switch(type) {
      case 'greeting':
        return (
          <div>
            <div className="flex items-center gap-2 mb-3"><Sparkles className="text-purple-600" size={22}/><span className="text-lg font-semibold">Good morning, Sarah! ☀️</span></div>
            <p className="text-gray-700 mb-4 text-sm">Here are your <strong>Top 5 Priority Actions</strong> for today:</p>
            <div className="space-y-2">
              <RecCard p={94} b="HOT SIGNAL" bc="bg-red-100 text-red-700" t="Apex FinTech - M&A Opportunity" d="Acquired Lumina. Perfect for data consolidation." m="News: Today" a="apex-details" al="Tell me about Apex FinTech"/>
              <RecCard p={89} b="FUNDING" bc="bg-blue-100 text-blue-700" t="DataGuard Systems - Series C" d="Just raised $50M. Infrastructure scaling needs." m="News: Yesterday" a="dataguard-details" al="Tell me about DataGuard"/>
              <RecCard p={82} b="HIGH ENGAGEMENT" bc="bg-green-100 text-green-700" t="CloudVault Co - Active Research" d="3 pricing visits + whitepaper download today." m="Pain: Latency issues" a="cloudvault-details" al="What about CloudVault?"/>
              <RecCard p={78} b="STALLED" bc="bg-yellow-100 text-yellow-700" t="Global Bank - 16 Days No Activity" d="$250K stuck in Technical Validation." m="Champion: John Miller" a="globalbank-details" al="Help re-engage Global Bank"/>
              <RecCard p={75} b="PENDING" bc="bg-orange-100 text-orange-700" t="SafeStorage RFP - 5 Days Pending" d="Cloud-to-Cloud Recovery proposal awaiting review." m="Value: $180K" a="rfp-details" al="Show RFP status"/>
            </div>
            <div className="mt-5 pt-4 border-t border-gray-200">
              <p className="text-xs text-gray-600 mb-2">Explore other areas:</p>
              <div className="flex flex-wrap gap-2">
                <CatBtn i={<Newspaper size={14}/>} l="What's happening with my accounts?" a="account-news"/>
                <CatBtn i={<HelpCircle size={14}/>} l="Who should I reach out to?" a="outreach"/>
                <CatBtn i={<AlertCircle size={14}/>} l="What's holding me up?" a="blockers"/>
                <CatBtn i={<BarChart3 size={14}/>} l="How am I tracking?" a="pipeline"/>
              </div>
            </div>
          </div>
        );

      case 'account-news':
        return (
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900 flex items-center gap-2"><Newspaper className="text-blue-600" size={20}/>What's Happening With Your Accounts?</h3>
            <p className="text-sm text-gray-700">Top news across your accounts:</p>
            <div className="space-y-2">{allNews.slice(0, 5).map((n, i) => <NewsItem key={i} {...n} />)}</div>
            <div className="pt-4 border-t">
              <p className="text-xs text-gray-600 mb-2">Browse by category:</p>
              <div className="grid grid-cols-2 gap-2">
                <NewsCat i="🚀" t="Expansion" c="2" col="bg-green-50 border-green-200" a="news-expansion"/>
                <NewsCat i="📦" t="New Products" c="1" col="bg-cyan-50 border-cyan-200" a="news-products"/>
                <NewsCat i="👔" t="Leadership" c="1" col="bg-purple-50 border-purple-200" a="news-leadership"/>
                <NewsCat i="⚠️" t="Pain Points" c="1" col="bg-red-50 border-red-200" a="news-painpoints"/>
                <NewsCat i="⚔️" t="Competitors" c="1" col="bg-orange-50 border-orange-200" a="news-competitors"/>
                <NewsCat i="🌍" t="Geo-Political" c="1" col="bg-slate-50 border-slate-200" a="news-geopolitical"/>
                <NewsCat i="🔒" t="Regulations" c="1" col="bg-yellow-50 border-yellow-200" a="news-regulations"/>
                <NewsCat i="💰" t="Funding" c="1" col="bg-blue-50 border-blue-200" a="news-funding"/>
              </div>
            </div>
            <Btn l="↩️ Back to priorities" a="greeting"/>
          </div>
        );

      case 'news-expansion':
        return (<div className="space-y-4"><h3 className="font-semibold text-gray-900">🚀 Expansion News</h3><NewsFilters showCategory="Expansion" /><div className="space-y-2">{filterNews('Expansion').map((n, i) => <NewsItem key={i} {...n} />)}</div><Btn l="↩️ Back to account news" a="account-news"/></div>);

      case 'news-products':
        return (<div className="space-y-4"><h3 className="font-semibold text-gray-900">📦 New Products</h3><NewsFilters showCategory="Product" /><div className="space-y-2">{filterNews('Product').map((n, i) => <NewsItem key={i} {...n} />)}</div><Btn l="↩️ Back to account news" a="account-news"/></div>);

      case 'news-leadership':
        return (<div className="space-y-4"><h3 className="font-semibold text-gray-900">👔 Leadership Changes</h3><NewsFilters showCategory="Leadership" /><div className="space-y-2">{filterNews('Leadership').map((n, i) => <NewsItem key={i} {...n} />)}</div><Btn l="↩️ Back to account news" a="account-news"/></div>);

      case 'news-painpoints':
        return (<div className="space-y-4"><h3 className="font-semibold text-gray-900">⚠️ Pain Points</h3><NewsFilters showCategory="Pain Point" /><div className="space-y-2">{filterNews('Pain Point').map((n, i) => <NewsItem key={i} {...n} />)}</div><Btn l="↩️ Back to account news" a="account-news"/></div>);

      case 'news-competitors':
        return (<div className="space-y-4"><h3 className="font-semibold text-gray-900">⚔️ Competitor News</h3><NewsFilters showCategory="Competitor" /><div className="space-y-2">{filterNews('Competitor').map((n, i) => <NewsItem key={i} {...n} />)}</div><Btn l="↩️ Back to account news" a="account-news"/></div>);

      case 'news-geopolitical':
        return (<div className="space-y-4"><h3 className="font-semibold text-gray-900">🌍 Geo-Political News</h3><NewsFilters showCategory="Geo-Political" /><div className="space-y-2">{filterNews('Geo-Political').map((n, i) => <NewsItem key={i} {...n} />)}</div><Btn l="↩️ Back to account news" a="account-news"/></div>);

      case 'news-regulations':
        return (<div className="space-y-4"><h3 className="font-semibold text-gray-900">🔒 Regulations</h3><NewsFilters showCategory="Regulation" /><div className="space-y-2">{filterNews('Regulation').map((n, i) => <NewsItem key={i} {...n} />)}</div><Btn l="↩️ Back to account news" a="account-news"/></div>);

      case 'news-funding':
        return (<div className="space-y-4"><h3 className="font-semibold text-gray-900">💰 Funding News</h3><NewsFilters showCategory="Funding" /><div className="space-y-2">{filterNews('Funding').map((n, i) => <NewsItem key={i} {...n} />)}</div><Btn l="↩️ Back to account news" a="account-news"/></div>);

      case 'news-apex':
        return (
          <div className="space-y-3">
            <h3 className="font-semibold">📰 Apex FinTech Acquisition</h3>
            <div className="bg-blue-50 border-l-4 border-blue-500 p-3 rounded"><p className="font-semibold text-blue-900 text-sm">Apex acquires Lumina Financial for $200M</p><p className="text-xs text-blue-700">TechCrunch • Today • Breaking</p></div>
            <p className="text-sm text-gray-700">This acquisition adds 500+ enterprise customers and creates immediate data consolidation needs.</p>
            <a href="https://techcrunch.com/2024/01/15/apex-fintech-acquires-lumina-financial-200m-deal/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 p-3 bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200 text-sm text-blue-600 hover:text-blue-800"><Newspaper size={16}/><span className="flex-1">Read full story on TechCrunch</span><span className="text-gray-400">↗</span></a>
            <div className="bg-green-50 p-3 rounded-lg"><p className="text-sm text-green-900"><strong>AI Tip:</strong> Reach out to David Chen within 48 hours about data consolidation.</p></div>
            <div className="space-y-2"><Btn l="📧 Draft outreach email" a="apex-email"/><Btn l="↩️ Back to news" a="account-news"/></div>
          </div>
        );

      case 'news-dataguard':
        return (<div className="space-y-3"><h3 className="font-semibold">📰 DataGuard Series C</h3><div className="bg-blue-50 border-l-4 border-blue-500 p-3 rounded"><p className="font-semibold text-blue-900 text-sm">DataGuard closes $50M Series C led by Sequoia</p><p className="text-xs text-blue-700">Forbes • Yesterday • Funding</p></div><p className="text-sm text-gray-700">Fresh capital means budget for infrastructure investments and rapid scaling needs.</p><div className="space-y-2"><Btn l="📧 Draft outreach to Mark Stevens" a="dataguard-email"/><Btn l="↩️ Back to news" a="account-news"/></div></div>);

      case 'news-cloudvault':
        return (<div className="space-y-3"><h3 className="font-semibold">📰 CloudVault Pain Point</h3><div className="bg-red-50 border-l-4 border-red-500 p-3 rounded"><p className="font-semibold text-red-900 text-sm">CTO posts about critical latency issues</p><p className="text-xs text-red-700">LinkedIn • 2 days ago • Social</p></div><p className="text-sm text-gray-700">Public acknowledgment means internal pressure to fix. Our Elastic Orchestration directly addresses this.</p><div className="bg-green-50 p-3 rounded-lg"><p className="text-sm text-green-900"><strong>AI Tip:</strong> Strike while hot! Reference 70% latency improvement.</p></div><div className="space-y-2"><Btn l="📧 Draft email addressing latency" a="cloudvault-email"/><Btn l="↩️ Back to news" a="account-news"/></div></div>);

      case 'news-globalbank':
        return (<div className="space-y-3"><h3 className="font-semibold">📰 Global Bank Leadership</h3><div className="bg-purple-50 border-l-4 border-purple-500 p-3 rounded"><p className="font-semibold text-purple-900 text-sm">New CISO: Former AWS security chief joins</p><p className="text-xs text-purple-700">WSJ • 3 days ago • Press Release</p></div><p className="text-sm text-gray-700">New security leadership often means fresh vendor evaluations. Good time to re-engage.</p><div className="space-y-2"><Btn l="📧 Draft re-engagement email" a="globalbank-email"/><Btn l="↩️ Back to news" a="account-news"/></div></div>);

      case 'news-safestorage':
        return (<div className="space-y-3"><h3 className="font-semibold">📰 New EU Regulation</h3><div className="bg-yellow-50 border-l-4 border-yellow-500 p-3 rounded"><p className="font-semibold text-yellow-900 text-sm">EU announces 7-year data retention requirements</p><p className="text-xs text-yellow-700">Reuters • 4 days ago • Regulation</p></div><p className="text-sm text-gray-700">Creates urgency for compliant backup solutions. Emphasize compliance in RFP.</p><div className="space-y-2"><Btn l="📄 Review RFP compliance section" a="rfp-details"/><Btn l="↩️ Back to news" a="account-news"/></div></div>);

      case 'apex-details':
        return (<div className="space-y-3"><h3 className="font-semibold flex items-center gap-2"><TrendingUp className="text-red-600" size={18}/>Apex FinTech</h3><div className="bg-blue-50 border-l-4 border-blue-500 p-3 rounded"><p className="text-sm text-blue-900"><strong>Opportunity:</strong> M&A creates data consolidation white space.</p></div><div className="text-sm"><Info l="Score:" v="94/100" c="text-green-600"/><Info l="Contact:" v="David Chen, CTO"/><Info l="Activity:" v="Case study view 2hrs ago"/></div><div className="space-y-2"><Btn l="📧 Draft outreach email" a="apex-email"/><Btn l="📰 See M&A news" a="news-apex"/><Btn l="↩️ Back" a="greeting"/></div></div>);

      case 'apex-email':
        return (<div className="space-y-3"><h3 className="font-semibold flex items-center gap-2"><Mail className="text-blue-600" size={18}/>Email - Apex FinTech</h3><div className="bg-white border border-gray-300 rounded-lg p-3 font-mono text-xs"><p><strong>To:</strong> david.chen@apexfintech.com</p><p><strong>Subject:</strong> Consolidating Apex + Lumina infrastructure</p><div className="mt-2 pt-2 border-t whitespace-pre-wrap text-gray-700">{`Hi David,

Congrats on the Lumina acquisition! Post-M&A, companies face challenges unifying backup policies across systems.

We helped FinanceHub consolidate 3 systems into one, reducing RTO by 60%.

15-minute call next week?

Best, Sarah`}</div></div><div className="flex gap-2"><button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm">Send</button><button className="px-4 py-2 bg-gray-100 rounded-lg text-sm">Edit</button></div><Btn l="↩️ Back to Apex" a="apex-details"/></div>);

      case 'cloudvault-details':
        return (<div className="space-y-3"><h3 className="font-semibold flex items-center gap-2"><Target className="text-green-600" size={18}/>CloudVault Co</h3><div className="bg-green-50 border-l-4 border-green-500 p-3 rounded"><p className="text-sm text-green-900"><strong>High Engagement:</strong> 3 pricing visits + download today!</p></div><div className="text-sm"><Info l="Score:" v="82/100" c="text-green-600"/><Info l="Contact:" v="Maria Santos, VP Infra"/><Info l="Pain:" v="Latency issues (CTO post)"/></div><div className="space-y-2"><Btn l="📧 Draft email on latency" a="cloudvault-email"/><Btn l="📰 See pain point news" a="news-cloudvault"/><Btn l="↩️ Back" a="greeting"/></div></div>);

      case 'cloudvault-email':
        return (<div className="space-y-3"><h3 className="font-semibold flex items-center gap-2"><Mail className="text-blue-600" size={18}/>Email - CloudVault</h3><div className="bg-white border border-gray-300 rounded-lg p-3 font-mono text-xs"><p><strong>To:</strong> maria.santos@cloudvault.com</p><p><strong>Subject:</strong> Solving CloudVault's latency challenge</p><div className="mt-2 pt-2 border-t whitespace-pre-wrap text-gray-700">{`Hi Maria,

I saw your CTO's post about latency challenges. We've helped similar companies reduce recovery latency by 70%.

15 minutes for a walkthrough?

Best, Sarah`}</div></div><div className="flex gap-2"><button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm">Send</button></div><Btn l="↩️ Back to CloudVault" a="cloudvault-details"/></div>);

      case 'rfp-details':
        return (
          <div className="space-y-3">
            <h3 className="font-semibold flex items-center gap-2"><Clock className="text-orange-600" size={18}/>SafeStorage RFP</h3>
            <div className="bg-orange-50 border-l-4 border-orange-500 p-3 rounded"><p className="text-sm text-orange-900"><strong>⏰ Pending for 5 days</strong></p></div>
            <div className="text-sm"><Info l="Value:" v="$180,000"/><Info l="Account:" v="SafeStorage Inc."/><Info l="Stage:" v="Proposal"/></div>
            <div className="bg-gradient-to-r from-purple-50 to-blue-50 p-4 rounded-lg border border-purple-200">
              <div className="flex items-center gap-2 mb-2"><Sparkles size={16} className="text-purple-600"/><p className="font-semibold text-sm text-purple-900">Generate RFP from Template</p></div>
              <p className="text-xs text-gray-600 mb-3">Upload a sample RFP document and I'll generate a customized response based on its structure.</p>
              <input type="file" ref={fileInputRef} onChange={handleFileUpload} className="hidden" accept=".pdf,.doc,.docx,.txt"/>
              {uploadedFile ? (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 px-3 py-2 bg-white rounded-lg border border-purple-200"><FileText size={18} className="text-purple-600"/><span className="text-sm text-gray-800 flex-1 truncate">{uploadedFile.name}</span><button onClick={() => setUploadedFile(null)} className="text-gray-400 hover:text-gray-600"><X size={16}/></button></div>
                  <button onClick={handleGenerateFromFile} className="w-full px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm flex items-center justify-center gap-2"><Sparkles size={14}/>Generate RFP Response</button>
                </div>
              ) : (
                <button onClick={() => fileInputRef.current?.click()} className="w-full px-4 py-2.5 bg-white hover:bg-gray-50 rounded-lg border-2 border-dashed border-purple-300 text-sm text-purple-700 flex items-center justify-center gap-2"><Upload size={16}/>Upload Sample RFP Document</button>
              )}
            </div>
            <div className="space-y-2"><Btn l="📄 View Existing RFP Response Draft" a="rfp-response"/><Btn l="↩️ Back" a="greeting"/></div>
          </div>
        );

      case 'rfp-generated':
        return (<div className="space-y-4"><div className="flex justify-between items-start"><h3 className="font-semibold text-gray-900">Generated RFP Response</h3><span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs flex items-center gap-1"><Sparkles size={12}/>AI Generated</span></div><div className="bg-green-50 border-l-4 border-green-500 p-3 rounded"><p className="text-sm text-green-900"><strong>✓ Success!</strong> I've analyzed your uploaded template and generated a customized RFP response.</p></div><div className="space-y-2"><div className="p-3 bg-gray-50 rounded border"><h4 className="font-semibold text-sm">1. Executive Summary</h4><p className="text-xs text-gray-600 mt-1">Based on your template structure, NexusFlow proposes a comprehensive data protection solution...</p></div><div className="p-3 bg-gray-50 rounded border"><h4 className="font-semibold text-sm">2. Technical Requirements</h4><p className="text-xs text-gray-600 mt-1">RTO: &lt;15 min • Retention: 7+ years • Multi-cloud support</p></div><div className="p-3 bg-gray-50 rounded border"><h4 className="font-semibold text-sm">3. Pricing Summary</h4><p className="text-xs text-gray-600 mt-1">Total Annual: $180,000</p></div></div><div className="flex gap-2"><button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm">Download PDF</button><button className="px-4 py-2 bg-gray-100 rounded-lg text-sm">Edit</button></div><Btn l="↩️ Back to RFP Status" a="rfp-details"/></div>);

      case 'rfp-response':
        return (
          <div className="space-y-4">
            <div className="flex justify-between items-start">
              <h3 className="font-semibold text-gray-900">SafeStorage Data Resilience Suite | RFP Response Draft</h3>
              <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs flex items-center gap-1"><Sparkles size={12}/>AI Generated</span>
            </div>
            <div className="text-xs text-gray-500">Date: January 9, 2026</div>
            <div className="text-xs text-gray-600 italic">Subject: Proposal for SafeStorage Data Platform Distribution & Support</div>
            
            <div className="bg-blue-50 border-l-4 border-blue-500 p-3 rounded">
              <p className="text-xs text-blue-900">Based on the structure of the Veeam document you provided, I have generated a comprehensive RFP response for SafeStorage Inc. This draft incorporates the 2026 pricing adjustments, portable licensing models, and tiered service levels found in your sample.</p>
            </div>

            <div className="space-y-4 text-sm">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">1. Executive Summary</h4>
                <p className="text-gray-700 text-xs">NexusFlow (as an authorized Platinum Partner) is pleased to propose the SafeStorage Data Resilience Suite as the foundation of your data protection strategy. In response to modern ransomware threats, our solution provides "Radical Resilience" through a single, portable licensing model (VUL) that protects workloads across on-premises, hybrid cloud (AWS/Azure/GCP), and SaaS environments.</p>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-2">2. Individual Product RFPs</h4>
                <div className="space-y-3">
                  <div className="bg-gray-50 p-3 rounded border">
                    <div className="flex justify-between items-start"><p className="font-semibold text-gray-800 text-xs">Product A: SafeStorage Data Platform</p><span className="px-2 py-0.5 bg-purple-100 text-purple-700 rounded text-xs">Premium</span></div>
                    <ul className="text-xs text-gray-600 mt-1 space-y-1"><li><strong>Focus:</strong> Hybrid cloud backup, rapid recovery, and AI-driven monitoring</li><li><strong>Licensing:</strong> Universal License (VUL) – Portable instances sold in bundles of 10</li><li><strong>Key Value:</strong> Includes "Security Threat Center" for posture scoring and automated recovery orchestration</li></ul>
                  </div>
                  <div className="bg-gray-50 p-3 rounded border">
                    <div className="flex justify-between items-start"><p className="font-semibold text-gray-800 text-xs">Product B: SafeStorage for Microsoft 365</p><span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded text-xs">Advanced</span></div>
                    <ul className="text-xs text-gray-600 mt-1 space-y-1"><li><strong>Focus:</strong> Comprehensive protection for Exchange Online, SharePoint, OneDrive, and Teams</li><li><strong>Licensing:</strong> Per User / Annual Subscription (Min. 10 users)</li><li><strong>Key Value:</strong> Addresses "Shared Responsibility Model" with 3-5TB/hr restore speeds</li></ul>
                  </div>
                  <div className="bg-gray-50 p-3 rounded border">
                    <div className="flex justify-between items-start"><p className="font-semibold text-gray-800 text-xs">Product C: SafeStorage Data Cloud (SaaS)</p><span className="px-2 py-0.5 bg-purple-100 text-purple-700 rounded text-xs">Premium</span></div>
                    <ul className="text-xs text-gray-600 mt-1 space-y-1"><li><strong>Focus:</strong> Fully managed Backup-as-a-Service (BaaS) for Azure and M365</li><li><strong>Licensing:</strong> Per User or Per Managed Workload / Month</li><li><strong>Key Value:</strong> Zero infrastructure management with unlimited cloud storage</li></ul>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-2">3. Partner Price Quote Template (2026 Pricing)</h4>
                <p className="text-xs text-gray-600 italic mb-2">Note: Reflects the standard 2026 MSRP adjustment of approximately 6%</p>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs border rounded">
                    <thead className="bg-gray-100"><tr><th className="p-2 text-left border-b">Product Name</th><th className="p-2 text-left border-b">Tier</th><th className="p-2 text-left border-b">License Metric</th><th className="p-2 text-center border-b">Qty</th><th className="p-2 text-right border-b">MSRP</th><th className="p-2 text-right border-b">Partner Net</th><th className="p-2 text-right border-b">Subtotal</th></tr></thead>
                    <tbody>
                      <tr><td className="p-2 border-b">SafeStorage Platform</td><td className="p-2 border-b"><span className="px-1.5 py-0.5 bg-purple-100 text-purple-700 rounded text-xs">Premium</span></td><td className="p-2 border-b">10-Instance VUL</td><td className="p-2 border-b text-center">5</td><td className="p-2 border-b text-right">$1,650</td><td className="p-2 border-b text-right">$1,155</td><td className="p-2 border-b text-right">$5,775</td></tr>
                      <tr><td className="p-2 border-b">SafeStorage MS 365</td><td className="p-2 border-b"><span className="px-1.5 py-0.5 bg-blue-100 text-blue-700 rounded text-xs">Advanced</span></td><td className="p-2 border-b">Per User</td><td className="p-2 border-b text-center">250</td><td className="p-2 border-b text-right">$34</td><td className="p-2 border-b text-right">$23.80</td><td className="p-2 border-b text-right">$5,950</td></tr>
                      <tr><td className="p-2 border-b">Data Cloud</td><td className="p-2 border-b"><span className="px-1.5 py-0.5 bg-purple-100 text-purple-700 rounded text-xs">Premium</span></td><td className="p-2 border-b">Per User</td><td className="p-2 border-b text-center">100</td><td className="p-2 border-b text-right">$84</td><td className="p-2 border-b text-right">$58.80</td><td className="p-2 border-b text-right">$5,880</td></tr>
                      <tr><td className="p-2 border-b">Cyber Secure Program</td><td className="p-2 border-b"><span className="px-1.5 py-0.5 bg-gray-100 text-gray-700 rounded text-xs">Add-on</span></td><td className="p-2 border-b">One-time Fee</td><td className="p-2 border-b text-center">1</td><td className="p-2 border-b text-right">$5,000</td><td className="p-2 border-b text-right">$3,500</td><td className="p-2 border-b text-right">$3,500</td></tr>
                      <tr className="bg-blue-50 font-semibold"><td className="p-2" colSpan="6">TOTAL ANNUAL</td><td className="p-2 text-right">$21,105</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-2">4. Deployment & Support</h4>
                <div className="space-y-2 text-xs text-gray-700">
                  <div className="flex items-start gap-2"><span className="text-green-600">✓</span><p><strong>Portability:</strong> VUL licenses can be moved from on-premises VMs to cloud instances without additional costs</p></div>
                  <div className="flex items-start gap-2"><span className="text-green-600">✓</span><p><strong>Ransomware Warranty:</strong> Premium tier includes coverage for up to $5M in data recovery costs</p></div>
                  <div className="flex items-start gap-2"><span className="text-green-600">✓</span><p><strong>NFR Access:</strong> Authorized distributors receive 20 VUL instances for lab/demo use</p></div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-2">5. Summary of Tiers</h4>
                <div className="grid grid-cols-3 gap-2 text-xs">
                  <div className="bg-gray-50 p-2 rounded border"><p className="font-semibold text-gray-800">Foundation</p><p className="text-gray-600">Backup & Recovery only</p></div>
                  <div className="bg-blue-50 p-2 rounded border border-blue-200"><p className="font-semibold text-blue-800">Advanced</p><p className="text-blue-600">+ Monitoring, Analytics, AI Insights</p></div>
                  <div className="bg-purple-50 p-2 rounded border border-purple-200"><p className="font-semibold text-purple-800">Premium</p><p className="text-purple-600">+ Recovery Orchestration, Cyber Recovery</p></div>
                </div>
              </div>
            </div>

            <div className="space-y-2 pt-2"><Btn l="↩️ Back to RFP Status" a="rfp-details"/></div>
          </div>
        );

      case 'globalbank-details':
        return (<div className="space-y-3"><h3 className="font-semibold flex items-center gap-2"><AlertCircle className="text-yellow-600" size={18}/>Global Bank - Stalled</h3><div className="bg-yellow-50 border-l-4 border-yellow-500 p-3 rounded"><p className="text-sm text-yellow-900"><strong>⚠️ At Risk:</strong> $250K, 16 days no activity.</p></div><div className="text-sm"><Info l="Value:" v="$250,000"/><Info l="Champion:" v="John Miller"/><Info l="News:" v="New CISO appointed" c="text-purple-600"/></div><div className="space-y-2"><Btn l="📧 Draft re-engagement email" a="globalbank-email"/><Btn l="📰 See CISO news" a="news-globalbank"/><Btn l="↩️ Back" a="greeting"/></div></div>);

      case 'globalbank-email':
        return (<div className="space-y-3"><h3 className="font-semibold flex items-center gap-2"><Mail className="text-blue-600" size={18}/>Re-engagement Email</h3><div className="bg-white border border-gray-300 rounded-lg p-3 font-mono text-xs"><p><strong>To:</strong> john.miller@globalbank.com</p><p><strong>Subject:</strong> Checking in + congrats on new CISO</p><div className="mt-2 pt-2 border-t whitespace-pre-wrap text-gray-700">{`Hi John,

Happy New Year! Congrats on Sarah Martinez joining as CISO.

With new security leadership, this might be a good time to revisit our conversation. Would SOC 2 docs or a custom ROI calculator help?

Best, Sarah`}</div></div><div className="flex gap-2"><button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm">Send</button></div><Btn l="↩️ Back to Global Bank" a="globalbank-details"/></div>);

      case 'dataguard-details':
        return (<div className="space-y-3"><h3 className="font-semibold flex items-center gap-2"><TrendingUp className="text-purple-600" size={18}/>DataGuard Systems</h3><div className="bg-purple-50 border-l-4 border-purple-500 p-3 rounded"><p className="text-sm text-purple-900"><strong>Opportunity:</strong> $50M Series C = scaling needs.</p></div><div className="text-sm"><Info l="Score:" v="89/100" c="text-green-600"/><Info l="Contact:" v="Mark Stevens, CTO"/></div><div className="space-y-2"><Btn l="📧 Draft outreach" a="dataguard-email"/><Btn l="📰 See funding news" a="news-dataguard"/><Btn l="↩️ Back" a="greeting"/></div></div>);

      case 'dataguard-email':
        return (<div className="space-y-3"><h3 className="font-semibold flex items-center gap-2"><Mail className="text-blue-600" size={18}/>Email - DataGuard</h3><div className="bg-white border border-gray-300 rounded-lg p-3 font-mono text-xs"><p><strong>To:</strong> mark.stevens@dataguard.com</p><p><strong>Subject:</strong> Scaling infrastructure post-Series C</p><div className="mt-2 pt-2 border-t whitespace-pre-wrap text-gray-700">{`Hi Mark,

Congrats on the $50M! Companies at your stage often struggle with 99.99% RTOs while scaling.

We helped TechFlow reduce RTO by 60%. Quick call Tuesday?

Best, Sarah`}</div></div><div className="flex gap-2"><button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm">Send</button></div><Btn l="↩️ Back to DataGuard" a="dataguard-details"/></div>);

      case 'outreach':
        return (
          <div className="space-y-4">
            <h3 className="font-semibold flex items-center gap-2"><HelpCircle className="text-blue-600" size={18}/>Who Should You Reach Out To?</h3>
            <div className="space-y-3">
              <button onClick={() => click('outreach-hot', 'Show Hot Accounts')} className="w-full text-left p-4 bg-gradient-to-r from-green-50 to-blue-50 hover:from-green-100 hover:to-blue-100 rounded-lg border border-green-200"><div className="flex justify-between items-start mb-2"><h4 className="font-semibold text-gray-900 text-sm">🔥 Hot Accounts - Recent Signals</h4><span className="text-xs font-semibold text-green-700">$565K</span></div><p className="text-xs text-gray-600">3 accounts with signals from the last 7 days • Avg Score: 88</p></button>
              <button onClick={() => click('outreach-stalled', 'Show Stalled Deals')} className="w-full text-left p-4 bg-yellow-50 hover:bg-yellow-100 rounded-lg border border-yellow-200"><div className="flex justify-between items-start mb-2"><h4 className="font-semibold text-gray-900 text-sm">⚠️ Stalled Deals - With External Signals</h4><span className="text-xs font-semibold text-yellow-700">$310K</span></div><p className="text-xs text-gray-600">2 deals with no activity for 14+ days but have re-engagement opportunities</p></button>
              <button onClick={() => click('outreach-nurture', 'Show Nurture Accounts')} className="w-full text-left p-4 bg-purple-50 hover:bg-purple-100 rounded-lg border border-purple-200"><div className="flex justify-between items-start mb-2"><h4 className="font-semibold text-gray-900 text-sm">🌱 Nurture - Older Signals & Engagement</h4><span className="text-xs font-semibold text-purple-700">$620K potential</span></div><p className="text-xs text-gray-600">5 accounts showed interest 2-4 weeks ago • Worth re-engaging with nurturing approach</p></button>
            </div>
            <Btn l="↩️ Back to priorities" a="greeting"/>
          </div>
        );

      case 'outreach-hot':
        return (
          <div className="space-y-4">
            <h3 className="font-semibold">🔥 Hot Accounts - Recent Signals</h3>
            <p className="text-xs text-gray-600">3 accounts • $565K total value • Signals from last 7 days</p>
            <div className="space-y-2">
              <button onClick={() => click('apex-details', 'Tell me about Apex FinTech')} className="w-full text-left p-3 bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200"><div className="flex items-start gap-3"><div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-purple-600 text-white rounded-full flex items-center justify-center font-bold text-sm">94</div><div className="flex-1"><span className="px-2 py-0.5 rounded text-xs font-semibold bg-red-100 text-red-700">HOT SIGNAL</span><h4 className="font-semibold text-gray-900 text-sm mt-1">Apex FinTech - M&A Opportunity</h4><p className="text-xs text-gray-600">Acquired Lumina for $200M. Perfect timing for data consolidation pitch.</p><p className="text-xs text-gray-500 mt-1">News: Today • Contact: David Chen, CTO</p></div></div></button>
              <button onClick={() => click('dataguard-details', 'Tell me about DataGuard')} className="w-full text-left p-3 bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200"><div className="flex items-start gap-3"><div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-purple-600 text-white rounded-full flex items-center justify-center font-bold text-sm">89</div><div className="flex-1"><span className="px-2 py-0.5 rounded text-xs font-semibold bg-blue-100 text-blue-700">FUNDING</span><h4 className="font-semibold text-gray-900 text-sm mt-1">DataGuard Systems - Series C</h4><p className="text-xs text-gray-600">Just raised $50M from Sequoia. Infrastructure scaling needs imminent.</p><p className="text-xs text-gray-500 mt-1">News: Yesterday • Contact: Mark Stevens, CTO</p></div></div></button>
              <button onClick={() => click('cloudvault-details', 'Tell me about CloudVault')} className="w-full text-left p-3 bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200"><div className="flex items-start gap-3"><div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-purple-600 text-white rounded-full flex items-center justify-center font-bold text-sm">82</div><div className="flex-1"><span className="px-2 py-0.5 rounded text-xs font-semibold bg-green-100 text-green-700">HIGH ENGAGEMENT</span><h4 className="font-semibold text-gray-900 text-sm mt-1">CloudVault Co - Active Research</h4><p className="text-xs text-gray-600">3 pricing page visits + whitepaper download today. CTO posted about latency issues.</p><p className="text-xs text-gray-500 mt-1">Activity: Today • Contact: Maria Santos, VP Infra</p></div></div></button>
            </div>
            <Btn l="↩️ Back to outreach" a="outreach"/>
          </div>
        );

      case 'outreach-stalled':
        return (
          <div className="space-y-4">
            <h3 className="font-semibold">⚠️ Stalled Deals - With External Signals</h3>
            <p className="text-xs text-gray-600">2 deals • $310K total value • No activity 14+ days but have re-engagement opportunities</p>
            <div className="space-y-2">
              <button onClick={() => click('globalbank-details', 'Help with Global Bank')} className="w-full text-left p-3 bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200"><div className="flex items-start gap-3"><div className="w-9 h-9 bg-gradient-to-br from-yellow-400 to-orange-500 text-white rounded-full flex items-center justify-center font-bold text-sm">78</div><div className="flex-1"><span className="px-2 py-0.5 rounded text-xs font-semibold bg-yellow-100 text-yellow-700">STALLED</span><h4 className="font-semibold text-gray-900 text-sm mt-1">Global Bank - Technical Validation</h4><p className="text-xs text-gray-600">$250K deal stuck for 16 days. New CISO appointed - perfect re-engagement angle.</p><p className="text-xs text-gray-500 mt-1">Champion: John Miller • Signal: Leadership change 3 days ago</p><p className="text-xs text-blue-600 mt-1">📡 New CISO Sarah Martinez (ex-AWS) could restart evaluation</p></div></div></button>
              <button onClick={() => click('healthlink-details', 'Help with HealthLink')} className="w-full text-left p-3 bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200"><div className="flex items-start gap-3"><div className="w-9 h-9 bg-gradient-to-br from-yellow-400 to-orange-500 text-white rounded-full flex items-center justify-center font-bold text-sm">72</div><div className="flex-1"><span className="px-2 py-0.5 rounded text-xs font-semibold bg-yellow-100 text-yellow-700">STALLED</span><h4 className="font-semibold text-gray-900 text-sm mt-1">HealthLink - Value Alignment</h4><p className="text-xs text-gray-600">$60K deal stuck for 14 days. CTO recently posted about compliance challenges.</p><p className="text-xs text-gray-500 mt-1">Champion: Dr. Amy Walsh • Signal: LinkedIn post 5 days ago</p><p className="text-xs text-blue-600 mt-1">📡 CTO mentioned HIPAA audit pressure - our compliance features are relevant</p></div></div></button>
            </div>
            <div className="bg-green-50 p-3 rounded-lg border border-green-200"><p className="text-xs text-green-900"><strong>💡 AI Tip:</strong> Both accounts have recent external signals. Use these as conversation starters to re-engage without seeming pushy.</p></div>
            <Btn l="↩️ Back to outreach" a="outreach"/>
          </div>
        );

      case 'healthlink-details':
        return (<div className="space-y-3"><h3 className="font-semibold flex items-center gap-2"><AlertCircle className="text-yellow-600" size={18}/>HealthLink - Stalled</h3><div className="bg-yellow-50 border-l-4 border-yellow-500 p-3 rounded"><p className="text-sm text-yellow-900"><strong>⚠️ At Risk:</strong> $60K, 14 days no activity.</p></div><div className="text-sm"><Info l="Value:" v="$60,000"/><Info l="Stage:" v="Value Alignment"/><Info l="Champion:" v="Dr. Amy Walsh, CTO"/><Info l="Signal:" v="LinkedIn post on compliance" c="text-blue-600"/></div><div className="bg-blue-50 p-3 rounded-lg border border-blue-200"><p className="text-xs text-blue-900"><strong>📡 Recent Signal:</strong> Dr. Walsh posted on LinkedIn about HIPAA audit challenges. Our built-in compliance features directly address this pain point.</p></div><div className="space-y-2"><Btn l="📧 Draft re-engagement email" a="healthlink-email"/><Btn l="↩️ Back to stalled deals" a="outreach-stalled"/></div></div>);

      case 'healthlink-email':
        return (<div className="space-y-3"><h3 className="font-semibold flex items-center gap-2"><Mail className="text-blue-600" size={18}/>Re-engagement Email - HealthLink</h3><div className="bg-white border border-gray-300 rounded-lg p-3 font-mono text-xs"><p><strong>To:</strong> amy.walsh@healthlink.com</p><p><strong>Subject:</strong> Thoughts on your HIPAA compliance challenges</p><div className="mt-2 pt-2 border-t whitespace-pre-wrap text-gray-700">{`Hi Dr. Walsh,

I saw your recent post about HIPAA audit challenges - it resonated with what we hear from many healthcare organizations.

I wanted to circle back on our earlier conversation. Our solution includes built-in audit trails and encryption that several healthcare clients have found invaluable during compliance reviews.

Would it be helpful to see how we specifically address HIPAA requirements?

Best, Sarah`}</div></div><div className="flex gap-2"><button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm">Send</button><button className="px-4 py-2 bg-gray-100 rounded-lg text-sm">Edit</button></div><Btn l="↩️ Back to HealthLink" a="healthlink-details"/></div>);

      case 'outreach-nurture':
        return (
          <div className="space-y-4">
            <h3 className="font-semibold flex items-center gap-2">🌱 Nurture - Older Signals & Engagement</h3>
            <div className="bg-purple-50 border-l-4 border-purple-500 p-3 rounded"><p className="text-sm text-purple-900"><strong>💡 Nurturing Approach:</strong> These accounts showed interest 2-4 weeks ago. They're not hot leads, but with the right nurturing they could become opportunities. Focus on providing value, not pushing for meetings.</p></div>
            <p className="text-xs text-gray-600">5 accounts • $620K potential • Signals from 2-4 weeks ago</p>
            <div className="space-y-2">
              {[
                { co: "QuantumTech", ind: "Financial Services", fit: 68, pot: "$130K", signal: "Attended your webinar on disaster recovery best practices", age: "3 weeks ago", contact: "Lisa Park, VP Engineering", tip: "Send a follow-up with additional resources from the webinar" },
                { co: "SecureNet Pro", ind: "Cybersecurity", fit: 65, pot: "$110K", signal: "Downloaded whitepaper on ransomware protection strategies", age: "4 weeks ago", contact: "James Wilson, CTO", tip: "Share a relevant case study as a value-add touchpoint" },
                { co: "MedData Systems", ind: "Healthcare", fit: 62, pot: "$160K", signal: "Visited pricing page twice but no demo request submitted", age: "3 weeks ago", contact: "Dr. Rachel Green, CIO", tip: "Offer to answer any questions about pricing or features" },
                { co: "RetailFlow", ind: "E-commerce", fit: 58, pot: "$85K", signal: "Marketing email opened 4 times, clicked case study link", age: "2 weeks ago", contact: "Mike Chen, Director IT", tip: "Send a personalized note referencing the case study they viewed" },
                { co: "EnergyGrid Corp", ind: "Utilities", fit: 55, pot: "$135K", signal: "Met at industry conference, exchanged business cards", age: "4 weeks ago", contact: "Sarah Adams, VP Tech", tip: "Reference your conversation and share relevant content" }
              ].map((acc, i) => (
                <div key={i} className="p-3 bg-white rounded-lg border border-gray-200">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-gray-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-sm">{acc.fit}</div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start"><div><h4 className="font-semibold text-gray-900 text-sm">{acc.co}</h4><p className="text-xs text-gray-500">{acc.ind} • {acc.contact}</p></div><span className="text-xs font-semibold text-purple-700 bg-purple-50 px-2 py-1 rounded">{acc.pot}</span></div>
                      <div className="mt-2 p-2 bg-gray-50 rounded border border-gray-200"><p className="text-xs text-gray-700"><strong>Engagement:</strong> {acc.signal}</p><p className="text-xs text-gray-500 mt-1">📅 {acc.age}</p></div>
                      <div className="mt-2 p-2 bg-purple-50 rounded"><p className="text-xs text-purple-800"><strong>🌱 Nurture tip:</strong> {acc.tip}</p></div>
                      <button onClick={() => click(`draft-email-${i}`, `Draft nurture email for ${acc.co}`)} className="mt-2 px-3 py-1.5 bg-purple-600 hover:bg-purple-700 text-white rounded text-xs flex items-center gap-1"><Mail size={12}/> Draft Nurture Email</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-blue-50 p-3 rounded-lg border border-blue-200"><p className="text-xs text-blue-900"><strong>💡 Best Practice:</strong> For nurture outreach, lead with value (content, insights, resources) rather than asking for meetings. Build trust first.</p></div>
            <Btn l="↩️ Back to outreach" a="outreach"/>
          </div>
        );

      case 'blockers':
        return (
          <div className="space-y-3">
            <h3 className="font-semibold flex items-center gap-2"><AlertCircle className="text-red-600" size={18}/>What's Holding You Up?</h3>
            <div className="space-y-2">
              <div className="p-3 bg-red-50 border-l-4 border-red-500 rounded"><div className="flex justify-between items-start mb-1"><p className="font-semibold text-red-900 text-sm">🚨 3 Quotes Pending Approval</p><span className="text-xs font-semibold text-red-700">$330K</span></div><p className="text-xs text-red-700">TechGiant, DataStream, CloudNine waiting for manager</p><button onClick={() => click('quotes', 'Show quotes')} className="mt-2 px-3 py-1 bg-red-600 text-white rounded text-xs">View Details</button></div>
              <div className="p-3 bg-yellow-50 border-l-4 border-yellow-500 rounded"><div className="flex justify-between items-start mb-1"><p className="font-semibold text-yellow-900 text-sm">⚠️ 2 Deals Stalled</p><span className="text-xs font-semibold text-yellow-700">$310K</span></div><p className="text-xs text-yellow-700">No activity for 14+ days but have re-engagement opportunities</p><button onClick={() => click('blockers-stalled', 'Show stalled deals')} className="mt-2 px-3 py-1 bg-yellow-600 text-white rounded text-xs">View Details</button></div>
              <div className="p-3 bg-orange-50 border-l-4 border-orange-500 rounded"><div className="flex justify-between items-start mb-1"><p className="font-semibold text-orange-900 text-sm">⏰ SafeStorage RFP Pending</p><span className="text-xs font-semibold text-orange-700">$180K</span></div><p className="text-xs text-orange-700">5 days waiting for response</p><button onClick={() => click('rfp-details', 'Complete')} className="mt-2 px-3 py-1 bg-orange-600 text-white rounded text-xs">View RFP</button></div>
              <div className="p-3 bg-green-50 border-l-4 border-green-500 rounded"><div className="flex justify-between items-start mb-1"><p className="font-semibold text-green-900 text-sm">🎯 Closing in Next 14 Days</p><span className="text-xs font-semibold text-green-700">$510K</span></div><p className="text-xs text-green-700">4 deals need attention to close on time</p><button onClick={() => click('closing-soon', 'View closing deals')} className="mt-2 px-3 py-1 bg-green-600 text-white rounded text-xs">View Deals</button></div>
            </div>
            <Btn l="↩️ Back" a="greeting"/>
          </div>
        );

      case 'blockers-stalled':
        return (
          <div className="space-y-4">
            <h3 className="font-semibold">⚠️ Stalled Deals</h3>
            <p className="text-xs text-gray-600">2 deals • $310K total value • No activity 14+ days but have re-engagement opportunities</p>
            <div className="space-y-2">
              <button onClick={() => click('globalbank-details', 'Help with Global Bank')} className="w-full text-left p-3 bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200"><div className="flex items-start gap-3"><div className="w-9 h-9 bg-gradient-to-br from-yellow-400 to-orange-500 text-white rounded-full flex items-center justify-center font-bold text-sm">78</div><div className="flex-1"><span className="px-2 py-0.5 rounded text-xs font-semibold bg-yellow-100 text-yellow-700">STALLED</span><h4 className="font-semibold text-gray-900 text-sm mt-1">Global Bank - Technical Validation</h4><p className="text-xs text-gray-600">$250K deal stuck for 16 days. New CISO appointed - perfect re-engagement angle.</p><p className="text-xs text-gray-500 mt-1">Champion: John Miller • Signal: Leadership change 3 days ago</p><p className="text-xs text-blue-600 mt-1">📡 New CISO Sarah Martinez (ex-AWS) could restart evaluation</p></div></div></button>
              <button onClick={() => click('healthlink-details', 'Help with HealthLink')} className="w-full text-left p-3 bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200"><div className="flex items-start gap-3"><div className="w-9 h-9 bg-gradient-to-br from-yellow-400 to-orange-500 text-white rounded-full flex items-center justify-center font-bold text-sm">72</div><div className="flex-1"><span className="px-2 py-0.5 rounded text-xs font-semibold bg-yellow-100 text-yellow-700">STALLED</span><h4 className="font-semibold text-gray-900 text-sm mt-1">HealthLink - Value Alignment</h4><p className="text-xs text-gray-600">$60K deal stuck for 14 days. CTO recently posted about compliance challenges.</p><p className="text-xs text-gray-500 mt-1">Champion: Dr. Amy Walsh • Signal: LinkedIn post 5 days ago</p><p className="text-xs text-blue-600 mt-1">📡 CTO mentioned HIPAA audit pressure - our compliance features are relevant</p></div></div></button>
            </div>
            <div className="bg-green-50 p-3 rounded-lg border border-green-200"><p className="text-xs text-green-900"><strong>💡 AI Tip:</strong> Both accounts have recent external signals. Use these as conversation starters to re-engage without seeming pushy.</p></div>
            <Btn l="↩️ Back to blockers" a="blockers"/>
          </div>
        );

      case 'closing-soon':
        return (
          <div className="space-y-4">
            <h3 className="font-semibold flex items-center gap-2">🎯 Closing in Next 14 Days</h3>
            <p className="text-xs text-gray-600">4 deals • $510K total • Ranked by close date</p>
            <div className="space-y-2">
              <button onClick={() => click('greeting', 'Show DataStream details')} className="w-full text-left p-3 bg-white hover:bg-green-50 rounded-lg border border-green-200"><div className="flex items-center gap-3"><div className="w-10 h-10 bg-gradient-to-br from-green-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-sm">82</div><div className="flex-1"><div className="flex justify-between"><span className="font-semibold text-gray-900 text-sm">DataStream Inc</span><span className="text-sm font-semibold text-green-700">$85K</span></div><p className="text-xs text-gray-600">Negotiation • Champion: Tom Richards</p><div className="flex justify-between mt-1"><span className="text-xs text-gray-500">Final contract review</span><span className="text-xs text-orange-600 font-medium">Closes in 3 days</span></div></div></div></button>
              <button onClick={() => click('greeting', 'Show TechGiant details')} className="w-full text-left p-3 bg-white hover:bg-green-50 rounded-lg border border-green-200"><div className="flex items-center gap-3"><div className="w-10 h-10 bg-gradient-to-br from-green-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-sm">88</div><div className="flex-1"><div className="flex justify-between"><span className="font-semibold text-gray-900 text-sm">TechGiant Corp</span><span className="text-sm font-semibold text-green-700">$200K</span></div><p className="text-xs text-gray-600">Proposal • Champion: Jennifer Liu</p><div className="flex justify-between mt-1"><span className="text-xs text-gray-500">Awaiting quote approval</span><span className="text-xs text-orange-600 font-medium">Closes in 5 days</span></div></div></div></button>
              <button onClick={() => click('rfp-details', 'Show SafeStorage details')} className="w-full text-left p-3 bg-white hover:bg-green-50 rounded-lg border border-green-200"><div className="flex items-center gap-3"><div className="w-10 h-10 bg-gradient-to-br from-green-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-sm">75</div><div className="flex-1"><div className="flex justify-between"><span className="font-semibold text-gray-900 text-sm">SafeStorage Inc</span><span className="text-sm font-semibold text-green-700">$180K</span></div><p className="text-xs text-gray-600">Proposal • Champion: Kevin Park</p><div className="flex justify-between mt-1"><span className="text-xs text-gray-500">RFP response pending</span><span className="text-xs text-orange-600 font-medium">Closes in 8 days</span></div></div></div></button>
              <button onClick={() => click('greeting', 'Show CloudNine details')} className="w-full text-left p-3 bg-white hover:bg-green-50 rounded-lg border border-green-200"><div className="flex items-center gap-3"><div className="w-10 h-10 bg-gradient-to-br from-green-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-sm">70</div><div className="flex-1"><div className="flex justify-between"><span className="font-semibold text-gray-900 text-sm">CloudNine Systems</span><span className="text-sm font-semibold text-green-700">$45K</span></div><p className="text-xs text-gray-600">Proposal • Champion: Amy Zhang</p><div className="flex justify-between mt-1"><span className="text-xs text-gray-500">Discount approval needed</span><span className="text-xs text-orange-600 font-medium">Closes in 12 days</span></div></div></div></button>
            </div>
            <div className="bg-blue-50 p-3 rounded-lg border border-blue-200"><p className="text-xs text-blue-900"><strong>💡 AI Tip:</strong> DataStream closes in 3 days but is in Negotiation - prioritize finalizing terms today.</p></div>
            <Btn l="↩️ Back to blockers" a="blockers"/>
          </div>
        );

      case 'quotes':
        return (
          <div className="space-y-3">
            <h3 className="font-semibold">Pending Quotes</h3>
            <p className="text-xs text-gray-600">3 quotes • $330K total • Awaiting manager approval</p>
            <div className="space-y-2">
              <div className="p-3 bg-white rounded-lg border border-gray-200">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-purple-600 text-white rounded-full flex items-center justify-center font-bold text-sm">88</div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-semibold text-gray-900 text-sm">TechGiant Corp</h4>
                        <p className="text-xs text-gray-500">Contact: Jennifer Liu, VP Engineering</p>
                      </div>
                      <span className="text-sm font-semibold text-green-700">$200K</span>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <span className="px-2 py-0.5 bg-red-100 text-red-700 rounded text-xs font-medium">HIGH PRIORITY</span>
                      <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs">Final Review</span>
                      <span className="px-2 py-0.5 bg-orange-100 text-orange-700 rounded text-xs">5 days pending</span>
                    </div>
                    <p className="text-xs text-gray-600 mt-2">Stage: Proposal • Waiting for discount approval on enterprise tier pricing</p>
                    <div className="mt-2 p-2 bg-gray-50 rounded border border-gray-200">
                      <p className="text-xs text-gray-700"><strong>Approver:</strong> Mike Thompson (Sales Director)</p>
                    </div>
                    <button onClick={() => click('nudge-techgiant', 'Nudge Mike Thompson for TechGiant')} className="mt-2 px-3 py-1.5 bg-purple-600 hover:bg-purple-700 text-white rounded text-xs flex items-center gap-1">👋 Nudge Approver</button>
                  </div>
                </div>
              </div>
              <div className="p-3 bg-white rounded-lg border border-gray-200">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-purple-600 text-white rounded-full flex items-center justify-center font-bold text-sm">82</div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-semibold text-gray-900 text-sm">DataStream Inc</h4>
                        <p className="text-xs text-gray-500">Contact: Tom Richards, Director IT</p>
                      </div>
                      <span className="text-sm font-semibold text-green-700">$85K</span>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <span className="px-2 py-0.5 bg-yellow-100 text-yellow-700 rounded text-xs font-medium">MEDIUM PRIORITY</span>
                      <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs">Pricing Exception</span>
                      <span className="px-2 py-0.5 bg-orange-100 text-orange-700 rounded text-xs">3 days pending</span>
                    </div>
                    <p className="text-xs text-gray-600 mt-2">Stage: Negotiation • Needs pricing exception for multi-year commitment</p>
                    <div className="mt-2 p-2 bg-gray-50 rounded border border-gray-200">
                      <p className="text-xs text-gray-700"><strong>Approver:</strong> Lisa Chen (Finance Manager)</p>
                    </div>
                    <button onClick={() => click('nudge-datastream', 'Nudge Lisa Chen for DataStream')} className="mt-2 px-3 py-1.5 bg-purple-600 hover:bg-purple-700 text-white rounded text-xs flex items-center gap-1">👋 Nudge Approver</button>
                  </div>
                </div>
              </div>
              <div className="p-3 bg-white rounded-lg border border-gray-200">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-purple-600 text-white rounded-full flex items-center justify-center font-bold text-sm">70</div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-semibold text-gray-900 text-sm">CloudNine Systems</h4>
                        <p className="text-xs text-gray-500">Contact: Amy Zhang, CTO</p>
                      </div>
                      <span className="text-sm font-semibold text-green-700">$45K</span>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <span className="px-2 py-0.5 bg-green-100 text-green-700 rounded text-xs font-medium">LOW PRIORITY</span>
                      <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs">Discount Request</span>
                      <span className="px-2 py-0.5 bg-orange-100 text-orange-700 rounded text-xs">2 days pending</span>
                    </div>
                    <p className="text-xs text-gray-600 mt-2">Stage: Proposal • Requesting 15% discount to match competitor quote</p>
                    <div className="mt-2 p-2 bg-gray-50 rounded border border-gray-200">
                      <p className="text-xs text-gray-700"><strong>Approver:</strong> Mike Thompson (Sales Director)</p>
                    </div>
                    <button onClick={() => click('nudge-cloudnine', 'Nudge Mike Thompson for CloudNine')} className="mt-2 px-3 py-1.5 bg-purple-600 hover:bg-purple-700 text-white rounded text-xs flex items-center gap-1">👋 Nudge Approver</button>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-blue-50 p-3 rounded-lg border border-blue-200"><p className="text-xs text-blue-900"><strong>💡 AI Tip:</strong> TechGiant has been pending longest (5 days) and has the highest value. Prioritize following up on this one first.</p></div>
            <Btn l="↩️ Back" a="blockers"/>
          </div>
        );

      case 'nudge-techgiant':
        return (
          <div className="space-y-3">
            <h3 className="font-semibold flex items-center gap-2">👋 Nudge Sent!</h3>
            <div className="bg-green-50 border-l-4 border-green-500 p-3 rounded"><p className="text-sm text-green-900"><strong>✓ Success!</strong> A reminder has been sent to Mike Thompson for TechGiant Corp quote approval.</p></div>
            <div className="bg-white border border-gray-300 rounded-lg p-3 font-mono text-xs">
              <p><strong>To:</strong> mike.thompson@nexusflow.com</p>
              <p><strong>Subject:</strong> Reminder: Quote Approval Needed - TechGiant Corp ($200K)</p>
              <div className="mt-2 pt-2 border-t whitespace-pre-wrap text-gray-700">{`Hi Mike,

Just a friendly reminder that the TechGiant Corp quote ($200K) has been pending approval for 5 days. 

This is a high-priority deal closing in 5 days with enterprise tier discount request. Your approval would help us move forward.

Let me know if you need any additional information.

Thanks,
Sarah`}</div>
            </div>
            <div className="bg-purple-50 p-3 rounded-lg border border-purple-200"><p className="text-xs text-purple-900"><strong>📊 Context:</strong> This $200K deal is in Proposal stage awaiting discount approval on enterprise tier pricing. Champion is Jennifer Liu, VP Engineering.</p></div>
            <Btn l="↩️ Back to quotes" a="quotes"/>
          </div>
        );

      case 'nudge-datastream':
        return (
          <div className="space-y-3">
            <h3 className="font-semibold flex items-center gap-2">👋 Nudge Sent!</h3>
            <div className="bg-green-50 border-l-4 border-green-500 p-3 rounded"><p className="text-sm text-green-900"><strong>✓ Success!</strong> A reminder has been sent to Lisa Chen for DataStream Inc quote approval.</p></div>
            <div className="bg-white border border-gray-300 rounded-lg p-3 font-mono text-xs">
              <p><strong>To:</strong> lisa.chen@nexusflow.com</p>
              <p><strong>Subject:</strong> Reminder: Pricing Exception Needed - DataStream Inc ($85K)</p>
              <div className="mt-2 pt-2 border-t whitespace-pre-wrap text-gray-700">{`Hi Lisa,

Just a friendly reminder that the DataStream Inc pricing exception ($85K) has been pending for 3 days.

This deal is in Negotiation stage and needs a pricing exception for their multi-year commitment. Deal closes in 3 days.

Let me know if you need any additional details.

Thanks,
Sarah`}</div>
            </div>
            <div className="bg-purple-50 p-3 rounded-lg border border-purple-200"><p className="text-xs text-purple-900"><strong>📊 Context:</strong> This $85K deal is in Negotiation stage with Tom Richards (Director IT) as the champion. Multi-year commitment pricing exception requested.</p></div>
            <Btn l="↩️ Back to quotes" a="quotes"/>
          </div>
        );

      case 'nudge-cloudnine':
        return (
          <div className="space-y-3">
            <h3 className="font-semibold flex items-center gap-2">👋 Nudge Sent!</h3>
            <div className="bg-green-50 border-l-4 border-green-500 p-3 rounded"><p className="text-sm text-green-900"><strong>✓ Success!</strong> A reminder has been sent to Mike Thompson for CloudNine Systems quote approval.</p></div>
            <div className="bg-white border border-gray-300 rounded-lg p-3 font-mono text-xs">
              <p><strong>To:</strong> mike.thompson@nexusflow.com</p>
              <p><strong>Subject:</strong> Reminder: Discount Approval Needed - CloudNine Systems ($45K)</p>
              <div className="mt-2 pt-2 border-t whitespace-pre-wrap text-gray-700">{`Hi Mike,

Just a friendly reminder that the CloudNine Systems discount request ($45K) has been pending for 2 days.

They're requesting 15% discount to match a competitor quote. Deal closes in 12 days.

Let me know if you need any additional information.

Thanks,
Sarah`}</div>
            </div>
            <div className="bg-purple-50 p-3 rounded-lg border border-purple-200"><p className="text-xs text-purple-900"><strong>📊 Context:</strong> This $45K deal is in Proposal stage with Amy Zhang (CTO) as the champion. Requesting 15% discount to match competitor pricing.</p></div>
            <Btn l="↩️ Back to quotes" a="quotes"/>
          </div>
        );

      case 'pipeline':
        const coverage = 2.5;
        const needsMorePipeline = coverage < 3;
        return (
          <div className="space-y-3">
            <h3 className="font-semibold flex items-center gap-2"><BarChart3 className="text-blue-600" size={18}/>How Am I Tracking?</h3>
            <div className={`${needsMorePipeline ? 'bg-yellow-50 border-l-4 border-yellow-400' : 'bg-green-50 border-l-4 border-green-400'} p-3 rounded`}><p className={`text-sm ${needsMorePipeline ? 'text-yellow-900' : 'text-green-900'}`}><strong>{needsMorePipeline ? '⚠️' : '✓'} Coverage:</strong> {coverage}x {needsMorePipeline ? 'vs 3x needed' : '- On track!'}</p></div>
            <div className="grid grid-cols-4 gap-2"><Metric l="Target" v="$1M" c="text-gray-900"/><Metric l="Closed" v="$400K" c="text-green-600"/><Metric l="Pipeline" v="$1.5M" c="text-blue-600"/><Metric l="Gap" v="$600K" c="text-red-600"/></div>
            <div className="grid grid-cols-3 gap-2"><Metric l="Win Rate" v="32%" c="text-purple-600"/><Metric l="Avg Deal" v="$85K" c="text-indigo-600"/><Metric l="Coverage" v={`${coverage}x`} c={needsMorePipeline ? "text-yellow-600" : "text-green-600"}/></div>
            <div className="bg-gradient-to-r from-purple-50 to-blue-50 p-4 rounded-lg border border-purple-200">
              <div className="flex items-center gap-2 mb-2"><Sparkles size={16} className="text-purple-600"/><p className="font-semibold text-sm text-purple-900">AI Recommendation</p></div>
              <p className="text-xs text-gray-700 mb-3">Here are the options for you:</p>
              <div className="space-y-2">
                {needsMorePipeline && (<button onClick={() => click('build-pipeline', 'Build more pipeline')} className="w-full text-left p-3 bg-white hover:bg-green-50 rounded-lg border border-green-200 flex items-center gap-3"><div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center"><TrendingUp size={16} className="text-green-600"/></div><div><p className="font-semibold text-sm text-gray-900">Build More Pipeline</p><p className="text-xs text-gray-600">Target new accounts to increase coverage</p></div></button>)}
                <button onClick={() => click('accelerate-deals', 'Accelerate existing deals')} className="w-full text-left p-3 bg-white hover:bg-blue-50 rounded-lg border border-blue-200 flex items-center gap-3"><div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center"><Target size={16} className="text-blue-600"/></div><div><p className="font-semibold text-sm text-gray-900">Accelerate Existing Deals</p><p className="text-xs text-gray-600">Remove blockers and close deals faster</p></div></button>
              </div>
            </div>
            <Btn l="↩️ Back" a="greeting"/>
          </div>
        );

      case 'accelerate-deals':
        return (
          <div className="space-y-4">
            <h3 className="font-semibold flex items-center gap-2"><Target className="text-blue-600" size={18}/>Accelerate Existing Deals</h3>
            <div className="bg-blue-50 border-l-4 border-blue-500 p-3 rounded"><p className="text-sm text-blue-900"><strong>💡 AI Insight:</strong> Here are the blockers preventing you from closing deals. Taking action on these can accelerate your pipeline and help you hit your target faster.</p></div>
            <div className="bg-white p-4 rounded-lg border border-gray-200">
              <h4 className="font-semibold text-sm text-gray-900 mb-3">Deals by Stage</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-2 bg-red-50 rounded"><div className="flex items-center gap-2"><span className="w-2 h-2 bg-red-500 rounded-full"></span><span className="text-sm">Proposal</span></div><div className="text-right"><span className="font-semibold text-sm">3 deals</span><span className="text-xs text-gray-500 ml-2">$425K</span><span className="text-xs text-red-600 ml-2">Avg 8 days</span></div></div>
                <div className="flex items-center justify-between p-2 bg-yellow-50 rounded"><div className="flex items-center gap-2"><span className="w-2 h-2 bg-yellow-500 rounded-full"></span><span className="text-sm">Technical Validation</span></div><div className="text-right"><span className="font-semibold text-sm">2 deals</span><span className="text-xs text-gray-500 ml-2">$345K</span><span className="text-xs text-orange-600 ml-2">Avg 14 days</span></div></div>
                <div className="flex items-center justify-between p-2 bg-blue-50 rounded"><div className="flex items-center gap-2"><span className="w-2 h-2 bg-blue-500 rounded-full"></span><span className="text-sm">Negotiation</span></div><div className="text-right"><span className="font-semibold text-sm">1 deal</span><span className="text-xs text-gray-500 ml-2">$85K</span><span className="text-xs text-blue-600 ml-2">3 days</span></div></div>
              </div>
              <div className="mt-3 pt-3 border-t flex justify-between"><span className="text-sm font-semibold">Total in Pipeline</span><span className="text-sm font-semibold text-blue-600">6 deals • $855K</span></div>
            </div>
            <div className="space-y-3">
              <h4 className="font-semibold text-sm text-gray-900">Take Action to Accelerate</h4>
              <div className="p-3 bg-red-50 border-l-4 border-red-500 rounded"><div className="flex justify-between items-start mb-2"><p className="font-semibold text-red-900 text-sm">🚨 3 Quotes Pending Approval</p><span className="text-xs font-semibold text-red-700">$330K</span></div><p className="text-xs text-red-700 mb-2">These quotes are ready to close but waiting for manager approval. Getting these approved can immediately increase your closed pipeline.</p><button onClick={() => click('quotes', 'Show quotes')} className="px-3 py-1.5 bg-red-600 text-white rounded text-xs">Follow Up on Approvals</button></div>
              <div className="p-3 bg-yellow-50 border-l-4 border-yellow-500 rounded"><div className="flex justify-between items-start mb-2"><p className="font-semibold text-yellow-900 text-sm">⚠️ Stalled in Technical Validation</p><span className="text-xs font-semibold text-yellow-700">$250K</span></div><p className="text-xs text-yellow-700 mb-2">Global Bank has been stuck for 16 days. Re-engaging with the new CISO appointment could restart momentum.</p><button onClick={() => click('globalbank-details', 'Re-engage')} className="px-3 py-1.5 bg-yellow-600 text-white rounded text-xs">Re-engage Global Bank</button></div>
              <div className="p-3 bg-orange-50 border-l-4 border-orange-500 rounded"><div className="flex justify-between items-start mb-2"><p className="font-semibold text-orange-900 text-sm">⏰ RFP Response Pending</p><span className="text-xs font-semibold text-orange-700">$180K</span></div><p className="text-xs text-orange-700 mb-2">SafeStorage RFP has been waiting 5 days. Completing this response can move the deal forward.</p><button onClick={() => click('rfp-details', 'Complete RFP')} className="px-3 py-1.5 bg-orange-600 text-white rounded text-xs">Complete RFP Response</button></div>
              <div className="p-3 bg-green-50 border-l-4 border-green-500 rounded"><div className="flex justify-between items-start mb-2"><p className="font-semibold text-green-900 text-sm">🎯 Closing in Next 14 Days</p><span className="text-xs font-semibold text-green-700">$510K</span></div><p className="text-xs text-green-700 mb-2">4 deals are near the finish line. Prioritizing these can significantly boost your closed revenue this period.</p><button onClick={() => click('closing-soon', 'View closing deals')} className="px-3 py-1.5 bg-green-600 text-white rounded text-xs">View Deals Closing Soon</button></div>
            </div>
            <div className="bg-purple-50 p-3 rounded-lg border border-purple-200"><p className="text-xs text-purple-900"><strong>💡 Quick Win:</strong> If you can get the 3 pending quotes approved today, you could add $330K to closed revenue immediately.</p></div>
            <Btn l="↩️ Back to tracking" a="pipeline"/>
          </div>
        );

      case 'build-pipeline':
        return (
          <div className="space-y-4">
            <h3 className="font-semibold flex items-center gap-2"><TrendingUp className="text-green-600" size={18}/>Build More Pipeline</h3>
            <div className="bg-green-50 border-l-4 border-green-500 p-3 rounded"><p className="text-sm text-green-900"><strong>💡 AI Recommendation:</strong> Here are 5 accounts with older signals worth revisiting. These have good fit but need nurturing to develop into opportunities.</p></div>
            <div className="bg-white p-3 rounded-lg border border-gray-200"><div className="flex justify-between items-center"><span className="text-sm text-gray-700">Total Opportunity</span><span className="font-semibold text-green-700">5 accounts • $620K potential</span></div><p className="text-xs text-gray-500 mt-1">Targeting all 5 could bring your coverage from 2.5x to 3.4x</p></div>
            <div className="space-y-2">
              {[
                { co: "QuantumTech", ind: "Financial Services", fit: 68, pot: "$130K", signal: "Attended your webinar on disaster recovery best practices", age: "3 weeks ago", contact: "Lisa Park, VP Engineering" },
                { co: "SecureNet Pro", ind: "Cybersecurity", fit: 65, pot: "$110K", signal: "Downloaded whitepaper on ransomware protection strategies", age: "4 weeks ago", contact: "James Wilson, CTO" },
                { co: "MedData Systems", ind: "Healthcare", fit: 62, pot: "$160K", signal: "Visited pricing page twice but no demo request submitted", age: "3 weeks ago", contact: "Dr. Rachel Green, CIO" },
                { co: "RetailFlow", ind: "E-commerce", fit: 58, pot: "$85K", signal: "Marketing email opened 4 times, clicked case study link", age: "2 weeks ago", contact: "Mike Chen, Director IT" },
                { co: "EnergyGrid Corp", ind: "Utilities", fit: 55, pot: "$135K", signal: "Met at industry conference, exchanged business cards", age: "4 weeks ago", contact: "Sarah Adams, VP Tech" }
              ].map((acc, i) => (
                <div key={i} className="p-3 bg-white rounded-lg border border-gray-200 hover:border-green-300">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-gray-400 to-green-500 rounded-full flex items-center justify-center text-white font-bold text-sm">{acc.fit}</div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start"><div><h4 className="font-semibold text-gray-900 text-sm">{acc.co}</h4><p className="text-xs text-gray-500">{acc.ind} • {acc.contact}</p></div><span className="text-xs font-semibold text-green-700 bg-green-50 px-2 py-1 rounded">{acc.pot}</span></div>
                      <div className="mt-2 p-2 bg-gray-50 rounded border border-gray-200"><p className="text-xs text-gray-700"><strong>Signal:</strong> {acc.signal}</p><p className="text-xs text-gray-500 mt-1">📅 {acc.age}</p></div>
                      <button onClick={() => click(`draft-email-${i}`, `Draft email for ${acc.co}`)} className="mt-2 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded text-xs flex items-center gap-1"><Mail size={12}/> Draft Outreach Email</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <Btn l="↩️ Back to tracking" a="pipeline"/>
          </div>
        );

      case 'draft-email-0':
        return (<div className="space-y-3"><h3 className="font-semibold flex items-center gap-2"><Mail className="text-blue-600" size={18}/>Email - QuantumTech</h3><div className="bg-white border border-gray-300 rounded-lg p-3 font-mono text-xs"><p><strong>To:</strong> lisa.park@quantumtech.com</p><p><strong>Subject:</strong> Following up from our disaster recovery webinar</p><div className="mt-2 pt-2 border-t whitespace-pre-wrap text-gray-700">{`Hi Lisa,

I noticed you attended our webinar on disaster recovery best practices a few weeks ago. I hope you found it valuable!

I'd love to hear if any of the topics resonated with challenges you're facing at QuantumTech. We've helped similar fintech companies reduce backup windows by 80%.

Would you be open to a brief conversation to explore further?

Best, Sarah`}</div></div><div className="flex gap-2"><button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm">Send</button><button className="px-4 py-2 bg-gray-100 rounded-lg text-sm">Edit</button></div><Btn l="↩️ Back to target accounts" a="build-pipeline"/></div>);

      case 'draft-email-1':
        return (<div className="space-y-3"><h3 className="font-semibold flex items-center gap-2"><Mail className="text-blue-600" size={18}/>Email - SecureNet Pro</h3><div className="bg-white border border-gray-300 rounded-lg p-3 font-mono text-xs"><p><strong>To:</strong> james.wilson@securenetpro.com</p><p><strong>Subject:</strong> Thoughts on ransomware protection?</p><div className="mt-2 pt-2 border-t whitespace-pre-wrap text-gray-700">{`Hi James,

I saw you downloaded our whitepaper on ransomware protection strategies recently. Given SecureNet Pro's focus on cybersecurity, I imagine this is top of mind for your clients.

Would love to share how we're helping companies achieve 99.99% recovery rates. Happy to discuss if timing works.

Best, Sarah`}</div></div><div className="flex gap-2"><button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm">Send</button><button className="px-4 py-2 bg-gray-100 rounded-lg text-sm">Edit</button></div><Btn l="↩️ Back to target accounts" a="build-pipeline"/></div>);

      case 'draft-email-2':
        return (<div className="space-y-3"><h3 className="font-semibold flex items-center gap-2"><Mail className="text-blue-600" size={18}/>Email - MedData Systems</h3><div className="bg-white border border-gray-300 rounded-lg p-3 font-mono text-xs"><p><strong>To:</strong> rachel.green@meddatasystems.com</p><p><strong>Subject:</strong> Quick question about your evaluation</p><div className="mt-2 pt-2 border-t whitespace-pre-wrap text-gray-700">{`Hi Dr. Green,

I noticed you visited our pricing page a few weeks ago. I wanted to check in and see if you had any questions I could help answer.

Our solution includes built-in HIPAA compliance features that healthcare organizations find valuable. Happy to walk you through a personalized demo if helpful.

Best, Sarah`}</div></div><div className="flex gap-2"><button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm">Send</button><button className="px-4 py-2 bg-gray-100 rounded-lg text-sm">Edit</button></div><Btn l="↩️ Back to target accounts" a="build-pipeline"/></div>);

      case 'draft-email-3':
        return (<div className="space-y-3"><h3 className="font-semibold flex items-center gap-2"><Mail className="text-blue-600" size={18}/>Email - RetailFlow</h3><div className="bg-white border border-gray-300 rounded-lg p-3 font-mono text-xs"><p><strong>To:</strong> mike.chen@retailflow.com</p><p><strong>Subject:</strong> Re: Our case study on e-commerce backup</p><div className="mt-2 pt-2 border-t whitespace-pre-wrap text-gray-700">{`Hi Mike,

I noticed you checked out our case study on e-commerce data protection. Did it resonate with any challenges RetailFlow is facing?

We specialize in hybrid cloud backup that e-commerce companies rely on during peak seasons. Would be happy to share more insights if useful.

Best, Sarah`}</div></div><div className="flex gap-2"><button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm">Send</button><button className="px-4 py-2 bg-gray-100 rounded-lg text-sm">Edit</button></div><Btn l="↩️ Back to target accounts" a="build-pipeline"/></div>);

      case 'draft-email-4':
        return (<div className="space-y-3"><h3 className="font-semibold flex items-center gap-2"><Mail className="text-blue-600" size={18}/>Email - EnergyGrid Corp</h3><div className="bg-white border border-gray-300 rounded-lg p-3 font-mono text-xs"><p><strong>To:</strong> sarah.adams@energygrid.com</p><p><strong>Subject:</strong> Great meeting you at the conference</p><div className="mt-2 pt-2 border-t whitespace-pre-wrap text-gray-700">{`Hi Sarah,

It was great meeting you at the industry conference last month. I've been thinking about our conversation on IT modernization at EnergyGrid.

We've helped other utility companies protect critical operational data while enabling faster innovation. Would you be interested in continuing our discussion?

Best, Sarah`}</div></div><div className="flex gap-2"><button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm">Send</button><button className="px-4 py-2 bg-gray-100 rounded-lg text-sm">Edit</button></div><Btn l="↩️ Back to target accounts" a="build-pipeline"/></div>);

      default:
        return <p className="text-gray-700">Processing...</p>;
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <div className="bg-white border-b px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2"><div className="w-9 h-9 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full flex items-center justify-center"><Sparkles className="text-white" size={18}/></div><div><h1 className="text-base font-bold text-gray-900">AI Sales Companion</h1><p className="text-xs text-gray-500">Your intelligent assistant</p></div></div>
        <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs">Active</span>
      </div>
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {messages.map((m, i) => (<div key={i} className={`flex ${m.type === 'user' ? 'justify-end' : 'justify-start'}`}>{m.type === 'user' ? <div className="bg-blue-600 text-white rounded-2xl rounded-tr-sm px-4 py-2 max-w-md text-sm">{m.content}</div> : <div className="bg-white rounded-2xl rounded-tl-sm shadow-sm border px-4 py-3 max-w-2xl">{render(m.content)}</div>}</div>))}
        {isTyping && <div className="flex justify-start"><div className="bg-white rounded-2xl shadow-sm border px-4 py-3"><div className="flex gap-1"><div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"/><div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay:'0.2s'}}/><div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay:'0.4s'}}/></div></div></div>}
        <div ref={ref}/>
      </div>
      <ChatInput />
    </div>
  );
}