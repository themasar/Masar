import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

const ProfilePage = () => {
    const navigate = useNavigate();
    const [profile, setProfile] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        const load = async () => {
            const { data } = await supabase.auth.getSession();
            if (!data.session) return navigate("/login");

            try {
                const res = await fetch(`${BACKEND_URL}/api/identity/profile`, {
                    headers: { Authorization: `Bearer ${data.session.access_token}` },
                });
                if (res.status === 404) return setError("لسه مكملتش بيانات البروفايل");
                if (!res.ok) return setError(`حدثت مشكلة (${res.status})`);
                setProfile(await res.json());
            } catch (err) {
                console.error(BACKEND_URL, err);
                setError("تعذر الاتصال بالخادم");
            }
        };
        load();
    }, [navigate]);

    return (
        <div dir="rtl" className="min-h-screen bg-navy text-white font-cairo flex items-center justify-center p-4">
            <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/5 p-8 text-center">
                {error && <p className="text-red-400">{error}</p>}
                {!error && !profile && <p>جاري التحميل...</p>}
                {profile && (
                    <>
                        <div className="w-20 h-20 mx-auto rounded-full bg-primary flex items-center justify-center text-3xl font-bold">
                            {profile.firstName?.[0]}
                        </div>
                        <h1 className="mt-4 text-2xl font-bold">
                            {profile.firstName} {profile.lastName}
                        </h1>
                        <p className="mt-2 text-white/60">
                            تاريخ الميلاد: {profile.dateOfBirth?.slice(0, 10) ?? "غير محدد"}
                        </p>
                    </>
                )}
                <Link to="/" className="inline-block mt-6 text-primary">الرجوع للرئيسية</Link>
            </div>
        </div>
    );
};

export default ProfilePage;