import Dashboard from "../../components/UserDashBoard/UserDashBoardOverview";
import { type UserDashboard } from "../../types/UserDashBoard";

interface DashboardProps {
  data: UserDashboard | null;
  loading?: boolean;
}
const Index: React.FC<DashboardProps> = ({ data, loading = false }) => {
  return <Dashboard data={data} loading={loading} />;
};

export default Index;
