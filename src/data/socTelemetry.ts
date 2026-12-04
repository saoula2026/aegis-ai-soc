import { Language } from './translations';
import { LogEvent, ShapFeature } from './simulationLogs';

export type ProbeDomain =
  | 'auth'
  | 'network'
  | 'process'
  | 'integrity'
  | 'ai_sec'
  | 'cloud';

export type ProbeStatus =
  | 'ACTIVE THREAT'
  | 'AI CONTAINED'
  | 'ANOMALY WATCH'
  | 'NOMINAL';

export type ProbeSeverity = 'critical' | 'high' | 'medium' | 'low';

export type AttackScenarioId = 'ssh_polymorphic' | 'dns_c2' | 'priv_esc';

export type HitlTier = 'hitl_mandatory' | 'soar_auto_eligible';

export interface HitlQueueItem {
  id: string;
  probeIds: string[];
  tier: HitlTier;
  severity: 'critical' | 'high';
  title: Record<Language, string>;
  riskReason: Record<Language, string>;
  target: string;
  command: string;
  timestamp: string;
  status: 'pending' | 'approved' | 'dismissed';
}

export interface SecurityProbe {
  id: string;
  domain: ProbeDomain;
  name: Record<Language, string>;
  target: string;
  score: number;
  status: ProbeStatus;
  severity?: ProbeSeverity;
  latencyMs: number;
  mitre: string;
  shapFeatures: ShapFeature[];
  reasoning: Record<Language, string>;
  playbook?: {
    command: string;
    targetIp: string;
    targetPid: string;
    targetBinary: string;
  };
}

const CRITICAL_SEVERITY_PROBES = new Set([
  'PRB-01',
  'PRB-07',
  'PRB-13',
  'PRB-14',
  'PRB-15',
  'PRB-25',
]);
const HIGH_SEVERITY_PROBES = new Set([
  'PRB-03',
  'PRB-04',
  'PRB-09',
  'PRB-10',
  'PRB-17',
  'PRB-19',
  'PRB-22',
  'PRB-26',
  'PRB-29',
  'PRB-33',
]);
const MEDIUM_SEVERITY_PROBES = new Set(['PRB-05', 'PRB-27', 'PRB-35']);

export function getProbeSeverity(probe: SecurityProbe): ProbeSeverity {
  if (probe.severity) return probe.severity;
  if (CRITICAL_SEVERITY_PROBES.has(probe.id)) return 'critical';
  if (HIGH_SEVERITY_PROBES.has(probe.id)) return 'high';
  if (MEDIUM_SEVERITY_PROBES.has(probe.id)) return 'medium';
  return 'low';
}

export const INITIAL_PROBES: SecurityProbe[] = [
  // 1. Auth & Identity (PRB-01 to PRB-06)
  {
    id: 'PRB-01',
    domain: 'auth',
    name: {
      fr: 'Force Brute SSH Root',
      en: 'SSH Root Brute-Force',
      ar: 'هجوم القوة الغاشمة على SSH Root',
    },
    target: 'prod-ai-01:22',
    score: 0.94,
    status: 'ACTIVE THREAT',
    latencyMs: 3.2,
    mitre: 'T1110.001',
    shapFeatures: [
      { feature: 'ssh_fail_velocity_30s', value: '42 req/s', weight: 0.38 },
      { feature: 'target_privileged_uid0', value: 'root', weight: 0.27 },
      { feature: 'geo_asn_reputation', value: '185.220.101.47', weight: 0.19 },
    ],
    reasoning: {
      fr: 'Rafale de tentatives d’authentification root depuis un nœud de sortie Tor externe.',
      en: 'High-velocity root authentication burst originating from an external Tor exit node.',
      ar: 'اندفاع متسارع لمحاولات مصادقة root من عقدة خروج خارجية مشبوهة.',
    },
    playbook: {
      command: 'iptables -I INPUT -s 185.220.101.47 -j DROP',
      targetIp: '185.220.101.47',
      targetPid: '48129',
      targetBinary: '/usr/sbin/sshd',
    },
  },
  {
    id: 'PRB-02',
    domain: 'auth',
    name: {
      fr: 'Contournement PAM Auth',
      en: 'PAM Auth Bypass',
      ar: 'تجاوز مصادقة PAM',
    },
    target: 'prod-ai-01:/etc/pam.d',
    score: 0.12,
    status: 'NOMINAL',
    latencyMs: 2.1,
    mitre: 'T1556.003',
    shapFeatures: [
      { feature: 'pam_module_hash_ok', value: 'verified', weight: 0.03 },
      { feature: 'auth_stack_order', value: 'nominal', weight: 0.02 },
    ],
    reasoning: {
      fr: 'Intégrité des modules PAM vérifiée sans modification non autorisée.',
      en: 'PAM module stack integrity verified with zero unauthorized edits.',
      ar: 'تم التحقق من سلامة وحدات PAM دون أي تعديلات غير مصرح بها.',
    },
  },
  {
    id: 'PRB-03',
    domain: 'auth',
    name: {
      fr: 'Escalade Sudoers',
      en: 'Sudoers Escalation',
      ar: 'تصعيد صلاحيات Sudoers',
    },
    target: 'prod-ai-01:/etc/sudoers',
    score: 0.64,
    status: 'ANOMALY WATCH',
    latencyMs: 4.5,
    mitre: 'T1548.003',
    shapFeatures: [
      { feature: 'sudo_nopasswd_probe', value: 'svc_ml', weight: 0.28 },
      { feature: 'tty_session_origin', value: 'pts/2', weight: 0.19 },
    ],
    reasoning: {
      fr: 'Vérification inhabituelle des privilèges sudo -l par le compte de service svc_ml.',
      en: 'Unusual sudo -l privilege enumeration triggered by service account svc_ml.',
      ar: 'استعلام غير معتاد عن صلاحيات sudo -l عبر حساب الخدمة svc_ml.',
    },
  },
  {
    id: 'PRB-04',
    domain: 'auth',
    name: {
      fr: 'Injection de Clé SSH',
      en: 'SSH Key Injection',
      ar: 'حقن مفتاح SSH',
    },
    target: 'svc_ml:~/.ssh/authorized_keys',
    score: 0.22,
    status: 'AI CONTAINED',
    latencyMs: 2.9,
    mitre: 'T1098.004',
    shapFeatures: [
      { feature: 'authorized_keys_write', value: 'blocked', weight: 0.09 },
      { feature: 'immutable_chattr_flag', value: '+i enforced', weight: 0.04 },
    ],
    reasoning: {
      fr: 'Tentative d’ajout de clé publique bloquée par verrouillage immuable SOAR.',
      en: 'Unauthorized public key append blocked automatically by SOAR immutable lock.',
      ar: 'تم إحباط محاولة إضافة مفتاح عمومي غير مصرح به عبر القفل التلقائي.',
    },
  },
  {
    id: 'PRB-05',
    domain: 'auth',
    name: {
      fr: 'Bourrage d’Identifiants',
      en: 'Credential Stuffing',
      ar: 'حشو بيانات الاعتماد',
    },
    target: 'gateway-02:443/login',
    score: 0.58,
    status: 'ANOMALY WATCH',
    latencyMs: 3.8,
    mitre: 'T1110.004',
    shapFeatures: [
      { feature: 'distinct_user_ratio', value: '0.94', weight: 0.26 },
      { feature: 'ja4_tls_fingerprint', value: 'python-httpx', weight: 0.18 },
    ],
    reasoning: {
      fr: 'Distribution élevée de noms d’utilisateurs distincts avec empreinte TLS automatisée.',
      en: 'High distinct-username entropy paired with automated HTTP client TLS fingerprint.',
      ar: 'تنوع مرتفع لأسماء المستخدمين مقترن ببصمة TLS آلية.',
    },
  },
  {
    id: 'PRB-06',
    domain: 'auth',
    name: {
      fr: 'Rejeu de Jeton (Token Replay)',
      en: 'Token Replay',
      ar: 'إعادة إرسال الرمز المميز',
    },
    target: 'iam-proxy-01:8443',
    score: 0.09,
    status: 'NOMINAL',
    latencyMs: 1.7,
    mitre: 'T1528',
    shapFeatures: [
      { feature: 'jwt_nonce_uniqueness', value: '100%', weight: 0.02 },
      { feature: 'ip_binding_match', value: 'true', weight: 0.01 },
    ],
    reasoning: {
      fr: 'Aucun jeton JWT réutilisé détecté entre des adresses IP divergentes.',
      en: 'Zero replayed JWT nonces observed across diverging source IP addresses.',
      ar: 'لم يُرصد أي إعادة استخدام لرموز JWT عبر عناوين IP متباينة.',
    },
  },

  // 2. Network & Perimeter (PRB-07 to PRB-12)
  {
    id: 'PRB-07',
    domain: 'network',
    name: {
      fr: 'Canal C2 Chiffré (:8443)',
      en: 'Encrypted C2 Egress (:8443)',
      ar: 'قناة تحكم مشفرة C2 (:8443)',
    },
    target: 'egress:194.169.175.88:8443',
    score: 0.97,
    status: 'ACTIVE THREAT',
    latencyMs: 4.1,
    mitre: 'T1071.001',
    shapFeatures: [
      { feature: 'outbound_c2_tls_beacon', value: ':8443', weight: 0.44 },
      { feature: 'ja4_untrusted_c2_fp', value: 'anomalous', weight: 0.31 },
      { feature: 'polymorphic_elf_entropy', value: '7.84 bits/B', weight: 0.19 },
    ],
    reasoning: {
      fr: 'Flux TCP chiffré persistant vers hôte C2 externe (:8443) avec empreinte TLS atypique.',
      en: 'Persistent encrypted outbound TCP channel to external C2 host (:8443) with anomalous TLS fingerprint.',
      ar: 'اتصال TCP مشفر مستمر نحو خادم تحكم خارجي (:8443) ببصمة TLS شاذة.',
    },
    playbook: {
      command:
        'iptables -I OUTPUT -d 194.169.175.88 -p tcp --dport 8443 -j DROP && kill -9 48219',
      targetIp: '194.169.175.88',
      targetPid: '48219',
      targetBinary: '/tmp/.sysd/poly_agent',
    },
  },
  {
    id: 'PRB-08',
    domain: 'network',
    name: {
      fr: 'Inondation SYN (SYN Flood)',
      en: 'SYN Flood',
      ar: 'هجوم إغراق SYN',
    },
    target: 'edge-gw-01:eth0',
    score: 0.14,
    status: 'NOMINAL',
    latencyMs: 1.5,
    mitre: 'T1498.001',
    shapFeatures: [
      { feature: 'syn_ack_ratio', value: '1.02', weight: 0.03 },
      { feature: 'tcp_backlog_util', value: '6%', weight: 0.02 },
    ],
    reasoning: {
      fr: 'File d’attente SYN TCP dans les marges nominales sous 8 % de capacité.',
      en: 'TCP half-open backlog remains nominal under 8% capacity.',
      ar: 'طابور اتصالات SYN ضمن المعدل الطبيعي دون 8% من السعة.',
    },
  },
  {
    id: 'PRB-09',
    domain: 'network',
    name: {
      fr: 'Tunnelisation DNS',
      en: 'DNS Tunneling',
      ar: 'نفق DNS المخفي',
    },
    target: 'coredns-01:53',
    score: 0.69,
    status: 'ANOMALY WATCH',
    latencyMs: 5.4,
    mitre: 'T1071.004',
    shapFeatures: [
      { feature: 'dns_subdomain_entropy', value: '4.41 bits', weight: 0.32 },
      { feature: 'txt_record_payload_len', value: '218 B', weight: 0.21 },
    ],
    reasoning: {
      fr: 'Entropie Shannon élevée dans les sous-domaines TXT suggérant une exfiltration DNS.',
      en: 'Elevated Shannon entropy across TXT subdomain queries indicative of DNS tunneling.',
      ar: 'ارتفاع إنتروبيا شانون في استعلامات النطاقات الفرعية TXT مما يشير إلى نفق DNS.',
    },
  },
  {
    id: 'PRB-10',
    domain: 'network',
    name: {
      fr: 'Balisage C2 (Beaconing)',
      en: 'Beaconing C2 Traffic',
      ar: 'اتصال دوري لخادم التحكم C2',
    },
    target: 'nat-gw-01:443',
    score: 0.21,
    status: 'AI CONTAINED',
    latencyMs: 3.9,
    mitre: 'T1071.001',
    shapFeatures: [
      { feature: 'periodicity_jitter_cv', value: '0.02 (blocked)', weight: 0.08 },
      { feature: 'egress_sinkhole_rule', value: 'active', weight: 0.05 },
    ],
    reasoning: {
      fr: 'Trafic périodique C2 redirigé vers le sinkhole interne par SOAR.',
      en: 'Periodic C2 beacon traffic sinkholed automatically via SOAR egress policy.',
      ar: 'تم تحويل حركة الاتصال الدوري C2 تلقائياً إلى الحجر الشبكي عبر SOAR.',
    },
  },
  {
    id: 'PRB-11',
    domain: 'network',
    name: {
      fr: 'Usurpation ARP (ARP Spoofing)',
      en: 'ARP Spoofing',
      ar: 'انتحال عنوان ARP',
    },
    target: 'vlan-10:br0',
    score: 0.06,
    status: 'NOMINAL',
    latencyMs: 1.2,
    mitre: 'T1557.002',
    shapFeatures: [
      { feature: 'mac_ip_binding_drift', value: '0 changes', weight: 0.01 },
    ],
    reasoning: {
      fr: 'Correspondances MAC/IP stables sur le commutateur virtuel VLAN-10.',
      en: 'MAC-to-IP ARP bindings remain consistent across VLAN-10 bridge.',
      ar: 'تطابق عناوين MAC و IP مستقر تماماً على شبكة VLAN-10.',
    },
  },
  {
    id: 'PRB-12',
    domain: 'network',
    name: {
      fr: 'Scan Latéral SMB',
      en: 'Lateral SMB Scan',
      ar: 'مسح جانبي لبروتوكول SMB',
    },
    target: 'subnet-10.24:445',
    score: 0.11,
    status: 'NOMINAL',
    latencyMs: 2.3,
    mitre: 'T1021.002',
    shapFeatures: [
      { feature: 'port_445_fanout', value: '0 hosts', weight: 0.02 },
    ],
    reasoning: {
      fr: 'Aucune tentative de balayage horizontal sur le port TCP/445.',
      en: 'No horizontal port-445 fanout probes observed across internal subnet.',
      ar: 'لا توجد أي محاولات مسح أفقي على المنفذ TCP/445 داخل الشبكة.',
    },
  },

  // 3. Process & Syscall LSTM (PRB-13 to PRB-18)
  {
    id: 'PRB-13',
    domain: 'process',
    name: {
      fr: 'Exécution curl | bash',
      en: 'curl | bash Execution',
      ar: 'تنفيذ مباشر curl | bash',
    },
    target: 'pts/2:pid-48204',
    score: 0.91,
    status: 'ACTIVE THREAT',
    latencyMs: 6.1,
    mitre: 'T1059.004',
    shapFeatures: [
      { feature: 'curl_untrusted_ip_url', value: '194.169.175.88', weight: 0.36 },
      { feature: 'pipe_to_shell_lineage', value: 'curl->sh', weight: 0.31 },
      { feature: 'parent_session_bruteforced', value: 'svc_ml', weight: 0.19 },
    ],
    reasoning: {
      fr: 'Téléchargement et exécution directe d’un script distant non signé via curl.',
      en: 'Direct remote payload fetch and shell staging via curl from untrusted IP.',
      ar: 'تحميل وتنفيذ سكربت خارجي غير موثوق مباشرة عبر curl من عنوان مشبوه.',
    },
    playbook: {
      command: 'kill -9 48204 && rm -rf /tmp/.sysd',
      targetIp: '194.169.175.88',
      targetPid: '48204',
      targetBinary: '/usr/bin/curl',
    },
  },
  {
    id: 'PRB-14',
    domain: 'process',
    name: {
      fr: 'Masquage Binaire Polymorphe',
      en: 'Polymorphic Binary Masquerading',
      ar: 'تمويه الملف التنفيذي متعدد الأشكال',
    },
    target: 'pid-48219:comm=kworker',
    score: 0.96,
    status: 'ACTIVE THREAT',
    latencyMs: 7.4,
    mitre: 'T1036.005',
    shapFeatures: [
      { feature: 'argv0_comm_mismatch', value: 'poly_agent!=kworker', weight: 0.41 },
      { feature: 'syscall_entropy_shift', value: '3.92σ', weight: 0.29 },
      { feature: 'polymorphic_elf_entropy', value: '7.84 bits/B', weight: 0.22 },
    ],
    reasoning: {
      fr: 'Discordance entre le nom affiché (kworker) et le binaire polymorphe réel (/tmp/.sysd/poly_agent).',
      en: 'Process masquerading detected: comm spoofed as kworker while backing ELF maps to polymorphic agent.',
      ar: 'رصد تمويه عملية: انتحال اسم نواة kworker بينما الملف الفعلي هو حمولة متعددة الأشكال.',
    },
    playbook: {
      command: 'kill -9 48219 && rm -f /tmp/.sysd/poly_agent',
      targetIp: '185.220.101.47',
      targetPid: '48219',
      targetBinary: '/tmp/.sysd/poly_agent',
    },
  },
  {
    id: 'PRB-15',
    domain: 'process',
    name: {
      fr: 'Dépôt Zero-Day dans /tmp',
      en: '/tmp Zero-Day Payload Drop',
      ar: 'زرع حمولة Zero-Day في /tmp',
    },
    target: '/tmp/.sysd/poly_agent',
    score: 0.89,
    status: 'ACTIVE THREAT',
    latencyMs: 5.0,
    mitre: 'T1027',
    shapFeatures: [
      { feature: 'exec_from_tmp_hidden', value: '/tmp/.sysd/', weight: 0.39 },
      { feature: 'elf_chmod_x_velocity', value: '+x in 0.4s', weight: 0.26 },
    ],
    reasoning: {
      fr: 'Création et exécution immédiate d’un binaire obfusqué sans signature dans /tmp/.sysd.',
      en: 'Zero-signature obfuscated ELF binary written to hidden /tmp/.sysd directory and executed immediately.',
      ar: 'إنشاء ملف تنفيذي مموّه دون توقيع مسبق داخل مجلد مخفي في /tmp وتشغيله فوراً.',
    },
    playbook: {
      command: 'rm -rf /tmp/.sysd && mount -o remount,noexec /tmp',
      targetIp: '127.0.0.1',
      targetPid: '48219',
      targetBinary: '/tmp/.sysd/poly_agent',
    },
  },
  {
    id: 'PRB-16',
    domain: 'process',
    name: {
      fr: 'Injection Mémoire ptrace',
      en: 'ptrace Injection',
      ar: 'حقن الذاكرة عبر ptrace',
    },
    target: 'kernel:yama_scope',
    score: 0.16,
    status: 'NOMINAL',
    latencyMs: 3.1,
    mitre: 'T1055.008',
    shapFeatures: [
      { feature: 'ptrace_attach_denied', value: 'YAMA=1', weight: 0.04 },
    ],
    reasoning: {
      fr: 'Politique noyau YAMA ptrace_scope=1 active ; aucun attachement inter-processus suspect.',
      en: 'Kernel YAMA ptrace_scope=1 enforced; zero cross-process memory attach attempts.',
      ar: 'سياسة النواة YAMA مفعلة ولا توجد محاولات حقن ذاكرة عبر ptrace.',
    },
  },
  {
    id: 'PRB-17',
    domain: 'process',
    name: {
      fr: 'Shell Inverse /dev/tcp',
      en: 'Reverse Shell /dev/tcp',
      ar: 'صدفة عكسية عبر /dev/tcp',
    },
    target: 'bash:fd-redirect',
    score: 0.24,
    status: 'AI CONTAINED',
    latencyMs: 4.8,
    mitre: 'T1059.004',
    shapFeatures: [
      { feature: 'bash_dev_tcp_fd', value: 'terminated', weight: 0.11 },
    ],
    reasoning: {
      fr: 'Redirection interactive bash vers socket TCP distant coupée par le moteur eBPF.',
      en: 'Interactive bash /dev/tcp socket redirection terminated by eBPF LSM hook.',
      ar: 'تم قطع اتصال الصدفة العكسية عبر /dev/tcp فورياً بواسطة وحدة eBPF.',
    },
  },
  {
    id: 'PRB-18',
    domain: 'process',
    name: {
      fr: 'Persistance Cron',
      en: 'Cron Persistence',
      ar: 'ترسيخ البقاء عبر Cron',
    },
    target: '/etc/cron.d/sysupd',
    score: 0.13,
    status: 'NOMINAL',
    latencyMs: 2.0,
    mitre: 'T1053.003',
    shapFeatures: [
      { feature: 'crontab_mtime_drift', value: '0 changes', weight: 0.02 },
    ],
    reasoning: {
      fr: 'Aucune nouvelle tâche cron ajoutée hors fenêtres de maintenance signées.',
      en: 'No unauthorized crontab entries observed outside signed maintenance windows.',
      ar: 'لم تُسجل أي مهام Cron جديدة خارج نوافذ الصيانة الموثقة.',
    },
  },

  // 4. File & Kernel Integrity (PRB-19 to PRB-24)
  {
    id: 'PRB-19',
    domain: 'integrity',
    name: {
      fr: 'Lecture de /etc/shadow',
      en: '/etc/shadow Read',
      ar: 'قراءة ملف /etc/shadow',
    },
    target: 'auditd:uid=1004',
    score: 0.67,
    status: 'ANOMALY WATCH',
    latencyMs: 3.7,
    mitre: 'T1003.008',
    shapFeatures: [
      { feature: 'shadow_open_eperm', value: 'EACCES', weight: 0.31 },
      { feature: 'non_root_uid_probe', value: 'uid=1004', weight: 0.22 },
    ],
    reasoning: {
      fr: 'Tentative d’accès en lecture à /etc/shadow par un processus non privilégié (refusée par DAC).',
      en: 'Non-privileged read attempt against /etc/shadow intercepted by auditd (DAC denied).',
      ar: 'محاولة قراءة غير مصرح بها لملف /etc/shadow رُصدت ومُنعت عبر auditd.',
    },
  },
  {
    id: 'PRB-20',
    domain: 'integrity',
    name: {
      fr: 'Détournement LD_PRELOAD',
      en: 'LD_PRELOAD Hijack',
      ar: 'اختطاف المكتبات LD_PRELOAD',
    },
    target: '/etc/ld.so.preload',
    score: 0.08,
    status: 'NOMINAL',
    latencyMs: 1.9,
    mitre: 'T1574.006',
    shapFeatures: [
      { feature: 'ld_preload_env_count', value: '0', weight: 0.02 },
    ],
    reasoning: {
      fr: 'Aucune bibliothèque partagée injectée via LD_PRELOAD dans l’espace utilisateur.',
      en: 'No shared library preloading anomalies detected across user-space processes.',
      ar: 'لا توجد أي مكتبات محقونة عبر LD_PRELOAD في فضاء المستخدم.',
    },
  },
  {
    id: 'PRB-21',
    domain: 'integrity',
    name: {
      fr: 'Chargement Module Rootkit LKM',
      en: 'Rootkit LKM Load',
      ar: 'تحميل وحدة نواة Rootkit LKM',
    },
    target: 'kernel:sys_init_module',
    score: 0.07,
    status: 'NOMINAL',
    latencyMs: 2.6,
    mitre: 'T1014',
    shapFeatures: [
      { feature: 'module_sig_enforced', value: 'true', weight: 0.01 },
    ],
    reasoning: {
      fr: 'Vérification stricte des signatures de modules noyau ; aucun LKM non signé chargé.',
      en: 'Kernel module signature enforcement intact; zero unsigned LKM loads.',
      ar: 'التحقق الصارم من تواقيع وحدات النواة سليم دون تحميل أي وحدة غير موقعة.',
    },
  },
  {
    id: 'PRB-22',
    domain: 'integrity',
    name: {
      fr: 'Troncature de /var/log',
      en: '/var/log Truncation',
      ar: 'بتر أو مسح سجلات /var/log',
    },
    target: '/var/log/auth.log',
    score: 0.19,
    status: 'AI CONTAINED',
    latencyMs: 2.4,
    mitre: 'T1070.002',
    shapFeatures: [
      { feature: 'append_only_attr', value: 'protected', weight: 0.07 },
    ],
    reasoning: {
      fr: 'Tentative de troncature des journaux d’audit bloquée par attribut append-only.',
      en: 'Log tampering truncation call blocked by kernel append-only file attribute.',
      ar: 'تم منع محاولة مسح السجلات بفضل خاصية الإلحاق فقط على مستوى النواة.',
    },
  },
  {
    id: 'PRB-23',
    domain: 'integrity',
    name: {
      fr: 'Dérive Checksum Binaire',
      en: 'Binary Checksum Drift',
      ar: 'انحراف بصمة الملفات التنفيذية',
    },
    target: '/usr/sbin/sshd',
    score: 0.05,
    status: 'NOMINAL',
    latencyMs: 4.2,
    mitre: 'T1554',
    shapFeatures: [
      { feature: 'ima_sha256_match', value: '100%', weight: 0.01 },
    ],
    reasoning: {
      fr: 'Empreintes SHA-256 IMA des binaires système critiques conformes au manifeste.',
      en: 'IMA SHA-256 digests for core system binaries match golden manifest.',
      ar: 'بصمات SHA-256 للملفات التنفيذية الحساسة مطابقة تماماً للمرجع الموثوق.',
    },
  },
  {
    id: 'PRB-24',
    domain: 'integrity',
    name: {
      fr: 'Modification Bit SUID',
      en: 'SUID Bit Modification',
      ar: 'تعديل صلاحية SUID',
    },
    target: '/usr/bin/find',
    score: 0.11,
    status: 'NOMINAL',
    latencyMs: 2.2,
    mitre: 'T1548.001',
    shapFeatures: [
      { feature: 'chmod_suid_calls', value: '0', weight: 0.02 },
    ],
    reasoning: {
      fr: 'Aucun changement de bit SUID/SGID détecté sur les utilitaires système.',
      en: 'Zero unauthorized SUID/SGID permission changes across system binaries.',
      ar: 'لم يُرصد أي تغيير غير مصرح به لبتات SUID/SGID على أدوات النظام.',
    },
  },

  // 5. AI & Model Security (PRB-25 to PRB-30)
  {
    id: 'PRB-25',
    domain: 'ai_sec',
    name: {
      fr: 'Perturbation Adversariale',
      en: 'Adversarial Input Perturbation',
      ar: 'تشويش مدخلات عدائي على النموذج',
    },
    target: 'aegis-ae:infer',
    score: 0.74,
    status: 'ANOMALY WATCH',
    latencyMs: 8.6,
    mitre: 'AML.T0043',
    shapFeatures: [
      { feature: 'l2_gradient_norm_spike', value: '2.84', weight: 0.33 },
      { feature: 'padding_token_ratio', value: '0.47', weight: 0.24 },
    ],
    reasoning: {
      fr: 'Détection d’un bourrage artificiel de paquets visant à masquer l’entropie devant l’Autoencoder.',
      en: 'Synthetic log-token padding detected attempting to mask true entropy before Autoencoder scoring.',
      ar: 'رصد حشو اصطناعي للمدخلات يهدف إلى تمويه الإنتروبيا أمام شبكة Autoencoder.',
    },
  },
  {
    id: 'PRB-26',
    domain: 'ai_sec',
    name: {
      fr: 'Tentative d’Empoisonnement Télémétrie',
      en: 'Telemetry Poisoning Attempt',
      ar: 'محاولة تسميم بيانات التتبع',
    },
    target: 'kafka:auth-topic',
    score: 0.23,
    status: 'AI CONTAINED',
    latencyMs: 6.4,
    mitre: 'AML.T0020',
    shapFeatures: [
      { feature: 'hmac_log_sig_invalid', value: 'quarantined', weight: 0.12 },
    ],
    reasoning: {
      fr: 'Enregistrements dépourvus de signature HMAC valide isolés avant le pipeline d’entraînement.',
      en: 'Unsigned telemetry batch quarantined before reaching baseline retraining buffer.',
      ar: 'تم عزل حزمة سجلات تفتقر إلى توقيع HMAC الصالح قبل دخولها إلى بيانات التدريب.',
    },
  },
  {
    id: 'PRB-27',
    domain: 'ai_sec',
    name: {
      fr: 'Pic de Dérive d’Embedding (PSI)',
      en: 'Embedding Drift Spike',
      ar: 'طفرة انحراف التمثيل الشعاعي (PSI)',
    },
    target: 'psi-monitor:0.18',
    score: 0.31,
    status: 'NOMINAL',
    latencyMs: 9.1,
    mitre: 'AML.T0048',
    shapFeatures: [
      { feature: 'population_stability_idx', value: '0.18 < 0.25', weight: 0.11 },
    ],
    reasoning: {
      fr: 'Indice PSI à 0,18 sous la limite de ré-entraînement (0,25) ; distribution stable.',
      en: 'Population Stability Index at 0.18 remains below retraining trigger (0.25).',
      ar: 'مؤشر استقرار التوزيع PSI عند 0.18 دون حد إعادة التدريب (0.25).',
    },
  },
  {
    id: 'PRB-28',
    domain: 'ai_sec',
    name: {
      fr: 'Surcharge API d’Inférence',
      en: 'API Inference Flood',
      ar: 'إغراق واجهة الاستدلال بالطلبات',
    },
    target: 'ml-api:8000',
    score: 0.15,
    status: 'NOMINAL',
    latencyMs: 2.8,
    mitre: 'AML.T0029',
    shapFeatures: [
      { feature: 'infer_qps_load', value: '140 req/s', weight: 0.04 },
    ],
    reasoning: {
      fr: 'Débit d’inférence fluide à 140 req/s avec latence P99 sous 12 ms.',
      en: 'Inference throughput steady at 140 req/s with P99 latency under 12 ms.',
      ar: 'معدل طلبات الاستدلال مستقر عند 140 طلب/ثا بزمن استجابة دون 12 مللي ثانية.',
    },
  },
  {
    id: 'PRB-29',
    domain: 'ai_sec',
    name: {
      fr: 'Sonde d’Évasion de Seuil τ',
      en: 'Threshold Evasion Probe',
      ar: 'اختبار التحايل على عتبة الكشف τ',
    },
    target: 'aegis-ae:τ=0.720',
    score: 0.62,
    status: 'ANOMALY WATCH',
    latencyMs: 7.9,
    mitre: 'AML.T0015',
    shapFeatures: [
      { feature: 'boundary_probing_pattern', value: '0.68-0.71', weight: 0.29 },
    ],
    reasoning: {
      fr: 'Séquence répétée d’événements calibrés juste sous τ=0.720 détectée par le Bi-LSTM.',
      en: 'Repeated low-amplitude probes hovering just below τ=0.720 flagged by Bi-LSTM.',
      ar: 'رصد محاولات متكررة مضبوطة بعناية أسفل العتبة τ=0.720 عبر نموذج Bi-LSTM.',
    },
  },
  {
    id: 'PRB-30',
    domain: 'ai_sec',
    name: {
      fr: 'Usurpation de Caractéristiques',
      en: 'Feature Spoofing',
      ar: 'انتحال خصائص التتبع',
    },
    target: 'drain3:parser',
    score: 0.10,
    status: 'NOMINAL',
    latencyMs: 1.8,
    mitre: 'AML.T0043',
    shapFeatures: [
      { feature: 'syslog_rfc5424_valid', value: '100%', weight: 0.02 },
    ],
    reasoning: {
      fr: 'Schéma Drain3 conforme aux champs RFC 5424 sans injection de délimiteurs.',
      en: 'Drain3 log parser schema matches RFC 5424 with zero delimiter injection.',
      ar: 'بنية المحلل Drain3 متوافقة مع RFC 5424 دون أي حقن للفواصل.',
    },
  },

  // 6. Container & Cloud (PRB-31 to PRB-36)
  {
    id: 'PRB-31',
    domain: 'cloud',
    name: {
      fr: 'Montage Socket Docker',
      en: 'Docker Socket Mount',
      ar: 'ربط مقبس Docker الحساس',
    },
    target: '/var/run/docker.sock',
    score: 0.18,
    status: 'NOMINAL',
    latencyMs: 2.7,
    mitre: 'T1611',
    shapFeatures: [
      { feature: 'docker_sock_mounts', value: '0 untrusted', weight: 0.05 },
    ],
    reasoning: {
      fr: 'Aucun conteneur applicatif ne monte /var/run/docker.sock.',
      en: 'No application containers hold bind mounts to /var/run/docker.sock.',
      ar: 'لا توجد أي حاويات تطبيقية مرتبطة بمقبس /var/run/docker.sock.',
    },
  },
  {
    id: 'PRB-32',
    domain: 'cloud',
    name: {
      fr: 'Accès Anonyme Kubelet',
      en: 'Kubelet Anonymous Access',
      ar: 'وصول مجهول إلى Kubelet',
    },
    target: 'k8s-node-02:10250',
    score: 0.09,
    status: 'NOMINAL',
    latencyMs: 2.1,
    mitre: 'T1078',
    shapFeatures: [
      { feature: 'kubelet_anon_auth', value: 'disabled', weight: 0.01 },
    ],
    reasoning: {
      fr: 'Authentification anonyme Kubelet désactivée ; mTLS obligatoire sur le port 10250.',
      en: 'Kubelet anonymous authentication disabled; strict mTLS enforced on port 10250.',
      ar: 'تم تعطيل الوصول المجهول لـ Kubelet وتفعيل mTLS الإلزامي على المنفذ 10250.',
    },
  },
  {
    id: 'PRB-33',
    domain: 'cloud',
    name: {
      fr: 'SSRF Métadonnées Cloud',
      en: 'Metadata SSRF 169.254.169.254',
      ar: 'هجوم SSRF على بيانات السحابة',
    },
    target: 'api-pod:169.254.169.254',
    score: 0.25,
    status: 'AI CONTAINED',
    latencyMs: 3.3,
    mitre: 'T1552.005',
    shapFeatures: [
      { feature: 'imds_v2_hop_limit', value: 'blocked', weight: 0.10 },
    ],
    reasoning: {
      fr: 'Requête SSRF vers 169.254.169.254 bloquée par stratégie réseau Cilium eBPF.',
      en: 'Outbound SSRF probe to 169.254.169.254 dropped by Cilium eBPF network policy.',
      ar: 'تم إسقاط طلب SSRF نحو 169.254.169.254 عبر سياسة الشبكة Cilium eBPF.',
    },
  },
  {
    id: 'PRB-34',
    domain: 'cloud',
    name: {
      fr: 'Extraction Secrets Environnement',
      en: 'Env Secret Dump',
      ar: 'تسريب أسرار متغيرات البيئة',
    },
    target: '/proc/self/environ',
    score: 0.14,
    status: 'NOMINAL',
    latencyMs: 2.0,
    mitre: 'T1552.001',
    shapFeatures: [
      { feature: 'environ_proc_reads', value: 'nominal', weight: 0.03 },
    ],
    reasoning: {
      fr: 'Aucun balayage massif de /proc/*/environ détecté sur les pods.',
      en: 'No bulk enumeration of /proc/*/environ observed across running containers.',
      ar: 'لم يُرصد أي مسح جماعي لملفات /proc/*/environ داخل الحاويات.',
    },
  },
  {
    id: 'PRB-35',
    domain: 'cloud',
    name: {
      fr: 'Pic Bande Passante Sortante',
      en: 'Egress Bandwidth Spike',
      ar: 'طفرة حادة في التدفق الصادر',
    },
    target: 'vpc-flow:eth0',
    score: 0.48,
    status: 'ANOMALY WATCH',
    latencyMs: 4.9,
    mitre: 'T1048',
    shapFeatures: [
      { feature: 'egress_mbps_zscore', value: '+2.3σ', weight: 0.21 },
    ],
    reasoning: {
      fr: 'Augmentation modérée du trafic sortant corrélée à la synchronisation d’images conteneur.',
      en: 'Moderate egress bandwidth elevation under monitoring; correlating with image registry sync.',
      ar: 'ارتفاع متوسط في التدفق الصادر قيد المراقبة وربطه بمزامنة صور الحاويات.',
    },
  },
  {
    id: 'PRB-36',
    domain: 'cloud',
    name: {
      fr: 'Création Pod Privilégié',
      en: 'Privileged Pod Spawn',
      ar: 'تشغيل حاوية بصلاحيات مطلقة',
    },
    target: 'kube-apiserver:6443',
    score: 0.12,
    status: 'NOMINAL',
    latencyMs: 3.0,
    mitre: 'T1610',
    shapFeatures: [
      { feature: 'pod_security_restricted', value: 'enforced', weight: 0.02 },
    ],
    reasoning: {
      fr: 'Admission PodSecurity « Restricted » appliquée sur tous les espaces de noms.',
      en: 'PodSecurity Restricted admission controller active across all workload namespaces.',
      ar: 'تطبيق معيار PodSecurity المقيد مفعل على جميع مساحات العمل.',
    },
  },
];

export const SCENARIO_TARGET_PROBES: Record<AttackScenarioId, string[]> = {
  ssh_polymorphic: ['PRB-01', 'PRB-07', 'PRB-13', 'PRB-14', 'PRB-15'],
  dns_c2: ['PRB-09', 'PRB-10', 'PRB-12', 'PRB-17', 'PRB-33', 'PRB-35'],
  priv_esc: ['PRB-03', 'PRB-16', 'PRB-19', 'PRB-20', 'PRB-21', 'PRB-24', 'PRB-31', 'PRB-36'],
};

export const SCENARIO_STREAM_LOGS: Record<AttackScenarioId, LogEvent[]> = {
  ssh_polymorphic: [
    {
      id: 'sc-ssh-1',
      timestamp: '08:15:01',
      source: 'sshd',
      severity: 'warn',
      rawLog:
        'Dec  2 08:15:01 prod-ai-tissemsilt-01 sshd[49210]: Failed password for root from 185.220.101.47 port 51022 ssh2 [PRB-01]',
      anomalyScore: 0.79,
      stage: 'suspicious',
      mitreTags: ['T1110 · Brute Force', 'PRB-01'],
      shapFeatures: INITIAL_PROBES[0].shapFeatures,
      reasoning: INITIAL_PROBES[0].reasoning,
      playbook: INITIAL_PROBES[0].playbook,
    },
    {
      id: 'sc-ssh-2',
      timestamp: '08:15:03',
      source: 'auditd',
      severity: 'critical',
      rawLog:
        'type=EXECVE msg=audit(1733127303.118:1042): a0="/tmp/.sysd/poly_agent" a1="--obfuscate=aes" a2="--c2=194.169.175.88:8443" [PRB-07/PRB-14]',
      anomalyScore: 0.97,
      stage: 'critical',
      mitreTags: ['T1027 · Polymorphic Zero-Day', 'PRB-07', 'PRB-14'],
      shapFeatures: INITIAL_PROBES[6].shapFeatures,
      reasoning: INITIAL_PROBES[6].reasoning,
      playbook: INITIAL_PROBES[6].playbook,
    },
  ],
  dns_c2: [
    {
      id: 'sc-dns-1',
      timestamp: '08:15:10',
      source: 'kernel',
      severity: 'warn',
      rawLog:
        'Dec  2 08:15:10 coredns-01 [eBPF-dns] TXT query qname=9f8a7c3d11b4.c2-relay.darknet.tld entropy=4.48 [PRB-09]',
      anomalyScore: 0.84,
      stage: 'suspicious',
      mitreTags: ['T1071.004 · DNS Tunneling', 'PRB-09'],
      shapFeatures: INITIAL_PROBES[8].shapFeatures,
      reasoning: INITIAL_PROBES[8].reasoning,
      playbook: {
        command: 'iptables -I OUTPUT -d 91.240.118.22 -j DROP && rndc flush',
        targetIp: '91.240.118.22',
        targetPid: '3188',
        targetBinary: '/usr/bin/coredns-agent',
      },
    },
    {
      id: 'sc-dns-2',
      timestamp: '08:15:12',
      source: 'kernel',
      severity: 'critical',
      rawLog:
        'Dec  2 08:15:12 nat-gw-01 [AEGIS-LSTM] Periodic C2 beacon 169.254.169.254 SSRF + egress +4.1σ [PRB-10/PRB-33]',
      anomalyScore: 0.92,
      stage: 'critical',
      mitreTags: ['T1071.001 · C2 Beacon', 'T1552.005 · SSRF'],
      shapFeatures: [
        { feature: 'c2_beacon_periodicity', value: '30.00s ±0.02', weight: 0.41 },
        { feature: 'dns_subdomain_entropy', value: '4.48 bits', weight: 0.29 },
        { feature: 'imds_ssrf_probe', value: '169.254.169.254', weight: 0.21 },
      ],
      reasoning: {
        fr: 'Corrélation LSTM : balisage C2 périodique combiné à une tentative d’exfiltration DNS et SSRF métadonnées.',
        en: 'LSTM correlation: deterministic C2 beaconing paired with high-entropy DNS tunneling and IMDS SSRF.',
        ar: 'ارتباط LSTM: اتصال دوري بمركز التحكم C2 متزامن مع نفق DNS ومحاولة SSRF.',
      },
      playbook: {
        command: 'iptables -I OUTPUT -d 91.240.118.22 -j DROP && cilium policy enforce strict-egress',
        targetIp: '91.240.118.22',
        targetPid: '3188',
        targetBinary: 'api-pod:egress',
      },
    },
  ],
  priv_esc: [
    {
      id: 'sc-priv-1',
      timestamp: '08:15:20',
      source: 'auditd',
      severity: 'warn',
      rawLog:
        'type=SYSCALL msg=audit(1733127320.412:1189): syscall=257 comm="sudo" name="/etc/shadow" uid=1004 euid=0 [PRB-03/PRB-19]',
      anomalyScore: 0.86,
      stage: 'critical',
      mitreTags: ['T1548.003 · Sudoers', 'T1003.008 · /etc/shadow'],
      shapFeatures: INITIAL_PROBES[2].shapFeatures,
      reasoning: INITIAL_PROBES[2].reasoning,
      playbook: {
        command: 'usermod -L svc_ml && pkill -KILL -u svc_ml',
        targetIp: '10.24.2.19',
        targetPid: '50112',
        targetBinary: '/usr/bin/sudo',
      },
    },
    {
      id: 'sc-priv-2',
      timestamp: '08:15:23',
      source: 'kernel',
      severity: 'critical',
      rawLog:
        'Dec  2 08:15:23 prod-ai-tissemsilt-01 kernel: [eBPF-LSM] ptrace PTRACE_ATTACH pid=50112 -> sshd + LD_PRELOAD attempt [PRB-16/PRB-20]',
      anomalyScore: 0.95,
      stage: 'critical',
      mitreTags: ['T1055.008 · ptrace', 'T1574.006 · LD_PRELOAD'],
      shapFeatures: [
        { feature: 'ptrace_attach_target', value: 'sshd (PID 1102)', weight: 0.43 },
        { feature: 'ld_preload_override', value: '/tmp/.libhook.so', weight: 0.34 },
        { feature: 'shadow_read_uid1004', value: 'EACCES', weight: 0.18 },
      ],
      reasoning: {
        fr: 'Tentative critique d’élévation de privilèges : injection ptrace ciblant sshd et préchargement LD_PRELOAD.',
        en: 'Critical privilege escalation chain: ptrace attachment to sshd coupled with LD_PRELOAD library hijack.',
        ar: 'سلسلة تصعيد صلاحيات حرجة: محاولة حقن ptrace في sshd مقترنة باختطاف LD_PRELOAD.',
      },
      playbook: {
        command: 'kill -9 50112 && usermod -L svc_ml && rm -f /tmp/.libhook.so',
        targetIp: '10.24.2.19',
        targetPid: '50112',
        targetBinary: '/tmp/.libhook.so',
      },
    },
  ],
};

export const INITIAL_HITL_QUEUE: HitlQueueItem[] = [
  {
    id: 'hitl-admin-login',
    probeIds: ['PRB-01'],
    tier: 'hitl_mandatory',
    severity: 'critical',
    title: {
      fr: 'Connexion admin suspecte (svc_ml / force brute root)',
      en: 'Suspicious Admin Login (svc_ml / root brute-force)',
      ar: 'تسجيل دخول إداري مشبوه (svc_ml / هجوم root)',
    },
    riskReason: {
      fr: '42 tentatives/s depuis 185.220.101.47 suivies d’une authentification par mot de passe sur svc_ml.',
      en: '42 req/s burst from 185.220.101.47 followed by password login on svc_ml.',
      ar: '42 محاولة/ثا من 185.220.101.47 متبوعة بدخول بكلمة مرور على svc_ml.',
    },
    target: 'svc_ml · 185.220.101.47',
    command: 'iptables -I INPUT -s 185.220.101.47 -j DROP && usermod -L svc_ml',
    timestamp: '08:14:22',
    status: 'pending',
  },
  {
    id: 'hitl-isolate-server',
    probeIds: ['PRB-07', 'PRB-13', 'PRB-14', 'PRB-15'],
    tier: 'hitl_mandatory',
    severity: 'critical',
    title: {
      fr: 'Isolation du serveur critique (prod-ai-tissemsilt-01 · charge polymorphe)',
      en: 'Critical Server Isolation (prod-ai-tissemsilt-01 · Polymorphic C2)',
      ar: 'عزل الخادم الحرج (prod-ai-tissemsilt-01 · حمولة متعددة الأشكال)',
    },
    riskReason: {
      fr: 'Exécution /tmp/.sysd/poly_agent (entropie 7,84 bits/B) avec canal C2 sortant :8443.',
      en: 'Obfuscated /tmp/.sysd/poly_agent execution (7.84 bits/B) paired with outbound C2 :8443 socket.',
      ar: 'تشغيل /tmp/.sysd/poly_agent (إنتروبيا 7.84) مع اتصال تحكم صادر عبر المنفذ 8443.',
    },
    target: 'prod-ai-tissemsilt-01 · PID 48219 (:8443)',
    command:
      'iptables -I OUTPUT -d 194.169.175.88 -p tcp --dport 8443 -j DROP && kill -9 48219 && rm -rf /tmp/.sysd',
    timestamp: '08:14:31',
    status: 'pending',
  },
];

export const SCENARIO_HITL_ITEMS: Record<AttackScenarioId, HitlQueueItem[]> = {
  ssh_polymorphic: INITIAL_HITL_QUEUE,
  dns_c2: [
    {
      id: 'hitl-dns-c2-egress',
      probeIds: ['PRB-09', 'PRB-12', 'PRB-17', 'PRB-35'],
      tier: 'soar_auto_eligible',
      severity: 'high',
      title: {
        fr: 'Blocage tunnel DNS & balise C2 (91.240.118.22)',
        en: 'DNS Tunnel & C2 Beacon Egress Drop (91.240.118.22)',
        ar: 'حظر نفق DNS وإشارة C2 الصادرة (91.240.118.22)',
      },
      riskReason: {
        fr: 'Entropie TXT élevée (4,48 bits) et périodicité C2 déterministe détectée par LSTM.',
        en: 'High TXT subdomain entropy (4.48 bits) paired with deterministic C2 beacon.',
        ar: 'إنتروبيا TXT مرتفعة (4.48 بت) مقترنة بإشارة C2 دورية.',
      },
      target: 'coredns-01 · 91.240.118.22',
      command: 'iptables -I OUTPUT -d 91.240.118.22 -j DROP && rndc flush',
      timestamp: '08:15:10',
      status: 'pending',
    },
    {
      id: 'hitl-ssrf-pod-isolate',
      probeIds: ['PRB-10', 'PRB-33'],
      tier: 'hitl_mandatory',
      severity: 'critical',
      title: {
        fr: 'Isolation Pod API critique (SSRF 169.254.169.254)',
        en: 'Critical API Pod Isolation (SSRF 169.254.169.254)',
        ar: 'عزل حاوية API الحرجة (هجوم SSRF 169.254.169.254)',
      },
      riskReason: {
        fr: 'Sonde IMDS métadonnées cloud depuis un pod applicatif en production.',
        en: 'Cloud metadata IMDS probe originating from production API workload.',
        ar: 'محاولة استعلام بيانات التعريف السحابية من حاوية تطبيق إنتاجية.',
      },
      target: 'api-pod:egress · 169.254.169.254',
      command: 'cilium policy enforce strict-egress --pod api-pod',
      timestamp: '08:15:12',
      status: 'pending',
    },
  ],
  priv_esc: [
    {
      id: 'hitl-priv-esc-lock',
      probeIds: ['PRB-03', 'PRB-16', 'PRB-19'],
      tier: 'hitl_mandatory',
      severity: 'critical',
      title: {
        fr: 'Verrouillage compte privilégié (sudo / ptrace sur sshd)',
        en: 'Privileged Account Lockout (sudo / ptrace on sshd)',
        ar: 'قفل حساب الامتيازات المشبوه (sudo / ptrace على sshd)',
      },
      riskReason: {
        fr: 'Lecture /etc/shadow et tentative PTRACE_ATTACH sur le démon sshd.',
        en: '/etc/shadow read probe paired with PTRACE_ATTACH targeting sshd.',
        ar: 'محاولة قراءة /etc/shadow مقترنة بحقن PTRACE_ATTACH نحو sshd.',
      },
      target: 'svc_ml (uid=1004) · PID 50112',
      command: 'usermod -L svc_ml && kill -9 50112',
      timestamp: '08:15:20',
      status: 'pending',
    },
    {
      id: 'hitl-kernel-quarantine',
      probeIds: ['PRB-20', 'PRB-21', 'PRB-24', 'PRB-31', 'PRB-36'],
      tier: 'hitl_mandatory',
      severity: 'critical',
      title: {
        fr: 'Quarantaine intégrité noyau (tentative LD_PRELOAD)',
        en: 'Kernel Integrity Quarantine (LD_PRELOAD Attempt)',
        ar: 'حجر سلامة النواة (محاولة اختطاف LD_PRELOAD)',
      },
      riskReason: {
        fr: 'Détournement LD_PRELOAD détecté dans /tmp/.libhook.so sur l’hôte critique.',
        en: 'LD_PRELOAD shared-library hijack detected via /tmp/.libhook.so on core node.',
        ar: 'رصد محاولة حقن مكتبة عبر LD_PRELOAD من /tmp/.libhook.so على العقدة الرئيسية.',
      },
      target: 'prod-ai-tissemsilt-01 · /tmp/.libhook.so',
      command: 'rm -f /tmp/.libhook.so && quarantine prod-ai-tissemsilt-01',
      timestamp: '08:15:23',
      status: 'pending',
    },
  ],
};
