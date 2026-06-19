import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';

function LoadingScreen() {
    return (
        <div className="flex h-screen w-full items-center justify-center bg-gray-50">
            <Loader2 className="h-10 w-10 animate-spin text-orange-600" />
        </div>
    );
}

function AuthCheck() {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const checkLoginStatus = async () => {
            try {
                localStorage.getItem('user');
            } catch (error) {
                console.error(error);
            } finally {
                setIsLoading(false);
            }
        };

        checkLoginStatus();
    }, []);

    if (isLoading) {
        return <LoadingScreen />;
    }
    return <Navigate to="/login" replace />;
}

export default AuthCheck;