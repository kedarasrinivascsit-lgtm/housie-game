
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Join() {
  const [roomCode, setRoomCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const isValidRoomCode = /^[A-Z0-9]{6}$/.test(roomCode);

  const handleCreateRoom = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.post("/rooms");

      const code = response.data.room.roomCode;

      navigate(`/lobby/${code}`);
    } catch (error) {
      setError(
        error.response?.data?.message || "Unable to create room"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleJoinRoom = async (e) => {
    e.preventDefault();

    const code = roomCode.trim().toUpperCase();

    if (!code) {
      setError("Please enter a room code.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await api.post(
        `/rooms/${code}/join`
      );

      navigate(`/lobby/${response.data.room.roomCode}`);
    } catch (error) {
      setError(
        error.response?.data?.message || "Unable to join room"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="join-page">
      <div className="join-card">
        <h1>Play Housie</h1>
        <p>Create your own table or join a room your friends have started.</p>

        <button
          className="join-create-btn"
          type="button"
          onClick={handleCreateRoom}
          disabled={loading}
        >
          {loading && <span className="loading-spinner" aria-hidden="true" />}
          {loading ? "Creating room..." : "Create a room"}
        </button>

        <div className="join-divider">OR</div>

        <form onSubmit={handleJoinRoom}>
          <label htmlFor="room-code">Room code</label>
          <input
            id="room-code"
            type="text"
            placeholder="Enter Room Code"
            value={roomCode}
            onChange={(e) => {
              setRoomCode(
                e.target.value
                  .toUpperCase()
                  .replace(/[^A-Z0-9]/g, "")
                  .slice(0, 6)
              );
              setError("");
            }}
            maxLength={6}
            pattern="[A-Z0-9]{6}"
            autoComplete="off"
            disabled={loading}
          />

          <button
            className="join-submit-btn"
            type="submit"
            disabled={loading || !isValidRoomCode}
          >
            {loading && <span className="loading-spinner" aria-hidden="true" />}
            {loading ? "Joining room..." : "Join room"}
          </button>
        </form>

        {error && <p className="join-error" role="alert">{error}</p>}
      </div>
    </div>
  );
}

export default Join;
