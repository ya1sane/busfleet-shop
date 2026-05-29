export const Card = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <div className={`bg-white dark:bg-gray-800 rounded-2xl shadow-md p-4 ${className}`}>
    {children}
  </div>
)