// src/components/AdminLayout.tsx
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
    BarChart3,
    Users,
    Stethoscope,
    Activity,
    Shield,
    FileText,
    Settings,
    LogOut,
    Menu,
    X,
    Home,
    ClipboardList,
    Eye,
    BookOpen,
    Bookmark,
    Library
} from "lucide-react";

interface AdminLayoutProps {
    children: React.ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const location = useLocation();

    const menuItems = [
        { icon: BarChart3, label: "Tableau de bord", link: "/admin" },
        { icon: BarChart3, label: "Statistiques", link: "/admin/statistiques" },
        { icon: ClipboardList, label: "Sémiologie", link: "/admin/semiologie" },
        { icon: Eye, label: "Examen Clinique", link: "/admin/examen-clinique" },
        { icon: FileText, label: "Observation", link: "/admin/observation" },
        { icon: Library, label: "Bibliothèque", link: "/admin/bibliotheque" },
        { icon: Bookmark, label: "Références & Abréviations", link: "/admin/references-abreviations" },
        { icon: Users, label: "Utilisateurs", link: "/admin/users" },
        { icon: Stethoscope, label: "Patients", link: "/admin/patients" },
        { icon: Activity, label: "Symptômes", link: "/admin/symptomes" },
        { icon: Shield, label: "Assurances Maladie", link: "/admin/assurance-maladie" },
    ];

    const isActiveLink = (link: string) => {
        return location.pathname === link;
    };

    return (
        <div className="flex h-screen bg-gray-100">
            {/* Sidebar */}
            <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#1f3c40] transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0`}>
                <div className="flex items-center justify-between h-16 px-4 bg-[#2a5257]">
                    <h1 className="text-white text-xl font-bold">Admin Panel</h1>
                    <button
                        className="lg:hidden text-white"
                        onClick={() => setSidebarOpen(false)}
                    >
                        <X size={24} />
                    </button>
                </div>

                <nav className="mt-8">
                    {menuItems.map((item, index) => {
                        const IconComponent = item.icon;
                        return (
                            <Link
                                key={index}
                                to={item.link}
                                className={`flex items-center px-6 py-3 transition-colors duration-200 ${isActiveLink(item.link)
                                        ? "bg-[#2a5257] text-white"
                                        : "text-gray-300 hover:bg-[#2a5257] hover:text-white"
                                    }`}
                                onClick={() => setSidebarOpen(false)}
                            >
                                <IconComponent size={20} className="mr-3" />
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>

                <div className="absolute bottom-0 w-full">
                    <div className="border-t border-gray-700"></div>
                    <button className="flex items-center w-full px-6 py-3 text-gray-300 hover:bg-[#2a5257] hover:text-white transition-colors duration-200">
                        <LogOut size={20} className="mr-3" />
                        Déconnexion
                    </button>
                </div>
            </div>

            {/* Main content */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Header */}
                <header className="flex items-center justify-between px-6 py-4 bg-white border-b border-gray-200">
                    <button
                        className="text-gray-500 focus:outline-none lg:hidden"
                        onClick={() => setSidebarOpen(true)}
                    >
                        <Menu size={24} />
                    </button>
                    <div className="flex items-center">
                        <div className="relative mx-4">
                            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                                <svg className="w-5 h-5 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd"></path>
                                </svg>
                            </div>
                            <input
                                type="text"
                                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] focus:border-transparent"
                                placeholder="Rechercher..."
                            />
                        </div>
                    </div>
                    <div className="flex items-center">
                        <button className="p-2 text-gray-500 rounded-lg hover:text-gray-900 hover:bg-gray-100">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path>
                            </svg>
                        </button>
                        <div className="ml-4 relative">
                            <button className="flex items-center focus:outline-none">
                                <div className="w-10 h-10 rounded-full bg-[#1f3c40] flex items-center justify-center text-white font-semibold">
                                    A
                                </div>
                            </button>
                        </div>
                    </div>
                </header>

                {/* Page content */}
                <main className="flex-1 overflow-y-auto bg-gray-100">
                    {children}
                </main>
            </div>
        </div>
    );
}