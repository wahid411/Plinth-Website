import {
  Table,
  Bot,
  BellRing,
  Building2,
  Calculator,
  CalendarClock,
  Clock,
  GitMerge,
  Headset,
  History,
  Landmark,
  TrendingUp,
  ListChecks,
  Plug,
  Receipt,
  Rocket,
  Scale,
  ShieldCheck,
  Sparkles,
  Workflow,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

/**
 * All copy for the page lives here so it can be swapped without touching components.
 *
 * PLACEHOLDER CONTENT: Plinth is a fictional product. Customer names, quotes, ratings,
 * statistics, security claims and prices are invented for this template. Replace them with
 * real, verifiable information before publishing.
 */

export const brand = { name: 'Plinth' }

export const links = {
  trial: '#pricing',
  demo: '#cta',
  login: '#top',
}

export const navLinks = [
  { label: 'Product', href: '#product', id: 'product' },
  { label: 'Features', href: '#features', id: 'features' },
  { label: 'Solutions', href: '#solutions', id: 'solutions' },
  { label: 'Pricing', href: '#pricing', id: 'pricing' },
  { label: 'Resources', href: '#resources', id: 'resources' },
] as const

export const hero = {
  title: "Know what you'll collect before the month starts.",
  description:
    'Plinth connects your billing system, CRM and ledger, chases late payments for you, and forecasts cash a quarter ahead, so finance spends its time deciding instead of reconciling.',
  trustPoints: ['14-day free trial', 'No credit card required', 'SOC 2 Type II audited'],
  stats: [
    { value: 4.2, prefix: '$', suffix: 'B', decimals: 1, label: 'invoiced through Plinth' },
    { value: 3.4, suffix: ' days', decimals: 1, label: 'faster collections on average' },
    { value: 1800, suffix: '+', decimals: 0, label: 'finance teams onboarded' },
    { value: 99.98, suffix: '%', decimals: 2, label: 'sync uptime over 12 months' },
  ],
}

export type GlyphKind = 'circle' | 'triangle' | 'square' | 'diamond' | 'bars' | 'ring'

export const trustedBy = {
  title: 'Trusted by finance teams at more than 1,800 subscription businesses',
  rating: { score: 4.8, reviews: 640 },
  companies: [
    { name: 'Halcyon', glyph: 'circle' as GlyphKind, className: 'font-semibold tracking-tight' },
    { name: 'Brightwell', glyph: 'triangle' as GlyphKind, className: 'font-medium tracking-tighter' },
    { name: 'Oakline', glyph: 'square' as GlyphKind, className: 'font-bold tracking-tight' },
    { name: 'Lumora', glyph: 'ring' as GlyphKind, className: 'font-medium tracking-wide' },
    { name: 'Tessellate', glyph: 'diamond' as GlyphKind, className: 'font-semibold tracking-tighter' },
    { name: 'Quillfold', glyph: 'bars' as GlyphKind, className: 'font-medium tracking-tight' },
  ],
}

export type FeatureVisual = 'invoices' | 'match' | 'forecast'

export type Feature = {
  title: string
  description: string
  icon: LucideIcon
  /** Column span on large screens, out of 6. */
  span: 2 | 3 | 4
  visual?: FeatureVisual
}

export const features = {
  title: 'Everything between sending an invoice and counting the cash.',
  description:
    'One system for billing sync, collections, matching and forecasting, replacing the spreadsheets and inbox rules in between.',
  items: [
    {
      title: 'Invoices that send themselves',
      description:
        'Subscriptions, usage and one-off charges become correct invoices on schedule, with tax, credits and proration handled before anything reaches a customer.',
      icon: Receipt,
      span: 4,
      visual: 'invoices',
    },
    {
      title: 'Reconciliation without the Monday ritual',
      description: 'Bank deposits match to invoices automatically. Exceptions go to the right person.',
      icon: GitMerge,
      span: 2,
      visual: 'match',
    },
    {
      title: 'Reminders that know the customer',
      description: 'Timing and tone adapt to payment history, so reliable payers get a nudge and risky accounts get a call.',
      icon: BellRing,
      span: 2,
    },
    {
      title: 'A forecast you can defend in a board meeting',
      description:
        'Every projected dollar traces back to an invoice, a contract or a historical pattern, with confidence ranges you can adjust.',
      icon: TrendingUp,
      span: 4,
      visual: 'forecast',
    },
    {
      title: 'Revenue recognition that follows the contract',
      description: 'Schedules update when contracts change, and every journal entry links back to its source.',
      icon: Scale,
      span: 3,
    },
    {
      title: 'Built for the audit, not just the dashboard',
      description: 'Role-based access, approval rules and an immutable activity log you can export for your auditors.',
      icon: ShieldCheck,
      span: 3,
    },
  ] satisfies Feature[],
}

export type ShowcaseViewId = 'collections' | 'forecast' | 'reconciliation' | 'reports'

export const showcase = {
  title: 'See the whole revenue picture in one workspace.',
  description: 'Four views, one source of truth. Pick a view to see what your team works with every day.',
  views: [
    {
      id: 'collections' as ShowcaseViewId,
      label: 'Collections',
      icon: BellRing,
      summary: 'Aging, promises to pay and reminder results in one view, so the team works the accounts that matter most.',
      bullets: ['Worklist ranked by risk and amount', 'Promise-to-pay tracking', 'Reminder results by stage'],
    },
    {
      id: 'forecast' as ShowcaseViewId,
      label: 'Cash forecast',
      icon: TrendingUp,
      summary: 'Scenarios built from open invoices, renewals and payment behavior, refreshed every time a payment lands.',
      bullets: ['Conservative, base and upside scenarios', 'Confidence range on every period', 'Drill from any forecast month to invoices'],
    },
    {
      id: 'reconciliation' as ShowcaseViewId,
      label: 'Reconciliation',
      icon: GitMerge,
      summary: 'Bank transactions matched to invoices with a confidence score, and a clear queue for what needs a person.',
      bullets: ['Matches one payment to many invoices', 'Confidence score on every match', 'One-click review for exceptions'],
    },
    {
      id: 'reports' as ShowcaseViewId,
      label: 'Revenue reports',
      icon: Table,
      summary: 'Revenue by plan, customer and cohort, ready for the board pack without a CSV export.',
      bullets: ['ARR and MRR with one shared definition', 'Breakdowns by plan, segment and region', 'Scheduled reports sent to your team'],
    },
  ],
}

export const howItWorks = {
  title: 'Live in a week, not a quarter.',
  description: 'Most teams go from first login to their first forecast in a few days. Here is how that week goes.',
  steps: [
    {
      title: 'Connect your tools',
      description: 'Authorize read access to your billing system, CRM and bank. No migration and no CSV uploads.',
      icon: Plug,
      time: 'About 10 minutes',
    },
    {
      title: 'Review the mapping',
      description: 'Plinth proposes how customers, plans and accounts line up. You confirm or correct it once.',
      icon: ListChecks,
      time: 'Half a day',
    },
    {
      title: 'Turn on your first workflows',
      description: 'Start from templates for reminders, escalations and approvals, then adjust them to your policy.',
      icon: Workflow,
      time: '1 to 2 days',
    },
    {
      title: 'Run your first forecast',
      description: 'Get a cash forecast with confidence ranges, then compare it to actuals as payments arrive.',
      icon: TrendingUp,
      time: 'By day 3',
    },
  ],
}

export type AdvancedPreviewKey = 'agent' | 'workflow' | 'ask' | 'audit'

export const advanced = {
  title: 'Automation that does the work, with you in control.',
  description: 'AI drafts, matches and explains. Workflows and approvals keep every action inside the rules you set.',
  rows: [
    {
      preview: 'agent' as AdvancedPreviewKey,
      icon: Bot,
      title: 'A collections agent that writes like your team',
      description:
        'Plinth drafts reminders and replies using your tone, the account history and the payment terms. You approve at first, then let low-risk accounts run on their own.',
      bullets: [
        'Drafts in your voice, learned from past emails',
        'Flags accounts likely to dispute an invoice',
        'Hands off to a person when it matters',
      ],
    },
    {
      preview: 'workflow' as AdvancedPreviewKey,
      icon: Workflow,
      title: 'Workflows you can read at a glance',
      description:
        'Combine triggers, conditions and actions in a visual builder. Every run is logged, and anything risky can wait for an approval.',
      bullets: [
        'Triggers from invoices, payments and CRM changes',
        'Conditions on amount, segment and payment history',
        'Actions in email, Slack, your CRM and your ledger',
      ],
    },
    {
      preview: 'ask' as AdvancedPreviewKey,
      icon: Sparkles,
      title: 'Ask a question, get the table and the chart',
      description:
        'Type what you want to know in plain language. Plinth answers with figures you can click through to the invoices behind them.',
      bullets: [
        'Every answer cites the records it used',
        'Save any answer as a recurring report',
        "Respects each person's data permissions",
      ],
    },
    {
      preview: 'audit' as AdvancedPreviewKey,
      icon: History,
      title: 'Controls that make audits uneventful',
      description:
        'Set approval rules for credits, write-offs and manual journal entries. Every change is logged with who made it, when and why.',
      bullets: [
        'Multi-step approvals by amount',
        'Immutable activity log with export',
        'SSO, SCIM and role-based access',
      ],
    },
  ],
}

export const solutions = {
  title: 'Built for the teams that touch revenue.',
  description: 'Each team gets the view and the controls it needs, from the same set of numbers.',
  items: [
    {
      icon: Landmark,
      team: 'Finance and accounting',
      title: 'Close faster with fewer manual entries.',
      outcomes: [
        'Automatic matching and journal entries',
        'Revenue schedules tied to contracts',
        'Audit-ready reports on demand',
      ],
      metric: { value: '9 to 3 days', label: 'typical month-end close' },
    },
    {
      icon: Building2,
      team: 'Revenue operations',
      title: 'Keep billing and CRM in agreement.',
      outcomes: [
        'Plan and price changes sync both ways',
        'Renewal risk surfaced from payment behavior',
        'One definition of ARR across teams',
      ],
      metric: { value: '40% fewer', label: 'billing disputes' },
    },
    {
      icon: Rocket,
      team: 'Founders and CFOs',
      title: 'Plan cash with confidence.',
      outcomes: [
        'A 13-week cash view that updates itself',
        'Scenarios for hiring and spend',
        'Investor-ready metrics without the spreadsheet',
      ],
      metric: { value: '13 weeks', label: 'of cash visibility' },
    },
    {
      icon: Headset,
      team: 'Customer success',
      title: 'Collect without damaging the relationship.',
      outcomes: [
        'Account context before every call',
        'Tone that fits the length of the relationship',
        'Disputes routed to the right owner',
      ],
      metric: { value: '2x faster', label: 'dispute resolution' },
    },
  ],
}

export const integrations = {
  title: 'Connects to the tools your team already uses.',
  description:
    'Read-only by default, set up in minutes and synced continuously. Anything not covered natively connects through our API and webhooks.',
  items: [
    { name: 'Stripe', category: 'Payments' },
    { name: 'Braintree', category: 'Payments' },
    { name: 'QuickBooks', category: 'Accounting' },
    { name: 'Xero', category: 'Accounting' },
    { name: 'NetSuite', category: 'ERP' },
    { name: 'Salesforce', category: 'CRM' },
    { name: 'HubSpot', category: 'CRM' },
    { name: 'Slack', category: 'Messaging' },
    { name: 'Snowflake', category: 'Data warehouse' },
    { name: 'Gmail', category: 'Email' },
    { name: 'Google Sheets', category: 'Spreadsheets' },
    { name: 'Zapier', category: 'Automation' },
  ],
}

export const performance = {
  title: 'Results finance teams can see in the numbers.',
  description:
    'Averages across customers after their first 90 days. Your results will vary with your billing model and customer mix.',
  stats: [
    { icon: Clock, label: 'Faster collections', value: 3.4, suffix: ' days', decimals: 1, note: 'Average reduction in days to pay', spark: [38, 37, 37, 36, 35, 34, 33, 33, 32, 31] },
    { icon: GitMerge, label: 'Payments matched automatically', value: 98.7, suffix: '%', decimals: 1, note: 'Without a person touching them', spark: [90, 92, 94, 95, 96, 97, 97, 98, 98, 98.7] },
    { icon: CalendarClock, label: 'Hours saved at month-end', value: 46, suffix: ' hrs', decimals: 0, note: 'Per month, per finance team', spark: [8, 14, 20, 26, 31, 35, 39, 42, 44, 46] },
    { icon: Calculator, label: 'Forecast accuracy', value: 96.2, suffix: '%', decimals: 1, note: 'Collections within range, 90 days out', spark: [91, 92, 93, 93, 94, 95, 95, 96, 96, 96.2] },
  ],
}

export const testimonials = {
  title: 'What finance leaders say after the first quarter.',
  items: [
    {
      quote:
        'We closed November in three days instead of nine. Plinth matched payments we used to chase by hand, and the forecast has been within a few percent every month since.',
      name: 'Priya Raman',
      role: 'VP Finance',
      company: 'Halcyon Freight',
      metric: '9 to 3 days to close',
      featured: true,
    },
    {
      quote:
        'Our collectors stopped writing the same email forty times a week. The drafts sound like us, and risky accounts get flagged before they go quiet.',
      name: 'Marcus Ellery',
      role: 'Head of Collections',
      company: 'Brightwell Health',
    },
    {
      quote: 'The audit trail alone paid for it. Our auditors asked fewer questions than in any year before.',
      name: 'Dana Okafor',
      role: 'Controller',
      company: 'Oakline Systems',
    },
    {
      quote:
        'Revenue operations finally agrees with finance on what ARR is. That sounds small, and it has saved us hundreds of hours.',
      name: 'Tomás Ibarra',
      role: 'Director of RevOps',
      company: 'Lumora Studio',
    },
    {
      quote: 'I check the cash forecast on Monday morning the way I used to check email. It is the first number in the board deck I trust.',
      name: 'Hannah Weiss',
      role: 'CFO',
      company: 'Tessellate Labs',
    },
  ],
}

export type Billing = 'monthly' | 'yearly'

export const pricing = {
  title: 'Simple pricing that grows with your invoice volume.',
  description: 'Start with a 14-day free trial on any plan. Change plans or cancel whenever you like.',
  yearlyDiscount: 'Save 20% yearly',
  plans: [
    {
      name: 'Starter',
      description: 'For small teams getting billing and collections under control.',
      price: { monthly: 149, yearly: 119 } as { monthly: number; yearly: number } | null,
      cta: 'Start free trial',
      recommended: false,
      features: [
        'Up to 500 invoices a month',
        'Billing and bank sync',
        'Automated reminders',
        '13-week cash forecast',
        'Email support',
      ],
    },
    {
      name: 'Growth',
      description: 'For finance teams that want automation across the whole cycle.',
      price: { monthly: 449, yearly: 359 } as { monthly: number; yearly: number } | null,
      cta: 'Start free trial',
      recommended: true,
      features: [
        'Up to 5,000 invoices a month',
        'Everything in Starter',
        'AI collections agent',
        'Workflow builder and approvals',
        'Revenue recognition',
        'Priority support',
      ],
    },
    {
      name: 'Enterprise',
      description: 'For complex billing, multiple entities and strict controls.',
      price: null as { monthly: number; yearly: number } | null,
      cta: 'Talk to sales',
      recommended: false,
      features: [
        'Unlimited invoices',
        'Everything in Growth',
        'SSO, SCIM and custom roles',
        'Multi-entity and multi-currency',
        'Dedicated success manager',
        'Security review and custom terms',
      ],
    },
  ],
  comparison: [
    { feature: 'Invoices per month', values: ['500', '5,000', 'Unlimited'] },
    { feature: 'Billing and bank sync', values: [true, true, true] },
    { feature: 'Automated reminders', values: [true, true, true] },
    { feature: 'Cash forecast horizon', values: ['13 weeks', '12 months', '12 months'] },
    { feature: 'AI collections agent', values: [false, true, true] },
    { feature: 'Workflow builder', values: [false, true, true] },
    { feature: 'Approval rules', values: [false, true, true] },
    { feature: 'Revenue recognition', values: [false, true, true] },
    { feature: 'Audit log export', values: [false, true, true] },
    { feature: 'Multi-entity and multi-currency', values: [false, false, true] },
    { feature: 'SSO and SCIM', values: [false, false, true] },
    { feature: 'Support', values: ['Email', 'Priority', 'Dedicated manager'] },
  ] as Array<{ feature: string; values: Array<boolean | string> }>,
}

export const faq = {
  title: 'Questions, answered.',
  description: 'Cannot find what you need? Our team replies within one business day.',
  items: [
    {
      question: 'How long does setup take?',
      answer:
        'Most teams connect their billing system and bank in about ten minutes and see a first forecast within three days. Mapping customers and plans is the longest step, and Plinth proposes most of it for you.',
    },
    {
      question: 'Do I need to replace my billing system?',
      answer:
        'No. Plinth sits alongside the tools you already use. It reads from your billing system, CRM and bank, and writes back only what you approve, such as payment status or journal entries.',
    },
    {
      question: 'How does the AI collections agent decide what to send?',
      answer:
        "It uses the customer's payment history, contract terms and past correspondence to draft a message and choose the timing. You set the rules and approval levels, and every message is logged. Accounts you mark as sensitive always go to a person.",
    },
    {
      question: 'Is my financial data secure?',
      answer:
        'Data is encrypted in transit and at rest, access is role-based and every action is logged. Plinth is SOC 2 Type II audited, and Growth and Enterprise plans support SSO and SCIM. Customer data is never used to train shared models.',
    },
    {
      question: 'What happens when my trial ends?',
      answer:
        'You choose a plan, or your workspace pauses. Nothing is deleted for 60 days, and you can export your data at any time.',
    },
    {
      question: 'Can I change plans or cancel?',
      answer:
        'Yes. Upgrade whenever you like and the difference is prorated. Monthly plans cancel at any time, and yearly plans refund unused full months within the first 30 days.',
    },
    {
      question: 'Do you offer discounts for startups or nonprofits?',
      answer:
        'Yes. Eligible startups and nonprofits get 25% off for the first year. Contact sales with a few details about your organization.',
    },
  ],
}

export const finalCta = {
  title: 'Make next month-end the quiet one.',
  description: 'Connect your billing system in about ten minutes and see your first forecast before the end of the week.',
}

export const footer = {
  blurb: 'Revenue operations for subscription businesses. Collect faster, close sooner and forecast with confidence.',
  columns: [
    {
      title: 'Product',
      links: [
        { label: 'Features', href: '#features' },
        { label: 'Product tour', href: '#product' },
        { label: 'Integrations', href: '#integrations' },
        { label: 'Pricing', href: '#pricing' },
        { label: 'Changelog', href: '#top' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { label: 'Documentation', href: '#top' },
        { label: 'API reference', href: '#top' },
        { label: 'Guides', href: '#top' },
        { label: 'Help center', href: '#faq' },
        { label: 'System status', href: '#top' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About', href: '#top' },
        { label: 'Customers', href: '#testimonials' },
        { label: 'Careers', href: '#top' },
        { label: 'Security', href: '#top' },
        { label: 'Contact', href: '#cta' },
      ],
    },
  ],
  legal: [
    { label: 'Privacy', href: '#top' },
    { label: 'Terms', href: '#top' },
    { label: 'Cookies', href: '#top' },
  ],
}
