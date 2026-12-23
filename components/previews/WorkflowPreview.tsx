import { Database, Mail, MessageSquare, Split, Zap } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'
import { PreviewFrame } from './PreviewFrame'

function FlowNode({ icon: Icon, kind, children, delay }: { icon: LucideIcon; kind: string; children: string; delay: number }) {
  return (
    <Reveal delay={delay} y={8}>
      <div className="flex items-center gap-3 rounded-control border border-line bg-white px-3 py-2.5">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-control border border-line bg-wash">
          <Icon className="size-4" aria-hidden="true" strokeWidth={1.75} />
        </span>
        <div className="min-w-0 text-sm">
          <p className="text-xs text-muted">{kind}</p>
          <p className="font-medium leading-snug">{children}</p>
        </div>
      </div>
    </Reveal>
  )
}

const stub = <div className="mx-auto h-4 w-px bg-line-strong" />

/** Static mockup of the visual workflow builder. */
export function WorkflowPreview() {
  return (
    <PreviewFrame title="Overdue invoice follow-up" meta="Runs on every invoice">
      <div className="mx-auto max-w-md">
        <FlowNode icon={Zap} kind="Trigger" delay={0}>
          Invoice is 7 days overdue
        </FlowNode>
        {stub}
        <FlowNode icon={Split} kind="Condition" delay={0.1}>
          Amount is above $10,000
        </FlowNode>

        {stub}
        <div className="mx-auto h-px w-1/2 bg-line-strong" />
        <div className="grid grid-cols-2 gap-3">
          <div>
            {stub}
            <p className="mb-1.5 text-center text-xs font-medium text-accent-strong">Yes</p>
            <FlowNode icon={MessageSquare} kind="Action" delay={0.2}>
              Notify the account owner in Slack
            </FlowNode>
          </div>
          <div>
            {stub}
            <p className="mb-1.5 text-center text-xs font-medium text-muted">No</p>
            <FlowNode icon={Mail} kind="Action" delay={0.3}>
              Send a reminder email
            </FlowNode>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {stub}
          {stub}
        </div>
        <div className="mx-auto h-px w-1/2 bg-line-strong" />
        {stub}
        <FlowNode icon={Database} kind="Action" delay={0.4}>
          Log a note on the CRM account
        </FlowNode>
      </div>
    </PreviewFrame>
  )
}
