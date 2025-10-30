import React, { useState, useEffect } from "react";
import { getTournaments, dropParticipant, undoDropParticipant, generatePairings } from "./Storage.js";

export default function TournamentSelector() {
  const [tournaments, setTournaments] = useState([]);
  const [pairings, setPairings] = useState({});

  useEffect(() => {
    setTournaments(getTournaments());
  }, []);

  const refresh = () => {
    setTournaments(getTournaments());
  };

  const handleGeneratePairings = (tournamentId) => {
    const pairs = generatePairings(tournamentId);
    setPairings(prev => ({ ...prev, [tournamentId]: pairs }));
    refresh();
  };

  const handleDropToggle = (tournamentId, participant) => {
    if (participant.isDropped) {
      undoDropParticipant(tournamentId, participant.id);
    } else {
      dropParticipant(tournamentId, participant.id);
    }
    refresh();
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Gestor de Torneos</h1>
      {tournaments.map(t => (
        <div key={t.id} className="mb-6 border p-4 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-2">{t.name}</h2>

          <button
            onClick={() => handleGeneratePairings(t.id)}
            className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded mb-4"
          >
            Generar Emparejamientos (solo activos)
          </button>

          <div className="space-y-2 mb-4">
            {t.participants.map(p => (
              <div
                key={p.id}
                className={`flex justify-between items-center p-2 rounded-lg ${p.isDropped ? "bg-red-100 text-gray-400" : "bg-white"}`}
              >
                <div className="flex items-center gap-2">
                  <span className="font-medium">{p.name}</span>
                  {p.isDropped && (
                    <span className="text-xs text-gray-500 italic">(dropeado)</span>
                  )}
                </div>
                <button
                  onClick={() => handleDropToggle(t.id, p)}
                  className={`px-3 py-1 text-sm rounded ${
                    p.isDropped
                      ? "bg-green-500 hover:bg-green-600 text-white"
                      : "bg-red-500 hover:bg-red-600 text-white"
                  }`}
                >
                  {p.isDropped ? "Reintegrar" : "Drop"}
                </button>
              </div>
            ))}
          </div>

          {t.rounds && t.rounds.length > 0 && (
            <div className="mt-4 bg-gray-50 p-3 rounded">
              <h3 className="font-semibold mb-2">Historial de Rondas</h3>
              {t.rounds.map((r, i) => (
                <div key={i} className="mb-3">
                  <h4 className="font-semibold text-sm mb-1">Ronda {r.roundNumber}</h4>
                  {r.matches.map((match, j) => (
                    <div key={j} className="flex justify-between items-center border-b py-1 text-sm">
                      {match.bye ? (
                        <span>{match.player1.name} tiene bye</span>
                      ) : (
                        <>
                          <div className="flex items-center gap-2">
                            <span className={`${match.player1.isDropped ? "text-gray-400 line-through" : ""}`}>
                              {match.player1.name}
                            </span>
                            <button
                              onClick={() => handleDropToggle(t.id, match.player1)}
                              className={`px-2 py-0.5 text-xs rounded ${
                                match.player1.isDropped
                                  ? "bg-green-500 hover:bg-green-600 text-white"
                                  : "bg-red-500 hover:bg-red-600 text-white"
                              }`}
                            >
                              {match.player1.isDropped ? "Reintegrar" : "Drop"}
                            </button>
                          </div>
                          <span className="text-gray-500">vs</span>
                          <div className="flex items-center gap-2">
                            <span className={`${match.player2.isDropped ? "text-gray-400 line-through" : ""}`}>
                              {match.player2.name}
                            </span>
                            <button
                              onClick={() => handleDropToggle(t.id, match.player2)}
                              className={`px-2 py-0.5 text-xs rounded ${
                                match.player2.isDropped
                                  ? "bg-green-500 hover:bg-green-600 text-white"
                                  : "bg-red-500 hover:bg-red-600 text-white"
                              }`}
                            >
                              {match.player2.isDropped ? "Reintegrar" : "Drop"}
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
