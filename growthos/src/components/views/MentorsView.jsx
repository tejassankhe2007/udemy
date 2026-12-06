import { useState, useRef, useEffect } from 'react';
import {
  Code2,
  Dumbbell,
  Briefcase,
  Zap,
  Compass,
  Send,
  Sparkles,
  RotateCcw,
  PlusCircle,
  Check,
} from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';
import { MENTORS } from '../../data/initialData';
import { createId, generateMentorReply } from '../../utils/growthMetrics';

const MENTOR_ICONS = {
  coding: Code2,
  fitness: Dumbbell,
  career: Briefcase,
  productivity: Zap,
  personal: Compass,
};

const ACCENT_STYLES = {
  blue: { bg: 'rgba(59, 130, 246, 0.18)', color: '#60a5fa', border: 'rgba(59, 130, 246, 0.4)' },
  cyan: { bg: 'rgba(6, 182, 212, 0.18)', color: '#22d3ee', border: 'rgba(6, 182, 212, 0.4)' },
  purple: { bg: 'rgba(168, 85, 247, 0.18)', color: '#c084fc', border: 'rgba(168, 85, 247, 0.4)' },
  indigo: { bg: 'rgba(99, 102, 241, 0.18)', color: '#818cf8', border: 'rgba(99, 102, 241, 0.4)' },
  violet: { bg: 'rgba(139, 92, 246, 0.18)', color: '#a78bfa', border: 'rgba(139, 92, 246, 0.4)' },
};

export function MentorsView({
  selectedMentorId,
  onSelectMentor,
  mentorChats,
  onUpdateChats,
  goals,
  habits,
  skills,
  onCreateGoalFromMentor,
}) {
  const [draft, setDraft] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [savedGoalIds, setSavedGoalIds] = useState({});
  const chatEndRef = useRef(null);

  const activeMentor = MENTORS.find((m) => m.id === selectedMentorId) || MENTORS[0];
  const messages = mentorChats[activeMentor.id] || [];
  const ActiveIcon = MENTOR_ICONS[activeMentor.id] || Sparkles;
  const accentStyle = ACCENT_STYLES[activeMentor.accent] || ACCENT_STYLES.purple;

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length, activeMentor.id, isThinking]);

  const sendMessage = (textToSend) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isThinking) return;

    const nowLabel = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMessage = {
      id: createId('u'),
      sender: 'user',
      text: trimmed,
      timestamp: nowLabel,
    };

    const currentMentorId = activeMentor.id;
    onUpdateChats((prev) => ({
      ...prev,
      [currentMentorId]: [...(prev[currentMentorId] || []), userMessage],
    }));
    setDraft('');
    setIsThinking(true);

    setTimeout(() => {
      const reply = generateMentorReply(activeMentor, trimmed, { goals, habits, skills });
      const mentorMessage = {
        id: createId('m'),
        sender: 'mentor',
        text: reply.text,
        suggestedGoal: reply.suggestedGoal || null,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      onUpdateChats((prev) => ({
        ...prev,
        [currentMentorId]: [...(prev[currentMentorId] || []), mentorMessage],
      }));
      setIsThinking(false);
    }, 420);
  };

  const handleResetChat = () => {
    onUpdateChats((prev) => ({
      ...prev,
      [activeMentor.id]: [
        {
          id: createId('reset'),
          sender: 'mentor',
          text: activeMentor.greeting,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ],
    }));
  };

  const handleSaveSuggestedGoal = (msgId, suggestedGoal) => {
    onCreateGoalFromMentor(suggestedGoal);
    setSavedGoalIds((prev) => ({ ...prev, [msgId]: true }));
  };

  return (
    <div className="animate-view mentors-layout">
      {/* Mentor Roster */}
      <GlassCard style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div style={{ padding: '4px 6px 8px' }}>
          <h3 style={{ fontSize: '1rem' }}>AI Mentor Council</h3>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '3px' }}>
            5 specialists synced to your goals & habits
          </p>
        </div>

        {MENTORS.map((mentor) => {
          const Icon = MENTOR_ICONS[mentor.id] || Sparkles;
          const isSelected = mentor.id === activeMentor.id;
          const style = ACCENT_STYLES[mentor.accent] || ACCENT_STYLES.purple;

          return (
            <button
              key={mentor.id}
              type="button"
              onClick={() => onSelectMentor(mentor.id)}
              className="glass-subcard"
              style={{
                width: '100%',
                textAlign: 'left',
                cursor: 'pointer',
                color: 'inherit',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '12px',
                borderColor: isSelected ? style.border : undefined,
                background: isSelected
                  ? 'linear-gradient(135deg, rgba(147, 51, 234, 0.16), rgba(37, 99, 235, 0.14))'
                  : undefined,
              }}
            >
              <div
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '11px',
                  background: style.bg,
                  color: style.color,
                  display: 'grid',
                  placeItems: 'center',
                  flexShrink: 0,
                }}
              >
                <Icon size={18} />
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontWeight: 700, fontSize: '0.92rem' }}>{mentor.name}</span>
                  <span style={{ fontSize: '0.7rem', color: style.color, fontWeight: 600 }}>
                    {mentor.specialty}
                  </span>
                </div>
                <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                  {mentor.role}
                </div>
              </div>
            </button>
          );
        })}
      </GlassCard>

      {/* Active Chat Panel */}
      <GlassCard
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          minHeight: '580px',
          padding: '0',
          overflow: 'hidden',
        }}
      >
        {/* Chat Header */}
        <div
          style={{
            padding: '18px 22px',
            borderBottom: '1px solid var(--glass-border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            background: 'rgba(255, 255, 255, 0.02)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '12px',
                background: accentStyle.bg,
                color: accentStyle.color,
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <ActiveIcon size={20} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <h3 style={{ fontSize: '1.04rem' }}>{activeMentor.name}</h3>
                <span className="badge badge-purple">{activeMentor.specialty}</span>
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                {activeMentor.tagline}
              </p>
            </div>
          </div>

          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={handleResetChat}
            title="Reset conversation"
          >
            <RotateCcw size={14} />
            <span>Reset</span>
          </button>
        </div>

        {/* Messages Feed */}
        <div
          style={{
            flex: 1,
            padding: '20px 22px',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
            maxHeight: '420px',
          }}
        >
          {messages.map((msg) => {
            const isUser = msg.sender === 'user';
            const alreadySaved = savedGoalIds[msg.id];
            return (
              <div
                key={msg.id}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: isUser ? 'flex-end' : 'flex-start',
                }}
              >
                <div
                  style={{
                    maxWidth: '82%',
                    padding: '12px 15px',
                    borderRadius: isUser ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                    background: isUser
                      ? 'linear-gradient(135deg, #9333ea, #2563eb)'
                      : 'rgba(255, 255, 255, 0.05)',
                    border: isUser ? 'none' : '1px solid rgba(255, 255, 255, 0.08)',
                    color: '#f8fafc',
                    fontSize: '0.9rem',
                    whiteSpace: 'pre-line',
                  }}
                >
                  {msg.text}
                </div>

                {msg.suggestedGoal && !isUser && (
                  <button
                    type="button"
                    className={`btn btn-sm ${alreadySaved ? 'btn-ghost' : 'btn-primary'}`}
                    style={{ marginTop: '8px' }}
                    disabled={alreadySaved}
                    onClick={() => handleSaveSuggestedGoal(msg.id, msg.suggestedGoal)}
                  >
                    {alreadySaved ? <Check size={14} /> : <PlusCircle size={14} />}
                    <span>
                      {alreadySaved
                        ? 'Added to Goals'
                        : `Add Goal: "${msg.suggestedGoal.title}"`}
                    </span>
                  </button>
                )}

                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                  {isUser ? 'You' : activeMentor.name} • {msg.timestamp}
                </span>
              </div>
            );
          })}

          {isThinking && (
            <div style={{ alignSelf: 'flex-start' }}>
              <div
                style={{
                  padding: '10px 14px',
                  borderRadius: '14px',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  color: 'var(--text-secondary)',
                  fontSize: '0.84rem',
                }}
              >
                {activeMentor.name} is analyzing your growth data...
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Prompt Suggestions + Input */}
        <div
          style={{
            padding: '14px 20px 18px',
            borderTop: '1px solid var(--glass-border)',
            background: 'rgba(7, 9, 15, 0.65)',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {activeMentor.prompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                className="btn btn-ghost btn-sm"
                style={{ fontSize: '0.75rem' }}
                onClick={() => sendMessage(prompt)}
              >
                <Sparkles size={12} color="#a855f7" />
                <span>{prompt}</span>
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(draft);
            }}
            style={{ display: 'flex', gap: '10px' }}
          >
            <input
              type="text"
              className="input-field"
              placeholder={`Message ${activeMentor.name} (${activeMentor.specialty})...`}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
            />
            <button type="submit" className="btn btn-primary" disabled={!draft.trim() || isThinking}>
              <Send size={16} />
              <span>Send</span>
            </button>
          </form>
        </div>
      </GlassCard>
    </div>
  );
}
