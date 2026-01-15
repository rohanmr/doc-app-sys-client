import React, { useContext } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { userContext } from "@/context/userProvider";

const UserAvatar = ({ name, email, image }) => {
  const { user } = useContext(userContext);
  return (
    <>
      <Avatar className="cursor-pointer">
        {image ? (
          <AvatarImage src={image} alt="Profile" />
        ) : (
          <AvatarImage src="https://github.com/shadcn.png" alt="User image" />
        )}
        <AvatarFallback>{name[0]}</AvatarFallback>
      </Avatar>
      <div className="grid flex-1 text-left text-sm leading-tight cursor-pointer">
        <span className="truncate font-medium capitalize">Dr. {name}</span>
        <span className="text-muted-foreground truncate text-xs">{email}</span>
      </div>
    </>
  );
};

export default UserAvatar;
