import { Routes, Route, Navigate } from 'react-router-dom';

import PlanilhaGeral from './pages/PlanilhaGeral';
import PerfilPersonagem from './pages/PerfilPersonagem';
import Perfil from './pages/Perfil';
import Players from './pages/Players';

import AdminDashboard from './pages/admin/AdminDashboard';
import AdminPremiar from './pages/admin/AdminPremiar';
import AdminInventario from './pages/admin/AdminInventario';
import AdminMonetario from './pages/admin/AdminMonetario';
import AdminPlaceholder from './pages/admin/AdminPlaceholder';

export default function App() {
  return (
    <Routes>
      {/* Player area */}
      <Route path="/" element={<Navigate to="/planilha" replace />} />
      <Route path="/planilha" element={<PlanilhaGeral />} />
      <Route path="/personagem/:slug" element={<PerfilPersonagem />} />
      <Route path="/perfil" element={<Perfil />} />
      <Route path="/players" element={<Players />} />

      <Route
        path="/players/novo"
        element={
          <AdminPlaceholder
            breadcrumb="COMUNIDADE › CONVIDAR"
            title="Adicionar Player"
            description="Convide um novo jogador para a mesa. Ele receberá um link de acesso por e-mail para criar o seu personagem."
          />
        }
      />

      {/* Admin area */}
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/admin/personagens" element={<AdminDashboard />} />
      <Route path="/admin/premiar" element={<AdminPremiar />} />
      <Route path="/admin/monetario" element={<AdminMonetario />} />
      <Route path="/admin/inventario/:slug" element={<AdminInventario />} />
      <Route
        path="/admin/players"
        element={
          <AdminPlaceholder
            breadcrumb="ADMIN › PLAYERS"
            title="Players"
            description="Gestão de jogadores — convites, permissões, banimentos."
          />
        }
      />
      <Route
        path="/admin/eventos"
        element={
          <AdminPlaceholder
            breadcrumb="ADMIN › EVENTOS"
            title="Eventos"
            description="Calendário de sessões, arcos e torneios. Cada evento confirmado aparece na timeline dos personagens envolvidos."
          />
        }
      />
      <Route
        path="/admin/emblemas"
        element={
          <AdminPlaceholder
            breadcrumb="ADMIN › EMBLEMAS"
            title="Emblemas"
            description="Catálogo de emblemas, regras de desbloqueio e concessão manual."
          />
        }
      />

      {/* 404 */}
      <Route path="*" element={<Navigate to="/planilha" replace />} />
    </Routes>
  );
}
