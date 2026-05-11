export default function SkeletonCard({ className = "" }: { className?: string }) {
  return (
    <div className={`rounded-xl border border-white/[0.06] bg-white/[0.02] p-5 ${className}`}>
      <div className="flex items-start justify-between mb-4">
        <div className="space-y-2">
          <div className="skeleton h-3 w-24 rounded-full" />
          <div className="skeleton h-7 w-32 rounded-lg" />
        </div>
        <div className="skeleton w-10 h-10 rounded-xl" />
      </div>
      <div className="skeleton h-3 w-20 rounded-full" />
    </div>
  );
}

export function SkeletonChart({ className = "" }: { className?: string }) {
  return (
    <div className={`rounded-xl border border-white/[0.06] bg-white/[0.02] p-5 ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <div className="space-y-2">
          <div className="skeleton h-4 w-32 rounded-full" />
          <div className="skeleton h-3 w-48 rounded-full" />
        </div>
        <div className="skeleton h-8 w-24 rounded-lg" />
      </div>
      <div className="skeleton h-48 w-full rounded-lg" />
    </div>
  );
}

export function SkeletonRow() {
  return (
    <div className="flex items-center gap-4 p-4 border-b border-white/[0.04]">
      <div className="skeleton w-8 h-8 rounded-full" />
      <div className="flex-1 space-y-2">
        <div className="skeleton h-3 w-32 rounded-full" />
        <div className="skeleton h-2.5 w-24 rounded-full" />
      </div>
      <div className="skeleton h-6 w-16 rounded-full" />
      <div className="skeleton h-3 w-12 rounded-full" />
      <div className="skeleton h-3 w-16 rounded-full" />
    </div>
  );
}
