import { Head } from '@inertiajs/react';

export default function Home() {
    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100 text-gray-900">
            <Head title="Welcome" />
            <div className="p-8 bg-white rounded-lg shadow-xl text-center">
                <h1 className="text-4xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-600">
                    Inertia + React
                </h1>
                <p className="text-lg text-gray-600">
                    Clean installation complete. You are ready to build!
                </p>
            </div>
        </div>
    );
}
