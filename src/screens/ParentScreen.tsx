import { useState } from 'react';
import { useProgressStore } from '../stores/useProgressStore';
import { useSettingsStore } from '../stores/useSettingsStore';
import { BigButton } from '../components/ui/BigButton';
import { getWord, allWords } from '../data/words';
import type { SessionRecord } from '../types/progress';

interface ParentScreenProps {
  navigate: (screen: 'home' | 'session' | 'garden' | 'parent') => void;
}

export function ParentScreen({ navigate }: ParentScreenProps) {
  const [authenticated, setAuthenticated] = useState(false);
  const [pinInput, setPinInput] = useState('');

  const progress = useProgressStore((s) => s.progress);
  const playerName = useSettingsStore((s) => s.playerName);
  const setPlayerName = useSettingsStore((s) => s.setPlayerName);
  const parentPin = useSettingsStore((s) => s.parentPin);

  const [nameInput, setNameInput] = useState(playerName);

  const handlePinClick = (digit: string) => {
    const newPin = pinInput + digit;
    setPinInput(newPin);

    if (newPin.length === 4) {
      if (newPin === parentPin) {
        setAuthenticated(true);
      } else {
        // Wrong PIN
        setPinInput('');
        alert('Incorrect PIN');
      }
    }
  };

  const handleClearPin = () => {
    setPinInput('');
  };

  const handleSaveName = () => {
    setPlayerName(nameInput);
  };

  const handleExportData = () => {
    const exportData = {
      progress: progressArray,
      exportedAt: Date.now(),
    };
    const dataStr = JSON.stringify(exportData, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `word-garden-data-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Calculate stats
  const totalWords = allWords.length;
  const progressArray = Array.from(progress.values());
  const learnedWords = progressArray.filter(
    (wp) => wp.mastery >= 70
  ).length;

  const recentSessions: SessionRecord[] = [];

  if (!authenticated) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-b from-slate-100 to-slate-200 p-8">
        <h1 className="text-4xl font-bold text-slate-800 mb-8">Parent Access</h1>
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <p className="text-xl text-slate-600 mb-4 text-center">Enter PIN</p>
          <div className="flex gap-3 mb-6 justify-center">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className="w-6 h-6 rounded-full bg-slate-300 border-2 border-slate-400"
                style={{
                  backgroundColor: i < pinInput.length ? '#475569' : '#cbd5e1',
                }}
              />
            ))}
          </div>
          <div className="grid grid-cols-3 gap-4 mb-4">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((digit) => (
              <button
                key={digit}
                onClick={() => handlePinClick(String(digit))}
                className="w-20 h-20 text-3xl font-bold bg-slate-200 hover:bg-slate-300 rounded-xl transition-colors"
              >
                {digit}
              </button>
            ))}
            <button
              onClick={handleClearPin}
              className="w-20 h-20 text-2xl font-bold bg-red-200 hover:bg-red-300 rounded-xl transition-colors"
            >
              ⌫
            </button>
            <button
              onClick={() => handlePinClick('0')}
              className="w-20 h-20 text-3xl font-bold bg-slate-200 hover:bg-slate-300 rounded-xl transition-colors"
            >
              0
            </button>
            <div className="w-20 h-20" /> {/* Spacer */}
          </div>
          <button
            onClick={() => navigate('home')}
            className="w-full mt-4 py-3 text-lg font-semibold text-slate-600 hover:text-slate-800 transition-colors"
          >
            ← Back to Garden
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-100 to-slate-200 p-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-5xl font-bold text-slate-800 mb-8">Parent Dashboard</h1>

        {/* Player Name */}
        <div className="bg-white rounded-2xl p-6 shadow-lg mb-6">
          <label className="block text-lg font-semibold text-slate-700 mb-2">
            Player Name
          </label>
          <div className="flex gap-3">
            <input
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              className="flex-1 px-4 py-3 text-xl border-2 border-slate-300 rounded-xl focus:border-green-500 focus:outline-none"
            />
            <button
              onClick={handleSaveName}
              className="px-6 py-3 text-lg font-semibold bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors"
            >
              Save
            </button>
          </div>
        </div>

        {/* Overall Stats */}
        <div className="bg-white rounded-2xl p-6 shadow-lg mb-6">
          <h2 className="text-2xl font-bold text-slate-800 mb-4">Overall Progress</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-green-50 rounded-xl p-4">
              <p className="text-lg text-slate-600">Words Learned</p>
              <p className="text-4xl font-bold text-green-700">
                {learnedWords} / {totalWords}
              </p>
            </div>
            <div className="bg-blue-50 rounded-xl p-4">
              <p className="text-lg text-slate-600">Total Sessions</p>
              <p className="text-4xl font-bold text-blue-700">0</p>
            </div>
          </div>
        </div>

        {/* Recent Sessions */}
        <div className="bg-white rounded-2xl p-6 shadow-lg mb-6">
          <h2 className="text-2xl font-bold text-slate-800 mb-4">Recent Sessions</h2>
          {recentSessions.length === 0 ? (
            <p className="text-slate-500">No sessions yet</p>
          ) : (
            <div className="space-y-3">
              {recentSessions.map((session: SessionRecord) => {
                const accuracy =
                  session.totalCount > 0
                    ? Math.round((session.correctCount / session.totalCount) * 100)
                    : 0;
                const date = new Date(session.startedAt).toLocaleDateString();

                return (
                  <div
                    key={session.id}
                    className="flex items-center justify-between bg-slate-50 rounded-xl p-4"
                  >
                    <div>
                      <p className="font-semibold text-slate-800">{date}</p>
                      <p className="text-sm text-slate-600">
                        {session.wordsReviewed.length} reviewed, {session.wordsNew.length} new
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-green-700">{accuracy}%</p>
                      <p className="text-sm text-slate-600">
                        {session.correctCount}/{session.totalCount} correct
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Per-Word Mastery */}
        <div className="bg-white rounded-2xl p-6 shadow-lg mb-6">
          <h2 className="text-2xl font-bold text-slate-800 mb-4">Word Mastery</h2>
          <div className="max-h-96 overflow-y-auto">
            <table className="w-full">
              <thead className="sticky top-0 bg-white border-b-2 border-slate-200">
                <tr>
                  <th className="text-left py-2 px-3 font-semibold text-slate-700">Word</th>
                  <th className="text-left py-2 px-3 font-semibold text-slate-700">Emoji</th>
                  <th className="text-right py-2 px-3 font-semibold text-slate-700">Mastery</th>
                  <th className="text-right py-2 px-3 font-semibold text-slate-700">Box</th>
                </tr>
              </thead>
              <tbody>
                {progressArray
                  .sort((a, b) => b.mastery - a.mastery)
                  .map((wp) => {
                    const word = getWord(wp.wordId);
                    return (
                      <tr key={wp.wordId} className="border-b border-slate-100">
                        <td className="py-2 px-3 font-medium text-slate-800">{word.text}</td>
                        <td className="py-2 px-3 text-2xl">{word.emoji}</td>
                        <td className="py-2 px-3 text-right">
                          <span
                            className={`font-semibold ${
                              wp.mastery >= 70 ? 'text-green-700' : 'text-slate-600'
                            }`}
                          >
                            {wp.mastery}%
                          </span>
                        </td>
                        <td className="py-2 px-3 text-right text-slate-600">{wp.leitnerBox}</td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-4 mb-6">
          <button
            onClick={handleExportData}
            className="flex-1 py-4 text-lg font-semibold bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors"
          >
            Export Data
          </button>
        </div>

        {/* Back button */}
        <div className="flex justify-center">
          <BigButton onClick={() => navigate('home')} variant="secondary">
            Back to Garden
          </BigButton>
        </div>
      </div>
    </div>
  );
}
