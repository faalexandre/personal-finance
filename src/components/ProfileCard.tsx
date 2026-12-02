import type { ReactNode } from "react";

export interface ProfileCardProps {
  name: string;
  role: string;
  avatarUrl: string;
  children?: ReactNode;
}

export function ProfileCard({
  name,
  role,
  avatarUrl,
  children,
}: ProfileCardProps) {
  return (
    <article className="card w-full max-w-sm bg-base-100 shadow-xl transition-transform hover:scale-[1.02] *:text-white">
      <div className="card-body items-center text-center">
        <div className="avatar">
          <div className="w-24 rounded-full">
            <img src={avatarUrl} alt={`Avatar for ${name}`} />
          </div>
        </div>
        <h2 className="card-title">{name}</h2>
        <p>{role}</p>
        {children && <div className="mt-4">{children}</div>}
      </div>
    </article>
  );
}
