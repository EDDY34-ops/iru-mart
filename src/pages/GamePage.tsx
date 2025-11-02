import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';

interface GameRoom {
  id: string;
  players: string[];
  status: 'waiting' | 'playing' | 'finished';
  current_image: string;
  correct_tags: string[];
  player_inputs: { [playerId: string]: string[] };
  created_at: string;
}

export default function GamePage() {
  const { user } = useAuth();
  const [gameRooms, setGameRooms] = useState<GameRoom[]>([]);
  const [currentRoom, setCurrentRoom] = useState<GameRoom | null>(null);
  const [playerInput, setPlayerInput] = useState('');
  const [submittedTags, setSubmittedTags] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  // Sample images and their correct tags
  const gameImages = [
    {
      url: '/hero image/Commerce.jpeg',
      tags: ['shopping', 'market', 'commerce', 'store', 'retail']
    },
    {
      url: '/hero image/Hero.jpeg',
      tags: ['hero', 'supermarket', 'shopping', 'grocery', 'store']
    },
    {
      url: '/accessories/JBL high sond headphone.jpg',
      tags: ['headphones', 'jbl', 'audio', 'music', 'sound']
    },
    {
      url: '/clothing/Men Denim Jackets.jpg',
      tags: ['jacket', 'denim', 'clothing', 'men', 'fashion']
    },
    {
      url: '/shoes/adidas Samba.jpeg',
      tags: ['shoes', 'adidas', 'samba', 'sneakers', 'sports']
    }
  ];

  useEffect(() => {
    loadGameRooms();
  }, []);

  async function loadGameRooms() {
    // Simulate loading game rooms from localStorage or mock data
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      // For now, return empty array as we don't have persistent game rooms
      setGameRooms([]);
    } catch (error) {
      console.error('Error loading game rooms:', error);
    }
  }

  async function createGameRoom() {
    if (!user) return;

    setLoading(true);
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      const randomImage = gameImages[Math.floor(Math.random() * gameImages.length)];

      // Create a mock game room
      const newRoom: GameRoom = {
        id: `room-${Date.now()}`,
        players: [user.id],
        status: 'playing', // Start immediately for single player
        current_image: randomImage.url,
        correct_tags: randomImage.tags,
        player_inputs: {},
        created_at: new Date().toISOString()
      };

      setCurrentRoom(newRoom);
    } catch (error) {
      console.error('Error creating game room:', error);
    } finally {
      setLoading(false);
    }
  }

  async function joinGameRoom(roomId: string) {
    if (!user || !currentRoom) return;

    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));

      const updatedPlayers = [...currentRoom.players, user.id];
      const updatedInputs = { ...currentRoom.player_inputs, [user.id]: [] };

      const updatedRoom: GameRoom = {
        ...currentRoom,
        players: updatedPlayers,
        player_inputs: updatedInputs,
        status: updatedPlayers.length === 3 ? 'playing' : 'waiting'
      };

      setCurrentRoom(updatedRoom);
    } catch (error) {
      console.error('Error joining game room:', error);
    }
  }

  async function submitTags() {
    if (!user || !currentRoom || !playerInput.trim()) return;

    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));

      const tags = playerInput.split(',').map(tag => tag.trim().toLowerCase());
      const updatedInputs = {
        ...currentRoom.player_inputs,
        [user.id]: tags
      };

      const updatedRoom: GameRoom = {
        ...currentRoom,
        player_inputs: updatedInputs
      };

      setCurrentRoom(updatedRoom);
      setSubmittedTags(tags);
      setPlayerInput('');
    } catch (error) {
      console.error('Error submitting tags:', error);
    }
  }

  function calculateScore(playerTags: string[], correctTags: string[]) {
    const correctSet = new Set(correctTags.map(tag => tag.toLowerCase()));
    const playerSet = new Set(playerTags);

    let correct = 0;
    let total = correctTags.length;

    playerSet.forEach(tag => {
      if (correctSet.has(tag)) correct++;
    });

    return { correct, total, percentage: Math.round((correct / total) * 100) };
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Please Login to Play</h1>
          <p className="text-gray-600">You need to be logged in to participate in the image recognition game.</p>
        </div>
      </div>
    );
  }

  if (currentRoom) {
    const isPlayerInRoom = currentRoom.players.includes((user as any).id);
    const playerCount = currentRoom.players.length;
    const allPlayersSubmitted = Object.keys(currentRoom.player_inputs).length === playerCount;

    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h1 className="text-3xl font-bold mb-6 text-center">Image Recognition Game</h1>

            <div className="mb-6">
              <h2 className="text-xl font-semibold mb-4">Players ({playerCount}/3)</h2>
              <div className="flex gap-4 mb-4">
                {currentRoom.players.map((playerId, index) => (
                  <div key={playerId} className="bg-blue-100 px-4 py-2 rounded-lg">
                    Player {index + 1}
                    {playerId === (user as any).id && ' (You)'}
                  </div>
                ))}
              </div>
            </div>

            {currentRoom.status === 'playing' && (
              <div className="mb-6">
                <h2 className="text-xl font-semibold mb-4">Guess the Image Characteristics</h2>
                <div className="mb-4">
                  <img
                    src={currentRoom.current_image}
                    alt="Game Image"
                    className="max-w-full h-64 object-cover rounded-lg mx-auto"
                  />
                </div>

                {!submittedTags.length ? (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Enter characteristics/tags (comma-separated):
                      </label>
                      <input
                        type="text"
                        value={playerInput}
                        onChange={(e) => setPlayerInput(e.target.value)}
                        placeholder="e.g., shopping, market, store"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <button
                      onClick={submitTags}
                      className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700"
                    >
                      Submit Tags
                    </button>
                  </div>
                ) : (
                  <div className="bg-green-50 p-4 rounded-lg">
                    <p className="text-green-800 font-semibold">Your submitted tags:</p>
                    <p className="text-green-700">{submittedTags.join(', ')}</p>
                  </div>
                )}
              </div>
            )}

            {allPlayersSubmitted && currentRoom.status === 'playing' && (
              <div className="mb-6">
                <h2 className="text-xl font-semibold mb-4">Results</h2>
                <div className="space-y-4">
                  {currentRoom.players.map((playerId, index) => {
                    const playerTags = currentRoom.player_inputs[playerId] || [];
                    const score = calculateScore(playerTags, currentRoom.correct_tags);
                    return (
                      <div key={playerId} className="bg-gray-50 p-4 rounded-lg">
                        <h3 className="font-semibold">Player {index + 1} {playerId === (user as any).id && '(You)'}</h3>
                        <p>Tags: {playerTags.join(', ') || 'No tags submitted'}</p>
                        <p>Score: {score.correct}/{score.total} ({score.percentage}%)</p>
                      </div>
                    );
                  })}
                </div>
                <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                  <p className="text-blue-800 font-semibold">Correct Tags:</p>
                  <p className="text-blue-700">{currentRoom.correct_tags.join(', ')}</p>
                </div>
              </div>
            )}

            <div className="text-center">
              <button
                onClick={() => setCurrentRoom(null)}
                className="bg-gray-600 text-white px-6 py-2 rounded-md hover:bg-gray-700"
              >
                Back to Lobby
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h1 className="text-3xl font-bold mb-6 text-center">Image Recognition Game</h1>
          <p className="text-gray-600 mb-6 text-center">
            Test your observation skills! Look at an image and guess its characteristics. Play with exactly 3 players.
          </p>

          <div className="mb-6">
            <button
              onClick={createGameRoom}
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 px-6 rounded-md hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? 'Creating Room...' : 'Create New Game Room'}
            </button>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-4">Available Rooms</h2>
            {gameRooms.length === 0 ? (
              <p className="text-gray-600">No available rooms. Create one to start playing!</p>
            ) : (
              <div className="space-y-4">
                {gameRooms.map((room) => (
                  <div key={room.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-semibold">Room {room.id.slice(0, 8)}</p>
                        <p className="text-sm text-gray-600">
                          Players: {room.players.length}/3
                        </p>
                      </div>
                      <button
                        onClick={() => {
                          setCurrentRoom(room);
                          joinGameRoom(room.id);
                        }}
                        disabled={room.players.length >= 3 || room.players.includes((user as any).id)}
                        className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 disabled:opacity-50"
                      >
                        {room.players.includes((user as any).id) ? 'Joined' : 'Join Room'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
