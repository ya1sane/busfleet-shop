export const Badge = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-block bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 text-xs font-medium px-2 py-0.5 rounded-full">
    {children}
  </span>
)