import { useState } from "react";
import { Shield, Users, Play } from "lucide-react";

const companions = [
  { id: "Dragon", name: "Dragon", icon: "🐉" },
  { id: "Robot", name: "Robot", icon: "🤖" },
  { id: "Human", name: "Human", icon: "👤" },
];

const topics = [
  { id: "A Poetry", name: "Poetry", icon: "📝" },
  { id: "Math challenges", name: "Math", icon: "🔢" },
  { id: "Learning new words", name: "Words", icon: "📚" },
];

export default function CompanionLearningApp() {
  const [selectedCompanion, setSelectedCompanion] = useState(null);
  const [selectedTopic, setSelectedTopic] = useState(null);

  const handleCompanionSelect = (companion) => {
    setSelectedCompanion(companion);
    setSelectedTopic(null);
  };

  const handleTopicSelect = (topic) => {
    setSelectedTopic(topic);
  };

  const handleStartLearning = () => {
    if (selectedCompanion && selectedTopic) {
      alert(`Starting ${selectedTopic} with ${selectedCompanion}!`);
    }
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      padding: '1rem', 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center',
      background: 'linear-gradient(to bottom, #ebf8ff, #faf5ff)'
    }}>
      <div style={{ width: '100%', maxWidth: '768px', margin: '0 auto' }}>
        <header style={{ textAlign: 'center', padding: '1.5rem 0' }}>
          <h1 style={{ fontSize: '2.25rem', fontWeight: 'bold', color: '#4f46e5' }}>Learning Adventure</h1>
          <p style={{ fontSize: '1.125rem', marginTop: '0.5rem', color: '#4b5563' }}>Choose your companion and learning topic!</p>
        </header>

        <div style={{ 
          background: 'white', 
          borderRadius: '0.5rem', 
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
          marginBottom: '2rem'
        }}>
          <div style={{ padding: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.5rem', marginBottom: '1rem' }}>
              <Shield style={{ color: '#3b82f6' }} />
              <span>Choose Your Companion</span>
            </div>
          </div>
          <div style={{ padding: '0 1.5rem 1.5rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
              {companions.map((companion) => (
                <button
                  key={companion.id}
                  onClick={() => handleCompanionSelect(companion.id)}
                  style={{
                    height: '128px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem',
                    borderRadius: '0.75rem',
                    transition: 'all 0.2s ease',
                    backgroundColor: selectedCompanion === companion.id ? '#6366f1' : '#f3f4f6',
                    color: selectedCompanion === companion.id ? 'white' : 'inherit',
                    border: 'none',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => { if (selectedCompanion !== companion.id) e.target.style.transform = 'scale(1.05)'; }}
                  onMouseLeave={(e) => { e.target.style.transform = 'scale(1)'; }}
                >
                  <span style={{ fontSize: '2.25rem' }}>{companion.icon}</span>
                  <span style={{ fontSize: '1.125rem', fontWeight: '500' }}>{companion.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {selectedCompanion && (
          <div style={{ 
            background: 'white', 
            borderRadius: '0.5rem', 
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
            marginBottom: '2rem',
            animation: 'fadeIn 0.5s ease-in'
          }}>
            <div style={{ padding: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.5rem', marginBottom: '1rem' }}>
                <Users style={{ color: '#10b981' }} />
                <span>Choose a Learning Topic</span>
              </div>
            </div>
            <div style={{ padding: '0 1.5rem 1.5rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
                {topics.map((topic) => (
                  <button
                    key={topic.id}
                    onClick={() => handleTopicSelect(topic.id)}
                    style={{
                      height: '128px',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.5rem',
                      borderRadius: '0.75rem',
                      transition: 'all 0.2s ease',
                      backgroundColor: selectedTopic === topic.id ? '#10b981' : '#f3f4f6',
                      color: selectedTopic === topic.id ? 'white' : 'inherit',
                      border: 'none',
                      cursor: 'pointer'
                    }}
                    onMouseEnter={(e) => { if (selectedTopic !== topic.id) e.target.style.transform = 'scale(1.05)'; }}
                    onMouseLeave={(e) => { e.target.style.transform = 'scale(1)'; }}
                  >
                    <span style={{ fontSize: '2.25rem' }}>{topic.icon}</span>
                    <span style={{ fontSize: '1.125rem', fontWeight: '500' }}>{topic.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {selectedCompanion && selectedTopic && (
          <div style={{ display: 'flex', justifyContent: 'center', paddingTop: '1rem' }}>
            <button 
              style={{ 
                fontSize: '1.125rem', 
                padding: '1.5rem 2rem', 
                borderRadius: '0.5rem',
                background: 'linear-gradient(to right, #8b5cf6, #4f46e5)',
                color: 'white',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center'
              }}
              onClick={handleStartLearning}
            >
              <Play style={{ marginRight: '0.5rem' }} />
              Start Learning with {selectedCompanion}!
            </button>
          </div>
        )}

        {selectedCompanion && selectedTopic && (
          <div style={{ 
            background: 'white', 
            borderRadius: '0.5rem', 
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
            marginTop: '2rem',
            padding: '1.5rem',
            animation: 'fadeIn 0.7s ease-in'
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2rem', marginBottom: '1.5rem' }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '3.75rem', marginBottom: '0.5rem' }}>
                    {companions.find(c => c.id === selectedCompanion)?.icon}
                  </div>
                  <p style={{ fontWeight: '500' }}>{selectedCompanion}</p>
                </div>
                <div style={{ fontSize: '2.25rem' }}>+</div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '3.75rem', marginBottom: '0.5rem' }}>
                    {topics.find(t => t.id === selectedTopic)?.icon}
                  </div>
                  <p style={{ fontWeight: '500' }}>{selectedTopic}</p>
                </div>
              </div>
              <p style={{ textAlign: 'center', color: '#4b5563' }}>
                Get ready for an amazing learning adventure with {selectedCompanion} exploring {selectedTopic}!
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}