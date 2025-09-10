// src/pages/Admin/statistique.tsx
import { useState, useEffect } from "react";
import {
  BarChart3,
  Users,
  Stethoscope,
  Activity,
  Shield,
  TrendingUp,
  Download
} from "lucide-react";
import Layout from "../../components/AdminLayout";

interface StatData {
  labels: string[];
  values: number[];
}

export default function AdminStatistiques() {
  const [selectedPeriod, setSelectedPeriod] = useState("month");
  const [userStats, setUserStats] = useState<StatData>({ labels: [], values: [] });
  const [patientStats, setPatientStats] = useState<StatData>({ labels: [], values: [] });
  const [symptomStats, setSymptomStats] = useState<StatData>({ labels: [], values: [] });
  const [isLoading, setIsLoading] = useState(true);

  const [totals, setTotals] = useState({
    users: 0,
    patients: 0,
    symptoms: 0,
    activeUsers: 0
  });

  // Fonction pour récupérer les totaux depuis l'API
  const fetchTotals = async () => {
    try {
      const [usersRes, patientsRes, symptomsRes, activeRes] = await Promise.all([
        fetch("http://127.0.0.1:8000/api/statistics/users"),
        fetch("http://127.0.0.1:8000/api/statistics/patients"),
        fetch("http://127.0.0.1:8000/api/statistics/symptoms"),
        fetch("http://127.0.0.1:8000/api/statistics/users/active"),
      ]);

      const usersData = await usersRes.json();
      const patientsData = await patientsRes.json();
      const symptomsData = await symptomsRes.json();
      const activeData = await activeRes.json();

      setTotals({
        users: usersData.success ? usersData.data.total : 0,
        patients: patientsData.success ? patientsData.data.total : 0,
        symptoms: symptomsData.success ? symptomsData.data.total : 0,
        activeUsers: activeData.success ? activeData.data.activeUsers : 0
      });
    } catch (error) {
      console.error("Erreur lors de la récupération des totaux :", error);
    }
  };

  // Données simulées pour les graphiques
  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      
      await fetchTotals();

      setTimeout(() => {
        if (selectedPeriod === "month") {
          setUserStats({
            labels: ["Sem 1", "Sem 2", "Sem 3", "Sem 4"],
            values: [15, 22, 18, 30]
          });
          setPatientStats({
            labels: ["Sem 1", "Sem 2", "Sem 3", "Sem 4"],
            values: [45, 52, 48, 65]
          });
          setSymptomStats({
            labels: ["Diplopie", "Douleur", "Œil rouge", "BAV"],
            values: [120, 85, 75, 60]
          });
        } else {
          setUserStats({
            labels: ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin"],
            values: [50, 65, 45, 70, 60, 80]
          });
          setPatientStats({
            labels: ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin"],
            values: [150, 165, 145, 170, 160, 180]
          });
          setSymptomStats({
            labels: ["Diplopie", "Douleur", "Œil rouge", "BAV", "Photophobie"],
            values: [350, 285, 275, 260, 190]
          });
        }
        setIsLoading(false);
      }, 500);
    };

    fetchData();
  }, [selectedPeriod]);

  const stats = [
    {
      title: "Utilisateurs Totaux",
      value: totals.users.toLocaleString(),
      icon: Users,
      color: "bg-blue-500",
      change: "+12%"
    },
    {
      title: "Patients Totaux",
      value: totals.patients.toLocaleString(),
      icon: Stethoscope,
      color: "bg-green-500",
      change: "+8%"
    },
    {
      title: "Symptômes Enregistrés",
      value: totals.symptoms.toLocaleString(),
      icon: Activity,
      color: "bg-orange-500",
      change: "+15%"
    },
    {
      title: "Consultations Mensuelles",
      value: "1,234", // ← gardé statique
      icon: Shield,
      color: "bg-purple-500",
      change: "+5%"
    }
  ];

  // Composant pour l'animation de chargement
  const LoadingSkeleton = () => (
    <div className="animate-pulse">
      <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
      <div className="space-y-3">
        {[1, 2, 3, 4].map((item) => (
          <div key={item} className="flex items-center">
            <div className="w-20 h-4 bg-gray-200 rounded"></div>
            <div className="flex-1 ml-2">
              <div className="h-6 bg-gray-200 rounded"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // Composant pour les chiffres avec animation de comptage
  const AnimatedNumber = ({ value, duration = 1000 }: { value: number, duration?: number }) => {
    const [displayValue, setDisplayValue] = useState(0);
    
    useEffect(() => {
      if (!isLoading) {
        let start = 0;
        const end = parseInt(value.toString().replace(/,/g, ''));
        const incrementTime = duration / end;
        
        const timer = setInterval(() => {
          start += 1;
          setDisplayValue(start);
          if (start >= end) clearInterval(timer);
        }, incrementTime);
        
        return () => clearInterval(timer);
      }
    }, [value, isLoading, duration]);
    
    return <span>{displayValue.toLocaleString()}</span>;
  };

  const SimpleBarChart = ({ data, title, color }: { data: StatData, title: string, color: string }) => {
    const maxValue = Math.max(...data.values, 1);
    
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">{title}</h3>
        {isLoading ? (
          <LoadingSkeleton />
        ) : (
          <div className="space-y-3">
            {data.labels.map((label, index) => (
              <div key={index} className="flex items-center">
                <div className="w-20 text-sm text-gray-600">{label}</div>
                <div className="flex-1 ml-2">
                  <div className="relative">
                    <div
                      className={`h-6 ${color} rounded-lg transition-all duration-700 ease-out`}
                      style={{ width: `${(data.values[index] / maxValue) * 100}%` }}
                    ></div>
                    <div className="absolute inset-0 flex items-center justify-end pr-2">
                      <span className="text-xs font-medium text-white">
                        <AnimatedNumber value={data.values[index]} />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <Layout>
      <div className="container mx-auto p-6">
        <div className="mb-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800 flex items-center">
            <BarChart3 className="mr-2" /> Tableau de Statistiques
          </h1>
          <div className="flex space-x-2">
            <select
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] focus:border-transparent"
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
            >
              <option value="month">Ce mois</option>
              <option value="year">Cette année</option>
            </select>
            <button className="px-3 py-2 bg-[#1f3c40] text-white rounded-lg flex items-center hover:bg-[#2a5257] transition-colors">
              <Download size={16} className="mr-2" /> Exporter
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div key={index} className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center">
                  <div className={`p-3 rounded-full ${stat.color} bg-opacity-10`}>
                    <IconComponent size={24} className={`${stat.color.replace('bg-', 'text-')}`} />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    {isLoading ? (
                      <div className="h-8 bg-gray-200 rounded w-16 animate-pulse my-1"></div>
                    ) : (
                      <p className="text-2xl font-bold text-gray-800">
                        <AnimatedNumber value={parseInt(stat.value.replace(/,/g, ''))} />
                      </p>
                    )}
                    <p className="text-sm text-green-600 flex items-center">
                      <TrendingUp size={14} className="mr-1" /> {stat.change}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <SimpleBarChart 
            data={userStats} 
            title="Nouveaux Utilisateurs" 
            color="bg-blue-500" 
          />
          <SimpleBarChart 
            data={patientStats} 
            title="Nouveaux Patients" 
            color="bg-green-500" 
          />
        </div>

        <div className="grid grid-cols-1 gap-6 mb-8">
          <SimpleBarChart 
            data={symptomStats} 
            title="Symptômes les Plus Fréquents" 
            color="bg-orange-500" 
          />
        </div>

        {/* Aperçu des Activités */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Aperçu des Activités</h3>
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-pulse">
              {[1, 2, 3].map((item) => (
                <div key={item} className="text-center p-4 bg-gray-100 rounded-lg">
                  <div className="mx-auto bg-gray-300 rounded-full h-8 w-8 mb-2"></div>
                  <div className="h-4 bg-gray-300 rounded w-3/4 mx-auto mb-2"></div>
                  <div className="h-6 bg-gray-300 rounded w-1/2 mx-auto mb-1"></div>
                  <div className="h-3 bg-gray-300 rounded w-1/3 mx-auto"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <Users className="mx-auto text-blue-600 mb-2" size={32} />
                <h4 className="font-semibold text-blue-800">Utilisateurs Actifs</h4>
                <p className="text-2xl font-bold text-blue-600">
                  <AnimatedNumber value={totals.activeUsers} />
                </p>
                <p className="text-sm text-blue-600">+12% ce mois</p>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <Stethoscope className="mx-auto text-green-600 mb-2" size={32} />
                <h4 className="font-semibold text-green-800">Consultations</h4>
                <p className="text-2xl font-bold text-green-600">1,234</p>
                <p className="text-sm text-green-600">+8% ce mois</p>
              </div>
              <div className="text-center p-4 bg-orange-50 rounded-lg">
                <Activity className="mx-auto text-orange-600 mb-2" size={32} />
                <h4 className="font-semibold text-orange-800">Symptômes Traités</h4>
                <p className="text-2xl font-bold text-orange-600">2,567</p>
                <p className="text-sm text-orange-600">+15% ce mois</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}