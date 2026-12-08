import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import type { TeamMember } from '@/types/content'

export function TeamMemberCard({ member }: { member: TeamMember }) {
  return (
    <Card className="group gap-0 py-0 ring-border">
      <div className="relative overflow-hidden">
        <img
          src={member.image}
          alt={member.name}
          loading="lazy"
          className="aspect-square w-full object-cover grayscale transition duration-500 group-hover:scale-105 group-hover:grayscale-0"
        />
        <span
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100"
        />
      </div>
      <CardHeader className="gap-1 px-6 pt-6">
        <CardDescription className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">
          {member.role}
        </CardDescription>
        <CardTitle className="text-4xl font-extrabold uppercase">{member.name}</CardTitle>
      </CardHeader>
      <CardContent className="px-6 pt-3 pb-7 text-sm leading-relaxed text-muted-foreground">
        {member.bio}
      </CardContent>
    </Card>
  )
}
