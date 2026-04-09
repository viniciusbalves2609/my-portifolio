const navLinks = [
  { href: "#projetos", label: "projetos" },
  { href: "#skills", label: "skills" },
  { href: "#experiencia", label: "experiência" },
  { href: "#contato", label: "contato" },
];

const highlights = [
  { value: "10+", label: "anos de experiência" },
  { value: "2", label: "cloud providers dominados" },
  { value: "99%", label: "redução de erros manuais" },
  { value: "80%+", label: "menos tarefas operacionais" },
];

const projectGroups = [
  {
    provider: "AWS",
    eyebrow: "Cloud delivery e automação",
    projects: [
      {
        icon: "⚡",
        title: "Sistema de Helpdesk Full-Stack & Serverless",
        description:
          "Arquitetei um service desk moderno com React e TypeScript no front-end, AWS Lambda e API Gateway no back-end, pipelines CI/CD e relatórios de KPI para operação.",
        impact: "Mais velocidade na operação",
        impactClassName: "",
        tags: ["React", "TypeScript", "AWS Lambda", "API Gateway", "CI/CD", "Serverless"],
      },
      {
        icon: "💰",
        title: "FinOps e Infrastructure as Code",
        description:
          "Atuei na otimização de custos e governança usando Terraform, CloudFormation e práticas de right-sizing para ambientes cloud mais eficientes.",
        impact: "Governança e eficiência financeira",
        impactClassName: "impact-cold",
        tags: ["Terraform", "CloudFormation", "FinOps", "S3 Lifecycle"],
      },
      {
        icon: "🔁",
        title: "Pipelines e automações para operação cloud",
        description:
          "Implementei rotinas de automação para tarefas recorrentes, integrações entre serviços e padronização de deploys, reduzindo esforço operacional e risco de execução manual.",
        impact: "Mais padronização operacional",
        impactClassName: "",
        tags: ["Python", "PowerShell", "GitHub Actions", "AWS", "Automation"],
      },
    ],
  },
  {
    provider: "Azure & Microsoft",
    eyebrow: "Identidade, workplace e governança",
    projects: [
      {
        icon: "🔐",
        title: "Automação de Onboarding, Offboarding e Acessos",
        description:
          "Projetei fluxos críticos de identidade integrando AWS Lambda com Azure AD para provisionamento e revogação de acessos, reduzindo falhas manuais e acelerando processos entre RH, TI e Segurança.",
        impact: "99% menos erros manuais",
        impactClassName: "impact-warm",
        tags: ["Azure AD", "IAM", "Python", "AWS Lambda", "Provisioning"],
      },
      {
        icon: "🧩",
        title: "Gestão de dispositivos com Intune e políticas corporativas",
        description:
          "Atuei no gerenciamento de dispositivos MDM/MAM com Intune, aplicação de políticas de conformidade e suporte à administração do ambiente Microsoft 365 para fortalecer governança e segurança do endpoint.",
        impact: "Mais controle sobre endpoints",
        impactClassName: "impact-cold",
        tags: ["Intune", "MDM", "MAM", "Microsoft 365", "Compliance"],
      },
      {
        icon: "🛡️",
        title: "Conditional Access e fortalecimento da postura de segurança",
        description:
          "Participei da definição e operação de controles de acesso condicional, revisão de identidade e endurecimento do ambiente Microsoft para equilibrar segurança, usabilidade e requisitos do negócio.",
        impact: "Segurança com governança",
        impactClassName: "",
        tags: ["Conditional Access", "Azure AD", "Microsoft Security", "Zero Trust"],
      },
      {
        icon: "📦",
        title: "Migração e organização de tenant Microsoft",
        description:
          "Colaborei em atividades de organização e migração de tenant envolvendo contas, serviços e componentes do ecossistema Microsoft, com foco em continuidade operacional e padronização do ambiente.",
        impact: "Transição com menor impacto operacional",
        impactClassName: "",
        tags: ["Tenant Migration", "Microsoft 365", "Exchange", "SharePoint", "OneDrive"],
      },
    ],
  },
  {
    provider: "Infraestrutura Híbrida",
    eyebrow: "Rede, serviços corporativos e sustentação",
    projects: [
      {
        icon: "🌐",
        title: "Arquitetura Multi-Cloud com Function Apps",
        description:
          "Liderei a implementação de Azure Functions e AWS Lambda para automatizar tarefas recorrentes, reduzir esforço operacional e aumentar confiabilidade em ambientes híbridos.",
        impact: "80% menos tarefas manuais",
        impactClassName: "",
        tags: ["Azure Functions", "Python", "PowerShell", "AWS Lambda"],
      },
      {
        icon: "📶",
        title: "Gestão de Wi-Fi corporativo e conectividade",
        description:
          "Atuei no gerenciamento de rede Wi-Fi corporativa, links de internet e monitoramento de serviços, apoiando estabilidade operacional e cobertura adequada para os times internos.",
        impact: "Mais estabilidade de acesso",
        impactClassName: "",
        tags: ["Wi-Fi", "Aruba", "Network Monitoring", "Internet Links"],
      },
      {
        icon: "🖥️",
        title: "Administração de servidores, diretório e serviços internos",
        description:
          "Participei da sustentação de servidores Windows, Active Directory, arquivos, GPOs, backups e serviços de infraestrutura essenciais para a operação corporativa.",
        impact: "Base operacional confiável",
        impactClassName: "impact-cold",
        tags: ["Windows Server", "Active Directory", "GPO", "Backup", "Fileserver"],
      },
    ],
  },
];

const skillGroups = [
  {
    title: "AWS Cloud",
    icon: "☁️",
    items: [
      "Lambda",
      "API Gateway",
      "S3",
      "EC2",
      "VPC",
      "Route 53",
      "Amplify",
      "Cognito",
      "CloudWatch",
      "IAM",
      "DynamoDB",
      "CloudFormation",
    ],
  },
  {
    title: "Microsoft Azure",
    icon: "🔷",
    items: [
      "Azure AD",
      "Functions",
      "VNets",
      "VMs",
      "Blob Storage",
      "Azure Files",
      "Storage Account",
      "Microsoft 365",
      "Intune",
      "Purview",
      "Defender",
    ],
  },
  {
    title: "DevOps & IaC",
    icon: "⚙️",
    items: ["Terraform", "CloudFormation", "Serverless Framework", "GitHub Actions", "CI/CD", "Docker"],
  },
  {
    title: "Desenvolvimento & Automação",
    icon: "💻",
    items: ["Python", "TypeScript", "React", "PowerShell", "Power Automate", "n8n"],
  },
  {
    title: "Segurança",
    icon: "🛡️",
    items: ["FortiGate", "Sophos EDR", "Microsoft Security", "Conditional Access", "Zero Trust", "IAM"],
  },
  {
    title: "Infraestrutura On-Premise",
    icon: "🖥️",
    items: ["Active Directory", "DNS / DHCP", "GPO", "Windows Server", "Linux", "VMware / Hyper-V", "SQL Server"],
  },
];

const certifications = [
  { code: "AZ-900", vendor: "Microsoft Azure", type: "ms", icon: "🔷" },
  { code: "SC-900", vendor: "Microsoft Security", type: "ms", icon: "🔷" },
  { code: "MS-900", vendor: "Microsoft 365", type: "ms", icon: "🔷" },
  { code: "CLF-C02", vendor: "AWS Cloud Practitioner", type: "aws", icon: "🟠" },
  { code: "NSE 1, 2, 3", vendor: "Fortinet", type: "ft", icon: "🔴" },
];

const timeline = [
  {
    period: "04/2022 — atual",
    role: "Analista de TI / Infraestrutura Cloud",
    company: "Jive Investments — São Paulo",
    description:
      "Liderança técnica de projetos estratégicos de cloud e segurança, desde a arquitetura até a implementação em AWS e Azure, com foco em automação, governança e cibersegurança.",
  },
  {
    period: "03/2020 — 12/2021",
    role: "Analista Residente de TI",
    company: "Penso Tecnologia — São Paulo",
    description:
      "Atuação em helpdesk N2/N3, Azure, Microsoft 365, servidores, firewall, backup e operação de ambientes corporativos críticos.",
  },
  {
    period: "04/2017 — 12/2019",
    role: "Assistente de TI",
    company: "Flog Indústria e Comércio — São Paulo",
    description:
      "Suporte N1/N2, administração de Active Directory, Microsoft 365, SharePoint, Exchange e serviços de infraestrutura local.",
  },
  {
    period: "02/2014 — 12/2016",
    role: "Auxiliar de TI",
    company: "5R Properties LTDA — São Paulo",
    description:
      "Helpdesk, manutenção de equipamentos, suporte ao Microsoft 365, ERP e gestão de ativos do departamento de TI.",
  },
];

function SectionHeading({ label, title }) {
  return (
    <>
      <div className="section-label">{label}</div>
      <h2 className="section-title">{title}</h2>
    </>
  );
}

function App() {
  return (
    <>
      <nav className="nav">
        <div className="nav-logo">
          <span>~/</span>vinicius-barbosa
        </div>
        <ul className="nav-links">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
      </nav>

      <main>
        <section className="hero">
          <div className="hero-content">
            <div className="hero-tag">Cloud & Infrastructure Engineer</div>
            <p className="hero-kicker">Infraestrutura, automação e segurança para ambientes corporativos.</p>
            <h1>
              Vinicius
              <br />
              <span className="last">Barbosa</span>
            </h1>
            <div className="hero-subtitle">
              $ aws sts get-caller-identity --profile prod
              <span className="blink">█</span>
            </div>
            <p className="hero-desc">
              Mais de 10 anos arquitetando ecossistemas <strong>multi-cloud</strong> que unem performance,
              segurança e eficiência operacional. Especialista em converter ambientes tradicionais em operações
              modernas, automatizadas e orientadas a resultado.
            </p>
            <div className="hero-actions">
              <a
                href="https://www.linkedin.com/in/vinicius-barbosa-baaa30141/"
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
              >
                LinkedIn
              </a>
              <a href="#projetos" className="btn btn-outline">
                Ver projetos
              </a>
            </div>
            <div className="status-bar">
              <div className="status-item">
                <span className="status-dot" />
                disponível para oportunidades
              </div>
              <div className="status-item">São Paulo, SP</div>
              <div className="status-item">vinicius.balves26@outlook.com</div>
            </div>
          </div>

          <aside className="hero-panel">
            <div className="terminal-card">
              <div className="terminal-header">
                <span />
                <span />
                <span />
              </div>
              <div className="terminal-body">
                <p>$ capability.summary</p>
                <p>Cloud architecture</p>
                <p>Infrastructure automation</p>
                <p>Security, FinOps and governance</p>
              </div>
            </div>
            <div className="focus-card">
              <p className="focus-eyebrow">Foco atual</p>
              <p className="focus-text">
                Arquiteturas cloud seguras, automação de processos internos e modernização de operações de TI.
              </p>
            </div>
          </aside>
        </section>

        <hr className="divider" />

        <section id="projetos">
          <SectionHeading label="// projetos" title="Projetos de alto impacto" />
          <p className="projects-intro">
            Organizei os cases por contexto técnico para mostrar seu foco atual em cloud sem esconder experiências
            fortes em Microsoft, workplace e infraestrutura híbrida.
          </p>
          <div className="project-groups">
            {projectGroups.map((group) => (
              <section key={group.provider} className="project-group">
                <div className="project-group-header">
                  <div>
                    <p className="project-provider">{group.provider}</p>
                    <h3 className="project-group-title">{group.eyebrow}</h3>
                  </div>
                </div>
                <div className="projects-grid">
                  {group.projects.map((project) => (
                    <article key={project.title} className="project-card">
                      <div className="project-icon">{project.icon}</div>
                      <h4 className="project-title">{project.title}</h4>
                      <p className="project-desc">{project.description}</p>
                      <div className={`project-impact ${project.impactClassName}`}>{project.impact}</div>
                      <div className="project-tags">
                        {project.tags.map((tag) => (
                          <span key={tag} className="tag">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </section>

        <hr className="divider" />

        <section id="skills">
          <SectionHeading label="// expertise" title="Expertise técnica" />
          <div className="numbers-row">
            {highlights.map((item) => (
              <div key={item.label} className="number-item">
                <div className="number-val">{item.value}</div>
                <div className="number-label">{item.label}</div>
              </div>
            ))}
          </div>

          <div className="skills-grid">
            {skillGroups.map((group) => (
              <article key={group.title} className="skill-block">
                <div className="skill-block-title">
                  {group.icon} {group.title}
                </div>
                <div className="skill-list">
                  {group.items.map((item) => (
                    <span key={item} className="skill-pill">
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="certifications">
            <div className="section-label certifications-label">// certificações</div>
            <div className="certs-row">
              {certifications.map((cert) => (
                <div key={cert.code} className="cert-badge">
                  <div className={`cert-icon ${cert.type}`}>{cert.icon}</div>
                  <div>
                    <div className="cert-name">{cert.code}</div>
                    <div className="cert-vendor">{cert.vendor}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <hr className="divider" />

        <section id="experiencia">
          <SectionHeading label="// experiência" title="Trajetória profissional" />
          <div className="timeline">
            {timeline.map((item) => (
              <article key={`${item.period}-${item.role}`} className="timeline-item">
                <div className="timeline-meta">{item.period}</div>
                <h3 className="timeline-role">{item.role}</h3>
                <div className="timeline-company">{item.company}</div>
                <p className="timeline-desc">{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <hr className="divider" />

        <section id="contato" className="contact-section">
          <SectionHeading label="// contato" title="Vamos conversar" />
          <p className="contact-copy">
            Aberto a novas oportunidades, projetos de arquitetura cloud e consultoria em infraestrutura, automação
            e segurança.
          </p>
          <div className="hero-actions">
            <a
              href="https://www.linkedin.com/in/vinicius-barbosa-baaa30141/"
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              Falar no LinkedIn
            </a>
            <a href="mailto:vinicius.balves26@outlook.com" className="btn btn-outline">
              Enviar e-mail
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-logo">vinicius-barbosa © 2026</div>
        <div className="footer-links">
          <a href="https://www.linkedin.com/in/vinicius-barbosa-baaa30141/" target="_blank" rel="noreferrer">
            linkedin
          </a>
          <a href="mailto:vinicius.balves26@outlook.com">email</a>
          <a href="#projetos">projetos</a>
        </div>
      </footer>
    </>
  );
}

export default App;
