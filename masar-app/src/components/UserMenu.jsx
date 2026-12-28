import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabase";
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

const UserMenu = ({ onNavigate }) => {
    const [user, setUser] = useState(undefined);
    const [token, setToken] = useState(null);
    const [name, setName] = useState("");
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const { data } = supabase.auth.onAuthStateChange((_event, session) => {
            setUser(session?.user ?? null);
            setToken(session?.access_token ?? null);
        });
        return () => data.subscription.unsubscribe();
    }, []);

    useEffect(() => {
        if (!token) return setName("");

        fetch(`${BACKEND_URL}/api/identity/profile`, {
            headers: { Authorization: `Bearer ${token}` },
        })
            .then((res) => (res.ok ? res.json() : null))
            .then((profile) => setName([profile?.firstName, profile?.lastName].filter(Boolean).join(" ")))
            .catch((err) => console.error(err));
    }, [token]);

    if (user === undefined) return null;

    if (!user) {
        return (
            <>
                <Link to="/login" onClick={onNavigate}
                    className="text-center text-white hover:text-primary text-[14px] font-medium px-4 py-2">
                    تسجيل الدخول
                </Link>
                <Link to="/login" state={{ tab: "register" }} onClick={onNavigate}
                    className="text-center bg-primary hover:bg-primary-dark text-white px-5 py-2 rounded-lg text-[14px] font-semibold">
                    انشاء حساب
                </Link>
            </>
        );
    }

    return (
        <div className="relative flex flex-col items-center">
            <button onClick={() => setOpen(!open)}
                className="h-10 px-4 rounded-full bg-primary text-white text-sm font-bold max-w-40 truncate cursor-pointer">
                {name || user.email.split("@")[0]}
            </button>

            {open && (
                <div className="lg:absolute lg:top-12 lg:left-0 mt-2 w-56 rounded-xl bg-[#010C1D] border border-white/10 p-3 text-center">
                    <p className="text-white/60 text-xs truncate mb-2">{user.email}</p>
                    <Link to="/profile" onClick={onNavigate}
                        className="block py-2 rounded-lg hover:bg-white/5 text-sm text-white">
                        البروفايل
                    </Link>
                    <button onClick={() => supabase.auth.signOut()}
                        className="w-full py-2 rounded-lg text-red-400 hover:bg-white/5 text-sm cursor-pointer">
                        تسجيل الخروج
                    </button>
                </div>
            )}
        </div>
    );
};

export default UserMenu;