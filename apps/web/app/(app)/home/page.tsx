import { Card } from '@/components/ui/card';

export default function HomePage() {
  return (
    <div>
      {/* Header */}
      <div className="h-16 px-4 flex items-center border-b border-border-primary">
        <h1 className="text-xl font-bold">Home</h1>
      </div>

      {/* Stats */}
      <div className="px-4 py-3 grid grid-cols-3 gap-2 border-b border-border-primary">
        <Card variant="outlined" padding="medium" className="text-center">
          <div className="text-xl font-bold mb-0.5">3</div>
          <div className="text-sm text-text-secondary">Active</div>
        </Card>
        <Card variant="outlined" padding="medium" className="text-center">
          <div className="text-xl font-bold mb-0.5">8</div>
          <div className="text-sm text-text-secondary">Completed</div>
        </Card>
        <Card variant="outlined" padding="medium" className="text-center">
          <div className="text-xl font-bold mb-0.5">1.2</div>
          <div className="text-sm text-text-secondary">SOL Earned</div>
        </Card>
      </div>

      {/* Feed */}
      <div className="divide-y divide-border-primary">
        {/* Target Card */}
        <article className="p-4 hover:bg-background-secondary transition-colors cursor-pointer">
          <div className="flex gap-3">
            {/* Avatar */}
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-background-tertiary border border-border-primary flex items-center justify-center">
                <span className="text-sm font-semibold">P</span>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              {/* Header */}
              <div className="flex items-start justify-between mb-1">
                <div className="flex items-center gap-1 min-w-0">
                  <span className="font-bold truncate">ProductiveGuy</span>
                  <span className="text-text-secondary">· 7 days left</span>
                </div>
                <div className="px-2 py-0.5 bg-accent-warning text-[11px] font-bold">
                  ACTIVE
                </div>
              </div>

              {/* Title & Description */}
              <h2 className="font-bold mb-1">
                Wake up at 5 AM every day
              </h2>
              <p className="text-text-secondary mb-3">
                Building a morning routine to start my day productively and achieve my goals.
              </p>

              {/* Footer */}
              <div className="flex items-center justify-between text-text-secondary">
                <div className="flex items-center gap-1 text-sm">
                  <span>0.1 SOL at stake</span>
                </div>
                <div className="flex items-center gap-6 text-sm">
                  <button className="hover:text-text-primary">
                    Like
                  </button>
                  <button className="hover:text-text-primary">
                    Comment
                  </button>
                  <button className="hover:text-text-primary">
                    Share
                  </button>
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
} 