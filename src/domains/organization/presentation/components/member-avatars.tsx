import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
} from "@/components/ui/avatar";

const avatarColors = [
  "bg-[#8e7bd1] text-white",
  "bg-[#db9b78] text-white",
  "bg-[#72a89a] text-white",
];

export function MemberAvatars({ people = ["AM", "JL", "SK"] }: { people?: string[] }) {
  return (
    <AvatarGroup>
      {people.map((person, index) => (
        <Avatar aria-label={person} key={person} size="sm">
          <AvatarFallback className={avatarColors[index % avatarColors.length]}>
            {person}
          </AvatarFallback>
        </Avatar>
      ))}
    </AvatarGroup>
  );
}
