import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

const WelcomeMessage = () => {
    const [name, setName] = useState("");

    useEffect(() => {


        const load = async () => {
            const { data } = await supabase.auth.getSession();
            if (!data.session) return;

            const res = await fetch(`${BACKEND_URL}/api/identity/profile`, {
                headers: { Authorization: `Bearer ${data.session.access_token}` },
            });
            if (!res.ok) return;

            const profile = await res.json();
            setName(profile.firstName);

        };

        load().catch(console.error);

    }, []);

    if (!name) return null;

    return (
        <p dir="rtl" className="absolute top-24 inset-x-0 z-10 text-center text-lg font-bold text-white">
            أهلاً يا <span className="text-primary">{name}</span>، نورت مسار 👋
        </p>
    );
};

export default WelcomeMessage;