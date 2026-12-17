import { Project } from "../types/Project";

export const manualProjects: Project[] = [
    {
        id: "NosCRM-ManualProject",
        name: "NósCRM",
        topics: ["nextjs", "typescript", "supabase", "postgresql", "whatsapp", "ia"],
        description: "CRM multiempresa em produção, com atendimento por WhatsApp, funil de vendas e agentes de IA. Construído a partir do DeskcommCRM (open source), com mais de 30 versões próprias publicadas: propostas com várias opções e desconto em cascata, vínculo de empresas no atendimento, planos de tarefas, prospecção e integração com o Google Agenda.",
        homepage: "https://noscrm.com.br/",
        private: true,
        media: "/manualProjects/noscrm.jpg",
        updated_at: "2026-12-17"
    },
    {
        id: "JornadaTrips-ManualProject",
        name: "Jornada Trips",
        topics: ["nextjs", "typescript", "postgresql", "prisma", "docker", "ci-cd"],
        description: "Site e plataforma de gestão para uma agência de viagens: vitrine de pacotes e destinos, CRM com funil kanban e automações por e-mail, orçamentos com PDF e Excel, autenticação com RBAC, banco PostgreSQL em VPS própria, deploy automatizado com GitHub Actions e Docker, e auditoria de segurança com 19 achados corrigidos.",
        homepage: "https://jornadatrips.com.br/",
        private: true,
        media: "/manualProjects/jornada-trips.jpg",
        updated_at: "2026-09-26"
    }
]