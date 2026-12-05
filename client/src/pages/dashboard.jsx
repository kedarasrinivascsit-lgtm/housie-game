
import { useAuth } from "../context/authcontext";
import { useNavigate } from "react-router-dom";
import { ArrowRight, LogOut, Plus, Ticket, Users } from "lucide-react";

export default function Dashboard() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await logout();
            navigate("/login");
        } catch (error) {
            console.error("Logout failed:", error);
        }
    };

    return (
        <main className="dashboard-page">
            <section className="dashboard-welcome">
                <div>
                    <p className="eyebrow">YOUR HOUSIE TABLE</p>
                    <h1>Welcome back, <span>{user?.username || "Player"}.</span></h1>
                    <p className="dashboard-intro">
                        Your next great game night is only a room away.
                    </p>
                </div>
                <button className="dashboard-logout" onClick={handleLogout}>
                    <LogOut size={17} /> Log out
                </button>
            </section>

            <section className="dashboard-actions" aria-label="Game room actions">
                <article className="dashboard-action-card dashboard-create-card">
                    <span className="dashboard-action-icon"><Plus size={22} /></span>
                    <p className="eyebrow">HOST A GAME</p>
                    <h2>Bring everyone together.</h2>
                    <p>Create a private room and invite your friends with one simple code.</p>
                    <button className="btn-primary" onClick={() => navigate("/create-room")}>
                        Create a room <ArrowRight size={17} />
                    </button>
                </article>
                <article className="dashboard-action-card">
                    <span className="dashboard-action-icon"><Users size={22} /></span>
                    <p className="eyebrow">JOIN YOUR PEOPLE</p>
                    <h2>Your seat is waiting.</h2>
                    <p>Enter the room code your host shared and join the live lobby.</p>
                    <button className="btn-secondary" onClick={() => navigate("/join")}>
                        Join a room <Ticket size={17} />
                    </button>
                </article>
            </section>

            <p className="dashboard-footnote">
                <Ticket size={16} /> Five ways to win: Early Five, Top Line, Middle Line,
                Bottom Line, and Full House.
            </p>
        </main>
    );
}
