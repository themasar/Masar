import { useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { supabase } from "../lib/supabase";

const RequireAuth = ({ children }) => {
    const location = useLocation();
    const [session, setSession] = useState(undefined);

    useEffect(() => {
        supabase.auth.getSession().then(({ data }) => setSession(data.session));
    }, []);

    if (session === undefined) return null;
    if (!session)
        return <Navigate to="/login" replace state={{ from: location.pathname }} />;

    return children;
};

export default RequireAuth;