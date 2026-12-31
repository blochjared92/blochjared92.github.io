/* ============================================================
   The words on /resume. The Download button serves
   client/public/resume-jared-bloch.pdf, so when you update the
   PDF, make the same change here.
   ============================================================ */

export const resume = {
  name: "Jared Bloch",
  titles: ["Application Infrastructure Engineer", "OpenShift Administrator"],
  location: "Lansing, Michigan",
  phone: "+1 248-697-6535",
  summary:
    "OpenShift Administrator and Red Hat Certified System Administrator with a Computer Science foundation and end-to-end ownership of enterprise platform, CI/CD, and observability systems. Focused on DevOps, distributed systems, and SRE practice, connecting infrastructure and software engineering to build reliable, automated environments and to help other engineers grow.",
  experience: [
    {
      role: "Application Infrastructure Engineer / OpenShift Administrator",
      company: "Auto-Owners Insurance",
      period: "Nov 2024 – Present",
      points: [
        "Architected and developed a custom Kotlin-based CI/CD orchestration layer integrated with Argo, automating metadata-driven deployments and streamlining the application lifecycle on OpenShift.",
        "Supported CI/CD workflows and application deployments on OpenShift using OpenShift Pipelines (Tekton) and Argo.",
        "Served as principal owner and developer of the Sourcegraph platform, supporting hundreds of enterprise users while managing the end-to-end environment, resolving network and security issues, and maintaining a dedicated observability stack across Prometheus, Grafana, Jaeger, OpenTelemetry, and Node Exporter.",
        "Acted as Monitoring Champion and technical advocate for enterprise system health, using Instana and AppDynamics to configure complex business transactions and deepen observability for business-critical applications.",
        "Diagnosed and resolved critical OpenShift environment issues, including failed deployments, performance bottlenecks, network latency, and resource utilization, ensuring the stability and scalability of multi-tenant clusters.",
        "Administered OpenShift as an enterprise application platform, handling day-to-day operations across application deployments, cluster resources, configuration, networking, security, and access.",
        "Mentored multiple junior engineers on DevOps methodologies and OpenShift administration, accelerating technical proficiency and team onboarding.",
      ],
    },
    {
      role: "OpenShift Administrator Consultant (Contract)",
      company: "Brooksource",
      period: "May 2024 – Nov 2024",
      points: [
        "Administered, configured, and optimized OpenShift clusters against organizational requirements, providing day-to-day application support and troubleshooting while prioritizing platform stability, security, and high availability.",
        "Integrated OpenShift with enterprise logging solutions, identity management, and CI/CD pipelines to support applications.",
      ],
    },
    {
      role: "Undergraduate Learning Assistant",
      company: "Michigan State University",
      period: "Aug 2022 – Apr 2024",
      points: [
        "Facilitated Python-based computational modeling for 40+ students in Matrix Algebra (MTH 314) and managed assignments through Jupyter Notebooks.",
      ],
    },
    {
      role: "Technology Support Specialist Intern",
      company: "Rocket Central",
      period: "May 2023 – Aug 2023",
      points: [
        "Resolved 350+ technical tickets at a 100% resolution rate while gaining hands-on experience with VPN and firewall configuration and data center operations.",
        "Built a custom application in C#/.NET while training in Azure AI and AWS environments.",
      ],
    },
  ],
  skills: [
    { label: "Infrastructure", items: "OpenShift (OCP), Kubernetes, Docker, Red Hat Enterprise Linux (RHEL), Terraform, Apache Kafka" },
    { label: "Automation & Programming", items: "Python (OOP), Kotlin, Java, C++, Bash" },
    { label: "Deployment & CI/CD", items: "Argo, Jenkins, Digital.ai (XLR), Git, Tekton / OpenShift Pipelines" },
    { label: "Monitoring & Observability", items: "Instana, Splunk, AppDynamics, Prometheus, Grafana, Jaeger, OpenTelemetry, Node Exporter" },
    { label: "Networking & Security", items: "TCP/IP, DNS, TLS/SSL troubleshooting, firewall configuration" },
  ],
  education: [
    { title: "Master of Science, Computer Science", school: "New Jersey Institute of Technology", period: "Sep 2026 – 2028" },
    {
      title: "Bachelor of Science, Computer Science",
      school: "Michigan State University",
      period: "2024",
      details: ["East Lansing, Michigan", "3.95 GPA, Graduated With Honor", "Study Abroad: England & Italy, 2022 (History of Mathematics)"],
    },
    { title: "Red Hat Certified System Administrator (RHCSA)", period: "Oct 2025" },
  ] as { title: string; school?: string; period: string; details?: string[] }[],
};
